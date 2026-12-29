diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 37fdce889..1d80e3316 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -3090,4 +3090,53 @@ describe("bkit challenge merge — shared findings integration", () => {
     expect(accepted.locations.has("src/crit.ts:30")).toBe(false);
     expect(accepted.locations.has("src/legacy.ts:44")).toBe(true);
   });
+
+  it("challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish", async () => {
+    write(PLAN, plan(2));
+    writeStatus([
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: "2026-10-01T00:01:00Z",
+        attempt: 1,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: [R1],
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/legacy.ts:10|HIGH|Legacy roundless bug",
+            severity: "HIGH",
+            location: "src/legacy.ts:10",
+            title: "Legacy roundless bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+    write(
+      R1,
+      richReport({
+        sev: "HIGH",
+        loc: "src/legacy.ts:10",
+        title: "Legacy roundless bug",
+        confidence: "likely",
+        prior: "C1-1",
+      }),
+    );
+
+    const r = await merge(...args([R1], 2));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      unknownPrior: 0,
+      cameBack: 1,
+    });
+    const ids = findIdsInAdditiveFields(r.json as Record<string, unknown>);
+    expect(ids).toContain("C1-1");
+    expect(ids).not.toContain("C2-1");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 49cefd887..0f36df33a 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -808,13 +808,11 @@ export const challengeCommand: CommandSpec = {
         const statusFile = path.join(logDir, "status.jsonl");
         const allStatusRows = fs.existsSync(statusFile) ? readStatusEvents(statusFile) : [];
         const activeRows = activeRunRows(allStatusRows, "build");
-        const priorRows = activeRows.filter(
-          (r) =>
-            r.type === "step-done" &&
-            r.step === "build-challenge" &&
-            typeof r.round === "number" &&
-            r.round < roundN,
-        );
+        const priorRows = activeRows.filter((r) => {
+          if (r.type !== "step-done" || r.step !== "build-challenge") return false;
+          const rowRound = typeof r.round === "number" ? r.round : 1;
+          return rowRound < roundN;
+        });
         const priorIds = new Set<string>();
         const priorById = new Map<string, SnapshotFinding>();
         for (const r of priorRows) {
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7bb7680d5..afb52d58f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5833,4 +5833,43 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
       expect(checked.code, `${question} with Accept option should fail`).not.toBe(0);
     }
   });
+
+  it("decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted", async () => {
+    const { root, status, file } = setupChallengePause({
+      question: "UNSETTLED",
+      from: "summary",
+      items: unsettledItems,
+      answers: [],
+    });
+    await countAndAnswer(root, status, file, [
+      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
+    ]);
+
+    const first = await run(["decisions", "route", `--file=${file}`], root);
+    expect(first.code, first.err).toBe(0);
+    expect(first.json).toMatchObject({
+      route: "challenge",
+      step: "build-challenge",
+      number: 11,
+      subStep: 1,
+      granted: true,
+      challengeRound: 3,
+      challengeDone: false,
+    });
+    expect(readAllowances(status)).toHaveLength(1);
+
+    const second = await run(["decisions", "route", `--file=${file}`], root);
+    expect(second.code, second.err).toBe(0);
+    expect(second.json).toMatchObject({
+      route: "challenge",
+      step: "build-challenge",
+      number: 11,
+      subStep: 1,
+      granted: false,
+      challengeRound: 3,
+      challengeDone: false,
+    });
+    expect(readAllowances(status)).toHaveLength(1);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 5aebd9ff1..848a57cde 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -46,7 +46,6 @@ import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../l
 import {
   askPoint,
   askSetting,
-  continuedByOwner,
   frozenAskSetting,
   grantCount,
   grantLoopAllowance,
@@ -1514,12 +1513,10 @@ export const decisionsCommand: CommandSpec = {
         const items = decisionItems(readIf, file);
         const question = header.Question ?? "";
         if (question === "UNSETTLED") {
-          const allTryAgain =
-            items.length > 0 && items.every((i) => /^Try again\b/.test(i.decision ?? ""));
           const ownerContinued =
-            allTryAgain &&
+            items.length > 0 &&
             !headlessRun(top) &&
-            continuedByOwner(statusFile, "build", "build.challenge");
+            items.every((i) => i.by === "owner" && /^Try again\b/.test(i.decision ?? ""));
           if (ownerContinued) {
             const challengeValue = Math.max(
               0,
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 624707922..b96cba230 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1245,4 +1245,83 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
     expect(matched.cameBack).toBe(2);
     expect(matched.findings.map((f) => f.match)).toEqual(["cited", "cited"]);
   });
+
+  it("assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot", () => {
+    const assigned = assignFindingIds(
+      [
+        {
+          location: "src/a.ts:10",
+          severity: "HIGH" as const,
+          title: "First finding citing C2-2",
+          prior: "C2-2",
+        },
+        {
+          location: "src/b.ts:20",
+          severity: "HIGH" as const,
+          title: "Second finding at sequential slot 2",
+        },
+      ],
+      {
+        prefix: "C",
+        round: 2,
+        priorIds: new Set(["C2-2"]),
+      },
+    );
+
+    expect(assigned.unknownPrior).toBe(0);
+    expect(assigned.findings[0]?.id).toBe("C2-2");
+    expect(assigned.findings[1]?.id).not.toBe("C2-2");
+    expect(assigned.findings[1]?.id).toMatch(/^C2-\d+$/);
+    expect(new Set(assigned.findings.map((f) => f.id)).size).toBe(2);
+  });
+
+  it("mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer", () => {
+    const unmarkedBlock = [
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Potential race condition",
+      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10`",
+      "  - **DONE WHEN:** Race condition is fixed.",
+      "  - **TEST FIRST:**",
+      "    - `src/a.test.ts` `guards race`",
+      "<!-- bkit:task 1 end -->",
+    ].join("\n");
+    const possibleBlock = [
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Potential race condition",
+      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Confidence:** possible",
+      "  - **DONE WHEN:** Race condition is fixed.",
+      "  - **TEST FIRST:**",
+      "    - `src/a.test.ts` `guards race`",
+      "<!-- bkit:task 1 end -->",
+    ].join("\n");
+
+    const unmarked = parseFindings(
+      challengeReport([unmarkedBlock], "CONCERNS", 1),
+      "build-challenge-1.md",
+      "/repo",
+    );
+    const possible = parseFindings(
+      challengeReport([possibleBlock], "CONCERNS", 1),
+      "build-challenge-2.md",
+      "/repo",
+    );
+    expect(unmarked[0]?.confidenceMarked).toBe(false);
+    expect(unmarked[0]?.confidence).toBe("likely");
+    expect(possible[0]?.confidenceMarked).toBe(true);
+    expect(possible[0]?.confidence).toBe("possible");
+
+    const unmarkedFirst = mergeFindings([unmarked, possible], new Set());
+    expect(unmarkedFirst.findings).toHaveLength(1);
+    expect(unmarkedFirst.findings[0]).toMatchObject({
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+
+    const possibleFirst = mergeFindings([possible, unmarked], new Set());
+    expect(possibleFirst.findings).toHaveLength(1);
+    expect(possibleFirst.findings[0]).toMatchObject({
+      confidence: "possible",
+      confidenceMarked: true,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index 17c978d7a..40018a0b4 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -505,7 +505,10 @@ export function mergeFindings(
       continue;
     }
     const keptGoal = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-    const fStronger = confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+    const fStronger =
+      f.confidenceMarked !== prior.confidenceMarked
+        ? f.confidenceMarked
+        : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
     const confidence = fStronger ? f.confidence : prior.confidence;
     const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
     const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
@@ -557,7 +560,8 @@ export function assignFindingIds<
   const used = new Set<string>();
   const out = findings.map((f, i) => {
     const key = findingKey(f.location, f.severity, f.title);
-    let id = `${opts.prefix}${opts.round}-${i + 1}`;
+    let nextSlot = i + 1;
+    let id = `${opts.prefix}${opts.round}-${nextSlot}`;
     if (f.prior !== undefined) {
       if (opts.priorIds?.has(f.prior) && !used.has(f.prior)) {
         id = f.prior;
@@ -565,6 +569,10 @@ export function assignFindingIds<
         unknownPrior++;
       }
     }
+    while (used.has(id)) {
+      nextSlot++;
+      id = `${opts.prefix}${opts.round}-${nextSlot}`;
+    }
     used.add(id);
     return { ...f, id, key };
   });
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index 63c1dda0f..4ee00d2bd 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -1434,4 +1434,53 @@ describe("bkit review unit", () => {
     expect(res.json?.unsettledHigh).toEqual([]);
     expect(res.json?.widened).toEqual([]);
   });
+
+  it("review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Dropped finding from attempt 1");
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
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Dropped finding from attempt 1",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:06:00Z",
+        round: 1,
+        attempt: 2,
+        parentSha: sha,
+        verdict: "PASS",
+        challengeFindings: [],
+      },
+    ]);
+
+    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
+    expect(res.code, res.err).toBe(0);
+    expect(res.json?.round).toBe(1);
+    expect(res.json?.findings).toEqual([]);
+    expect(res.json?.unsettledHigh).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 3e61b3f33..319098edc 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -124,18 +124,24 @@ function foldedStepSnapshot(
   requestedRound?: number,
 ): { row?: StatusRow; findings: SnapshotFinding[]; round: number } {
   const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+  const normalizedRound = (r: StatusRow): number => (typeof r.round === "number" ? r.round : 1);
   const latest =
     requestedRound !== undefined
-      ? (stepRows.filter((r) => r.round === requestedRound).at(-1) ?? stepRows.at(-1))
+      ? (stepRows.filter((r) => normalizedRound(r) === requestedRound).at(-1) ?? stepRows.at(-1))
       : stepRows.at(-1);
   if (!latest) return { findings: [], round: requestedRound ?? 1 };
-  const targetRound = requestedRound ?? (typeof latest.round === "number" ? latest.round : 1);
+  const targetRound = requestedRound ?? normalizedRound(latest);
+  const latestByRound = new Map<number, StatusRow>();
+  for (const r of stepRows) {
+    const rowRound = normalizedRound(r);
+    if (rowRound > targetRound) continue;
+    latestByRound.set(rowRound, r);
+  }
   const folded: SnapshotFinding[] = [];
   const idxByKey = new Map<string, number>();
   const idxById = new Map<string, number>();
-  for (const r of stepRows) {
-    const rowRound = typeof r.round === "number" ? r.round : 1;
-    if (rowRound > targetRound) continue;
+  for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
+    const r = latestByRound.get(rowRound)!;
     const raw = r.challengeFindings ?? r.reviewFindings;
     const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
     for (const f of findings) {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 1d6c72429..712615ff4 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2584,4 +2584,43 @@ describe("modelsBlock", TIMEOUT, () => {
       buildBlock([started, round1Done, round1Check, round2Done], [], []).challenge?.verdict,
     ).toBe("CONCERNS");
   });
+
+  it("buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict", () => {
+    const started: StatusEvent = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const attempt1Null: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 1,
+      round: 1,
+      verdict: "CONCERNS",
+      failures: 1,
+      at: "2026-10-01T00:01:00Z",
+      challengeFindings: null,
+    };
+    const attempt2Pass: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 2,
+      round: 1,
+      verdict: "PASS",
+      failures: 0,
+      at: "2026-10-01T00:02:00Z",
+      challengeFindings: [],
+    };
+    expect(buildBlock([started, attempt1Null, attempt2Pass], [], []).challenge?.verdict).toBe(
+      "PASS",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 458c39532..4b66110bc 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -298,14 +298,19 @@ export function buildBlock(
     const latestCh = activeChallengeSteps.at(-1);
     if (latestCh !== undefined) {
       const round = typeof latestCh.round === "number" ? latestCh.round : 1;
+      const latestByRound = new Map<number, (typeof activeChallengeSteps)[number]>();
+      for (const r of activeChallengeSteps) {
+        const rowRound = typeof r.round === "number" ? r.round : 1;
+        if (rowRound > round) continue;
+        latestByRound.set(rowRound, r);
+      }
       const folded: SnapshotFinding[] = [];
       const idxByKey = new Map<string, number>();
       const idxById = new Map<string, number>();
       let hasSnapshot = false;
       let missingReport = false;
-      for (const r of activeChallengeSteps) {
-        const rowRound = typeof r.round === "number" ? r.round : 1;
-        if (rowRound > round) continue;
+      for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
+        const r = latestByRound.get(rowRound)!;
         if (r.challengeFindings === null) {
           missingReport = true;
           continue;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 6345290c7..91cc2e6cd 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -6624,4 +6624,90 @@ describe("steps finish build-challenge shared findings", () => {
       vi.unstubAllEnvs();
     }
   });
+
+  it("steps finish excludes same-round attempts from priorIds on a reformat retry", async () => {
+    const cwd = repo();
+    const statusLines = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:05:00Z",
+        attempt: 1,
+        round: 2,
+        verdict: "CONCERNS",
+        failures: 0,
+        artifacts: ["logs/challenge.md"],
+        challengeFindings: [
+          {
+            id: "C2-1",
+            key: "a.ts:10|HIGH|Attempt 1 first finding",
+            severity: "HIGH",
+            location: "a.ts:10",
+            title: "Attempt 1 first finding",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C2-2",
+            key: "b.ts:20|HIGH|Attempt 1 second finding",
+            severity: "HIGH",
+            location: "b.ts:20",
+            title: "Attempt 1 second finding",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ];
+    write(
+      cwd,
+      "logs/status.jsonl",
+      statusLines.map((row) => JSON.stringify(row)).join("\n") + "\n",
+    );
+    write(
+      cwd,
+      "logs/challenge.md",
+      [
+        "Verdict: CONCERNS",
+        "Failures: 0",
+        "<!-- verdict:end -->",
+        "## Findings Log",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** First retried finding.",
+        "  **Severity:** HIGH · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** likely · **Prior:** C2-2",
+        "  - **DONE WHEN:** First finding is fixed.",
+        "  - **TEST FIRST:**",
+        "    - `a.test.ts` `first retried` fails on bug",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Second retried finding.",
+        "  **Severity:** HIGH · **Fixable:** true · **Location:** `b.ts:20` · **Confidence:** likely",
+        "  - **DONE WHEN:** Second finding is fixed.",
+        "  - **TEST FIRST:**",
+        "    - `b.test.ts` `second retried` fails on bug",
+        "<!-- bkit:task 2 end -->",
+      ].join("\n"),
+    );
+
+    const r = await run(cwd, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-challenge",
+      "--attempt=2",
+      "--field=round=2",
+      "--agent=bkit-build-challenge-1",
+      "--artifact=logs/challenge.md",
+      "--commit=none",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    const snapshot = r.json.row.challengeFindings as Array<{ id: string }>;
+    expect(snapshot.map((f) => f.id)).toEqual(["C2-1", "C2-2"]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 84c77868a..9f4493a09 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1670,9 +1670,11 @@ async function finish(ctx: RunContext): Promise<number> {
       if (fs.existsSync(file)) {
         for (const r of activeRunRows(readStatusRows(file), workflow)) {
           if (r.type !== "step-done" || r.step !== "build-challenge") continue;
+          const rowRound = typeof r.round === "number" ? r.round : 1;
+          if (rowRound >= roundNum) continue;
           const snap = snapshotFindings(r.challengeFindings, {
             prefix: "C",
-            round: typeof r.round === "number" ? r.round : 1,
+            round: rowRound,
           });
           if (snap) for (const item of snap) priorIds.add(item.id);
         }
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index 0bcbbfe47..63505bf44 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -1,5 +1,6 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
 import {
+  activeRunRows,
   assignFindingIds,
   deriveFindingStatuses,
   findingGoal,
@@ -66,6 +67,7 @@ export function taskVerified(input: SummaryInput, task: Task, after: number): bo
 
 export interface RejectedSummaryItem {
   id: string;
+  key: string;
   severity: string;
   location: string;
   title: string;
@@ -75,6 +77,7 @@ export interface RejectedSummaryItem {
 
 export interface UnsettledSummaryItem {
   id: string;
+  key: string;
   severity: string;
   location: string;
   title: string;
@@ -88,14 +91,28 @@ export interface ChallengeResolution {
   rejected: RejectedSummaryItem[];
   unsettledHigh: UnsettledSummaryItem[];
   unmarkedConfidence: number;
+  unmarkedFindings: Array<{ id: string; key: string }>;
   effectiveVerdict: ReviewVerdict;
   flooredVerdict: ReviewVerdict;
 }
 
+/** Latest active-run `build-challenge` round so later-round checks settle earlier-round findings. */
+function latestChallengeRound(rows: readonly Row[], fallbackRound: number): number {
+  let maxRound = fallbackRound;
+  for (const r of activeRunRows(rows as StatusRow[], "build")) {
+    if (r.type === "step-done" && r.step === "build-challenge") {
+      const rRound = typeof r.round === "number" ? r.round : 1;
+      if (rRound > maxRound) maxRound = rRound;
+    }
+  }
+  return maxRound;
+}
+
 /** Derive the floored `reviewVerdict` for a single `build-challenge` `step-done` row. */
 export function challengeRowVerdict(input: SummaryInput, row: Row, tasks: Task[]): ReviewVerdict {
   const header = typeof row.verdict === "string" ? row.verdict : "PASS";
   const round = typeof row.round === "number" ? row.round : 1;
+  const checkRound = latestChallengeRound(input.rows, round);
   const snap = snapshotFindings(row.challengeFindings, { prefix: "C", round });
   if (snap === undefined) {
     return reviewVerdict({
@@ -117,7 +134,7 @@ export function challengeRowVerdict(input: SummaryInput, row: Row, tasks: Task[]
     rows: input.rows as StatusRow[],
     workflow: "build",
     step: "build-challenge",
-    round,
+    round: checkRound,
     planTasks: tasks,
     acceptedKeys: accepted.keys,
     acceptedLocations: accepted.locations,
@@ -165,6 +182,7 @@ export function challengeResolution(
       rejected: [],
       unsettledHigh: [],
       unmarkedConfidence: 0,
+      unmarkedFindings: [],
       effectiveVerdict: "PASS",
       flooredVerdict: "PASS",
     };
@@ -202,6 +220,7 @@ export function challengeResolution(
         rejected: [],
         unsettledHigh: [],
         unmarkedConfidence: 0,
+        unmarkedFindings: [],
         effectiveVerdict: header === "FAIL" ? "FAIL" : header === "CONCERNS" ? "CONCERNS" : "PASS",
         flooredVerdict: "PASS",
       };
@@ -217,12 +236,13 @@ export function challengeResolution(
     workflow: "build",
     fallbackFindings: findings,
   });
+  const checkRound = latestChallengeRound(input.rows, round);
   const derivedResult = deriveFindingStatuses({
     findings,
     rows: input.rows as StatusRow[],
     workflow: "build",
     step: "build-challenge",
-    round,
+    round: checkRound,
     planTasks: tasks,
     acceptedKeys: accepted.keys,
     acceptedLocations: accepted.locations,
@@ -236,7 +256,10 @@ export function challengeResolution(
     headerVerdict: "PASS",
     derived: derivedResult.findings,
   });
-  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+  const unmarkedFindings = findings
+    .filter((f) => !f.confidenceMarked)
+    .map((f) => ({ id: f.id, key: f.key }));
+  const unmarkedConfidence = unmarkedFindings.length;
 
   const result: ChallengeResolution = {
     resolved: [],
@@ -245,6 +268,7 @@ export function challengeResolution(
     rejected: [],
     unsettledHigh: [],
     unmarkedConfidence,
+    unmarkedFindings,
     effectiveVerdict,
     flooredVerdict,
   };
@@ -253,6 +277,7 @@ export function challengeResolution(
       const rejCheck = d.checks.filter((c) => c.result === "rejected").at(-1);
       result.rejected.push({
         id: d.id,
+        key: d.key,
         severity: d.severity,
         location: d.location,
         title: d.title,
@@ -265,6 +290,7 @@ export function challengeResolution(
       const lastCheck = d.checks.at(-1);
       result.unsettledHigh.push({
         id: d.id,
+        key: d.key,
         severity: d.severity,
         location: d.location,
         title: d.title,
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 6be16895a..97938e6ee 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3120,4 +3120,122 @@ describe("buildSummary", () => {
     );
     expect(s.verdict).toBe("FAIL");
   });
+
+  it("buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists", () => {
+    const started = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const critFinding = {
+      id: "C1-1",
+      key: "src/c.ts:10|CRITICAL|Possible critical finding",
+      severity: "CRITICAL",
+      location: "src/c.ts:10",
+      title: "Possible critical finding",
+      goal: "in",
+      confidence: "possible",
+      confidenceMarked: true,
+    };
+    const unmarkedFinding = {
+      id: "C1-2",
+      key: "src/m.ts:20|MEDIUM|Unmarked medium finding",
+      severity: "MEDIUM",
+      location: "src/m.ts:20",
+      title: "Unmarked medium finding",
+      goal: "in",
+      confidence: "likely",
+      confidenceMarked: false,
+    };
+    const round1 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      attempt: 1,
+      round: 1,
+      verdict: "FAIL",
+      failures: 1,
+      artifacts: ["logs/challenge-1.md"],
+      challengeFindings: [critFinding, unmarkedFinding],
+    };
+    const round1UnsettledCheck = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:01:00Z",
+      id: "C1-1",
+      key: critFinding.key,
+      step: "build-challenge",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "ran",
+      why: "inconclusive in round 1",
+      evidence: { run: "pnpm test", files: ["src/c.ts"] },
+      sha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+    };
+    const round2 = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      attempt: 1,
+      round: 2,
+      verdict: "FAIL",
+      failures: 1,
+      artifacts: ["logs/challenge-2.md"],
+      challengeFindings: [
+        { ...critFinding, prior: "C1-1" },
+        { ...unmarkedFinding, prior: "C1-2" },
+      ],
+    };
+    const round2RejectedCrit = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:02:00Z",
+      id: "C1-1",
+      key: critFinding.key,
+      step: "build-challenge",
+      round: 2,
+      attempt: 1,
+      result: "rejected",
+      basis: "ran",
+      why: "disproved by regression run in round 2",
+      evidence: { run: "pnpm test", files: ["src/c.ts"] },
+      sha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+    };
+    const round2RejectedUnmarked = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:02:30Z",
+      id: "C1-2",
+      key: unmarkedFinding.key,
+      step: "build-challenge",
+      round: 2,
+      attempt: 1,
+      result: "rejected",
+      basis: "ran",
+      why: "not reproducible in round 2",
+      evidence: { run: "pnpm test", files: ["src/m.ts"] },
+      sha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+    };
+    const s = buildSummary(
+      input({
+        rows: [
+          started,
+          round1,
+          round1UnsettledCheck,
+          round2,
+          round2RejectedCrit,
+          round2RejectedUnmarked,
+        ],
+      }),
+    );
+    expect(s.verdict).toBe("PASS");
+    expect(s.markdown).not.toContain("### Unsettled High/Critical Findings");
+    expect(s.markdown).toContain("### Rejected Findings");
+    const critRejectedLines = s.markdown
+      .split("\n")
+      .filter((line) => line.startsWith("- C1-1 CRITICAL src/c.ts:10"));
+    expect(critRejectedLines).toHaveLength(1);
+    expect(s.markdown).toContain("- unmarkedConfidence: 1");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 53299c7b1..03911ac2c 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -468,7 +468,14 @@ export function buildSummary(input: SummaryInput): Summary {
   const resolvedFindings: string[] = [];
   const rejectedFindings: RejectedSummaryItem[] = [];
   const unsettledHighFindings: UnsettledSummaryItem[] = [];
-  let totalUnmarkedConfidence = 0;
+  const unmarkedFindings: Array<{ id: string; key: string }> = [];
+  const mergeByFinding = <T extends { id: string; key: string }>(target: T[], incoming: T[]) => {
+    for (const item of incoming) {
+      const idx = target.findIndex((x) => x.key === item.key || x.id === item.id);
+      if (idx >= 0) target[idx] = item;
+      else target.push(item);
+    }
+  };
   const reassessed: string[] = [];
   const read = (rel: string) => input.read(rel);
 
@@ -563,9 +570,9 @@ export function buildSummary(input: SummaryInput): Summary {
     if (workflow === "build" && g.step === "build-challenge") {
       const assessment = challengeResolution(input, row, index, tasks);
       if (assessment !== undefined) {
-        rejectedFindings.push(...assessment.rejected);
-        unsettledHighFindings.push(...assessment.unsettledHigh);
-        totalUnmarkedConfidence += assessment.unmarkedConfidence;
+        mergeByFinding(rejectedFindings, assessment.rejected);
+        mergeByFinding(unsettledHighFindings, assessment.unsettledHigh);
+        mergeByFinding(unmarkedFindings, assessment.unmarkedFindings);
         if (
           assessment.effectiveVerdict === "FAIL" ||
           assessment.effectiveVerdict === "CONCERNS" ||
@@ -877,6 +884,7 @@ export function buildSummary(input: SummaryInput): Summary {
       out.push(
         `- challenge-1 skipped: small change (${String(gate.linesChanged)} lines, ${String(gate.filesChanged)} files)`,
       );
+    const totalUnmarkedConfidence = unmarkedFindings.length;
     const hasValidationSummary =
       rejectedFindings.length > 0 ||
       unsettledHighFindings.length > 0 ||
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index d580d0f2f..85d7706c9 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -602,10 +602,12 @@ export const challengeCommand = {
                 const statusFile = path.join(logDir, "status.jsonl");
                 const allStatusRows = fs.existsSync(statusFile) ? readStatusEvents(statusFile) : [];
                 const activeRows = activeRunRows(allStatusRows, "build");
-                const priorRows = activeRows.filter((r) => r.type === "step-done" &&
-                    r.step === "build-challenge" &&
-                    typeof r.round === "number" &&
-                    r.round < roundN);
+                const priorRows = activeRows.filter((r) => {
+                    if (r.type !== "step-done" || r.step !== "build-challenge")
+                        return false;
+                    const rowRound = typeof r.round === "number" ? r.round : 1;
+                    return rowRound < roundN;
+                });
                 const priorIds = new Set();
                 const priorById = new Map();
                 for (const r of priorRows) {
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c045bc5b2..0e2b61fa5 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -33,7 +33,7 @@ import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
-import { askPoint, askSetting, continuedByOwner, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
+import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
 import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
@@ -1216,10 +1216,9 @@ export const decisionsCommand = {
                 const items = decisionItems(readIf, file);
                 const question = header.Question ?? "";
                 if (question === "UNSETTLED") {
-                    const allTryAgain = items.length > 0 && items.every((i) => /^Try again\b/.test(i.decision ?? ""));
-                    const ownerContinued = allTryAgain &&
+                    const ownerContinued = items.length > 0 &&
                         !headlessRun(top) &&
-                        continuedByOwner(statusFile, "build", "build.challenge");
+                        items.every((i) => i.by === "owner" && /^Try again\b/.test(i.decision ?? ""));
                     if (ownerContinued) {
                         const challengeValue = Math.max(0, ...activeDoneSteps(runs, "build", { step: "build-challenge" }).map((s) => {
                             const round = Number(s.round);
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index bb5fb516f..642586468 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -363,7 +363,9 @@ export function mergeFindings(reports, accepted) {
             continue;
         }
         const keptGoal = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
-        const fStronger = confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
+        const fStronger = f.confidenceMarked !== prior.confidenceMarked
+            ? f.confidenceMarked
+            : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
         const confidence = fStronger ? f.confidence : prior.confidence;
         const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
         const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
@@ -407,7 +409,8 @@ export function assignFindingIds(findings, opts) {
     const used = new Set();
     const out = findings.map((f, i) => {
         const key = findingKey(f.location, f.severity, f.title);
-        let id = `${opts.prefix}${opts.round}-${i + 1}`;
+        let nextSlot = i + 1;
+        let id = `${opts.prefix}${opts.round}-${nextSlot}`;
         if (f.prior !== undefined) {
             if (opts.priorIds?.has(f.prior) && !used.has(f.prior)) {
                 id = f.prior;
@@ -416,6 +419,10 @@ export function assignFindingIds(findings, opts) {
                 unknownPrior++;
             }
         }
+        while (used.has(id)) {
+            nextSlot++;
+            id = `${opts.prefix}${opts.round}-${nextSlot}`;
+        }
         used.add(id);
         return { ...f, id, key };
     });
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 36a6d9527..23b3609ad 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -86,19 +86,25 @@ function latestStepSnapshot(active, step, round) {
 }
 function foldedStepSnapshot(active, step, requestedRound) {
     const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+    const normalizedRound = (r) => (typeof r.round === "number" ? r.round : 1);
     const latest = requestedRound !== undefined
-        ? (stepRows.filter((r) => r.round === requestedRound).at(-1) ?? stepRows.at(-1))
+        ? (stepRows.filter((r) => normalizedRound(r) === requestedRound).at(-1) ?? stepRows.at(-1))
         : stepRows.at(-1);
     if (!latest)
         return { findings: [], round: requestedRound ?? 1 };
-    const targetRound = requestedRound ?? (typeof latest.round === "number" ? latest.round : 1);
-    const folded = [];
-    const idxByKey = new Map();
-    const idxById = new Map();
+    const targetRound = requestedRound ?? normalizedRound(latest);
+    const latestByRound = new Map();
     for (const r of stepRows) {
-        const rowRound = typeof r.round === "number" ? r.round : 1;
+        const rowRound = normalizedRound(r);
         if (rowRound > targetRound)
             continue;
+        latestByRound.set(rowRound, r);
+    }
+    const folded = [];
+    const idxByKey = new Map();
+    const idxById = new Map();
+    for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
+        const r = latestByRound.get(rowRound);
         const raw = r.challengeFindings ?? r.reviewFindings;
         const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
         for (const f of findings) {
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 087960b6e..bd26918c4 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -229,15 +229,20 @@ export function buildBlock(rows, plans, deferrals) {
         const latestCh = activeChallengeSteps.at(-1);
         if (latestCh !== undefined) {
             const round = typeof latestCh.round === "number" ? latestCh.round : 1;
+            const latestByRound = new Map();
+            for (const r of activeChallengeSteps) {
+                const rowRound = typeof r.round === "number" ? r.round : 1;
+                if (rowRound > round)
+                    continue;
+                latestByRound.set(rowRound, r);
+            }
             const folded = [];
             const idxByKey = new Map();
             const idxById = new Map();
             let hasSnapshot = false;
             let missingReport = false;
-            for (const r of activeChallengeSteps) {
-                const rowRound = typeof r.round === "number" ? r.round : 1;
-                if (rowRound > round)
-                    continue;
+            for (const rowRound of [...latestByRound.keys()].sort((a, b) => a - b)) {
+                const r = latestByRound.get(rowRound);
                 if (r.challengeFindings === null) {
                     missingReport = true;
                     continue;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 349a795c7..14fa0cd4e 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1351,9 +1351,12 @@ async function finish(ctx) {
                 for (const r of activeRunRows(readStatusRows(file), workflow)) {
                     if (r.type !== "step-done" || r.step !== "build-challenge")
                         continue;
+                    const rowRound = typeof r.round === "number" ? r.round : 1;
+                    if (rowRound >= roundNum)
+                        continue;
                     const snap = snapshotFindings(r.challengeFindings, {
                         prefix: "C",
-                        round: typeof r.round === "number" ? r.round : 1,
+                        round: rowRound,
                     });
                     if (snap)
                         for (const item of snap)
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index fd23199dd..3ef0528c2 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,5 +1,5 @@
 import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
-import { assignFindingIds, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
+import { activeRunRows, assignFindingIds, deriveFindingStatuses, findingGoal, findingKey, mergeFindings, normalizeLocation, parseFindings, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
     : [];
@@ -30,10 +30,23 @@ export function taskVerified(input, task, after) {
         return /^Verdict:[ \t]*PASS[ \t]*$/m.test(header) && numbers.includes(task.task);
     });
 }
+/** Latest active-run `build-challenge` round so later-round checks settle earlier-round findings. */
+function latestChallengeRound(rows, fallbackRound) {
+    let maxRound = fallbackRound;
+    for (const r of activeRunRows(rows, "build")) {
+        if (r.type === "step-done" && r.step === "build-challenge") {
+            const rRound = typeof r.round === "number" ? r.round : 1;
+            if (rRound > maxRound)
+                maxRound = rRound;
+        }
+    }
+    return maxRound;
+}
 /** Derive the floored `reviewVerdict` for a single `build-challenge` `step-done` row. */
 export function challengeRowVerdict(input, row, tasks) {
     const header = typeof row.verdict === "string" ? row.verdict : "PASS";
     const round = typeof row.round === "number" ? row.round : 1;
+    const checkRound = latestChallengeRound(input.rows, round);
     const snap = snapshotFindings(row.challengeFindings, { prefix: "C", round });
     if (snap === undefined) {
         return reviewVerdict({
@@ -55,7 +68,7 @@ export function challengeRowVerdict(input, row, tasks) {
         rows: input.rows,
         workflow: "build",
         step: "build-challenge",
-        round,
+        round: checkRound,
         planTasks: tasks,
         acceptedKeys: accepted.keys,
         acceptedLocations: accepted.locations,
@@ -90,6 +103,7 @@ export function challengeResolution(input, row, index, tasks) {
             rejected: [],
             unsettledHigh: [],
             unmarkedConfidence: 0,
+            unmarkedFindings: [],
             effectiveVerdict: "PASS",
             flooredVerdict: "PASS",
         };
@@ -128,6 +142,7 @@ export function challengeResolution(input, row, index, tasks) {
                 rejected: [],
                 unsettledHigh: [],
                 unmarkedConfidence: 0,
+                unmarkedFindings: [],
                 effectiveVerdict: header === "FAIL" ? "FAIL" : header === "CONCERNS" ? "CONCERNS" : "PASS",
                 flooredVerdict: "PASS",
             };
@@ -143,12 +158,13 @@ export function challengeResolution(input, row, index, tasks) {
         workflow: "build",
         fallbackFindings: findings,
     });
+    const checkRound = latestChallengeRound(input.rows, round);
     const derivedResult = deriveFindingStatuses({
         findings,
         rows: input.rows,
         workflow: "build",
         step: "build-challenge",
-        round,
+        round: checkRound,
         planTasks: tasks,
         acceptedKeys: accepted.keys,
         acceptedLocations: accepted.locations,
@@ -162,7 +178,10 @@ export function challengeResolution(input, row, index, tasks) {
         headerVerdict: "PASS",
         derived: derivedResult.findings,
     });
-    const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;
+    const unmarkedFindings = findings
+        .filter((f) => !f.confidenceMarked)
+        .map((f) => ({ id: f.id, key: f.key }));
+    const unmarkedConfidence = unmarkedFindings.length;
     const result = {
         resolved: [],
         failures: [],
@@ -170,6 +189,7 @@ export function challengeResolution(input, row, index, tasks) {
         rejected: [],
         unsettledHigh: [],
         unmarkedConfidence,
+        unmarkedFindings,
         effectiveVerdict,
         flooredVerdict,
     };
@@ -178,6 +198,7 @@ export function challengeResolution(input, row, index, tasks) {
             const rejCheck = d.checks.filter((c) => c.result === "rejected").at(-1);
             result.rejected.push({
                 id: d.id,
+                key: d.key,
                 severity: d.severity,
                 location: d.location,
                 title: d.title,
@@ -190,6 +211,7 @@ export function challengeResolution(input, row, index, tasks) {
             const lastCheck = d.checks.at(-1);
             result.unsettledHigh.push({
                 id: d.id,
+                key: d.key,
                 severity: d.severity,
                 location: d.location,
                 title: d.title,
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 5196fac77..e09e033fc 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -347,7 +347,16 @@ export function buildSummary(input) {
     const resolvedFindings = [];
     const rejectedFindings = [];
     const unsettledHighFindings = [];
-    let totalUnmarkedConfidence = 0;
+    const unmarkedFindings = [];
+    const mergeByFinding = (target, incoming) => {
+        for (const item of incoming) {
+            const idx = target.findIndex((x) => x.key === item.key || x.id === item.id);
+            if (idx >= 0)
+                target[idx] = item;
+            else
+                target.push(item);
+        }
+    };
     const reassessed = [];
     const read = (rel) => input.read(rel);
     // Debug: a reproduce step that could not reproduce is a re-run, not a failure.
@@ -436,9 +445,9 @@ export function buildSummary(input) {
         if (workflow === "build" && g.step === "build-challenge") {
             const assessment = challengeResolution(input, row, index, tasks);
             if (assessment !== undefined) {
-                rejectedFindings.push(...assessment.rejected);
-                unsettledHighFindings.push(...assessment.unsettledHigh);
-                totalUnmarkedConfidence += assessment.unmarkedConfidence;
+                mergeByFinding(rejectedFindings, assessment.rejected);
+                mergeByFinding(unsettledHighFindings, assessment.unsettledHigh);
+                mergeByFinding(unmarkedFindings, assessment.unmarkedFindings);
                 if (assessment.effectiveVerdict === "FAIL" ||
                     assessment.effectiveVerdict === "CONCERNS" ||
                     row.verdict === "FAIL" ||
@@ -675,6 +684,7 @@ export function buildSummary(input) {
         out.push("", "## Challenge", "");
         if (skipped)
             out.push(`- challenge-1 skipped: small change (${String(gate.linesChanged)} lines, ${String(gate.filesChanged)} files)`);
+        const totalUnmarkedConfidence = unmarkedFindings.length;
         const hasValidationSummary = rejectedFindings.length > 0 ||
             unsettledHighFindings.length > 0 ||
             totalUnmarkedConfidence > 0;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c073935e7..ab0bb3f85 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -742,3 +742,5 @@
 {"schema":3,"ts":1797260962740,"firstTs":1794960537166,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-72","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:72: An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier. Done when: a `bkit:gate:changed` run whose arguments name no file under `.bkit/core/workflows/` or `.bkit/core/prompts/`, in a checkout where a tracked file there (or `scripts/gate/bkit-text-ceiling.json`) is deleted against `HEAD`, runs `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` in its `named` stage; the `Changed files` bullet of `docs/testing.md` says a deleted text file also runs it","source":"scripts/gate/bkit-gate-changed.mjs:72","status":"CLOSED","remediation":"Fixed in #1044: planChanged in scripts/gate/bkit-gate-changed.mjs detects deleted tracked workflow, prompt and ceiling-record files against HEAD and runs the text ceiling test; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
 {"schema":3,"ts":1797260962741,"firstTs":1794960537167,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-81","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:81: The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check. Done when: when a changed path touches the ceiling and `CEILING_TEST` does not exist under the root, the `named` stage fails with one `[bkit:gate:changed]` line naming the missing ceiling test and the gate exits 1, the same fail-closed handling the other `named` sources get from their existence filter","source":"scripts/gate/bkit-gate-changed.mjs:81","status":"CLOSED","remediation":"Fixed in #1044: planChanged and namedCeilingTarget in scripts/gate/bkit-gate-changed.mjs fail the named stage when touchesCeiling is true and the ceiling test file is missing; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
 {"schema":3,"ts":1797329522372,"firstTs":1797329522372,"updates":1,"kind":"deferral","key":"1237-shared-findings-engine-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-827-2d83c2cc","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1237-shared-findings-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`challenge merge` calls `parseFindings` without passing a `warn` callback, leaving the documented per-report unmarked-confidence warning unreachable in production","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/challenge.ts:827: `challenge merge` calls `parseFindings` without passing a `warn` callback, leaving the documented per-report unmarked-confidence warning unreachable in production. Done when: `challenge merge` passes a warning callback to `parseFindings` that logs the per-report all-unmarked-confidence warning to stderr without double-prefixing","source":".bkit/core/engine/commands/workflow/challenge.ts:827","status":"OPEN"}
+{"schema":3,"ts":1797350460316,"firstTs":1797350460316,"updates":1,"kind":"deferral","key":"1237-shared-findings-engine-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1698-e40d93da","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1237-shared-findings-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`steps finish` logs `[bkit-steps]` inside `ctx.log` (emitting `[bkit-steps] [bkit-steps]`) and `challenge merge` passes raw `ctx.log` to `checkStaleEvidence`/`deriveFindingStatuses` (emitting `[bkit-challenge] [bkit-review]`), breaking single-prefix log-drain grep patterns","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1698: `steps finish` logs `[bkit-steps]` inside `ctx.log` (emitting `[bkit-steps] [bkit-steps]`) and `challenge merge` passes raw `ctx.log` to `checkStaleEvidence`/`deriveFindingStatuses` (emitting `[bkit-challenge] [bkit-review]`), breaking single-prefix log-drain grep patterns. Done when: `steps.ts:1698` omits the manual `[bkit-steps]` prefix inside `ctx.log`, and `challenge.ts:896, 912, 929` strips leading `[bkit-review] ` (or writes a single prefix) matching `docs/observability.md` § Log Format","source":".bkit/core/engine/commands/workflow/steps.ts:1698","status":"OPEN"}
+{"schema":3,"ts":1797350460319,"firstTs":1797350460319,"updates":1,"kind":"deferral","key":"1237-shared-findings-engine-challenge-low-bkit-core-engine-commands-workflow-review-ts-808-7f1f9494","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1237-shared-findings-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit review check` persists multiline and control-character `--why`/`--run` values verbatim and `renderOpenArtifact`/`buildSummary` render `why` without `oneLine`, allowing untrusted command output in check explanations to inject top-level Markdown headings into Round-2 review artifacts and published build summaries","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/review.ts:808: `bkit review check` persists multiline and control-character `--why`/`--run` values verbatim and `renderOpenArtifact`/`buildSummary` render `why` without `oneLine`, allowing untrusted command output in check explanations to inject top-level Markdown headings into Round-2 review artifacts and published build summaries. Done when: `bkit review check` normalizes scrubbed `why` and `evidence.run` through `oneLine(..., MAX_CHECK_TEXT)` before persisting to `status.jsonl`, and `renderOpenArtifact` (`review.ts`) and `buildSummary` (`summary.ts`) pass `why` through `oneLine` when rendering list items so untrusted multiline text cannot inject Markdown headings or control characters into `tmp/bkit-diff-{FID}.md` or published `build-summary.md` comments (satisfying `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection)","source":".bkit/core/engine/commands/workflow/review.ts:808","status":"OPEN"}
