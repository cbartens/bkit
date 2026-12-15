diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 1d80e3316..d7be83aff 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -3139,4 +3139,251 @@ describe("bkit challenge merge — shared findings integration", () => {
     expect(ids).toContain("C1-1");
     expect(ids).not.toContain("C2-1");
   });
+
+  it("resolveAcceptedFindings ignores assumed accepts rejected by the owner", () => {
+    const keyRejected = findingKey("src/auth.ts:10", "HIGH", "Rejected assumed finding");
+    const keyKept = findingKey("src/ok.ts:20", "MEDIUM", "Accepted finding");
+    const challengeDec = `${LOG}/build-decision-1-1.md`;
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        round: 1,
+        attempt: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: keyRejected,
+            severity: "HIGH",
+            location: "src/auth.ts:10",
+            title: "Rejected assumed finding",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: keyKept,
+            severity: "MEDIUM",
+            location: "src/ok.ts:20",
+            title: "Accepted finding",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        file: challengeDec,
+        pause: "CHALLENGE",
+        items: 3,
+      },
+      {
+        type: "decision-answer",
+        workflow: "ship",
+        at: "2026-10-01T00:03:00Z",
+        file: challengeDec,
+        q: 1,
+        answer: "Accept (assumed) — minor (ask:false, LOCAL, 2026-10-01)",
+        by: "owner",
+        assumed: true,
+        rejected: true,
+      },
+      {
+        type: "decision-answer",
+        workflow: "ship",
+        at: "2026-10-01T00:03:01Z",
+        file: challengeDec,
+        q: 2,
+        answer: "Accept (assumed) — minor (ask:false, LOCAL, 2026-10-01)",
+        by: "owner",
+        assumed: true,
+        rejected: true,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:03:02Z",
+        file: challengeDec,
+        q: 3,
+        answer: "Accept — owner confirmed",
+        by: "owner",
+      },
+    ];
+    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+
+    write(
+      challengeDec,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-10-01T00:00:00Z",
+        "Attempt: 1",
+        "",
+        "**Q1 — Task 3 C1-1 [src/auth.ts:10]:** Rejected assumed accept by id.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q2 — Legacy security finding [src/sec.ts:30]:** Rejected assumed accept by location.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q3 — Task 4 C1-2 [src/ok.ts:20]:** Non-rejected accept stays accepted.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+
+    const accepted = resolveAcceptedFindings({
+      decisionFiles: [challengeDec],
+      read: readIf,
+      cwd,
+      rows,
+      workflow: "build",
+    });
+
+    expect(accepted.keys.has(keyRejected)).toBe(false);
+    expect(accepted.locations.has("src/sec.ts:30")).toBe(false);
+    expect(accepted.keys.has(keyKept)).toBe(true);
+  });
+
+  it("challenge merge settles a stale same-round rejected check when superseded by a fresh HEAD check", async () => {
+    write(PLAN, plan(2));
+    write("src/stale-same.ts", "export const v = 1;\n");
+    write("src/stale-confirm.ts", "export const c = 1;\n");
+    const git = (gitArgs: string[]) =>
+      spawnSync("git", gitArgs, {
+        cwd,
+        encoding: "utf-8",
+        env: {
+          ...process.env,
+          GIT_AUTHOR_NAME: "Test",
+          GIT_AUTHOR_EMAIL: "test@example.com",
+          GIT_COMMITTER_NAME: "Test",
+          GIT_COMMITTER_EMAIL: "test@example.com",
+        },
+      });
+    git(["init"]);
+    git(["add", "src/stale-same.ts", "src/stale-confirm.ts"]);
+    git(["commit", "-m", "initial"]);
+    const sha1 = git(["rev-parse", "HEAD"]).stdout.trim();
+
+    // Edit both evidence files and commit HEAD so sha1 checks are stale.
+    write("src/stale-same.ts", "export const v = 2;\n");
+    write("src/stale-confirm.ts", "export const c = 2;\n");
+    git(["add", "src/stale-same.ts", "src/stale-confirm.ts"]);
+    git(["commit", "-m", "edit both"]);
+    const sha2 = git(["rev-parse", "HEAD"]).stdout.trim();
+
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/stale-same.ts:1",
+          title: "Same-round re-rejected bug",
+          confidence: "possible",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/stale-confirm.ts:1",
+          title: "Same-round confirmed bug",
+          confidence: "possible",
+        },
+      ),
+    );
+    const key1 = "src/stale-same.ts:1|HIGH|Same-round re-rejected bug";
+    const key2 = "src/stale-confirm.ts:1|HIGH|Same-round confirmed bug";
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      // Stale round-2 rejected rows at sha1.
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        id: "C2-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "stale rejection 1",
+        evidence: { run: "pnpm test", files: ["src/stale-same.ts"] },
+        sha: sha1,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:01:01Z",
+        id: "C2-2",
+        key: key2,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "stale rejection 2",
+        evidence: { run: "pnpm test", files: ["src/stale-confirm.ts"] },
+        sha: sha1,
+      },
+      // Fresh superseding round-2 rows at sha2 (HEAD).
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C2-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "still disproved at HEAD",
+        evidence: { run: "pnpm test", files: ["src/stale-same.ts"] },
+        sha: sha2,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:01Z",
+        id: "C2-2",
+        key: key2,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced at HEAD",
+        evidence: { run: "pnpm test", files: ["src/stale-confirm.ts"] },
+        sha: sha2,
+      },
+    ]);
+
+    const res = await merge(...args([R1], 2));
+    expect(res.code, res.err).toBe(0);
+    expect(res.json).toMatchObject({
+      route: "fix",
+      needsValidation: 0,
+      rejected: 1,
+      widened: 0,
+      appended: 1,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 0f36df33a..facaca9be 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -217,7 +217,7 @@ export function resolveAcceptedFindings(opts: {
       (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
     const items = decisionItems(opts.read, file);
     for (const item of items) {
-      if (!/^Accept\b/.test(item.decision ?? "")) continue;
+      if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;
       const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
       if (ids.length > 0) {
         const lookup = attemptMap ?? byId;
@@ -253,7 +253,7 @@ export function acceptedLocations(logDir: string, cwd: string): Set<string> {
       return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
     }, file);
     for (const item of items) {
-      if (!/^Accept\b/.test(item.decision ?? "")) continue;
+      if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;
       // `path:line`, the path with or without an extension (`src/a.ts:10`, `Makefile:12`).
       for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
         const loc = normalizeLocation(m[0], cwd);
@@ -889,23 +889,26 @@ export const challengeCommand: CommandSpec = {
         let staleIds: Set<string> | undefined;
         let widened = 0;
         if (roundN >= 2 && allChecks.length > 0) {
-          const currentRoundChecks = allChecks.filter((c) => c.round === roundN);
-          const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+          const latestCurrentById = new Map<string, (typeof allChecks)[number]>();
+          const latestPriorByKey = new Map<string, (typeof allChecks)[number]>();
+          for (const c of allChecks) {
+            if (c.round === roundN) latestCurrentById.set(c.id, c);
+            else if (c.round < roundN) latestPriorByKey.set(c.key, c);
+          }
+          const latestCurrentChecks = [...latestCurrentById.values()];
+          const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
           const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, ctx.log);
           const freshCurrentIds = new Set<string>();
           const freshCurrentKeys = new Set<string>();
-          for (const c of currentRoundChecks) {
+          for (const c of latestCurrentChecks) {
             if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
               freshCurrentIds.add(c.id);
               freshCurrentKeys.add(c.key);
             }
           }
-          const unsupersededPriorRejectedChecks = allChecks.filter(
+          const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter(
             (c) =>
-              c.round < roundN &&
-              c.result === "rejected" &&
-              !freshCurrentIds.has(c.id) &&
-              !freshCurrentKeys.has(c.key),
+              c.result === "rejected" && !freshCurrentIds.has(c.id) && !freshCurrentKeys.has(c.key),
           );
           const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, ctx.log);
           staleIds = new Set([...currentStale.staleIds, ...priorStale.staleIds]);
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 91f2ed918..7d0f87562 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -1976,4 +1976,49 @@ describe("continuedByOwner — build.challenge UNSETTLED", () => {
       ),
     ).toBe(false);
   });
+
+  it("continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED", () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-quoted-unsettled-"));
+    dirs.push(dir);
+    fs.writeFileSync(
+      path.join(dir, "build-decision-1-1.md"),
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — Verify loop:** Should we run verify again? The log mentions:",
+        "Question: UNSETTLED",
+        "A) Try again — run verify again",
+        "B) Decide — settle the items below",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    const statusFile = path.join(dir, "status.jsonl");
+    const rows = [
+      started("build", "2026-10-01T00:00:00Z"),
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        file: "build-decision-1-1.md",
+        questions: 1,
+        loop: { title: "Verify loop", attempt: 2, max: 2 },
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        file: "build-decision-1-1.md",
+        q: 1,
+        by: "owner",
+        answer: "Try again — run verify again",
+      },
+    ];
+    fs.writeFileSync(statusFile, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");
+
+    expect(continuedByOwner(statusFile, "build", "build.challenge")).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index cbc810485..dc5da92d1 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -33,8 +33,13 @@ import {
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
-import { parseDecisionItems } from "./open-decision.js";
-import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
+import {
+  checkoutOf,
+  decisionHeader,
+  parseDecisionItems,
+  SOURCE_PATHS,
+  supersededDecisionNumber,
+} from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import {
   CommandError,
@@ -307,7 +312,12 @@ function lastIndex<T>(items: readonly T[], test: (item: T) => boolean): number {
  * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
  * `owner-pause` row. An automatic `Stop` row does not count.
  */
-export function continuedByOwner(file: string, workflow: string, point: AskPoint): boolean {
+export function continuedByOwner(
+  file: string,
+  workflow: string,
+  point: AskPoint,
+  pauseFile?: string,
+): boolean {
   const rows = readStatusRows(file);
   let start = -1;
   rows.forEach((r, i) => {
@@ -349,6 +359,7 @@ export function continuedByOwner(file: string, workflow: string, point: AskPoint
     }
   }
   if (point === "build.challenge") {
+    const targetPause = pauseFile !== undefined ? path.basename(pauseFile) : undefined;
     const lastGrant = lastIndex(
       run,
       (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
@@ -356,11 +367,13 @@ export function continuedByOwner(file: string, workflow: string, point: AskPoint
     const afterGrant = run.slice(lastGrant + 1);
     const relIdx = lastIndex(afterGrant, (r) => {
       if (r.type !== "decision-counts" || r.workflow !== workflow) return false;
+      if (r.loop !== undefined) return false;
       if (typeof r.file !== "string") return false;
+      if (targetPause !== undefined && path.basename(r.file) !== targetPause) return false;
       const abs = path.join(path.dirname(file), path.basename(r.file));
       if (!fs.existsSync(abs)) return false;
       const text = fs.readFileSync(abs, "utf-8");
-      if (!/^Question:[ \t]*UNSETTLED\b/m.test(text)) return false;
+      if (decisionHeader(text).Question?.trim() !== "UNSETTLED") return false;
       const qCount =
         r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
       return Number.isInteger(qCount) && qCount >= 1;
@@ -370,10 +383,12 @@ export function continuedByOwner(file: string, workflow: string, point: AskPoint
     const countsRow = run[unsettledIdx]!;
     const pause = path.basename(String(countsRow.file));
     const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
-    const total =
-      countsRow.questions !== undefined
-        ? Number(countsRow.questions)
-        : parseDecisionItems(pauseText).length;
+    const parsedItems = parseDecisionItems(pauseText);
+    const questionNumbers =
+      parsedItems.length > 0
+        ? parsedItems.map((item) => item.n)
+        : Array.from({ length: Number(countsRow.questions) }, (_, idx) => idx + 1);
+    if (questionNumbers.length === 0) return false;
     const latestByQ = new Map<number, { by: string; answer: string }>();
     for (const r of run.slice(unsettledIdx + 1)) {
       if (
@@ -384,7 +399,7 @@ export function continuedByOwner(file: string, workflow: string, point: AskPoint
         latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
       }
     }
-    for (let q = 1; q <= total; q++) {
+    for (const q of questionNumbers) {
       const ans = latestByQ.get(q);
       if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer)) return false;
     }
@@ -705,6 +720,7 @@ export function grantLoopAllowance(o: {
   value: number;
   group?: number;
   allRuns?: boolean;
+  pauseFile?: string;
 }): { granted: boolean; reason: string | null; max: number; grants: number } {
   const limit = limitOf({
     cwd: o.cwd,
@@ -714,7 +730,7 @@ export function grantLoopAllowance(o: {
     allRuns: o.allRuns === true,
   });
   const grants = Number(limit.out.grants);
-  const owned = !headlessRun(o.cwd) && continuedByOwner(o.file, o.workflow, o.point);
+  const owned = !headlessRun(o.cwd) && continuedByOwner(o.file, o.workflow, o.point, o.pauseFile);
   if (!limit.ask && !owned) return { granted: false, reason: "ask-off", max: limit.max, grants };
   if (o.value < limit.max) return { granted: false, reason: "below-limit", max: limit.max, grants };
   fs.appendFileSync(
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index afb52d58f..c9266af3c 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5872,4 +5872,51 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
     });
     expect(readAllowances(status)).toHaveLength(1);
   });
+
+  it("decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner", async () => {
+    const {
+      root,
+      status,
+      file: ownerPause,
+    } = setupChallengePause({
+      question: "UNSETTLED",
+      from: "summary",
+      items: unsettledItems,
+      answers: [],
+    });
+    // First pause in status.jsonl has full owner Try again approval (satisfies continuedByOwner).
+    await countAndAnswer(root, status, ownerPause, [
+      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
+    ]);
+
+    // Second UNSETTLED pause is answered by headless (not owner).
+    const routedPause = path.join(path.dirname(ownerPause), "build-decision-1-2.md");
+    fs.writeFileSync(
+      routedPause,
+      [
+        "Question: UNSETTLED",
+        "From: summary",
+        "",
+        ...unsettledItems.flatMap((item, idx) => [
+          `**Q${idx + 1} — ${item.title}:** ${item.body}`,
+          ...item.options,
+          "Default if unanswered: the run waits for you",
+          "",
+        ]),
+      ].join("\n"),
+    );
+    await countAndAnswer(root, status, routedPause, [
+      { q: 1, by: "headless", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "headless", answer: "Try again — grant more challenge rounds" },
+    ]);
+
+    const r = await run(["decisions", "route", `--file=${routedPause}`], root);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "stop",
+      granted: false,
+    });
+    expect(readAllowances(status)).toHaveLength(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 848a57cde..ad89ea157 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1531,6 +1531,7 @@ export const decisionsCommand: CommandSpec = {
               workflow: "build",
               point: "build.challenge",
               value: challengeValue,
+              pauseFile: file,
             }).granted;
             challengeMax = computeChallengeMax();
             const refreshed = resumePoint(readRuns(statusFile), "build", challengeMax);
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index b96cba230..cf737a0b9 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1324,4 +1324,110 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
       confidenceMarked: true,
     });
   });
+
+  it("normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths", () => {
+    const { dir, env } = initGitRepo();
+    const runGit = (cwd: string, ...args: string[]) => {
+      const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
+      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
+      return res.stdout.trim();
+    };
+
+    // 1. External linked worktree: normalizeEvidenceFile & checkStaleEvidence must anchor to the worktree root.
+    const wtParent = makeTempDir("bkit-review-findings-ext-wt-");
+    const extWt = path.join(wtParent, "wt-ext");
+    runGit(dir, "worktree", "add", "-q", "-b", "feat/ext-wt", extWt);
+    const extWtReal = fs.realpathSync(extWt);
+    const extSha = runGit(extWtReal, "rev-parse", "HEAD");
+
+    expect(normalizeEvidenceFile("src/a.ts", extWtReal)).toBe("src/a.ts");
+    fs.writeFileSync(path.join(extWtReal, "src/a.ts"), "export const a = 42;\n");
+    const extStale = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-1",
+          key: findingKey("src/a.ts:1", "HIGH", "Worktree finding"),
+          result: "rejected",
+          sha: extSha,
+          evidence: { run: "", files: ["src/a.ts"] },
+        }),
+      ],
+      extWtReal,
+    );
+    expect(extStale.diffFailed).toBe(false);
+    expect(extStale.staleIds.has("C1-1")).toBe(true);
+    expect(extStale.staleFiles).toEqual(["src/a.ts"]);
+
+    // 2. Nested .worktrees/ linked worktree: path escaping into main checkout must be rejected.
+    const nestedWt = path.join(dir, ".worktrees", "wt-nested");
+    runGit(dir, "worktree", "add", "-q", "-b", "feat/nested-wt", nestedWt);
+    const nestedWtReal = fs.realpathSync(nestedWt);
+    expect(normalizeEvidenceFile("../../src/a.ts", nestedWtReal)).toBe("");
+
+    // 3. Subdirectory: returns checkout-root-relative path and detects edits via checkStaleEvidence.
+    const subDir = path.join(dir, "packages", "app");
+    fs.mkdirSync(path.join(subDir, "src"), { recursive: true });
+    fs.writeFileSync(path.join(subDir, "src/sub.ts"), "export const sub = 1;\n");
+    runGit(dir, "add", "packages/app/src/sub.ts");
+    runGit(dir, "commit", "-q", "-m", "add sub");
+    const subSha = runGit(dir, "rev-parse", "HEAD");
+
+    expect(normalizeEvidenceFile("src/sub.ts", subDir)).toBe("packages/app/src/sub.ts");
+    fs.writeFileSync(path.join(subDir, "src/sub.ts"), "export const sub = 2;\n");
+    const subStale = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-2",
+          key: findingKey("packages/app/src/sub.ts:1", "HIGH", "Subdir finding"),
+          result: "rejected",
+          sha: subSha,
+          evidence: { run: "", files: ["packages/app/src/sub.ts"] },
+        }),
+      ],
+      subDir,
+    );
+    expect(subStale.diffFailed).toBe(false);
+    expect(subStale.staleIds.has("C1-2")).toBe(true);
+    expect(subStale.staleFiles).toEqual(["packages/app/src/sub.ts"]);
+
+    // 4. Windows drive-letter paths must be rejected (empty string).
+    expect(normalizeEvidenceFile("C:\\Users\\secret\\a.ts", dir)).toBe("");
+    expect(normalizeEvidenceFile("C:/Users/secret/a.ts", dir)).toBe("");
+    expect(normalizeEvidenceFile("d:foo/bar.ts")).toBe("");
+  });
+
+  it("normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits", () => {
+    const { dir, env } = initGitRepo();
+    const runGit = (cwd: string, ...args: string[]) => {
+      const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
+      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
+      return res.stdout.trim();
+    };
+
+    const subDir = path.join(dir, "packages", "app");
+    fs.mkdirSync(path.join(subDir, "src"), { recursive: true });
+    fs.writeFileSync(path.join(subDir, "src/a.ts"), "export const appA = 1;\n");
+    runGit(dir, "add", "packages/app/src/a.ts");
+    runGit(dir, "commit", "-q", "-m", "add packages/app/src/a.ts");
+    const sha = runGit(dir, "rev-parse", "HEAD");
+
+    expect(normalizeEvidenceFile("src/a.ts", subDir)).toBe("packages/app/src/a.ts");
+
+    fs.writeFileSync(path.join(subDir, "src/a.ts"), "export const appA = 2;\n");
+    const stale = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-1",
+          key: findingKey("packages/app/src/a.ts:1", "HIGH", "Subdir app finding"),
+          result: "rejected",
+          sha,
+          evidence: { run: "", files: ["packages/app/src/a.ts"] },
+        }),
+      ],
+      subDir,
+    );
+    expect(stale.diffFailed).toBe(false);
+    expect(stale.staleIds.has("C1-1")).toBe(true);
+    expect(stale.staleFiles).toEqual(["packages/app/src/a.ts"]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index 40018a0b4..66b2b8098 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import type { StatusRow } from "../../ledgers/status.js";
-import { CommandError, repoRoot } from "../lib.js";
+import { CommandError, git } from "../lib.js";
 import {
   ANY_SPAN,
   nextFence,
@@ -117,6 +117,12 @@ export const severityPairKey = (location: string, title: string): string =>
 export const fileOfLocation = (location: string): string => location.replace(/:\d+$/, "");
 
 const URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]+:/;
+const DRIVE_PREFIX = /^[a-zA-Z]:/;
+
+/** Active worktree checkout root for `cwd`, falling back to `cwd` outside a git repo. */
+export function checkoutRoot(cwd: string): string {
+  return git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+}
 
 function realPathOrNearest(target: string): string {
   const abs = path.resolve(target);
@@ -139,22 +145,17 @@ function realPathOrNearest(target: string): string {
   }
 }
 
-/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce repo containment when `cwd` is given. */
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce active worktree containment when `cwd` is given. */
 export function normalizeEvidenceFile(raw: string, cwd?: string): string {
   let p = raw
     .trim()
     .replace(/^`+|`+$/g, "")
     .trim();
-  if (p === "" || URI_SCHEME.test(p)) return "";
+  if (p === "" || URI_SCHEME.test(p) || DRIVE_PREFIX.test(p)) return "";
   p = p.replace(/:\d+(?:-\d+|:\d+)?$/, "").replace(/\\/g, "/");
   if (p === "" || p === "." || p === "./") return "";
   if (cwd) {
-    let rootBase = cwd;
-    try {
-      rootBase = repoRoot(cwd);
-    } catch {
-      rootBase = cwd;
-    }
+    const rootBase = checkoutRoot(cwd);
     const realRoot = realPathOrNearest(rootBase);
     const realCwd = realPathOrNearest(cwd);
     const candidate = path.isAbsolute(p) ? p : path.resolve(realCwd, p);
@@ -169,18 +170,7 @@ export function normalizeEvidenceFile(raw: string, cwd?: string): string {
     ) {
       return "";
     }
-    const relCwd = path.relative(realCwd, realTarget).split(path.sep).join("/");
-    if (
-      relCwd !== "" &&
-      relCwd !== "." &&
-      relCwd !== ".." &&
-      !relCwd.startsWith("../") &&
-      !path.isAbsolute(relCwd)
-    ) {
-      p = relCwd;
-    } else {
-      p = relRoot;
-    }
+    p = relRoot;
   }
   const norm = path.posix.normalize(p).replace(/^\.\//, "");
   return norm === "." || norm === "" ? "" : norm;
@@ -715,12 +705,14 @@ export function checkStaleEvidence(
   let diffFailed = false;
   if (checks.length === 0) return { staleIds, staleFiles: [], diffFailed };
 
+  const root = checkoutRoot(cwd);
+
   const allEvidenceFiles = (): string[] => {
     const out = new Set<string>();
     for (const c of checks) {
       const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
       for (const raw of evFiles) {
-        const norm = normalizeEvidenceFile(raw, cwd);
+        const norm = normalizeEvidenceFile(raw, root);
         if (norm) out.add(norm);
       }
     }
@@ -747,7 +739,7 @@ export function checkStaleEvidence(
       "git",
       ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"],
       {
-        cwd,
+        cwd: root,
         encoding: "utf-8",
       },
     );
@@ -764,7 +756,7 @@ export function checkStaleEvidence(
         .split(/\r?\n/)
         .map((l) => l.trim())
         .filter(Boolean)
-        .map((f) => normalizeEvidenceFile(f, cwd))
+        .map((f) => normalizeEvidenceFile(f, root))
         .filter(Boolean),
     );
     changedBySha.set(sha, files);
@@ -775,7 +767,7 @@ export function checkStaleEvidence(
     if (!changed) continue;
     const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
     for (const raw of evFiles) {
-      const norm = normalizeEvidenceFile(raw, cwd);
+      const norm = normalizeEvidenceFile(raw, root);
       if (norm && changed.has(norm)) {
         staleIds.add(c.id);
         staleFilesSet.add(norm);
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index 4ee00d2bd..e7f448a95 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -1483,4 +1483,425 @@ describe("bkit review unit", () => {
     expect(res.json?.findings).toEqual([]);
     expect(res.json?.unsettledHigh).toEqual([]);
   });
+
+  it("review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const gitEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const git = (...args: string[]) => {
+      const r = spawnSync("git", args, { cwd: dir, env: gitEnv, encoding: "utf-8" });
+      expect(r.status, `git ${args.join(" ")} failed: ${r.stderr}`).toBe(0);
+      return r.stdout.trim();
+    };
+
+    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 1;\n");
+    git("add", "src/b.ts");
+    git("commit", "-q", "-m", "add b");
+    const oldSha = git("rev-parse", "HEAD");
+
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Stale rejected finding turned confirmed");
+    const key2 = findingKey("src/b.ts:1", "HIGH", "Stale rejected finding re-rejected");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:10:00Z",
+        round: 2,
+        attempt: 2,
+        parentSha: oldSha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C2-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Stale rejected finding turned confirmed",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C2-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/b.ts:1",
+            title: "Stale rejected finding re-rejected",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:11:00Z",
+        id: "C2-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "disproved at oldSha",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha: oldSha,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:11:30Z",
+        id: "C2-2",
+        key: key2,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "disproved at oldSha",
+        evidence: { run: "pnpm test", files: ["src/b.ts"] },
+        sha: oldSha,
+      },
+    ]);
+
+    // Modify both evidence files and commit so both round-2 rejected checks become stale.
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
+    git("add", "src/a.ts", "src/b.ts");
+    git("commit", "-q", "-m", "edit evidence files");
+    const newSha = git("rev-parse", "HEAD");
+    expect(newSha).not.toBe(oldSha);
+
+    // Re-checking stale C2-1 as confirmed must supersede instead of throwing EXIT_CONFLICT.
+    const confirmed = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C2-1",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=reproduced after edit",
+        "--run=pnpm test",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(confirmed.code, confirmed.err).toBe(0);
+    expect(confirmed.json?.replayed).toBe(false);
+    expect((confirmed.json?.row as Record<string, unknown>)?.result).toBe("confirmed");
+    expect((confirmed.json?.row as Record<string, unknown>)?.sha).toBe(newSha);
+
+    // Re-checking stale C2-2 with identical rejected args must write a fresh row at newSha instead of replaying oldSha.
+    const reRejected = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C2-2",
+        `--key=${key2}`,
+        "--result=rejected",
+        "--basis=ran",
+        "--why=disproved at oldSha",
+        "--run=pnpm test",
+        "--evidence-file=src/b.ts",
+      ],
+      dir,
+    );
+    expect(reRejected.code, reRejected.err).toBe(0);
+    expect(reRejected.json?.replayed).toBe(false);
+    expect((reRejected.json?.row as Record<string, unknown>)?.result).toBe("rejected");
+    expect((reRejected.json?.row as Record<string, unknown>)?.sha).toBe(newSha);
+
+    // Non-stale checks must still enforce EXIT_CONFLICT and replay.
+    const conflict = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C2-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=ran",
+        "--why=cannot override fresh confirmed check",
+        "--run=pnpm test",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(conflict.code, conflict.err).toBe(EXIT_CONFLICT);
+
+    const replay = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C2-2",
+        `--key=${key2}`,
+        "--result=rejected",
+        "--basis=ran",
+        "--why=disproved at oldSha",
+        "--run=pnpm test",
+        "--evidence-file=src/b.ts",
+      ],
+      dir,
+    );
+    expect(replay.code, replay.err).toBe(0);
+    expect(replay.json?.replayed).toBe(true);
+    expect((replay.json?.row as Record<string, unknown>)?.sha).toBe(newSha);
+  });
+
+  it("review check enforces active worktree containment and rejects drive-letter evidence-file paths", async () => {
+    const { dir } = initTempRepo(5);
+    const gitEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const wtDir = path.join(dir, ".worktrees", "wt-check");
+    const wtRes = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/wt-check", wtDir], {
+      cwd: dir,
+      env: gitEnv,
+      encoding: "utf-8",
+    });
+    expect(wtRes.status, wtRes.stderr).toBe(0);
+    const wtReal = fs.realpathSync(wtDir);
+    const wtShaRes = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: wtReal,
+      env: gitEnv,
+      encoding: "utf-8",
+    });
+    expect(wtShaRes.status, wtShaRes.stderr).toBe(0);
+    const wtSha = wtShaRes.stdout.trim();
+
+    const wtStatus = path.join(wtReal, "docs/plans/202612/logs/1237-test/status.jsonl");
+    fs.mkdirSync(path.dirname(wtStatus), { recursive: true });
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Worktree containment finding");
+    writeStatus(wtStatus, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: wtSha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Worktree containment finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const baseArgs = [
+      "check",
+      `--file=${wtStatus}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--result=rejected",
+      "--basis=read",
+      "--why=checked evidence file",
+    ];
+
+    const escapePath = path.join(dir, "src/a.ts");
+    for (const bad of [
+      { label: "worktree escape via absolute main-checkout path", arg: escapePath },
+      { label: "Windows backslash drive path", arg: "C:\\Users\\secret\\a.ts" },
+      { label: "Windows forward-slash drive path", arg: "C:/Users/secret/a.ts" },
+      { label: "Windows relative drive path", arg: "d:src/a.ts" },
+    ]) {
+      const res = await runReview([...baseArgs, `--evidence-file=${bad.arg}`], wtReal);
+      expect(res.code, `${bad.label}: ${res.err}`).toBe(EXIT_INVALID_CHECK);
+    }
+
+    expect(readStatus(wtStatus).filter((r) => r.type === "finding-check")).toHaveLength(0);
+
+    const valid = await runReview([...baseArgs, "--evidence-file=src/a.ts"], wtReal);
+    expect(valid.code, valid.err).toBe(0);
+    const checkRows = readStatus(wtStatus).filter((r) => r.type === "finding-check");
+    expect(checkRows).toHaveLength(1);
+    expect(checkRows[0]?.evidence).toEqual({ run: "", files: ["src/a.ts"] });
+  });
+
+  it("review open settles a stale same-round rejected check when superseded by a fresh HEAD check", async () => {
+    const { dir, sha: oldSha } = initTempRepo(5);
+    const gitEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 1;\n");
+    spawnSync("git", ["add", "src/b.ts"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
+    spawnSync("git", ["commit", "-m", "add b"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
+    const checkSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: dir,
+      env: gitEnv,
+      encoding: "utf-8",
+    }).stdout.trim();
+
+    // Edit both evidence files after the initial round-2 rejected checks.
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
+    spawnSync("git", ["add", "src/a.ts", "src/b.ts"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
+    spawnSync("git", ["commit", "-m", "edit a and b"], {
+      cwd: dir,
+      env: gitEnv,
+      encoding: "utf-8",
+    });
+    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: dir,
+      env: gitEnv,
+      encoding: "utf-8",
+    }).stdout.trim();
+
+    const statusFile = path.join(dir, "docs/plans/202612/logs/1237-test/status.jsonl");
+    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Confirmed after stale rejection");
+    const key2 = findingKey("src/b.ts:1", "HIGH", "Re-rejected at HEAD");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 2,
+        attempt: 2,
+        parentSha: oldSha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C2-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Confirmed after stale rejection",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C2-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/b.ts:1",
+            title: "Re-rejected at HEAD",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      // Earlier stale round-2 rejected rows at checkSha.
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C2-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "stale rejection 1",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha: checkSha,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:01Z",
+        id: "C2-2",
+        key: key2,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "stale rejection 2",
+        evidence: { run: "pnpm test", files: ["src/b.ts"] },
+        sha: checkSha,
+      },
+      // Fresh superseding round-2 rows at headSha.
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        id: "C2-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced at HEAD",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha: headSha,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:07:01Z",
+        id: "C2-2",
+        key: key2,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "disproved at HEAD",
+        evidence: { run: "pnpm test", files: ["src/b.ts"] },
+        sha: headSha,
+      },
+    ]);
+
+    const opened = await runReview(
+      ["open", `--file=${statusFile}`, "--step=build-challenge", "--round=2"],
+      dir,
+    );
+    expect(opened.code, opened.err).toBe(0);
+    expect(opened.json?.widened).toEqual([]);
+    expect(opened.json?.unsettledHigh).toEqual([]);
+    const openFindings = opened.json?.findings as Array<Record<string, unknown>>;
+    expect(openFindings).toHaveLength(1);
+    expect(openFindings[0]).toMatchObject({ id: "C2-1", status: "confirmed" });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 319098edc..567714428 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -26,6 +26,7 @@ import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
 import {
   activeCheckRows,
   activeRunRows,
+  checkoutRoot,
   checkStaleEvidence,
   deriveFindingStatuses,
   isHexSha,
@@ -239,7 +240,7 @@ function readWidenedDiff(
     };
   }
   const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
-    cwd,
+    cwd: checkoutRoot(cwd),
     encoding: "utf-8",
     maxBuffer: 1 << 29,
   });
@@ -463,12 +464,18 @@ export const reviewCommand: CommandSpec = {
 
         const logWarn = (m: string) => ctx.log(stripReviewPrefix(m));
         const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
-        const currentRoundChecks = checks.filter((c) => c.round === targetRound);
-        const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+        const latestCurrentById = new Map<string, (typeof checks)[number]>();
+        const latestPriorByKey = new Map<string, (typeof checks)[number]>();
+        for (const c of checks) {
+          if (c.round === targetRound) latestCurrentById.set(c.id, c);
+          else if (c.round < targetRound) latestPriorByKey.set(c.key, c);
+        }
+        const latestCurrentChecks = [...latestCurrentById.values()];
+        const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
         const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
         const freshCurrentIds = new Set<string>();
         const freshCurrentKeys = new Set<string>();
-        for (const c of currentRoundChecks) {
+        for (const c of latestCurrentChecks) {
           if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
             freshCurrentIds.add(c.id);
             freshCurrentKeys.add(c.key);
@@ -491,9 +498,8 @@ export const reviewCommand: CommandSpec = {
             : undefined;
         const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
         const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
-        const unsupersededPriorRejectedChecks = checks.filter(
+        const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter(
           (c) =>
-            c.round < targetRound &&
             c.result === "rejected" &&
             !freshCurrentIds.has(c.id) &&
             !freshCurrentKeys.has(c.key) &&
@@ -752,6 +758,7 @@ export const reviewCommand: CommandSpec = {
             trimmed === "." ||
             trimmed === "./" ||
             /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(trimmed) ||
+            /^[a-zA-Z]:/.test(trimmed) ||
             trimmed === ".." ||
             trimmed.startsWith("../") ||
             trimmed.startsWith("..\\")
@@ -769,7 +776,8 @@ export const reviewCommand: CommandSpec = {
             norm.startsWith("../") ||
             norm.startsWith("/") ||
             path.isAbsolute(norm) ||
-            /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm)
+            /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm) ||
+            /^[a-zA-Z]:/.test(norm)
           ) {
             throw new CommandError(
               EXIT_INVALID_CHECK,
@@ -819,9 +827,15 @@ export const reviewCommand: CommandSpec = {
         );
 
         const existingForFinding = existingRoundChecks.filter((c) => c.id === id && c.key === key);
-        for (const prev of existingForFinding) {
+        const activeForFinding = existingForFinding.filter(
+          (prev) =>
+            prev.result !== "rejected" ||
+            !checkStaleEvidence([prev], ctx.cwd).staleIds.has(prev.id),
+        );
+        const root = checkoutRoot(ctx.cwd);
+        for (const prev of activeForFinding) {
           const prevFiles = Array.isArray(prev.evidence?.files)
-            ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, ctx.cwd))
+            ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, root))
             : [];
           if (
             prev.result === result &&
@@ -839,10 +853,10 @@ export const reviewCommand: CommandSpec = {
             return EXIT.OK;
           }
         }
-        if (existingForFinding.length > 0) {
+        if (activeForFinding.length > 0) {
           throw new CommandError(
             EXIT_CONFLICT,
-            `conflicting check result for ${id}: already recorded "${existingForFinding.at(-1)!.result}"`,
+            `conflicting check result for ${id}: already recorded "${activeForFinding.at(-1)!.result}"`,
           );
         }
         if (existingRoundChecks.length >= maxChecksPerRound) {
diff --git a/DETAILS.md b/DETAILS.md
index f95ee03e6..5462a0ee9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2569 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2573 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 85d7706c9..4bea99b3a 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -138,7 +138,7 @@ export function resolveAcceptedFindings(opts) {
             (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
         const items = decisionItems(opts.read, file);
         for (const item of items) {
-            if (!/^Accept\b/.test(item.decision ?? ""))
+            if (item.rejected || !/^Accept\b/.test(item.decision ?? ""))
                 continue;
             const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]);
             if (ids.length > 0) {
@@ -177,7 +177,7 @@ export function acceptedLocations(logDir, cwd) {
             return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
         }, file);
         for (const item of items) {
-            if (!/^Accept\b/.test(item.decision ?? ""))
+            if (item.rejected || !/^Accept\b/.test(item.decision ?? ""))
                 continue;
             // `path:line`, the path with or without an extension (`src/a.ts:10`, `Makefile:12`).
             for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
@@ -675,21 +675,26 @@ export const challengeCommand = {
                 let staleIds;
                 let widened = 0;
                 if (roundN >= 2 && allChecks.length > 0) {
-                    const currentRoundChecks = allChecks.filter((c) => c.round === roundN);
-                    const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+                    const latestCurrentById = new Map();
+                    const latestPriorByKey = new Map();
+                    for (const c of allChecks) {
+                        if (c.round === roundN)
+                            latestCurrentById.set(c.id, c);
+                        else if (c.round < roundN)
+                            latestPriorByKey.set(c.key, c);
+                    }
+                    const latestCurrentChecks = [...latestCurrentById.values()];
+                    const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
                     const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, ctx.log);
                     const freshCurrentIds = new Set();
                     const freshCurrentKeys = new Set();
-                    for (const c of currentRoundChecks) {
+                    for (const c of latestCurrentChecks) {
                         if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
                             freshCurrentIds.add(c.id);
                             freshCurrentKeys.add(c.key);
                         }
                     }
-                    const unsupersededPriorRejectedChecks = allChecks.filter((c) => c.round < roundN &&
-                        c.result === "rejected" &&
-                        !freshCurrentIds.has(c.id) &&
-                        !freshCurrentKeys.has(c.key));
+                    const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter((c) => c.result === "rejected" && !freshCurrentIds.has(c.id) && !freshCurrentKeys.has(c.key));
                     const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, ctx.log);
                     staleIds = new Set([...currentStale.staleIds, ...priorStale.staleIds]);
                     widened = new Set([...currentStale.staleFiles, ...priorStale.staleFiles]).size;
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 0134af856..8f9702591 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -14,8 +14,7 @@ import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLin
 import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
-import { parseDecisionItems } from "./open-decision.js";
-import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
+import { checkoutOf, decisionHeader, parseDecisionItems, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, positiveInt, readRuns, readStatusRows, statusFile, str, } from "./status.js";
@@ -200,7 +199,7 @@ function lastIndex(items, test) {
  * `Try again` on the last `decision-counts` row (build), or an `owner-answer` row after the last
  * `owner-pause` row. An automatic `Stop` row does not count.
  */
-export function continuedByOwner(file, workflow, point) {
+export function continuedByOwner(file, workflow, point, pauseFile) {
     const rows = readStatusRows(file);
     let start = -1;
     rows.forEach((r, i) => {
@@ -233,18 +232,23 @@ export function continuedByOwner(file, workflow, point) {
         }
     }
     if (point === "build.challenge") {
+        const targetPause = pauseFile !== undefined ? path.basename(pauseFile) : undefined;
         const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
         const afterGrant = run.slice(lastGrant + 1);
         const relIdx = lastIndex(afterGrant, (r) => {
             if (r.type !== "decision-counts" || r.workflow !== workflow)
                 return false;
+            if (r.loop !== undefined)
+                return false;
             if (typeof r.file !== "string")
                 return false;
+            if (targetPause !== undefined && path.basename(r.file) !== targetPause)
+                return false;
             const abs = path.join(path.dirname(file), path.basename(r.file));
             if (!fs.existsSync(abs))
                 return false;
             const text = fs.readFileSync(abs, "utf-8");
-            if (!/^Question:[ \t]*UNSETTLED\b/m.test(text))
+            if (decisionHeader(text).Question?.trim() !== "UNSETTLED")
                 return false;
             const qCount = r.questions !== undefined ? Number(r.questions) : parseDecisionItems(text).length;
             return Number.isInteger(qCount) && qCount >= 1;
@@ -255,9 +259,12 @@ export function continuedByOwner(file, workflow, point) {
         const countsRow = run[unsettledIdx];
         const pause = path.basename(String(countsRow.file));
         const pauseText = fs.readFileSync(path.join(path.dirname(file), pause), "utf-8");
-        const total = countsRow.questions !== undefined
-            ? Number(countsRow.questions)
-            : parseDecisionItems(pauseText).length;
+        const parsedItems = parseDecisionItems(pauseText);
+        const questionNumbers = parsedItems.length > 0
+            ? parsedItems.map((item) => item.n)
+            : Array.from({ length: Number(countsRow.questions) }, (_, idx) => idx + 1);
+        if (questionNumbers.length === 0)
+            return false;
         const latestByQ = new Map();
         for (const r of run.slice(unsettledIdx + 1)) {
             if (r.type === "decision-answer" &&
@@ -266,7 +273,7 @@ export function continuedByOwner(file, workflow, point) {
                 latestByQ.set(Number(r.q), { by: String(r.by ?? ""), answer: String(r.answer ?? "") });
             }
         }
-        for (let q = 1; q <= total; q++) {
+        for (const q of questionNumbers) {
             const ans = latestByQ.get(q);
             if (ans === undefined || ans.by !== "owner" || !/^Try again\b/.test(ans.answer))
                 return false;
@@ -525,7 +532,7 @@ export function grantLoopAllowance(o) {
         allRuns: o.allRuns === true,
     });
     const grants = Number(limit.out.grants);
-    const owned = !headlessRun(o.cwd) && continuedByOwner(o.file, o.workflow, o.point);
+    const owned = !headlessRun(o.cwd) && continuedByOwner(o.file, o.workflow, o.point, o.pauseFile);
     if (!limit.ask && !owned)
         return { granted: false, reason: "ask-off", max: limit.max, grants };
     if (o.value < limit.max)
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 0e2b61fa5..d1313c0a9 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -1230,6 +1230,7 @@ export const decisionsCommand = {
                             workflow: "build",
                             point: "build.challenge",
                             value: challengeValue,
+                            pauseFile: file,
                         }).granted;
                         challengeMax = computeChallengeMax();
                         const refreshed = resumePoint(readRuns(statusFile), "build", challengeMax);
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index 642586468..7705a247a 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -1,7 +1,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, repoRoot } from "../lib.js";
+import { CommandError, git } from "../lib.js";
 import { ANY_SPAN, nextFence, parsePlanBlocks, TASK_HEAD, } from "./plan-blocks.js";
 /** Exit code: a report is not in task-block form or carries an invalid field value. */
 export const EXIT_OLD_FORMAT = 22;
@@ -21,6 +21,11 @@ export const severityPairKey = (location, title) => `${location}|${normalizedTit
 /** File path portion of a `path:line` location. */
 export const fileOfLocation = (location) => location.replace(/:\d+$/, "");
 const URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]+:/;
+const DRIVE_PREFIX = /^[a-zA-Z]:/;
+/** Active worktree checkout root for `cwd`, falling back to `cwd` outside a git repo. */
+export function checkoutRoot(cwd) {
+    return git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+}
 function realPathOrNearest(target) {
     const abs = path.resolve(target);
     try {
@@ -44,25 +49,19 @@ function realPathOrNearest(target) {
         }
     }
 }
-/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce repo containment when `cwd` is given. */
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce active worktree containment when `cwd` is given. */
 export function normalizeEvidenceFile(raw, cwd) {
     let p = raw
         .trim()
         .replace(/^`+|`+$/g, "")
         .trim();
-    if (p === "" || URI_SCHEME.test(p))
+    if (p === "" || URI_SCHEME.test(p) || DRIVE_PREFIX.test(p))
         return "";
     p = p.replace(/:\d+(?:-\d+|:\d+)?$/, "").replace(/\\/g, "/");
     if (p === "" || p === "." || p === "./")
         return "";
     if (cwd) {
-        let rootBase = cwd;
-        try {
-            rootBase = repoRoot(cwd);
-        }
-        catch {
-            rootBase = cwd;
-        }
+        const rootBase = checkoutRoot(cwd);
         const realRoot = realPathOrNearest(rootBase);
         const realCwd = realPathOrNearest(cwd);
         const candidate = path.isAbsolute(p) ? p : path.resolve(realCwd, p);
@@ -75,17 +74,7 @@ export function normalizeEvidenceFile(raw, cwd) {
             path.isAbsolute(relRoot)) {
             return "";
         }
-        const relCwd = path.relative(realCwd, realTarget).split(path.sep).join("/");
-        if (relCwd !== "" &&
-            relCwd !== "." &&
-            relCwd !== ".." &&
-            !relCwd.startsWith("../") &&
-            !path.isAbsolute(relCwd)) {
-            p = relCwd;
-        }
-        else {
-            p = relRoot;
-        }
+        p = relRoot;
     }
     const norm = path.posix.normalize(p).replace(/^\.\//, "");
     return norm === "." || norm === "" ? "" : norm;
@@ -540,12 +529,13 @@ export function checkStaleEvidence(checks, cwd, warn) {
     let diffFailed = false;
     if (checks.length === 0)
         return { staleIds, staleFiles: [], diffFailed };
+    const root = checkoutRoot(cwd);
     const allEvidenceFiles = () => {
         const out = new Set();
         for (const c of checks) {
             const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
             for (const raw of evFiles) {
-                const norm = normalizeEvidenceFile(raw, cwd);
+                const norm = normalizeEvidenceFile(raw, root);
                 if (norm)
                     out.add(norm);
             }
@@ -566,7 +556,7 @@ export function checkStaleEvidence(checks, cwd, warn) {
     const changedBySha = new Map();
     for (const sha of shas) {
         const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"], {
-            cwd,
+            cwd: root,
             encoding: "utf-8",
         });
         if (res.status !== 0 || res.error) {
@@ -580,7 +570,7 @@ export function checkStaleEvidence(checks, cwd, warn) {
             .split(/\r?\n/)
             .map((l) => l.trim())
             .filter(Boolean)
-            .map((f) => normalizeEvidenceFile(f, cwd))
+            .map((f) => normalizeEvidenceFile(f, root))
             .filter(Boolean));
         changedBySha.set(sha, files);
     }
@@ -590,7 +580,7 @@ export function checkStaleEvidence(checks, cwd, warn) {
             continue;
         const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
         for (const raw of evFiles) {
-            const norm = normalizeEvidenceFile(raw, cwd);
+            const norm = normalizeEvidenceFile(raw, root);
             if (norm && changed.has(norm)) {
                 staleIds.add(c.id);
                 staleFilesSet.add(norm);
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 23b3609ad..4e0305ea3 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -10,7 +10,7 @@ import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
 import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { activeCheckRows, activeRunRows, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
+import { activeCheckRows, activeRunRows, checkoutRoot, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
 import { scrubSecrets } from "./workflows.js";
@@ -187,7 +187,7 @@ function readWidenedDiff(cwd, range, file, maxLines) {
         };
     }
     const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
-        cwd,
+        cwd: checkoutRoot(cwd),
         encoding: "utf-8",
         maxBuffer: 1 << 29,
     });
@@ -375,12 +375,20 @@ export const reviewCommand = {
                 });
                 const logWarn = (m) => ctx.log(stripReviewPrefix(m));
                 const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
-                const currentRoundChecks = checks.filter((c) => c.round === targetRound);
-                const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+                const latestCurrentById = new Map();
+                const latestPriorByKey = new Map();
+                for (const c of checks) {
+                    if (c.round === targetRound)
+                        latestCurrentById.set(c.id, c);
+                    else if (c.round < targetRound)
+                        latestPriorByKey.set(c.key, c);
+                }
+                const latestCurrentChecks = [...latestCurrentById.values()];
+                const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
                 const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
                 const freshCurrentIds = new Set();
                 const freshCurrentKeys = new Set();
-                for (const c of currentRoundChecks) {
+                for (const c of latestCurrentChecks) {
                     if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
                         freshCurrentIds.add(c.id);
                         freshCurrentKeys.add(c.key);
@@ -399,8 +407,7 @@ export const reviewCommand = {
                     : undefined;
                 const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
                 const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
-                const unsupersededPriorRejectedChecks = checks.filter((c) => c.round < targetRound &&
-                    c.result === "rejected" &&
+                const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter((c) => c.result === "rejected" &&
                     !freshCurrentIds.has(c.id) &&
                     !freshCurrentKeys.has(c.key) &&
                     (targetSnapshot === undefined ||
@@ -625,6 +632,7 @@ export const reviewCommand = {
                         trimmed === "." ||
                         trimmed === "./" ||
                         /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(trimmed) ||
+                        /^[a-zA-Z]:/.test(trimmed) ||
                         trimmed === ".." ||
                         trimmed.startsWith("../") ||
                         trimmed.startsWith("..\\")) {
@@ -637,7 +645,8 @@ export const reviewCommand = {
                         norm.startsWith("../") ||
                         norm.startsWith("/") ||
                         path.isAbsolute(norm) ||
-                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm)) {
+                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm) ||
+                        /^[a-zA-Z]:/.test(norm)) {
                         throw new CommandError(EXIT_INVALID_CHECK, `invalid --evidence-file "${rawFile}": must stay within the repository root`);
                     }
                     normalizedFiles.push(norm);
@@ -665,9 +674,12 @@ export const reviewCommand = {
                 const maxChecksPerRound = planCaps(ctx.cwd).maxPerGroup;
                 const existingRoundChecks = activeCheckRows(rows, workflow, step).filter((c) => c.round === round);
                 const existingForFinding = existingRoundChecks.filter((c) => c.id === id && c.key === key);
-                for (const prev of existingForFinding) {
+                const activeForFinding = existingForFinding.filter((prev) => prev.result !== "rejected" ||
+                    !checkStaleEvidence([prev], ctx.cwd).staleIds.has(prev.id));
+                const root = checkoutRoot(ctx.cwd);
+                for (const prev of activeForFinding) {
                     const prevFiles = Array.isArray(prev.evidence?.files)
-                        ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, ctx.cwd))
+                        ? prev.evidence.files.map((f) => normalizeEvidenceFile(f, root))
                         : [];
                     if (prev.result === result &&
                         prev.basis === basis &&
@@ -683,8 +695,8 @@ export const reviewCommand = {
                         return EXIT.OK;
                     }
                 }
-                if (existingForFinding.length > 0) {
-                    throw new CommandError(EXIT_CONFLICT, `conflicting check result for ${id}: already recorded "${existingForFinding.at(-1).result}"`);
+                if (activeForFinding.length > 0) {
+                    throw new CommandError(EXIT_CONFLICT, `conflicting check result for ${id}: already recorded "${activeForFinding.at(-1).result}"`);
                 }
                 if (existingRoundChecks.length >= maxChecksPerRound) {
                     throw new CommandError(EXIT_BUDGET_SPENT, `check budget spent for round ${round} (${existingRoundChecks.length}/${maxChecksPerRound})`);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 6e34acc4a..8dd388ebc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2569 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2573 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -295,8 +295,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>25 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>70 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>26 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>71 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
@@ -305,8 +305,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary["summary<br/>36 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>10 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>11 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
@@ -365,8 +365,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_summary_findings -->|38| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_challenge -->|36| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_summary_findings -->|36| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
@@ -403,6 +403,7 @@ flowchart LR
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_decisions -->|19| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|19| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -415,7 +416,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_review -->|17| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
@@ -472,6 +472,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
+  n_bkit_core_engine_commands_workflow_counters -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
@@ -486,7 +487,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|10| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_checks_before_index -->|10| n_bkit_core_engine_checks_before_context_fetch
   n_bkit_core_engine_commands_workflow_branches -->|10| n_bkit_core_engine_shared_branches
-  n_bkit_core_engine_commands_workflow_decisions -->|10| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_review_findings -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -503,7 +503,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|10| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
-  n_bkit_core_engine_commands_workflow_counters -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_project_docs -->|9| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
@@ -511,6 +510,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
