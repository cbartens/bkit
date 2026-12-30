diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 3930630fb..5460d59be 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -468,6 +468,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
   - Option lines are outside the hash, so it does not cover a reworded option effect.
 - A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record` holds `runnerUp` (`{option}: {why it lost}`), `overturns` (`none`) and, when options were ruled out, `ruledOut` (`[{option, step}]`).
+- A `by: manager` answer written by `bkit decisions apply` with an option other than `Stop` holds `guardFiles` (`[string]`), the guard files that the question's title and text name, when they name any.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...` in a build, `bkit decisions record --by=manager --words=... --evidence=...` in a debug run), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 28ecdb275..e37452b10 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -315,7 +315,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index e459495c4..582aba80c 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -10036,6 +10036,88 @@ describe("bkit decisions apply --by=manager", () => {
     manager(p.root, p.file, "--answer=Q1=B", "--step=2", "--reason=the guard misses a case");
   const BASE_FILES = { [HARD_CASES]: hardCases(BASE_CASES), [CASES_TEST]: BASE_TEST };
 
+  it("apply --by=manager writes the guard files that the question names onto its row", async () => {
+    /** A checkout with the cases intact and a pause of one question, `title` and `text`. */
+    const asking = (title: string, text: string) => {
+      const { root, logs } = checkout();
+      bind(root);
+      commitFiles(root, { [GUARD_FILE]: "// guard\n", ...BASE_FILES });
+      gitAt(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
+      gitAt(root, "switch", "-q", "-c", "feat/7-x");
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        [
+          `**Q1 — ${title}:** ${text}`,
+          "A) Accept — the item is recorded as accepted",
+          "B) Fix now — a fix task is added to the plan",
+          "C) Stop — the run ends here",
+          "Recommended: B) Fix now — step 1: fix required",
+          "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
+          "",
+        ],
+      );
+      return { root, file };
+    };
+    const answer = async (
+      p: { root: string; file: string },
+      letter: string,
+      reason: string,
+      ...extra: string[]
+    ) => {
+      const others = ["A", "B", "C"].filter((l) => l !== letter);
+      const r = await manager(
+        p.root,
+        p.file,
+        `--answer=Q1=${letter}`,
+        "--step=2",
+        ...others.map((l) => `--ruled-out=${l}=2`),
+        `--reason=${reason}`,
+        ...extra,
+      );
+      expect(r.code, said(r)).toBe(0);
+      return answerRows(p.file);
+    };
+    const TITLE = `Task 4 in ${GUARD_FILE}`;
+    const TEXT = `Fix \`${LEXER}\`, which misses a case.`;
+
+    const fixed = asking(TITLE, TEXT);
+    const rows = await answer(fixed, "B", "the guard misses a case");
+    expect(rows).toHaveLength(1);
+    expect(rows[0]!.guardFiles).toEqual([GUARD_FILE, LEXER]);
+
+    const lone = await run(
+      ["decisions", "apply", `--file=${fixed.file}`, "--fix-task=Q1=31"],
+      fixed.root,
+    );
+    expect(lone.code, said(lone)).toBe(0);
+    expect(answerRows(fixed.file)).toHaveLength(2);
+    expect(answerRows(fixed.file)[1]).toMatchObject({
+      fixTask: 31,
+      guardFiles: [GUARD_FILE, LEXER],
+    });
+
+    const withTask = await answer(
+      asking(TITLE, TEXT),
+      "B",
+      "the guard misses a case",
+      "--fix-task=Q1=31",
+    );
+    expect(withTask[0]).toMatchObject({ fixTask: 31, guardFiles: [GUARD_FILE, LEXER] });
+
+    const stopped = await answer(asking(TITLE, TEXT), "C", "the gap needs the owner");
+    expect(stopped).toHaveLength(1);
+    expect(stopped[0]).not.toHaveProperty("guardFiles");
+
+    const mentioned = await answer(
+      asking("Task 4", "The retry has no cap."),
+      "B",
+      `fixes the retry, leaves ${LEXER} alone`,
+    );
+    expect(mentioned).toHaveLength(1);
+    expect(mentioned[0]).not.toHaveProperty("guardFiles");
+  });
+
   it("apply --by=manager refuses a guard fix when a must-block case changed or went", async () => {
     const changes: Array<[string, Record<string, string>, string]> = [
       [
@@ -10791,6 +10873,42 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     expect.soft(help.json.exitCodes[String(EXIT_OWNER_ONLY)]).toContain(named);
   });
 
+  it("record --by=manager tests the artifact as a path", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    bindManagedRun(root);
+    const approve = (question: string, artifact: string) =>
+      run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          `--question=Q1 — Sensitive file: ${question}`,
+          "--chose=A) Approve",
+          "--step=5",
+          "--reason=the edit is inside the approved issue",
+          `--artifact=${artifact}`,
+        ],
+        root,
+      );
+    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
+
+    for (const artifact of ["x.key", "options.env"]) {
+      const denied = await approve(ordinary, artifact);
+      expect.soft(denied.code, `${artifact}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
+    }
+    expect.soft(answerRows(status)).toEqual([]);
+
+    const before = answerRows(status).length;
+    const source = await approve(ordinary, "src/retry.ts");
+    expect(source.code, source.err).toBe(0);
+    const code = await approve(`${ordinary}, which reads \`ctx.env\``, "src/retry.ts");
+    expect(code.code, code.err).toBe(0);
+    expect(answerRows(status)).toHaveLength(before + 2);
+  });
+
   it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
     const words = "Split is right";
     const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index fc397a8c7..47f2cd615 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -466,6 +466,24 @@ const GUARD_FILE = new RegExp(
 export const namesGuardFile = (...texts: unknown[]): boolean =>
   texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
 
+/**
+ * The guard files that `texts` name, each once and as written, without the sentence punctuation,
+ * line number or question heading's `:**` at its end where the name still reads as one without
+ * them. Empty only when `namesGuardFile` is false for every text: no `GUARD_FILE` match spans a
+ * character that splits the words here.
+ */
+export const guardFilesIn = (...texts: unknown[]): string[] => [
+  ...new Set(
+    texts
+      .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
+      .map((word) => {
+        const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
+        return namesGuardFile(bare) ? bare : word;
+      })
+      .filter((word) => namesGuardFile(word)),
+  ),
+];
+
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST =
@@ -1846,7 +1864,8 @@ export const decisionsCommand: CommandSpec = {
             OWNER_ONLY_PROTECTED_PATH.test(question) ||
             OWNER_ONLY_PROTECTED_PATH.test(chose) ||
             OWNER_ONLY_PROTECTED_PATH.test(reason) ||
-            (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))
+            // `./` makes the pattern read `x.key` or `options.env` as a file, not as code.
+            (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(`./${artifact}`))
           ) {
             ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
             ctx.log(
@@ -2536,11 +2555,14 @@ export const decisionsCommand: CommandSpec = {
                 "--words and --evidence apply only when answering Fix now on a Sensitive files item",
               );
             }
-            const guardFix = [...picked].some(([q, option]) => {
+            // The guard files each approved question names, kept on its row for the summary.
+            const guardFilesByQ = new Map<number, string[]>();
+            for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
-              return option !== "Stop" && namesGuardFile(it.title, it.text);
-            });
-            const guardProblem = guardFix ? mustBlockProblem(top) : null;
+              const files = option === "Stop" ? [] : guardFilesIn(it.title, it.text);
+              if (files.length > 0) guardFilesByQ.set(q, files);
+            }
+            const guardProblem = guardFilesByQ.size > 0 ? mustBlockProblem(top) : null;
             if (guardProblem !== null) {
               ctx.emit({ status: statusNow(), refused: [{ guard: guardProblem }] });
               ctx.log(`the owner decides this guard fix: ${guardProblem}`);
@@ -2549,6 +2571,7 @@ export const decisionsCommand: CommandSpec = {
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
+              const guardFiles = guardFilesByQ.get(q);
               const verifiedProof = verifiedProofs.get(q);
               if (verifiedProof !== undefined) {
                 answerRow(
@@ -2569,6 +2592,7 @@ export const decisionsCommand: CommandSpec = {
                     verified: true,
                     assumed: false,
                     proofRef: verifiedProof.proofId,
+                    ...(guardFiles === undefined ? {} : { guardFiles }),
                     ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                   },
                 );
@@ -2599,6 +2623,7 @@ export const decisionsCommand: CommandSpec = {
                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                     : {}),
                   ...(accepted ? { assumed: true } : {}),
+                  ...(guardFiles === undefined ? {} : { guardFiles }),
                   ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                 },
               );
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 991d5d52e..f541a6f01 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3365,7 +3365,7 @@ describe("buildSummary", () => {
       repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
       repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
       repo.write(plan, donePlan);
-      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z" });
+      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] });
       const { decText, statusText } = managerFix(guard, row);
       repo.write(DEC, decText);
       repo.write(status, `${statusText}\n`);
@@ -3495,7 +3495,7 @@ describe("buildSummary", () => {
       repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
       const { decText, statusText } = managerFix(
         guard,
-        managerRow(guard, { at: "2026-12-29T00:02:00Z" }),
+        managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] }),
       );
       repo.write(DEC, decText);
       const restarted = {
@@ -3621,7 +3621,10 @@ describe("buildSummary", () => {
       expect(recorded.verdict).toBe("FAIL");
 
       const title = `Task 4 [${guard}:3]`;
-      const asked = await nextSummary(title, applied(title, "fixes the retry"));
+      const asked = await nextSummary(title, {
+        ...applied(title, "fixes the retry"),
+        guardFiles: [guard],
+      });
       expect(asked.markdown).toContain("no must-block cases");
       expect(asked.verdict).toBe("FAIL");
 
@@ -3683,7 +3686,11 @@ describe("buildSummary", () => {
       repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
       const { statusText } = managerFix(
         guard,
-        managerRow(guard, { question: "Task 4", at: "2026-12-29T00:02:00Z" }),
+        managerRow(guard, {
+          question: "Task 4",
+          at: "2026-12-29T00:02:00Z",
+          guardFiles: [guard],
+        }),
       );
       repo.write(DEC, taskPause(`Fix \`${guard}\`, which misses a case.`));
       const restarted = {
@@ -3708,6 +3715,205 @@ describe("buildSummary", () => {
     }
   });
 
+  const LEXER_GUARD = ".bkit/core/hooks/shell-lex.js";
+  const RUN_STATUS = `${LOG}/status.jsonl`;
+  const statusLine = (r: object) => `${JSON.stringify(r)}\n`;
+
+  /** Runs `bkit` with `argv` in `root` and expects it to succeed. */
+  const bkitIn = async (root: string, argv: string[]) => {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand([...argv, "--json"], COMMANDS, {
+      cwd: root,
+      classicVerbs: new Set(),
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    expect(code, `${argv.join(" ")}: ${out.join("")}${err.join("")}`).toBe(0);
+  };
+
+  /** Writes a verify pause at `rel` with one question, and the row that counts it. */
+  const countedPause = (
+    repo: ReturnType<typeof guardRepo>,
+    rel: string,
+    title: string,
+    text: string,
+    at: string,
+  ) => {
+    repo.write(
+      rel,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "Verify attempt: 1",
+        "",
+        `**Q1 — ${title}:** ${text}`,
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: B) Fix now — step 1: fix required",
+        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    fs.appendFileSync(
+      path.join(repo.root, RUN_STATUS),
+      statusLine({ type: "decision-counts", workflow: "build", at, file: rel }),
+    );
+  };
+
+  /** What a summary says about the guard check. */
+  const guardOutcome = ({ verdict, markdown }: { verdict: string; markdown: string }) => ({
+    verdict,
+    guardLine: markdown.includes("Manager-approved guard fix"),
+    lostCase: markdown.includes("git stash clear"),
+  });
+
+  /**
+   * A managed build run in a new repo: the manager answers `Fix now` to the question `title` and
+   * `text` with `reason`, the fix drops a must-block case, and `workflows start` starts the build
+   * again. `roots` gets the repo, for the caller to remove.
+   */
+  const approveThenRestart = async (
+    roots: string[],
+    title: string,
+    text: string,
+    reason: string,
+  ) => {
+    const repo = guardRepo({
+      [LEXER_GUARD]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    roots.push(repo.root);
+    repo.commit({ [LEXER_GUARD]: "// guard, fixed\n" });
+    repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+    repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
+    repo.write(".git/bkit-outbox/manage/1/active", "412-export-csv\n");
+    repo.write(
+      RUN_STATUS,
+      statusLine({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-01-01T00:00:00Z",
+        decisionLayout: "rows",
+      }),
+    );
+    countedPause(repo, DEC, title, text, "2026-01-01T00:01:00Z");
+
+    await bkitIn(repo.root, [
+      "decisions",
+      "apply",
+      "--by=manager",
+      `--file=${path.join(repo.root, DEC)}`,
+      "--answer=Q1=B",
+      "--step=2",
+      "--ruled-out=A=2",
+      `--reason=${reason}`,
+      "--runner-up=Accept: the gap would ship",
+      "--overturns=none",
+    ]);
+    // A fixed time, so the answer is well over a second older than the restart.
+    const rows = fs
+      .readFileSync(path.join(repo.root, RUN_STATUS), "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+    const answers = rows.filter((r) => r.type === "decision-answer");
+    expect(answers).toHaveLength(1);
+    answers[0]!.at = "2026-01-01T00:02:00Z";
+    // The build-decision step that routes the answered pause.
+    const routed = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-decision",
+      status: "DONE",
+      attempt: 1,
+      at: "2026-01-01T00:03:00Z",
+      artifacts: [DEC],
+    };
+    repo.write(RUN_STATUS, [...rows, routed].map(statusLine).join(""));
+
+    repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
+    const sameRun = guardOutcome(await summaryOf(repo, "build"));
+
+    fs.appendFileSync(
+      path.join(repo.root, RUN_STATUS),
+      statusLine({ type: "workflow-done", workflow: "build", at: "2026-01-01T01:00:00Z" }),
+    );
+    await bkitIn(repo.root, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      "--fid=412-export-csv",
+      `--file=${path.join(repo.root, RUN_STATUS)}`,
+    ]);
+    expect(fs.existsSync(path.join(repo.root, DEC))).toBe(false);
+    expect(fs.existsSync(path.join(repo.root, LOG, "build-run-1", path.basename(DEC)))).toBe(true);
+    return { repo, sameRun, restarted: guardOutcome(await summaryOf(repo, "build")) };
+  };
+
+  it("a guard fix approved before a restart is still checked when workflows start moved its question away", async () => {
+    const inText = `Fix \`${LEXER_GUARD}\`, which misses a case.`;
+    const plain = "The retry has no cap.";
+    const why = "the gate misses a case";
+    const roots: string[] = [];
+    try {
+      const both = await approveThenRestart(roots, "Task 4", inText, `fix ${LEXER_GUARD}`);
+      const textOnly = await approveThenRestart(roots, "Task 4", inText, why);
+      const titled = await approveThenRestart(roots, `Task 4 [${LEXER_GUARD}:3]`, plain, why);
+      const reasonOnly = await approveThenRestart(
+        roots,
+        "Task 4",
+        plain,
+        `fixes the retry, leaves ${LEXER_GUARD} alone`,
+      );
+      const answered = await approveThenRestart(roots, "Task 4", inText, why);
+
+      // The owner answers a question of the new run: same title, same guard file.
+      const next = `${LOG}/build-decision-2-1.md`;
+      const asks = `Keep the change to \`${LEXER_GUARD}\`?`;
+      countedPause(answered.repo, next, "Task 4", asks, "2026-01-02T00:00:00Z");
+      await bkitIn(answered.repo.root, [
+        "decisions",
+        "apply",
+        "--by=owner",
+        `--file=${path.join(answered.repo.root, next)}`,
+        "--answer=Q1=A",
+      ]);
+      const owned = guardOutcome(await summaryOf(answered.repo, "build"));
+
+      const fail = { verdict: "FAIL", guardLine: true, lostCase: true };
+      const clear = {
+        verdict: expect.not.stringMatching(/^FAIL$/),
+        guardLine: false,
+        lostCase: false,
+      };
+      expect({
+        both: both.sameRun,
+        textOnly: textOnly.sameRun,
+        titled: titled.sameRun,
+        reasonOnly: reasonOnly.sameRun,
+        answered: answered.sameRun,
+      }).toEqual({ both: fail, textOnly: fail, titled: fail, reasonOnly: clear, answered: fail });
+      expect({
+        both: both.restarted,
+        textOnly: textOnly.restarted,
+        titled: titled.restarted,
+        reasonOnly: reasonOnly.restarted,
+        answered: answered.restarted,
+        owned,
+      }).toEqual({
+        both: fail,
+        textOnly: fail,
+        titled: fail,
+        reasonOnly: clear,
+        answered: fail,
+        owned: clear,
+      });
+    } finally {
+      for (const root of roots) fs.rmSync(root, { recursive: true, force: true });
+    }
+  });
+
   it("a guard fix that names the shell lexer gives FAIL when a case went", () => {
     const lexer = ".bkit/core/hooks/shell-lex.js";
     const repo = guardRepo({
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index df570ae18..f689f43a0 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -3,7 +3,7 @@
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
 
-import { mustBlockProblem, namesGuardFile } from "./decisions.js";
+import { guardFilesIn, mustBlockProblem, namesGuardFile } from "./decisions.js";
 import { coversList, type Plan, type Workstream } from "./plans.js";
 import { issueIdOf, type FidTracker } from "./fids.js";
 import {
@@ -568,13 +568,6 @@ function choiceLine(
   return `${base} ${state}${tail}`;
 }
 
-/** The guard files that `texts` name, each as written, without sentence punctuation or a line number. */
-const guardFilesIn = (...texts: unknown[]): string[] =>
-  texts
-    .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
-    .map((word) => word.replace(/(?::\d+|[.,:!?])+$/, ""))
-    .filter((word) => namesGuardFile(word));
-
 /**
  * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
  * covers. An owner answer covers it when it answers the same file and question number, or a
@@ -604,17 +597,19 @@ function earlierGuardFix(
   return answers.some((r, k) => {
     if (!outside.has(r) || r.by !== "manager") return false;
     if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? "")) return false;
-    const { item, place, title } = questionOf(r);
-    // A row with a place comes from `decisions apply`, which checks the question and not the reason.
-    const reason = place === undefined ? r.reason : undefined;
-    const texts = [r.question, r.chose, reason, r.artifact, item?.title, item?.text];
-    if (!namesGuardFile(...texts)) return false;
-    const approved = guardFilesIn(...texts);
+    const { place, title } = questionOf(r);
+    // A row with a place comes from `decisions apply`, which records the guard files its question
+    // names; the question's text moves away with its decision file.
+    const approved =
+      place === undefined
+        ? guardFilesIn(r.question, r.chose, r.reason, r.artifact)
+        : ((r.guardFiles as string[] | undefined) ?? []);
+    if (approved.length === 0) return false;
     return !answers.slice(k + 1).some((o) => {
       if (o.by !== "owner" || o.why === "rerun") return false;
       const owned = questionOf(o);
       if (place !== undefined && owned.place === place) return true;
-      if (title === undefined || owned.title !== title || approved.length === 0) return false;
+      if (title === undefined || owned.title !== title) return false;
       const asked = new Set(
         guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text),
       );
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 164a8aaa4..9a019d103 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -41,3 +41,6 @@
 {"schema":3,"ts":1798611313296,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":41,"lastConfirmed":1798611313296}
 {"schema":3,"ts":1798611441390,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":42,"lastConfirmed":1798611441390}
 {"schema":3,"ts":1798611853385,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":43,"lastConfirmed":1798611853385}
+{"schema":3,"ts":1798613580795,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":1}
+{"schema":3,"ts":1798613714093,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":44,"lastConfirmed":1798613714093}
+{"schema":3,"ts":1798613786693,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":45,"lastConfirmed":1798613786693}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 1d4cc8001..5daacd9df 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -468,6 +468,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
   - Option lines are outside the hash, so it does not cover a reworded option effect.
 - A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record` holds `runnerUp` (`{option}: {why it lost}`), `overturns` (`none`) and, when options were ruled out, `ruledOut` (`[{option, step}]`).
+- A `by: manager` answer written by `bkit decisions apply` with an option other than `Stop` holds `guardFiles` (`[string]`), the guard files that the question's title and text name, when they name any.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...` in a build, `bkit decisions record --by=manager --words=... --evidence=...` in a debug run), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/version b/.bkit/version
index 3129b2721..4bda4b3d8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "9a14a8c18d9fbd74b09a6df2aa2518cd5d178016bf9b2a9caeca9947b61fe2e9",
+    ".bkit/jsonl.md": "5c88dc92f8575e2261a6a98eecd15a977ba126d1a949626b47a49176e6262ebf",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "37764881b15891d290cc1ec03d7ca7e734f91c8d04299190cf7cd0161f4e02fb",
+    ".bkit/workflows.md": "1ce41f2440c83d2fbfdeb76c079a09e229d4ab2d4f2f695198c00748d0e8e546",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index c9e3c8e5b..7eee3e2c6 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -315,7 +315,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index fbac4203f..0c42edb9c 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -309,6 +309,21 @@ const GUARD_FILE = new RegExp([
 ].join("|"));
 /** Whether one of `texts` names a guard file. */
 export const namesGuardFile = (...texts) => texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
+/**
+ * The guard files that `texts` name, each once and as written, without the sentence punctuation,
+ * line number or question heading's `:**` at its end where the name still reads as one without
+ * them. Empty only when `namesGuardFile` is false for every text: no `GUARD_FILE` match spans a
+ * character that splits the words here.
+ */
+export const guardFilesIn = (...texts) => [
+    ...new Set(texts
+        .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
+        .map((word) => {
+        const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
+        return namesGuardFile(bare) ? bare : word;
+    })
+        .filter((word) => namesGuardFile(word))),
+];
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST = /^\.bkit\/core\/engine\/(?:audits\/hooks\/(?:guardrails|gateguard)-[^/]*|install\/shell-permissions)\.test\.ts$/;
@@ -1471,7 +1486,8 @@ export const decisionsCommand = {
                     if (OWNER_ONLY_PROTECTED_PATH.test(question) ||
                         OWNER_ONLY_PROTECTED_PATH.test(chose) ||
                         OWNER_ONLY_PROTECTED_PATH.test(reason) ||
-                        (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))) {
+                        // `./` makes the pattern read `x.key` or `options.env` as a file, not as code.
+                        (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(`./${artifact}`))) {
                         ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
                         ctx.log("only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, or host permission and hook registration files (workflow:debug.sensitive-file)");
                         return EXIT_OWNER_ONLY;
@@ -2039,11 +2055,15 @@ export const decisionsCommand = {
                             ![...picked].some(([q, option]) => whoByQ.get(q)?.point === "workflow:build.sensitive-file" && option === "Fix now")) {
                             throw new CommandError(EXIT.USAGE, "--words and --evidence apply only when answering Fix now on a Sensitive files item");
                         }
-                        const guardFix = [...picked].some(([q, option]) => {
+                        // The guard files each approved question names, kept on its row for the summary.
+                        const guardFilesByQ = new Map();
+                        for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
-                            return option !== "Stop" && namesGuardFile(it.title, it.text);
-                        });
-                        const guardProblem = guardFix ? mustBlockProblem(top) : null;
+                            const files = option === "Stop" ? [] : guardFilesIn(it.title, it.text);
+                            if (files.length > 0)
+                                guardFilesByQ.set(q, files);
+                        }
+                        const guardProblem = guardFilesByQ.size > 0 ? mustBlockProblem(top) : null;
                         if (guardProblem !== null) {
                             ctx.emit({ status: statusNow(), refused: [{ guard: guardProblem }] });
                             ctx.log(`the owner decides this guard fix: ${guardProblem}`);
@@ -2052,6 +2072,7 @@ export const decisionsCommand = {
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
+                            const guardFiles = guardFilesByQ.get(q);
                             const verifiedProof = verifiedProofs.get(q);
                             if (verifiedProof !== undefined) {
                                 answerRow(file, ctx.cwd, q, `Accept (verified) \u2014 ${reason} (manager, ${runtime}, ${today()})`, "manager", {
@@ -2066,6 +2087,7 @@ export const decisionsCommand = {
                                     verified: true,
                                     assumed: false,
                                     proofRef: verifiedProof.proofId,
+                                    ...(guardFiles === undefined ? {} : { guardFiles }),
                                     ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                                 });
                                 continue;
@@ -2088,6 +2110,7 @@ export const decisionsCommand = {
                                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                                     : {}),
                                 ...(accepted ? { assumed: true } : {}),
+                                ...(guardFiles === undefined ? {} : { guardFiles }),
                                 ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                             });
                         }
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index b57613bfc..692b2fc09 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -2,7 +2,7 @@
 // verdict, reasons and the recommended next command, from the run's status rows,
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
-import { mustBlockProblem, namesGuardFile } from "./decisions.js";
+import { guardFilesIn, mustBlockProblem, namesGuardFile } from "./decisions.js";
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
@@ -422,11 +422,6 @@ function choiceLine(row, workflow, read, planReview) {
             : "Not confirmed: ship reports it and defers it.";
     return `${base} ${state}${tail}`;
 }
-/** The guard files that `texts` name, each as written, without sentence punctuation or a line number. */
-const guardFilesIn = (...texts) => texts
-    .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
-    .map((word) => word.replace(/(?::\d+|[.,:!?])+$/, ""))
-    .filter((word) => namesGuardFile(word));
 /**
  * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
  * covers. An owner answer covers it when it answers the same file and question number, or a
@@ -453,20 +448,21 @@ function earlierGuardFix(earlier, current, read) {
             return false;
         if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? ""))
             return false;
-        const { item, place, title } = questionOf(r);
-        // A row with a place comes from `decisions apply`, which checks the question and not the reason.
-        const reason = place === undefined ? r.reason : undefined;
-        const texts = [r.question, r.chose, reason, r.artifact, item?.title, item?.text];
-        if (!namesGuardFile(...texts))
+        const { place, title } = questionOf(r);
+        // A row with a place comes from `decisions apply`, which records the guard files its question
+        // names; the question's text moves away with its decision file.
+        const approved = place === undefined
+            ? guardFilesIn(r.question, r.chose, r.reason, r.artifact)
+            : (r.guardFiles ?? []);
+        if (approved.length === 0)
             return false;
-        const approved = guardFilesIn(...texts);
         return !answers.slice(k + 1).some((o) => {
             if (o.by !== "owner" || o.why === "rerun")
                 return false;
             const owned = questionOf(o);
             if (place !== undefined && owned.place === place)
                 return true;
-            if (title === undefined || owned.title !== title || approved.length === 0)
+            if (title === undefined || owned.title !== title)
                 return false;
             const asked = new Set(guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text));
             return approved.every((file) => asked.has(file));
diff --git a/docs/data-schema.md b/docs/data-schema.md
index a9756fdd1..95d15bdfa 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -42,6 +42,7 @@ flowchart LR
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
 | Status `decision-answer` `step`, `goal`, `words`, `evidence`, `why`, `verified`, `proofRef` | Optional number, optional strings, optional boolean | No | The `Decision order` step that picked the answer, the goal when one decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), `words` (the owner's exact words) with `evidence` (the decision link or key) when a manager approves a protected-file edit that carries out an earlier owner decision, and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `verified: true` and `proofRef` (`proofId`) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`). `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
 | Status `decision-answer` `runnerUp`, `ruledOut`, `overturns` | Optional string, optional array of `{option, step}`, optional string | No | On `by: manager` rows: the second-best option and why it lost, the options ruled out by a rule, security or a checked fact, and the recorded decision or owner's answer the choice overturns (`none`). Rows written earlier omit them. |
+| Status `decision-answer` `guardFiles` | Optional string array | No | On `by: manager` rows of `bkit decisions apply`, when the option is not `Stop`: the guard files that the question's title and text name. Absent when they name none. The summary compares the must-block cases again for an earlier run's row that holds it. |
 | Status `decision-answer` `questionHash` | Optional string (SHA-256 hex) | No | On rows for `Q1` of a plan review: the hash of the question from its `**Q1` heading to just before its first option or meta line at column 0, with line endings as `\n`, trailing spaces cut from each line and blank lines cut from the end. An `Accept` with another hash reads as unanswered. A missing value counts an `Accept` only when the question has no `Sensitive-file changes:` label; a `Stop` or another rejection counts either way. |
 | Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner, worker or manager answers for `Question: PLAN_REVIEW` pauses; the manager may answer it only where `.bkit/workflows.md` § Managed-run ask-point authority puts the point in Group 2. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
