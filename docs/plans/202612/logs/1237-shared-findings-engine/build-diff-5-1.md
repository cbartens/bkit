diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 6e9229713..047110203 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -20,6 +20,7 @@ import {
 } from "./challenge";
 import type { Finding } from "./challenge";
 import { derivedTestMatrix, parsePlanBlocks } from "./plan-blocks";
+import { findingKey } from "./review-findings";
 import { checkPlanText, planCaps, readTestFirst } from "./tests";
 
 const MONTH = "202610";
@@ -2462,7 +2463,10 @@ describe("bkit challenge merge — shared findings integration", () => {
       widened: 1,
     });
 
-    // Re-checking in round 2 settles the finding again.
+    // Re-checking in round 2 at the updated commit settles the finding again and clears widened.
+    git(["add", "src/stale.ts"]);
+    git(["commit", "-m", "round-2 edit"]);
+    const sha2 = git(["rev-parse", "HEAD"]).stdout.trim();
     writeStatus([
       ...baseRows,
       {
@@ -2478,7 +2482,7 @@ describe("bkit challenge merge — shared findings integration", () => {
         basis: "ran",
         why: "still not reproducible in round 2",
         evidence: { run: "pnpm test", files: ["src/stale.ts"] },
-        sha: sha1,
+        sha: sha2,
       },
     ]);
     const settledRes = await merge(...args([R1], 2));
@@ -2487,7 +2491,7 @@ describe("bkit challenge merge — shared findings integration", () => {
       route: "none",
       needsValidation: 0,
       rejected: 1,
-      widened: 1,
+      widened: 0,
     });
   });
 
@@ -2799,4 +2803,142 @@ describe("bkit challenge merge — shared findings integration", () => {
     expect(accepted.keys.has(keyR2)).toBe(false);
     expect(accepted.locations.has("src/legacy.ts:30")).toBe(true);
   });
+
+  it("challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check", async () => {
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const git = (...argv: string[]) => {
+      const res = spawnSync("git", argv, { cwd, env, encoding: "utf-8" });
+      expect(res.status, `git ${argv.join(" ")} failed: ${res.stderr}`).toBe(0);
+      return res.stdout.trim();
+    };
+    git("init", "-q", "-b", "feat/1237-test");
+    git("config", "commit.gpgsign", "false");
+    write("src/superseded.ts", "export const s = 1;\n");
+    write("src/unaffected.ts", "export const u = 1;\n");
+    git("add", "src/superseded.ts", "src/unaffected.ts");
+    git("commit", "-q", "-m", "init");
+    const validSha = git("rev-parse", "HEAD");
+
+    const key1 = findingKey("src/superseded.ts:1", "HIGH", "Superseded bug");
+    const key2 = findingKey("src/unaffected.ts:1", "HIGH", "Unaffected bug");
+
+    write(PLAN, plan(2));
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:01:00Z",
+        round: 1,
+        attempt: 1,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/superseded.ts:1",
+            title: "Superseded bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/unaffected.ts:1",
+            title: "Unaffected bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "round 1 rejected before rebase",
+        evidence: { run: "pnpm test", files: ["src/superseded.ts"] },
+        sha: "000000000000000000000000000000000000dead",
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:30Z",
+        id: "C1-2",
+        key: key2,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "round 1 unaffected finding rejected",
+        evidence: { run: "pnpm test", files: ["src/unaffected.ts"] },
+        sha: validSha,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:05:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 2,
+        attempt: 2,
+        result: "rejected",
+        basis: "ran",
+        why: "round 2 fresh rejection supersedes round 1",
+        evidence: { run: "pnpm test", files: ["src/superseded.ts"] },
+        sha: validSha,
+      },
+    ]);
+
+    write(
+      R1,
+      richReport(
+        {
+          sev: "HIGH",
+          loc: "src/superseded.ts:1",
+          title: "Superseded bug",
+          goal: "in",
+          confidence: "possible",
+          prior: "C1-1",
+        },
+        {
+          sev: "HIGH",
+          loc: "src/unaffected.ts:1",
+          title: "Unaffected bug",
+          goal: "in",
+          confidence: "possible",
+          prior: "C1-2",
+        },
+      ),
+    );
+
+    const res = await merge(...args([R1], 2));
+    expect(res.code, res.err).toBe(0);
+    expect(res.json).toMatchObject({
+      route: "none",
+      needsValidation: 0,
+      rejected: 2,
+      widened: 0,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 5a16e8bcd..70516b072 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -876,17 +876,33 @@ export const challengeCommand: CommandSpec = {
           ...(f.prior !== undefined ? { prior: f.prior } : {}),
         }));
 
-        const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge");
-        const priorChecks = allChecks.filter((c) => c.round < roundN);
-        const currentRoundCheckIds = new Set(
-          allChecks.filter((c) => c.round === roundN).map((c) => c.id),
+        const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge").filter(
+          (c) => c.round <= roundN,
         );
         let staleIds: Set<string> | undefined;
         let widened = 0;
-        if (roundN >= 2 && priorChecks.length > 0) {
-          const stale = checkStaleEvidence(priorChecks, ctx.cwd, ctx.log);
-          widened = stale.staleFiles.length;
-          staleIds = new Set([...stale.staleIds].filter((id) => !currentRoundCheckIds.has(id)));
+        if (roundN >= 2 && allChecks.length > 0) {
+          const currentRoundChecks = allChecks.filter((c) => c.round === roundN);
+          const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+          const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, ctx.log);
+          const freshCurrentIds = new Set<string>();
+          const freshCurrentKeys = new Set<string>();
+          for (const c of currentRoundChecks) {
+            if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
+              freshCurrentIds.add(c.id);
+              freshCurrentKeys.add(c.key);
+            }
+          }
+          const unsupersededPriorRejectedChecks = allChecks.filter(
+            (c) =>
+              c.round < roundN &&
+              c.result === "rejected" &&
+              !freshCurrentIds.has(c.id) &&
+              !freshCurrentKeys.has(c.key),
+          );
+          const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, ctx.log);
+          staleIds = new Set([...currentStale.staleIds, ...priorStale.staleIds]);
+          widened = new Set([...currentStale.staleFiles, ...priorStale.staleFiles]).size;
         }
 
         const derivedResult = deriveFindingStatuses({
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 205eb07cd..7bb7680d5 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5729,4 +5729,108 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
       });
     }
   });
+
+  it("decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED", async () => {
+    const harmItems = [
+      {
+        title: "C1-1 [src/a.ts:10]",
+        body: "Reproducing check may modify external state. Run it?",
+        options: [
+          "A) Run check — run the command",
+          "B) Skip check — leave unsettled",
+          "C) Stop — end the build here",
+        ],
+      },
+    ];
+
+    // 1. CHECK_HARM answered by headless in a non-headless checkout must route to stop.
+    const headlessHarm = setupChallengePause({
+      question: "CHECK_HARM",
+      from: "challenge",
+      items: harmItems,
+      answers: [],
+    });
+    await countAndAnswer(headlessHarm.root, headlessHarm.status, headlessHarm.file, [
+      { q: 1, by: "headless", answer: "Run check — run the command" },
+    ]);
+    const routeRes = await run(
+      ["decisions", "route", `--file=${headlessHarm.file}`],
+      headlessHarm.root,
+    );
+    expect(routeRes.code, routeRes.err).toBe(0);
+    expect(routeRes.json).toMatchObject({
+      route: "stop",
+    });
+
+    // 2. decisions check refuses a non-none Recommended option on CHECK_HARM and UNSETTLED.
+    for (const [question, from, optA] of [
+      ["CHECK_HARM", "challenge", "Run check — run the command"],
+      ["UNSETTLED", "summary", "Try again — grant more challenge rounds"],
+    ] as const) {
+      const recPause = setupChallengePause({
+        question,
+        from,
+        items: [],
+        answers: [],
+      });
+      fs.writeFileSync(
+        recPause.file,
+        [
+          `Question: ${question}`,
+          `From: ${from}`,
+          "",
+          "**Q1 — C1-1 [src/a.ts:10]:** Needs owner decision.",
+          `A) ${optA}`,
+          "B) Stop — end the build here",
+          `Recommended: A) ${optA}`,
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      const counted = await run(
+        ["decisions", "counts", `--decision=${recPause.file}`],
+        recPause.root,
+      );
+      expect(counted.code, counted.err).toBe(0);
+      const checked = await run(["decisions", "check", `--file=${recPause.file}`], recPause.root);
+      expect(checked.code, `${question} with Recommended option should fail`).not.toBe(0);
+    }
+
+    // 3. decisions check refuses an Accept option on CHECK_HARM and UNSETTLED.
+    for (const [question, from] of [
+      ["CHECK_HARM", "challenge"],
+      ["UNSETTLED", "summary"],
+    ] as const) {
+      const acceptPause = setupChallengePause({
+        question,
+        from,
+        items: [],
+        answers: [],
+      });
+      fs.writeFileSync(
+        acceptPause.file,
+        [
+          `Question: ${question}`,
+          `From: ${from}`,
+          "",
+          "**Q1 — C1-1 [src/a.ts:10]:** Needs owner decision.",
+          "A) Accept — accept the finding",
+          "B) Stop — end the build here",
+          "Recommended: none — hard blocker requires owner decision",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      const counted = await run(
+        ["decisions", "counts", `--decision=${acceptPause.file}`],
+        acceptPause.root,
+      );
+      expect(counted.code, counted.err).toBe(0);
+      const checked = await run(
+        ["decisions", "check", `--file=${acceptPause.file}`],
+        acceptPause.root,
+      );
+      expect(checked.code, `${question} with Accept option should fail`).not.toBe(0);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2434d3988..5aebd9ff1 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1583,7 +1583,9 @@ export const decisionsCommand: CommandSpec = {
           const continueCheck =
             items.length > 0 &&
             !headlessRun(top) &&
-            items.every((i) => /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
+            items.every(
+              (i) => i.by === "owner" && /^(?:Run check|Skip check)\b/.test(i.decision ?? ""),
+            );
           if (continueCheck) {
             const target = resolveDecisionTarget("build", "challenge", undefined, {
               openTakeover,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index cab96cadd..2abf74869 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -463,6 +463,8 @@ function stepProblem(part: string, q: string): string | null {
  * runs it before it registers a pause no `decision-counts` row names yet.
  */
 export function newPauseProblem(text: string): string | null {
+  const questionHeader = (decisionHeader(text).Question ?? "").trim();
+  if (questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM") return null;
   for (const part of text.split(ITEM_SPLIT).slice(1)) {
     const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
     const problem = stepProblem(part, `Q${n}`);
@@ -509,6 +511,8 @@ export function itemProblem(
     if ((own > 0 && offersStop) || (own === 0 && offersDecide))
       return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
   }
+  const questionHeader = (decisionHeader(text).Question ?? "").trim();
+  const ownerOnlyPause = questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM";
   for (const part of text.split(ITEM_SPLIT).slice(1)) {
     const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
     const headLine = part.split("\n", 1)[0] ?? "";
@@ -532,14 +536,17 @@ export function itemProblem(
       if ((name ?? "").trim() === "" || effect.join(" — ").trim() === "")
         return `${q}: option ${m[1]} needs a name and an effect: "${m[1]}) {name} — {what happens}"`;
     }
+    const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0]!.trim());
+    if (ownerOnlyPause && names.some((name) => /^Accept\b/i.test(name)))
+      return `${q}: ${questionHeader} pauses are owner-only hard blockers and must not offer an Accept option`;
     const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
-    const noRecAllowed = /^Question:[ \t]*(?:UNSETTLED|CHECK_HARM)\b/m.test(text);
     if (rec === undefined) {
-      if (!noRecAllowed)
+      if (!ownerOnlyPause)
         return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
     } else {
-      const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0]!.trim());
       const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+      if (ownerOnlyPause && recName.toLowerCase() !== "none")
+        return `${q}: ${questionHeader} pauses are owner-only hard blockers and must omit Recommended: or write "Recommended: none — {why}"`;
       if (!isHardBlocker(recName, names) && !names.includes(recName))
         return `${q}: the recommended option "${recName}" is not one of its options`;
       if (strict) {
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 0815ac2f3..ecb1af736 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1035,4 +1035,132 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
     expect(normalizeEvidenceFile("src/a.ts:10:5")).toBe("src/a.ts");
     expect(normalizeEvidenceFile("/repo/root/src/a.ts:10-20", "/repo/root")).toBe("src/a.ts");
   });
+
+  it("checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths", () => {
+    const { dir } = initGitRepo();
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const unicodeRel = "src/日本語.ts";
+    fs.writeFileSync(path.join(dir, unicodeRel), "export const jp = 1;\n");
+    const addRes = spawnSync("git", ["add", unicodeRel], { cwd: dir, env, encoding: "utf-8" });
+    expect(addRes.status).toBe(0);
+    const commitRes = spawnSync("git", ["commit", "-q", "-m", "add unicode file"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    });
+    expect(commitRes.status).toBe(0);
+    const unicodeSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    }).stdout.trim();
+
+    // 1. Empty sha is treated as stale with [bkit-review] warning and evidence files returned.
+    const emptyWarnings: string[] = [];
+    const emptyRes = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-1",
+          key: findingKey("src/a.ts:1", "HIGH", "Empty sha finding"),
+          result: "rejected",
+          sha: "",
+          evidence: { run: "read", files: ["src/a.ts"] },
+        }),
+      ],
+      dir,
+      (m) => emptyWarnings.push(m),
+    );
+    expect(emptyRes.staleIds.has("C1-1")).toBe(true);
+    expect(emptyRes.staleFiles).toEqual(["src/a.ts"]);
+    expect(emptyWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+
+    // 2. git diff failure returns all checked rows' normalized evidence files in staleFiles.
+    const failWarnings: string[] = [];
+    const failRes = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-2",
+          key: findingKey("src/a.ts:2", "HIGH", "Diff fail finding"),
+          result: "rejected",
+          sha: "0".repeat(40),
+          evidence: { run: "read", files: ["./src/a.ts:10", "src/b.ts"] },
+        }),
+      ],
+      dir,
+      (m) => failWarnings.push(m),
+    );
+    expect(failRes.diffFailed).toBe(true);
+    expect(failRes.staleIds.has("C1-2")).toBe(true);
+    expect(failRes.staleFiles).toEqual(["src/a.ts", "src/b.ts"]);
+    expect(failWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+
+    // 3. Edits to a non-ASCII filename mark its check stale even under default git core.quotePath.
+    fs.writeFileSync(path.join(dir, unicodeRel), "export const jp = 2;\n");
+    const unicodeRes = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-3",
+          key: findingKey(`${unicodeRel}:1`, "HIGH", "Unicode path finding"),
+          result: "rejected",
+          sha: unicodeSha,
+          evidence: { run: "read", files: [unicodeRel] },
+        }),
+      ],
+      dir,
+    );
+    expect(unicodeRes.diffFailed).toBe(false);
+    expect(unicodeRes.staleIds.has("C1-3")).toBe(true);
+    expect(unicodeRes.staleFiles).toEqual([unicodeRel]);
+  });
+
+  it("checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale", () => {
+    const { dir } = initGitRepo();
+    const victim = path.join(dir, "victim.txt");
+    fs.writeFileSync(victim, "original content\n");
+
+    const dashWarnings: string[] = [];
+    const dashRes = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-1",
+          key: findingKey("src/a.ts:1", "HIGH", "Option injection finding"),
+          result: "rejected",
+          sha: `--output=${victim}`,
+          evidence: { run: "read", files: ["src/a.ts"] },
+        }),
+      ],
+      dir,
+      (m) => dashWarnings.push(m),
+    );
+    expect(fs.readFileSync(victim, "utf-8")).toBe("original content\n");
+    expect(dashRes.diffFailed).toBe(true);
+    expect(dashRes.staleIds.has("C1-1")).toBe(true);
+    expect(dashRes.staleFiles).toEqual(["src/a.ts"]);
+    expect(dashWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+
+    const emptyWarnings: string[] = [];
+    const emptyRes = checkStaleEvidence(
+      [
+        makeCheckRow({
+          id: "C1-2",
+          key: findingKey("src/b.ts:1", "HIGH", "Empty sha finding"),
+          result: "rejected",
+          sha: "",
+          evidence: { run: "read", files: ["src/b.ts"] },
+        }),
+      ],
+      dir,
+      (m) => emptyWarnings.push(m),
+    );
+    expect(emptyRes.diffFailed).toBe(true);
+    expect(emptyRes.staleIds.has("C1-2")).toBe(true);
+    expect(emptyRes.staleFiles).toEqual(["src/b.ts"]);
+    expect(emptyWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index ade3afc44..a0d132466 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -614,10 +614,18 @@ export interface StaleEvidenceResult {
   diffFailed: boolean;
 }
 
+const HEX_SHA_RE = /^[0-9a-f]{4,64}$/i;
+
+/** True when `value` is a non-empty hexadecimal git commit SHA (4..64 hex characters). */
+export function isHexSha(value: unknown): value is string {
+  return typeof value === "string" && HEX_SHA_RE.test(value);
+}
+
 /**
  * Check whether any `finding-check` row's normalised `evidence.files` were touched in the
  * working tree since its recorded `sha`. Fails safe by marking every checked finding stale
- * if `git diff --name-only {sha}` errors.
+ * and returning all normalised evidence files if any `sha` is missing/non-hex or `git diff`
+ * errors.
  */
 export function checkStaleEvidence(
   checks: readonly FindingCheckRow[],
@@ -629,30 +637,57 @@ export function checkStaleEvidence(
   let diffFailed = false;
   if (checks.length === 0) return { staleIds, staleFiles: [], diffFailed };
 
-  const shas = [
-    ...new Set(checks.map((c) => c.sha).filter((s) => typeof s === "string" && s !== "")),
-  ];
+  const allEvidenceFiles = (): string[] => {
+    const out = new Set<string>();
+    for (const c of checks) {
+      const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
+      for (const raw of evFiles) {
+        const norm = normalizeEvidenceFile(raw, cwd);
+        if (norm) out.add(norm);
+      }
+    }
+    return [...out].sort();
+  };
+
+  for (const c of checks) {
+    if (!isHexSha(c.sha)) {
+      diffFailed = true;
+      const label = typeof c.sha === "string" && c.sha !== "" ? c.sha : "missing";
+      warn?.(
+        `[bkit-review] stale-evidence git diff failed for ${label}: treating all checked findings as stale`,
+      );
+      for (const row of checks) staleIds.add(row.id);
+      return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
+    }
+  }
+
+  const shas = [...new Set(checks.map((c) => c.sha))];
   const changedBySha = new Map<string, Set<string>>();
 
   for (const sha of shas) {
-    const res = spawnSync("git", ["diff", "--name-only", sha], {
-      cwd,
-      encoding: "utf-8",
-    });
+    const res = spawnSync(
+      "git",
+      ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"],
+      {
+        cwd,
+        encoding: "utf-8",
+      },
+    );
     if (res.status !== 0 || res.error) {
       diffFailed = true;
       warn?.(
         `[bkit-review] stale-evidence git diff failed for ${sha}: treating all checked findings as stale`,
       );
       for (const c of checks) staleIds.add(c.id);
-      return { staleIds, staleFiles: [], diffFailed };
+      return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
     }
     const files = new Set(
       (res.stdout ?? "")
         .split(/\r?\n/)
         .map((l) => l.trim())
         .filter(Boolean)
-        .map((f) => normalizeEvidenceFile(f, cwd)),
+        .map((f) => normalizeEvidenceFile(f, cwd))
+        .filter(Boolean),
     );
     changedBySha.set(sha, files);
   }
@@ -663,7 +698,7 @@ export function checkStaleEvidence(
     const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
     for (const raw of evFiles) {
       const norm = normalizeEvidenceFile(raw, cwd);
-      if (changed.has(norm)) {
+      if (norm && changed.has(norm)) {
         staleIds.add(c.id);
         staleFilesSet.add(norm);
       }
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index fe9a99b46..ef55c2421 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -885,4 +885,102 @@ describe("bkit review unit", () => {
     expect(res.err).toContain("[bkit-review]");
     expect(fs.existsSync(path.join(dir, artifactRel))).toBe(false);
   });
+
+  it("review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const git = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
+      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
+      return res.stdout.trim();
+    };
+
+    fs.writeFileSync(path.join(dir, "src/widened.ts"), "export const widened = 1;\n");
+    git("add", "src/widened.ts");
+    git("commit", "-q", "-m", "add widened file");
+    const baseSha = git("rev-parse", "HEAD");
+    git("update-ref", "refs/remotes/origin/dev", baseSha);
+
+    fs.writeFileSync(
+      path.join(dir, "src/widened.ts"),
+      "export const widened = 2; // committed widened change\n",
+    );
+    const bigLines = Array.from({ length: 10500 }, (_, i) => `export const line_${i} = ${i};`).join(
+      "\n",
+    );
+    fs.writeFileSync(path.join(dir, "src/big.ts"), `${bigLines}\n`);
+    git("add", "src/widened.ts", "src/big.ts");
+    git("commit", "-q", "-m", "large change and widened file edit");
+
+    const key1 = findingKey("src/widened.ts:1", "HIGH", "Widened file regression");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: "000000000000000000000000000000000000dead",
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/widened.ts:1",
+            title: "Widened file regression",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "did not reproduce before edit",
+        evidence: { run: "pnpm test", files: ["src/widened.ts"] },
+        sha: baseSha,
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-partial.md";
+    const res = await runReview(
+      [
+        "open",
+        "--step=build-challenge",
+        `--file=${statusFile}`,
+        "--round=2",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+
+    expect(res.code, res.err).toBe(0);
+    expect(res.json?.fallbackWholeDiff).toBe(true);
+    expect(res.json?.widened).toEqual(["src/widened.ts"]);
+
+    const artifactText = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
+    const [firstLine] = artifactText.split("\n");
+    expect(firstLine).toMatch(/^# partial diff coverage:/);
+    expect(artifactText).toContain("### `src/widened.ts`");
+    expect(artifactText).toContain("+export const widened = 2; // committed widened change");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index d58f244b3..361978c29 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -7,7 +7,13 @@ import * as path from "node:path";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/status.js";
 import { CommandError, EXIT, type CommandSpec } from "../lib.js";
-import { appendRecord, rawDirFor, tryWriteDiffArtifact } from "./context.js";
+import {
+  appendRecord,
+  DIFF_GUARD,
+  PARTIAL_MARK,
+  rawDirFor,
+  tryWriteDiffArtifact,
+} from "./context.js";
 import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
@@ -16,6 +22,7 @@ import {
   activeRunRows,
   checkStaleEvidence,
   deriveFindingStatuses,
+  isHexSha,
   mapPlanTasksByFindingKey,
   normalizeEvidenceFile,
   snapshotFindings,
@@ -137,11 +144,29 @@ function headSha(cwd: string): string {
 }
 
 function commitResolves(cwd: string, sha: string): boolean {
-  if (!sha) return false;
-  const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${sha}^{commit}`], {
-    cwd,
-    encoding: "utf-8",
-  });
+  if (!isHexSha(sha)) return false;
+  const res = spawnSync(
+    "git",
+    ["rev-parse", "--verify", "--quiet", "--end-of-options", `${sha}^{commit}`],
+    {
+      cwd,
+      encoding: "utf-8",
+    },
+  );
+  return res.status === 0;
+}
+
+function refResolves(cwd: string, ref: string): boolean {
+  if (isHexSha(ref)) return commitResolves(cwd, ref);
+  if (ref !== "origin/dev") return false;
+  const res = spawnSync(
+    "git",
+    ["rev-parse", "--verify", "--quiet", "--end-of-options", `${ref}^{commit}`],
+    {
+      cwd,
+      encoding: "utf-8",
+    },
+  );
   return res.status === 0;
 }
 
@@ -166,6 +191,38 @@ function stripReviewPrefix(msg: string): string {
   return msg.replace(/^\[bkit-review\]\s*/, "");
 }
 
+function readWidenedDiff(
+  cwd: string,
+  range: string,
+  file: string,
+  maxLines: number,
+): { diff: string; linesUsed: number; truncated: boolean } {
+  if (maxLines <= 0) {
+    return {
+      diff: `# total line budget reached; ${file} not shown`,
+      linesUsed: 1,
+      truncated: true,
+    };
+  }
+  const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
+    cwd,
+    encoding: "utf-8",
+    maxBuffer: 1 << 29,
+  });
+  if (res.error || res.status !== 0 || !res.stdout) {
+    return { diff: "", linesUsed: 0, truncated: false };
+  }
+  const raw = res.stdout.trimEnd();
+  if (!raw) return { diff: "", linesUsed: 0, truncated: false };
+  const lines = raw.split("\n");
+  if (lines.length <= maxLines) {
+    return { diff: raw, linesUsed: lines.length, truncated: false };
+  }
+  const kept = lines.slice(0, maxLines);
+  kept.push(`# ${lines.length - maxLines} more lines of ${file} not shown`);
+  return { diff: kept.join("\n"), linesUsed: kept.length, truncated: true };
+}
+
 function renderOpenArtifact(opts: {
   step: string;
   round: number;
@@ -181,13 +238,33 @@ function renderOpenArtifact(opts: {
   widened: string[];
   diffText?: string;
   widenedDiffs: Array<{ file: string; diff: string }>;
+  widenedTruncated?: boolean;
 }): string {
-  const lines: string[] = [
+  const partialPrefix = `# ${PARTIAL_MARK}:`;
+  let partialLine: string | undefined;
+  let diffBody = opts.diffText;
+  if (diffBody) {
+    const firstNl = diffBody.indexOf("\n");
+    const firstLine = firstNl === -1 ? diffBody : diffBody.slice(0, firstNl);
+    if (firstLine.startsWith(partialPrefix)) {
+      partialLine = firstLine;
+      diffBody = firstNl === -1 ? "" : diffBody.slice(firstNl + 1).replace(/^\n+/, "");
+    }
+  }
+  if (!partialLine && opts.widenedTruncated) {
+    partialLine = `${partialPrefix} widened file diffs were truncated at ${DIFF_GUARD.perFileLines} lines per file (${DIFF_GUARD.totalLines} lines total). Say "${PARTIAL_MARK}" in any verdict read from this file.`;
+  }
+
+  const lines: string[] = [];
+  if (partialLine) {
+    lines.push(partialLine, "");
+  }
+  lines.push(
     `# Open Review Findings (${opts.step}, round ${opts.round})`,
     "",
     "## Open Findings",
     "",
-  ];
+  );
   if (opts.openFindings.length === 0) {
     lines.push("None.");
   } else {
@@ -200,8 +277,8 @@ function renderOpenArtifact(opts: {
       }
     }
   }
-  if (opts.diffText) {
-    lines.push("", `## Round ${opts.round} Scope Diff`, "", opts.diffText.trimEnd());
+  if (diffBody && diffBody.trim()) {
+    lines.push("", `## Round ${opts.round} Scope Diff`, "", diffBody.trimEnd());
   }
   if (opts.widened.length > 0) {
     lines.push("", "## Widened Files (Stale Evidence)", "");
@@ -431,7 +508,7 @@ export const reviewCommand: CommandSpec = {
               );
               try {
                 const fallback = defaultRange(ctx.cwd);
-                if (!commitResolves(ctx.cwd, fallback.base)) {
+                if (!refResolves(ctx.cwd, fallback.base)) {
                   throw new Error(`fallback base "${fallback.base}" does not resolve`);
                 }
                 range = fallback.range;
@@ -463,28 +540,41 @@ export const reviewCommand: CommandSpec = {
             if (fs.existsSync(artifactAbs)) {
               diffText = fs.readFileSync(artifactAbs, "utf-8");
             }
+            let widenedRemaining = DIFF_GUARD.totalLines;
+            let widenedTruncated = false;
             for (const file of stale.staleFiles) {
-              const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
-              const res = spawnSync("git", ["diff", ref, "--", file], {
-                cwd: ctx.cwd,
-                encoding: "utf-8",
-              });
-              widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
+              const budget = Math.min(DIFF_GUARD.perFileLines, widenedRemaining);
+              const w = readWidenedDiff(ctx.cwd, range, file, budget);
+              widenedRemaining = Math.max(0, widenedRemaining - w.linesUsed);
+              if (w.truncated) widenedTruncated = true;
+              widenedDiffs.push({ file, diff: w.diff });
             }
+            fs.writeFileSync(
+              artifactAbs,
+              renderOpenArtifact({
+                step,
+                round: targetRound,
+                openFindings,
+                widened: stale.staleFiles,
+                diffText,
+                widenedDiffs,
+                widenedTruncated,
+              }),
+            );
           } else {
             fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+            fs.writeFileSync(
+              artifactAbs,
+              renderOpenArtifact({
+                step,
+                round: targetRound,
+                openFindings,
+                widened: stale.staleFiles,
+                diffText,
+                widenedDiffs,
+              }),
+            );
           }
-          fs.writeFileSync(
-            artifactAbs,
-            renderOpenArtifact({
-              step,
-              round: targetRound,
-              openFindings,
-              widened: stale.staleFiles,
-              diffText,
-              widenedDiffs,
-            }),
-          );
         }
 
         ctx.emit({
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index dc459e6ef..ea620c93c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -135,3 +135,4 @@
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797302248907,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":22,"lastConfirmed":1797302248907}
 {"schema":3,"ts":1797332516112,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797332516112}
+{"schema":3,"ts":1797337379210,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797337379210}
diff --git a/DETAILS.md b/DETAILS.md
index 7f3a4dce1..42171f881 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2561 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2563 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 4c12ca391..90c35f827 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -660,15 +660,28 @@ export const challengeCommand = {
                     confidenceMarked: f.confidenceMarked,
                     ...(f.prior !== undefined ? { prior: f.prior } : {}),
                 }));
-                const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge");
-                const priorChecks = allChecks.filter((c) => c.round < roundN);
-                const currentRoundCheckIds = new Set(allChecks.filter((c) => c.round === roundN).map((c) => c.id));
+                const allChecks = activeCheckRows(allStatusRows, "build", "build-challenge").filter((c) => c.round <= roundN);
                 let staleIds;
                 let widened = 0;
-                if (roundN >= 2 && priorChecks.length > 0) {
-                    const stale = checkStaleEvidence(priorChecks, ctx.cwd, ctx.log);
-                    widened = stale.staleFiles.length;
-                    staleIds = new Set([...stale.staleIds].filter((id) => !currentRoundCheckIds.has(id)));
+                if (roundN >= 2 && allChecks.length > 0) {
+                    const currentRoundChecks = allChecks.filter((c) => c.round === roundN);
+                    const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+                    const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, ctx.log);
+                    const freshCurrentIds = new Set();
+                    const freshCurrentKeys = new Set();
+                    for (const c of currentRoundChecks) {
+                        if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
+                            freshCurrentIds.add(c.id);
+                            freshCurrentKeys.add(c.key);
+                        }
+                    }
+                    const unsupersededPriorRejectedChecks = allChecks.filter((c) => c.round < roundN &&
+                        c.result === "rejected" &&
+                        !freshCurrentIds.has(c.id) &&
+                        !freshCurrentKeys.has(c.key));
+                    const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, ctx.log);
+                    staleIds = new Set([...currentStale.staleIds, ...priorStale.staleIds]);
+                    widened = new Set([...currentStale.staleFiles, ...priorStale.staleFiles]).size;
                 }
                 const derivedResult = deriveFindingStatuses({
                     findings: keptAsSnapshots,
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index b7a831dca..c045bc5b2 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -1279,7 +1279,7 @@ export const decisionsCommand = {
                 if (question === "CHECK_HARM") {
                     const continueCheck = items.length > 0 &&
                         !headlessRun(top) &&
-                        items.every((i) => /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
+                        items.every((i) => i.by === "owner" && /^(?:Run check|Skip check)\b/.test(i.decision ?? ""));
                     if (continueCheck) {
                         const target = resolveDecisionTarget("build", "challenge", undefined, {
                             openTakeover,
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 8007db68f..742626244 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -366,6 +366,9 @@ function stepProblem(part, q) {
  * runs it before it registers a pause no `decision-counts` row names yet.
  */
 export function newPauseProblem(text) {
+    const questionHeader = (decisionHeader(text).Question ?? "").trim();
+    if (questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM")
+        return null;
     for (const part of text.split(ITEM_SPLIT).slice(1)) {
         const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
         const problem = stepProblem(part, `Q${n}`);
@@ -405,6 +408,8 @@ export function itemProblem(text, loop, strict = false) {
         if ((own > 0 && offersStop) || (own === 0 && offersDecide))
             return "the `decision-counts` row's loop question was built for a different question count; re-run Decision Pause step 2's `decisions counts` block with the pause's own count flags, since the last row wins and a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`), then check again; a resume does not re-run it, so there this ends in the Failure Path";
     }
+    const questionHeader = (decisionHeader(text).Question ?? "").trim();
+    const ownerOnlyPause = questionHeader === "UNSETTLED" || questionHeader === "CHECK_HARM";
     for (const part of text.split(ITEM_SPLIT).slice(1)) {
         const n = Number(/^\*\*Q(\d+) — /.exec(part)?.[1] ?? 0);
         const headLine = part.split("\n", 1)[0] ?? "";
@@ -429,15 +434,18 @@ export function itemProblem(text, loop, strict = false) {
             if ((name ?? "").trim() === "" || effect.join(" — ").trim() === "")
                 return `${q}: option ${m[1]} needs a name and an effect: "${m[1]}) {name} — {what happens}"`;
         }
+        const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0].trim());
+        if (ownerOnlyPause && names.some((name) => /^Accept\b/i.test(name)))
+            return `${q}: ${questionHeader} pauses are owner-only hard blockers and must not offer an Accept option`;
         const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
-        const noRecAllowed = /^Question:[ \t]*(?:UNSETTLED|CHECK_HARM)\b/m.test(text);
         if (rec === undefined) {
-            if (!noRecAllowed)
+            if (!ownerOnlyPause)
                 return `${q} has no Recommended: line; write "Recommended: A) {name} — {reason}" or "Recommended: none — {why}"`;
         }
         else {
-            const names = optionLines.map((m) => (m[2] ?? "").split(" — ")[0].trim());
             const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+            if (ownerOnlyPause && recName.toLowerCase() !== "none")
+                return `${q}: ${questionHeader} pauses are owner-only hard blockers and must omit Recommended: or write "Recommended: none — {why}"`;
             if (!isHardBlocker(recName, names) && !names.includes(recName))
                 return `${q}: the recommended option "${recName}" is not one of its options`;
             if (strict) {
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index dd1adbfce..d3ffc6166 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -448,10 +448,16 @@ export function activeCheckRows(rows, workflow, step) {
     }
     return out;
 }
+const HEX_SHA_RE = /^[0-9a-f]{4,64}$/i;
+/** True when `value` is a non-empty hexadecimal git commit SHA (4..64 hex characters). */
+export function isHexSha(value) {
+    return typeof value === "string" && HEX_SHA_RE.test(value);
+}
 /**
  * Check whether any `finding-check` row's normalised `evidence.files` were touched in the
  * working tree since its recorded `sha`. Fails safe by marking every checked finding stale
- * if `git diff --name-only {sha}` errors.
+ * and returning all normalised evidence files if any `sha` is missing/non-hex or `git diff`
+ * errors.
  */
 export function checkStaleEvidence(checks, cwd, warn) {
     const staleIds = new Set();
@@ -459,12 +465,32 @@ export function checkStaleEvidence(checks, cwd, warn) {
     let diffFailed = false;
     if (checks.length === 0)
         return { staleIds, staleFiles: [], diffFailed };
-    const shas = [
-        ...new Set(checks.map((c) => c.sha).filter((s) => typeof s === "string" && s !== "")),
-    ];
+    const allEvidenceFiles = () => {
+        const out = new Set();
+        for (const c of checks) {
+            const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
+            for (const raw of evFiles) {
+                const norm = normalizeEvidenceFile(raw, cwd);
+                if (norm)
+                    out.add(norm);
+            }
+        }
+        return [...out].sort();
+    };
+    for (const c of checks) {
+        if (!isHexSha(c.sha)) {
+            diffFailed = true;
+            const label = typeof c.sha === "string" && c.sha !== "" ? c.sha : "missing";
+            warn?.(`[bkit-review] stale-evidence git diff failed for ${label}: treating all checked findings as stale`);
+            for (const row of checks)
+                staleIds.add(row.id);
+            return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
+        }
+    }
+    const shas = [...new Set(checks.map((c) => c.sha))];
     const changedBySha = new Map();
     for (const sha of shas) {
-        const res = spawnSync("git", ["diff", "--name-only", sha], {
+        const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"], {
             cwd,
             encoding: "utf-8",
         });
@@ -473,13 +499,14 @@ export function checkStaleEvidence(checks, cwd, warn) {
             warn?.(`[bkit-review] stale-evidence git diff failed for ${sha}: treating all checked findings as stale`);
             for (const c of checks)
                 staleIds.add(c.id);
-            return { staleIds, staleFiles: [], diffFailed };
+            return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
         }
         const files = new Set((res.stdout ?? "")
             .split(/\r?\n/)
             .map((l) => l.trim())
             .filter(Boolean)
-            .map((f) => normalizeEvidenceFile(f, cwd)));
+            .map((f) => normalizeEvidenceFile(f, cwd))
+            .filter(Boolean));
         changedBySha.set(sha, files);
     }
     for (const c of checks) {
@@ -489,7 +516,7 @@ export function checkStaleEvidence(checks, cwd, warn) {
         const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
         for (const raw of evFiles) {
             const norm = normalizeEvidenceFile(raw, cwd);
-            if (changed.has(norm)) {
+            if (norm && changed.has(norm)) {
                 staleIds.add(c.id);
                 staleFilesSet.add(norm);
             }
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 494b736b3..dc4b11179 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -5,11 +5,11 @@ import * as path from "node:path";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, EXIT } from "../lib.js";
-import { appendRecord, rawDirFor, tryWriteDiffArtifact } from "./context.js";
+import { appendRecord, DIFF_GUARD, PARTIAL_MARK, rawDirFor, tryWriteDiffArtifact, } from "./context.js";
 import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { activeCheckRows, activeRunRows, checkStaleEvidence, deriveFindingStatuses, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
+import { activeCheckRows, activeRunRows, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
 import { planCaps } from "./tests.js";
 import { scrubSecrets } from "./workflows.js";
@@ -117,9 +117,20 @@ function headSha(cwd) {
     return res.status === 0 ? res.stdout.trim() : "";
 }
 function commitResolves(cwd, sha) {
-    if (!sha)
+    if (!isHexSha(sha))
         return false;
-    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", `${sha}^{commit}`], {
+    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${sha}^{commit}`], {
+        cwd,
+        encoding: "utf-8",
+    });
+    return res.status === 0;
+}
+function refResolves(cwd, ref) {
+    if (isHexSha(ref))
+        return commitResolves(cwd, ref);
+    if (ref !== "origin/dev")
+        return false;
+    const res = spawnSync("git", ["rev-parse", "--verify", "--quiet", "--end-of-options", `${ref}^{commit}`], {
         cwd,
         encoding: "utf-8",
     });
@@ -146,13 +157,53 @@ function deriveFid(filePath, explicit) {
 function stripReviewPrefix(msg) {
     return msg.replace(/^\[bkit-review\]\s*/, "");
 }
+function readWidenedDiff(cwd, range, file, maxLines) {
+    if (maxLines <= 0) {
+        return {
+            diff: `# total line budget reached; ${file} not shown`,
+            linesUsed: 1,
+            truncated: true,
+        };
+    }
+    const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
+        cwd,
+        encoding: "utf-8",
+        maxBuffer: 1 << 29,
+    });
+    if (res.error || res.status !== 0 || !res.stdout) {
+        return { diff: "", linesUsed: 0, truncated: false };
+    }
+    const raw = res.stdout.trimEnd();
+    if (!raw)
+        return { diff: "", linesUsed: 0, truncated: false };
+    const lines = raw.split("\n");
+    if (lines.length <= maxLines) {
+        return { diff: raw, linesUsed: lines.length, truncated: false };
+    }
+    const kept = lines.slice(0, maxLines);
+    kept.push(`# ${lines.length - maxLines} more lines of ${file} not shown`);
+    return { diff: kept.join("\n"), linesUsed: kept.length, truncated: true };
+}
 function renderOpenArtifact(opts) {
-    const lines = [
-        `# Open Review Findings (${opts.step}, round ${opts.round})`,
-        "",
-        "## Open Findings",
-        "",
-    ];
+    const partialPrefix = `# ${PARTIAL_MARK}:`;
+    let partialLine;
+    let diffBody = opts.diffText;
+    if (diffBody) {
+        const firstNl = diffBody.indexOf("\n");
+        const firstLine = firstNl === -1 ? diffBody : diffBody.slice(0, firstNl);
+        if (firstLine.startsWith(partialPrefix)) {
+            partialLine = firstLine;
+            diffBody = firstNl === -1 ? "" : diffBody.slice(firstNl + 1).replace(/^\n+/, "");
+        }
+    }
+    if (!partialLine && opts.widenedTruncated) {
+        partialLine = `${partialPrefix} widened file diffs were truncated at ${DIFF_GUARD.perFileLines} lines per file (${DIFF_GUARD.totalLines} lines total). Say "${PARTIAL_MARK}" in any verdict read from this file.`;
+    }
+    const lines = [];
+    if (partialLine) {
+        lines.push(partialLine, "");
+    }
+    lines.push(`# Open Review Findings (${opts.step}, round ${opts.round})`, "", "## Open Findings", "");
     if (opts.openFindings.length === 0) {
         lines.push("None.");
     }
@@ -166,8 +217,8 @@ function renderOpenArtifact(opts) {
             }
         }
     }
-    if (opts.diffText) {
-        lines.push("", `## Round ${opts.round} Scope Diff`, "", opts.diffText.trimEnd());
+    if (diffBody && diffBody.trim()) {
+        lines.push("", `## Round ${opts.round} Scope Diff`, "", diffBody.trimEnd());
     }
     if (opts.widened.length > 0) {
         lines.push("", "## Widened Files (Stale Evidence)", "");
@@ -371,7 +422,7 @@ export const reviewCommand = {
                             ctx.log(`round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`);
                             try {
                                 const fallback = defaultRange(ctx.cwd);
-                                if (!commitResolves(ctx.cwd, fallback.base)) {
+                                if (!refResolves(ctx.cwd, fallback.base)) {
                                     throw new Error(`fallback base "${fallback.base}" does not resolve`);
                                 }
                                 range = fallback.range;
@@ -393,26 +444,37 @@ export const reviewCommand = {
                         if (fs.existsSync(artifactAbs)) {
                             diffText = fs.readFileSync(artifactAbs, "utf-8");
                         }
+                        let widenedRemaining = DIFF_GUARD.totalLines;
+                        let widenedTruncated = false;
                         for (const file of stale.staleFiles) {
-                            const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
-                            const res = spawnSync("git", ["diff", ref, "--", file], {
-                                cwd: ctx.cwd,
-                                encoding: "utf-8",
-                            });
-                            widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
+                            const budget = Math.min(DIFF_GUARD.perFileLines, widenedRemaining);
+                            const w = readWidenedDiff(ctx.cwd, range, file, budget);
+                            widenedRemaining = Math.max(0, widenedRemaining - w.linesUsed);
+                            if (w.truncated)
+                                widenedTruncated = true;
+                            widenedDiffs.push({ file, diff: w.diff });
                         }
+                        fs.writeFileSync(artifactAbs, renderOpenArtifact({
+                            step,
+                            round: targetRound,
+                            openFindings,
+                            widened: stale.staleFiles,
+                            diffText,
+                            widenedDiffs,
+                            widenedTruncated,
+                        }));
                     }
                     else {
                         fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+                        fs.writeFileSync(artifactAbs, renderOpenArtifact({
+                            step,
+                            round: targetRound,
+                            openFindings,
+                            widened: stale.staleFiles,
+                            diffText,
+                            widenedDiffs,
+                        }));
                     }
-                    fs.writeFileSync(artifactAbs, renderOpenArtifact({
-                        step,
-                        round: targetRound,
-                        openFindings,
-                        widened: stale.staleFiles,
-                        diffText,
-                        widenedDiffs,
-                    }));
                 }
                 ctx.emit({
                     step,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index edf6762f0..9cd1e108d 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2561 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2563 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -295,7 +295,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>20 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>67 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
@@ -442,6 +442,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_review -->|14| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
@@ -454,7 +455,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_review -->|13| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
@@ -837,7 +837,7 @@ flowchart LR
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
   linkStyle 91 stroke:#59636e,stroke-width:6px
-  linkStyle 92 stroke:#59636eb3,stroke-width:3px
+  linkStyle 92 stroke:#59636e,stroke-width:6px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
   linkStyle 95 stroke:#59636eb3,stroke-width:3px
