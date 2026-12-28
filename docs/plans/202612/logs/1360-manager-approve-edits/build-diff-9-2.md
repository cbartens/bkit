diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index c7e8bd04e..09f844af4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8901,13 +8901,21 @@ describe("bkit decisions apply --by=manager", () => {
   it("apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses", async () => {
     const { root, logs } = checkout();
     bind(root);
-    writePlan(root, [[3, "MEDIUM"]]);
+    writePlan(root, [
+      [3, "MEDIUM"],
+      [4, "MEDIUM"],
+    ]);
     const mixed = pauseFile(
       logs,
       ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
       [
         ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
-        ...sensitiveItem("scripts/gate/bkit-text-ceiling.mjs", 2),
+        "**Q2 — Task 4 — `scripts/gate/bkit-text-ceiling.mjs` (Sensitive files):** Task needs to edit `scripts/gate/bkit-text-ceiling.mjs`. Approve this sensitive-file change?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        "",
       ],
     );
     const mixedRes = await manager(
@@ -10206,4 +10214,252 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
       expect(r.json).toMatchObject({ recorded: 1 });
     }
   });
+
+  it("apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = seedStatus(logs);
+    const decision = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      decision,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "Verify attempt: 1",
+        "",
+        "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    bareCountsRow(logs, decision);
+
+    const baseRow = {
+      schema: 3,
+      repo: "cbartens/bkit",
+      bkit: { version: "6.3.0" },
+      by: { workflow: "build", step: "build-decision" },
+      references: [],
+      description: "Test decision row.",
+      rationale: "Test rationale.",
+      alternatives: [],
+    };
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      `${[
+        JSON.stringify({
+          ...baseRow,
+          ts: 1798416341000,
+          firstTs: 1798416341000,
+          updates: 1,
+          kind: "decision",
+          key: "agent-only-line",
+          summary: "Agent-assumed decision",
+          status: "ACTIVE",
+          decided: { by: "agent", step: 2 },
+        }),
+        JSON.stringify({
+          ...baseRow,
+          ts: 1798416342000,
+          firstTs: 1798416342000,
+          updates: 1,
+          kind: "decision",
+          key: "superseded-owner-line",
+          summary: "Owner decision later superseded",
+          status: "ACTIVE",
+          decided: { by: "owner", step: 1 },
+        }),
+        JSON.stringify({
+          ...baseRow,
+          ts: 1798416343000,
+          firstTs: 1798416342000,
+          updates: 2,
+          kind: "decision",
+          key: "superseded-owner-line",
+          summary: "Superseded owner decision",
+          status: "SUPERSEDED",
+          decided: { by: "owner", step: 1 },
+        }),
+        JSON.stringify({
+          ...baseRow,
+          ts: 1798416344000,
+          firstTs: 1798416344000,
+          updates: 1,
+          kind: "decision",
+          key: "active-owner-line",
+          summary: "Active owner decision",
+          status: "ACTIVE",
+          decided: { by: "owner", step: 1 },
+        }),
+      ].join("\n")}\n`,
+    );
+
+    const before = fs.readFileSync(status, "utf-8");
+    const applyBase = [
+      "decisions",
+      "apply",
+      "--by=manager",
+      `--file=${decision}`,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      "--words=Split is right",
+    ];
+    const recordBase = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=debug",
+      "--by=manager",
+      "--chose=A) Approve",
+      "--step=2",
+      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+      "--reason=carries out owner decision",
+      "--words=Split is right",
+    ];
+
+    for (const badEvidence of [
+      "docs/decisions.jsonl:1",
+      "docs/decisions.jsonl:2",
+      "docs/decisions.jsonl:3",
+    ]) {
+      const applyRes = await run([...applyBase, `--evidence=${badEvidence}`], root);
+      expect(applyRes.code, `apply ${badEvidence}: ${applyRes.err}`).toBe(2);
+      expect(fs.readFileSync(status, "utf-8"), `apply ${badEvidence}`).toBe(before);
+
+      const recordRes = await run([...recordBase, `--evidence=${badEvidence}`], root);
+      expect(recordRes.code, `record ${badEvidence}: ${recordRes.err}`).toBe(2);
+      expect(fs.readFileSync(status, "utf-8"), `record ${badEvidence}`).toBe(before);
+    }
+
+    const okApply = await run([...applyBase, "--evidence=docs/decisions.jsonl:4"], root);
+    expect(okApply.code, okApply.err).toBe(0);
+    const okRecord = await run([...recordBase, "--evidence=docs/decisions.jsonl:4"], root);
+    expect(okRecord.code, okRecord.err).toBe(0);
+  });
+
+  it("decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf", async () => {
+    const words = "Split is right";
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
+    const pauseText = [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "",
+      "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+
+    // 1. In-checkout decision file beside a sibling status.jsonl symlink escaping outside the checkout.
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const decision = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(decision, pauseText);
+    const outsideBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-symlink-escape-"));
+    dirs.push(outsideBase);
+    const externalStatus = seedStatus(outsideBase);
+    fs.appendFileSync(
+      externalStatus,
+      `${JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:05:00Z",
+        file: path.relative(root, decision),
+      })}\n`,
+    );
+    const externalBefore = fs.readFileSync(externalStatus, "utf-8");
+    fs.symlinkSync(externalStatus, path.join(logs, "status.jsonl"));
+
+    const symlinkApply = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${decision}`,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(symlinkApply.code, symlinkApply.err).toBe(2);
+    expect(fs.readFileSync(externalStatus, "utf-8")).toBe(externalBefore);
+
+    // 2. Outside-checkout decision file beside a malformed status.jsonl must fail with exit 2 before pauseOf reads it.
+    const outsideMalformed = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-malformed-"));
+    dirs.push(outsideMalformed);
+    const outsideLogs = path.join(outsideMalformed, "7-x");
+    fs.mkdirSync(outsideLogs, { recursive: true });
+    const outsideDecision = path.join(outsideLogs, "build-decision-1-1.md");
+    const outsideStatus = path.join(outsideLogs, "status.jsonl");
+    fs.writeFileSync(outsideDecision, pauseText);
+    fs.writeFileSync(outsideStatus, "{not valid json\n");
+
+    const outsideApply = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${outsideDecision}`,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(outsideApply.code, outsideApply.err).toBe(2);
+    expect(fs.readFileSync(outsideStatus, "utf-8")).toBe("{not valid json\n");
+
+    // 3. decisions answers flags a manager row when the decision file lives under a symlink escaping the bound checkout.
+    const outsideAnswersBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-answers-escape-"));
+    dirs.push(outsideAnswersBase);
+    const escapedDir = path.join(outsideAnswersBase, "7-x");
+    fs.mkdirSync(escapedDir, { recursive: true });
+    const escapedDecision = path.join(escapedDir, "build-decision-1-1.md");
+    const escapedStatus = seedStatus(escapedDir);
+    fs.writeFileSync(escapedDecision, pauseText);
+    fs.appendFileSync(
+      escapedStatus,
+      `${JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-28T00:01:00Z",
+        file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+        q: 1,
+        answer: "Fix now — carries out owner decision (manager, 2026-12-28)",
+        by: "manager",
+        why: "managed-run",
+        step: 2,
+        words,
+        evidence,
+      })}\n`,
+    );
+    const { root: boundRoot, logs: boundLogs } = checkout();
+    bindManagedRun(boundRoot);
+    fs.rmSync(boundLogs, { recursive: true, force: true });
+    fs.symlinkSync(escapedDir, boundLogs, "dir");
+
+    const symlinkAnswers = await run(
+      ["decisions", "answers", `--file=${path.join(boundLogs, "build-decision-1-1.md")}`],
+      boundRoot,
+    );
+    expect(symlinkAnswers.code, symlinkAnswers.err).toBe(0);
+    const answerItem = (symlinkAnswers.json.items as Array<Record<string, unknown>>)[0]!;
+    expect(answerItem.answer).toBeNull();
+    expect(answerItem.flag).toEqual(expect.stringContaining("outside an active managed run"));
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 79e36cec5..a566f9e90 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -42,7 +42,7 @@ import {
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
-import { readJsonFile, readTextFile } from "../../shared/json.js";
+import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import {
   CommandError,
   EXIT,
@@ -933,13 +933,62 @@ function validateEvidence(top: string, value: unknown, ownerOnly = false): strin
     const realRel = path.relative(realTop, realFile);
     if (realRel.startsWith("..") || path.isAbsolute(realRel))
       throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo`);
-    const rawLines = fs.readFileSync(resolved, "utf-8").split("\n");
+    const rawText = fs.readFileSync(resolved, "utf-8");
+    const rawLines = rawText.split("\n");
     const lineCount = rawLines.at(-1) === "" ? rawLines.length - 1 : rawLines.length;
     if (lineNum < 1 || lineNum > lineCount)
       throw new CommandError(
         EXIT.USAGE,
         `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`,
       );
+    if (ownerOnly && realRel.replace(/\\/g, "/") === "docs/decisions.jsonl") {
+      const lineText = (rawLines[lineNum - 1] ?? "").trim();
+      const parsedJson = parseJson(lineText);
+      if (!parsedJson.ok)
+        throw new CommandError(
+          EXIT.USAGE,
+          `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not valid JSON`,
+        );
+      const parsed = parsedJson.value;
+      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
+        throw new CommandError(
+          EXIT.USAGE,
+          `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not a decision row`,
+        );
+      const row = parsed as Record<string, unknown>;
+      const decided = row["decided"];
+      const decidedBy =
+        decided !== null && typeof decided === "object" && !Array.isArray(decided)
+          ? (decided as Record<string, unknown>)["by"]
+          : undefined;
+      const key = row["key"];
+      const ts = row["ts"];
+      if (
+        row["kind"] !== "decision" ||
+        decidedBy !== "owner" ||
+        typeof key !== "string" ||
+        key === "" ||
+        typeof ts !== "number" ||
+        !Number.isFinite(ts)
+      ) {
+        throw new CommandError(
+          EXIT.USAGE,
+          `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not an owner-decided decision row`,
+        );
+      }
+      const { rows } = queryLedger(rawText, { key, status: "ACTIVE" });
+      if (
+        !rows.some(
+          (winner) =>
+            winner.kind === "decision" && winner.decided?.by === "owner" && winner.ts === ts,
+        )
+      ) {
+        throw new CommandError(
+          EXIT.USAGE,
+          `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not the active owner decision for "${key}"`,
+        );
+      }
+    }
     return ev;
   }
   if (ownerOnly) {
@@ -1742,8 +1791,14 @@ export const decisionsCommand: CommandSpec = {
       },
       run: (ctx) => {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
-        const pause = pauseOf(file);
         const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
+        const targetDir = path.dirname(file);
+        let managerTop: string | null = null;
+        if (by === "manager") {
+          managerTop = assertInsideCheckout(file, targetDir);
+          assertInsideCheckout(path.join(targetDir, "status.jsonl"), targetDir);
+        }
+        const pause = pauseOf(file);
         const statusNow = () => pauseStatus(readIf, file);
         if (by !== "manager")
           for (const name of ["step", "goal", "reason", "words", "evidence"])
@@ -1869,7 +1924,6 @@ export const decisionsCommand: CommandSpec = {
             "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it",
           );
         }
-        const targetDir = path.dirname(file);
         const fid = path.basename(targetDir);
         let managerFlags: {
           step?: number;
@@ -1879,8 +1933,8 @@ export const decisionsCommand: CommandSpec = {
           carriedOut?: { words: string; evidence: string };
         } | null = null;
         if (by === "manager") {
-          const targetTop = assertInsideCheckout(file, targetDir);
-          if (managedRunFor(targetDir, fid) === null)
+          const targetTop = managerTop!;
+          if (managedRunFor(targetTop, fid) === null)
             throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
           if (answers.length === 0)
             throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
@@ -2188,7 +2242,28 @@ export const decisionsCommand: CommandSpec = {
         const hasManager =
           items.some((i) => i.by === "manager") ||
           [...rawAnswers.values()].some((r) => r.by === "manager");
-        const bound = hasManager && managedRunFor(targetDir, fid) !== null;
+        let bound = false;
+        if (hasManager) {
+          const realFile = fs.existsSync(file) ? fs.realpathSync(file) : path.resolve(file);
+          const statusFile = path.join(targetDir, "status.jsonl");
+          const realStatus = fs.existsSync(statusFile)
+            ? fs.realpathSync(statusFile)
+            : fs.existsSync(targetDir)
+              ? path.join(fs.realpathSync(targetDir), "status.jsonl")
+              : path.resolve(statusFile);
+          const rawTop = git(path.dirname(realFile), ["rev-parse", "--show-toplevel"]);
+          if (rawTop !== null) {
+            const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
+            const fileRel = path.relative(realTop, realFile);
+            const statusRel = path.relative(realTop, realStatus);
+            const inside =
+              !fileRel.startsWith("..") &&
+              !path.isAbsolute(fileRel) &&
+              !statusRel.startsWith("..") &&
+              !path.isAbsolute(statusRel);
+            bound = inside && managedRunFor(realTop, fid) !== null;
+          }
+        }
         ctx.emit({
           file: path.relative(ctx.cwd, file),
           status: pauseStatus(readIf, file),
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 48f574471..09eaa0307 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1774,4 +1774,148 @@ describe("whoMayAnswer", () => {
       });
     }
   });
+
+  it("whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only", () => {
+    const carriedOut = {
+      words: "Split is right",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
+    };
+    const overflowItems = [
+      [
+        "**Q2 — Overflow finding [src/a.ts:10] — Sensitive files:** Protected-file finding outside any plan task block.",
+        "A) Accept — what it does",
+        "B) Fix now — what it does",
+        "Recommended: none — Sensitive files",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    ];
+
+    const withPlan = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      plan: whoPlan([[1, "MEDIUM", true]]),
+      items: overflowItems,
+    });
+    expect(
+      whoMayAnswer(withPlan.read, withPlan.rel, withPlan.item(2), "Fix now", carriedOut),
+      "with plan file",
+    ).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+
+    const missingPlan = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      items: overflowItems,
+    });
+    expect(
+      whoMayAnswer(missingPlan.read, missingPlan.rel, missingPlan.item(2), "Fix now", carriedOut),
+      "with missing plan file",
+    ).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+  });
+
+  it("whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only", () => {
+    const carriedOut = {
+      words: "Split is right",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
+    };
+
+    const untaskedOverflow = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      plan: whoPlan([[1, "MEDIUM", true]]),
+      items: [
+        [
+          "**Q2 — Untasked overflow [src/b.ts:12] — Sensitive files:** Protected-file challenge item with no plan task.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    expect(
+      whoMayAnswer(
+        untaskedOverflow.read,
+        untaskedOverflow.rel,
+        untaskedOverflow.item(2),
+        "Fix now",
+        carriedOut,
+      ),
+      "untasked CHALLENGE overflow",
+    ).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+
+    const altMarkers = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        [
+          "**Q2 — Task 4 [src/c.ts:10] — Sensitive files:** **Fixable**: false on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q3 — Task 5 [src/d.ts:10] — Sensitive files:** **Class**: architectural on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q4 — Task 6 [src/e.ts:10] — Sensitive files:** **Fixable:** `false` on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q5 — Task 7 [src/f.ts:10] — Sensitive files:** **Class:** `architectural` on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q6 — Task 8 [src/g.ts:10] — Sensitive files:** `Fixable`: `false` on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q7 — Task 9 [src/h.ts:10] — Sensitive files:** `Class`: `architectural` on a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    for (const q of [2, 3, 4, 5, 6, 7]) {
+      expect(
+        whoMayAnswer(altMarkers.read, altMarkers.rel, altMarkers.item(q), "Fix now", carriedOut),
+        `alternate markdown marker Q${q}`,
+      ).toEqual({
+        by: "owner",
+        point: "workflow:build.hard-blocker-accept",
+      });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 29c67e5ae..3b2eceb69 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1239,7 +1239,7 @@ export const OWNER_ONLY_PROTECTED_PATH =
   /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
-  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
+  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
 
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
@@ -1297,7 +1297,7 @@ export function whoMayAnswer(
     !isNonFixableChallenge &&
     !isUnresolvedChallenge;
   if (isSensitiveTitle || isSensitiveBlocker) {
-    if (hasOtherHardBlocker || isNonFixableChallenge || (isUnresolvedChallenge && task !== null)) {
+    if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge) {
       return { by: "owner", point: HARD_BLOCKER_POINT };
     }
     if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f1b21bf09..9f49935d1 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -590,3 +590,4 @@
 {"schema":3,"ts":1798437557593,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":44,"lastConfirmed":1798437557593}
 {"schema":3,"ts":1798438870925,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":41,"lastConfirmed":1798438870925}
 {"schema":3,"ts":1798443131098,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":45,"lastConfirmed":1798443131098}
+{"schema":3,"ts":1798463585431,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":15,"lastConfirmed":1798463585431}
diff --git a/DETAILS.md b/DETAILS.md
index 630362cab..363df5a56 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -357,8 +357,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|657| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|575| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 966dcc97e..2551575d7 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -32,7 +32,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
-import { readJsonFile, readTextFile } from "../../shared/json.js";
+import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
@@ -717,10 +717,39 @@ function validateEvidence(top, value, ownerOnly = false) {
         const realRel = path.relative(realTop, realFile);
         if (realRel.startsWith("..") || path.isAbsolute(realRel))
             throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo`);
-        const rawLines = fs.readFileSync(resolved, "utf-8").split("\n");
+        const rawText = fs.readFileSync(resolved, "utf-8");
+        const rawLines = rawText.split("\n");
         const lineCount = rawLines.at(-1) === "" ? rawLines.length - 1 : rawLines.length;
         if (lineNum < 1 || lineNum > lineCount)
             throw new CommandError(EXIT.USAGE, `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`);
+        if (ownerOnly && realRel.replace(/\\/g, "/") === "docs/decisions.jsonl") {
+            const lineText = (rawLines[lineNum - 1] ?? "").trim();
+            const parsedJson = parseJson(lineText);
+            if (!parsedJson.ok)
+                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not valid JSON`);
+            const parsed = parsedJson.value;
+            if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
+                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not a decision row`);
+            const row = parsed;
+            const decided = row["decided"];
+            const decidedBy = decided !== null && typeof decided === "object" && !Array.isArray(decided)
+                ? decided["by"]
+                : undefined;
+            const key = row["key"];
+            const ts = row["ts"];
+            if (row["kind"] !== "decision" ||
+                decidedBy !== "owner" ||
+                typeof key !== "string" ||
+                key === "" ||
+                typeof ts !== "number" ||
+                !Number.isFinite(ts)) {
+                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not an owner-decided decision row`);
+            }
+            const { rows } = queryLedger(rawText, { key, status: "ACTIVE" });
+            if (!rows.some((winner) => winner.kind === "decision" && winner.decided?.by === "owner" && winner.ts === ts)) {
+                throw new CommandError(EXIT.USAGE, `--evidence ${ev}: line ${lineNum} of docs/decisions.jsonl is not the active owner decision for "${key}"`);
+            }
+        }
         return ev;
     }
     if (ownerOnly) {
@@ -1397,8 +1426,14 @@ export const decisionsCommand = {
             },
             run: (ctx) => {
                 const file = path.resolve(ctx.cwd, String(ctx.flags.file));
-                const pause = pauseOf(file);
                 const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
+                const targetDir = path.dirname(file);
+                let managerTop = null;
+                if (by === "manager") {
+                    managerTop = assertInsideCheckout(file, targetDir);
+                    assertInsideCheckout(path.join(targetDir, "status.jsonl"), targetDir);
+                }
+                const pause = pauseOf(file);
                 const statusNow = () => pauseStatus(readIf, file);
                 if (by !== "manager")
                     for (const name of ["step", "goal", "reason", "words", "evidence"])
@@ -1501,12 +1536,11 @@ export const decisionsCommand = {
                 else if (loneFixTask) {
                     throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
                 }
-                const targetDir = path.dirname(file);
                 const fid = path.basename(targetDir);
                 let managerFlags = null;
                 if (by === "manager") {
-                    const targetTop = assertInsideCheckout(file, targetDir);
-                    if (managedRunFor(targetDir, fid) === null)
+                    const targetTop = managerTop;
+                    if (managedRunFor(targetTop, fid) === null)
                         throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                     if (answers.length === 0)
                         throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
@@ -1724,7 +1758,27 @@ export const decisionsCommand = {
                 }
                 const hasManager = items.some((i) => i.by === "manager") ||
                     [...rawAnswers.values()].some((r) => r.by === "manager");
-                const bound = hasManager && managedRunFor(targetDir, fid) !== null;
+                let bound = false;
+                if (hasManager) {
+                    const realFile = fs.existsSync(file) ? fs.realpathSync(file) : path.resolve(file);
+                    const statusFile = path.join(targetDir, "status.jsonl");
+                    const realStatus = fs.existsSync(statusFile)
+                        ? fs.realpathSync(statusFile)
+                        : fs.existsSync(targetDir)
+                            ? path.join(fs.realpathSync(targetDir), "status.jsonl")
+                            : path.resolve(statusFile);
+                    const rawTop = git(path.dirname(realFile), ["rev-parse", "--show-toplevel"]);
+                    if (rawTop !== null) {
+                        const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
+                        const fileRel = path.relative(realTop, realFile);
+                        const statusRel = path.relative(realTop, realStatus);
+                        const inside = !fileRel.startsWith("..") &&
+                            !path.isAbsolute(fileRel) &&
+                            !statusRel.startsWith("..") &&
+                            !path.isAbsolute(statusRel);
+                        bound = inside && managedRunFor(realTop, fid) !== null;
+                    }
+                }
                 ctx.emit({
                     file: path.relative(ctx.cwd, file),
                     status: pauseStatus(readIf, file),
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 3739a7983..2f9b88d06 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1060,7 +1060,7 @@ export const BARE_COUNT_QUESTIONS = [
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
-const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
+const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
@@ -1105,7 +1105,7 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
         !isNonFixableChallenge &&
         !isUnresolvedChallenge;
     if (isSensitiveTitle || isSensitiveBlocker) {
-        if (hasOtherHardBlocker || isNonFixableChallenge || (isUnresolvedChallenge && task !== null)) {
+        if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge) {
             return { by: "owner", point: HARD_BLOCKER_POINT };
         }
         if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 70ed48d9c..978380373 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -135,8 +135,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|657| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|575| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -644,6 +644,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_commands_workflow_runtime
+  n_bkit_core_engine_commands_workflow_decisions -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
@@ -1104,6 +1105,7 @@ flowchart LR
   linkStyle 302 stroke:#59636e80,stroke-width:2px
   linkStyle 303 stroke:#59636e80,stroke-width:2px
   linkStyle 304 stroke:#59636e80,stroke-width:2px
+  linkStyle 305 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 7505ec069..abc871a0d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1022,3 +1022,6 @@
 {"schema":3,"ts":1798425057865,"firstTs":1798425057865,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-133-4b045a72","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` scrubs all six `PERMITTED_CARRIED_OUT_DECISION_PHRASES` across every point in `CARRIED_OUT_DECISION_POINTS`, letting the unqualified phrase `recorded owner or manager carried-out-decision answer` bypass the Group 4 authority audit on `rule:sensitive-files`, `prompt:sensitive-file-blocked`, `prompt:sensitive-file-fix-now`, and `workflow:debug.sensitive-file`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133: `findGroup4DelegationViolations` scrubs all six `PERMITTED_CARRIED_OUT_DECISION_PHRASES` across every point in `CARRIED_OUT_DECISION_POINTS`, letting the unqualified phrase `recorded owner or manager carried-out-decision answer` bypass the Group 4 authority audit on `rule:sensitive-files`, `prompt:sensitive-file-blocked`, `prompt:sensitive-file-fix-now`, and `workflow:debug.sensitive-file`. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) that own it (rather than a shared flat array across all five points), so an unqualified delegation phrase from one point fails `findGroup4DelegationViolations` on the other Group 4 sensitive-file surfaces","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133","status":"OPEN"}
 {"schema":3,"ts":1798454123079,"firstTs":1798454123079,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-143-513a50be","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only and unqualified delegation phrases bypass the Group 4 authority audit on other protected-file surfaces","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143: `findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only and unqualified delegation phrases bypass the Group 4 authority audit on other protected-file surfaces. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it, so cross-point phrases fail `findGroup4DelegationViolations` on other Group 4 sensitive-file surfaces.","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143","status":"OPEN"}
 {"schema":3,"ts":1798454123082,"firstTs":1798454123082,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-133-727b2619","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` still scrubs a flat global `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list (now 9 phrases, including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets/engine enforcement) across every point in `CARRIED_OUT_DECISION_POINTS`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133: `findGroup4DelegationViolations` still scrubs a flat global `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list (now 9 phrases, including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets/engine enforcement) across every point in `CARRIED_OUT_DECISION_POINTS`. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) that own it and removes the orphaned Round 1 debug phrase, so an unqualified or retired delegation phrase fails `findGroup4DelegationViolations` on the other Group 4 sensitive-file surfaces","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133","status":"OPEN"}
+{"schema":3,"ts":1798462450412,"firstTs":1798462450412,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-commands-workflow-summary-ts-415-08f6123e","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`choiceRowsOf` keys `debug.sensitive-file` rows on raw `chose` and `artifact`, duplicating stale and amended manager approvals in `debug-summary.md` when `--chose` alternates between `\"Approve\"` and `\"A) Approve\"` or `--artifact` changes","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:415: `choiceRowsOf` keys `debug.sensitive-file` rows on raw `chose` and `artifact`, duplicating stale and amended manager approvals in `debug-summary.md` when `--chose` alternates between `\"Approve\"` and `\"A) Approve\"` or `--artifact` changes. Done when: `choiceRowsOf` keys `debug.sensitive-file` rows by `[\"debug.sensitive-file\", r.workflow, r.question]` (independent of raw `\"Approve\"` vs `\"A) Approve\"` prefix or optional `artifact`), so a later amended `debug.sensitive-file` approval for the same question replaces the earlier row in both `summary.reasons` and `## Decisions Taken Without You`.","source":".bkit/core/engine/commands/workflow/summary.ts:415","status":"OPEN"}
+{"schema":3,"ts":1798462450414,"firstTs":1798462450414,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-143-4b2d4065","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only, unqualified, and orphaned Round 1 delegation phrases bypass the Group 4 authority audit on other protected-file surfaces","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143: `findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only, unqualified, and orphaned Round 1 delegation phrases bypass the Group 4 authority audit on other protected-file surfaces. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it and removes the orphaned Round 1 debug phrase at line 149, so cross-point and retired phrases fail `findGroup4DelegationViolations` on other Group 4 sensitive-file surfaces.","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143","status":"OPEN"}
+{"schema":3,"ts":1798462450415,"firstTs":1798462450415,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-143-e4b1c16e","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` still scrubs a flat global 9-phrase `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list — including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets and engine enforcement — across all five points in `CARRIED_OUT_DECISION_POINTS`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143: `findGroup4DelegationViolations` still scrubs a flat global 9-phrase `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list — including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets and engine enforcement — across all five points in `CARRIED_OUT_DECISION_POINTS`. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it and removes the orphaned Round 1 debug phrase at line 149, so orphaned or cross-point delegation phrases fail `findGroup4DelegationViolations`","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143","status":"OPEN"}
