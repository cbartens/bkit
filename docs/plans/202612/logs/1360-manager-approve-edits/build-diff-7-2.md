diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7bc3b8443..ef241a5b8 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -16,6 +16,7 @@ import {
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import { decisionHeader, decisionItems, openDecision, parseDecisionItems } from "./open-decision";
+import { ownerStops, ownerWaitSpans } from "./time-split";
 
 vi.mock("node:fs", { spy: true });
 
@@ -8989,6 +8990,133 @@ describe("bkit decisions apply --by=manager", () => {
     expect(gapRes.code, said(gapRes)).toBe(2);
     expect(answerRows(nonSensitive)).toEqual([]);
   });
+
+  it("apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files", async () => {
+    const { root: gateRoot, logs: gateLogs } = checkout();
+    bind(gateRoot);
+    const gateFile = pauseFile(
+      gateLogs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      [
+        "**Q1 — Task 3 [src/a.ts:10] — Sensitive files:** Fix code not gates forbids it: linter opt-out on a protected file.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — Sensitive files and Fix code not gates",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const gate = await manager(
+      gateRoot,
+      gateFile,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(gate.code, said(gate)).toBe(EXIT_OWNER_ONLY);
+    expect(said(gate)).toContain("workflow:build.hard-blocker-accept");
+    expect(answerRows(gateFile)).toEqual([]);
+
+    const { root: excRoot, logs: excLogs } = checkout();
+    bind(excRoot);
+    const excFile = pauseFile(
+      excLogs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      [
+        "**Q1 — Task 4 [src/b.ts:10] — Sensitive files:** exception-refused: planned test for a sensitive file was refused.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — Sensitive files and exception-refused",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const exc = await manager(
+      excRoot,
+      excFile,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(exc.code, said(exc)).toBe(EXIT_OWNER_ONLY);
+    expect(said(exc)).toContain("workflow:build.hard-blocker-accept");
+    expect(answerRows(excFile)).toEqual([]);
+
+    const { root: archRoot, logs: archLogs } = checkout();
+    bind(archRoot);
+    fs.mkdirSync(path.join(archRoot, "docs/plans/202610"), { recursive: true });
+    fs.writeFileSync(
+      path.join(archRoot, PLAN),
+      [
+        "# Plan",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: findings",
+        "<!-- bkit:task 5 start -->",
+        "- [ ] **TASK 5:** architectural finding touching a protected file",
+        "  **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `src/c.ts:10` · **Round:** 1",
+        "  - **DONE WHEN:** owner chooses the architecture",
+        "<!-- bkit:task 5 end -->",
+        "<!-- bkit:group 1 end -->",
+        "",
+      ].join("\n"),
+    );
+    const archFile = pauseFile(
+      archLogs,
+      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
+      [
+        "**Q1 — Task 5 [src/c.ts:10] — Sensitive files:** Architectural decision on a protected file. Fix it now?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — Sensitive files architectural decision",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const arch = await manager(
+      archRoot,
+      archFile,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(arch.code, said(arch)).toBe(EXIT_OWNER_ONLY);
+    expect(said(arch)).toContain("workflow:build.hard-blocker-accept");
+    expect(answerRows(archFile)).toEqual([]);
+
+    const { root: ovRoot, logs: ovLogs } = checkout();
+    bind(ovRoot);
+    const ovFile = pauseFile(
+      ovLogs,
+      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
+      [
+        "**Q1 — Overflow finding [src/d.ts:10]:** Architectural redesign touching a protected file (**Class:** architectural · **Fixable:** false). Fix it now?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — architectural decision on a protected file",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const ov = await manager(
+      ovRoot,
+      ovFile,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(ov.code, said(ov)).toBe(EXIT_OWNER_ONLY);
+    expect(said(ov)).toContain("workflow:build.hard-blocker-accept");
+    expect(answerRows(ovFile)).toEqual([]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -9443,4 +9571,383 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
       step: 2,
     });
   });
+
+  it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
+    const words = "Split is right";
+    const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
+
+    // 1. Cross-repo unmanaged target: repoA has an active managed run for 7-x; repoB does not.
+    const { root: repoA } = checkout();
+    bindManagedRun(repoA, "7-x");
+    const { root: repoB, logs: logsB } = checkout();
+    const statusB = seedStatus(logsB);
+    const decisionB = path.join(logsB, "build-decision-1-1.md");
+    fs.writeFileSync(
+      decisionB,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+
+    const crossRecord = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${statusB}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${urlEvidence}`,
+      ],
+      repoA,
+    );
+    expect(crossRecord.code, crossRecord.err).toBe(2);
+    expect(fs.readFileSync(statusB, "utf-8")).not.toContain('"decision-answer"');
+
+    const crossApply = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${decisionB}`,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${urlEvidence}`,
+      ],
+      repoA,
+    );
+    expect(crossApply.code, crossApply.err).toBe(2);
+    expect(fs.readFileSync(statusB, "utf-8")).not.toContain('"decision-answer"');
+
+    // decisions answers run from bound repoA against unmanaged repoB must flag a stray manager row.
+    fs.appendFileSync(
+      statusB,
+      `${JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-28T00:01:00Z",
+        file: path.relative(repoB, decisionB),
+        q: 1,
+        answer: "Fix now — carries out owner decision (manager, 2026-12-28)",
+        by: "manager",
+        why: "managed-run",
+        step: 2,
+        words,
+        evidence: urlEvidence,
+      })}\n`,
+    );
+    const crossAnswers = await run(["decisions", "answers", `--file=${decisionB}`], repoA);
+    expect(crossAnswers.code, crossAnswers.err).toBe(0);
+    const answerItem = (crossAnswers.json.items as Array<Record<string, unknown>>)[0]!;
+    expect(answerItem.answer).toBeNull();
+    expect(answerItem.flag).toEqual(expect.stringContaining("outside an active managed run"));
+
+    // 2. Outside-checkout target (no git repo at all), invoked from bound repoA.
+    const outsideBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-"));
+    dirs.push(outsideBase);
+    const outsideLogs = path.join(outsideBase, "7-x");
+    fs.mkdirSync(outsideLogs, { recursive: true });
+    const outsideStatus = seedStatus(outsideLogs);
+    const outsideDecision = path.join(outsideLogs, "build-decision-1-1.md");
+    fs.copyFileSync(decisionB, outsideDecision);
+
+    const outRecord = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${outsideStatus}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${urlEvidence}`,
+      ],
+      repoA,
+    );
+    expect(outRecord.code, outRecord.err).toBe(2);
+    expect(fs.readFileSync(outsideStatus, "utf-8")).not.toContain('"decision-answer"');
+
+    const outApply = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${outsideDecision}`,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        `--evidence=${urlEvidence}`,
+      ],
+      repoA,
+    );
+    expect(outApply.code, outApply.err).toBe(2);
+    expect(fs.readFileSync(outsideStatus, "utf-8")).not.toContain('"decision-answer"');
+
+    // 3. Worktree-superseded docs/decisions.jsonl key invoked from the main checkout.
+    const { main, wt, logs: wtLogs } = linkedWorktree();
+    bindManagedRun(main, "7-x");
+    const wtStatus = seedStatus(wtLogs);
+    const ownerRow = {
+      schema: 3,
+      ts: 1798416343749,
+      firstTs: 1798416343749,
+      updates: 1,
+      kind: "decision",
+      key: "owner-superseded-in-wt",
+      repo: "cbartens/bkit",
+      bkit: { version: "6.3.0" },
+      by: { workflow: "build", step: "build-decision" },
+      references: [],
+      summary: "Owner decision active in main",
+      description: "Active in main checkout.",
+      rationale: "Owner approved.",
+      alternatives: [],
+      status: "ACTIVE",
+      decided: { by: "owner", step: 1 },
+    };
+    fs.mkdirSync(path.join(main, "docs"), { recursive: true });
+    fs.writeFileSync(path.join(main, "docs/decisions.jsonl"), `${JSON.stringify(ownerRow)}\n`);
+    fs.mkdirSync(path.join(wt, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(wt, "docs/decisions.jsonl"),
+      `${JSON.stringify(ownerRow)}\n${JSON.stringify({
+        ...ownerRow,
+        ts: 1798416349999,
+        updates: 2,
+        status: "SUPERSEDED",
+      })}\n`,
+    );
+
+    const superseded = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${wtStatus}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        `--words=${words}`,
+        "--evidence=owner-superseded-in-wt",
+      ],
+      main,
+    );
+    expect(superseded.code, superseded.err).toBe(2);
+    expect(fs.readFileSync(wtStatus, "utf-8")).not.toContain('"decision-answer"');
+  });
+
+  it("decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      `${[
+        JSON.stringify({
+          type: "run-start",
+          workflow: "debug",
+          at: "2026-12-28T00:00:00Z",
+          fid: "7-x",
+        }),
+        JSON.stringify({
+          type: "owner-pause",
+          workflow: "debug",
+          at: "2026-12-28T00:01:00Z",
+          reason: "Sensitive file edit",
+        }),
+      ].join("\n")}\n`,
+    );
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const readRows = () =>
+      fs
+        .readFileSync(status, "utf-8")
+        .trim()
+        .split("\n")
+        .map((l) => JSON.parse(l) as Record<string, unknown>);
+
+    // Exit 7 refusal leaves owner-pause open and appends nothing.
+    const denied = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: .github/workflows/bkit-ci.yml",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(denied.code, denied.err).toBe(EXIT_OWNER_ONLY);
+    expect(readRows().filter((r) => r.type === "owner-answer")).toEqual([]);
+    expect(ownerStops(readRows())).toMatchObject([{ open: true }]);
+
+    // Exit 2 refusal leaves owner-pause open and appends nothing.
+    const badEv = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        "--evidence=ladder:speed",
+      ],
+      root,
+    );
+    expect(badEv.code, badEv.err).toBe(2);
+    expect(readRows().filter((r) => r.type === "owner-answer")).toEqual([]);
+    expect(ownerStops(readRows())).toMatchObject([{ open: true }]);
+
+    // Success appends both decision-answer and owner-answer by manager, closing the pause.
+    const ok = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(ok.code, ok.err).toBe(0);
+    const rowsAfterFirst = readRows();
+    const answers = rowsAfterFirst.filter((r) => r.type === "owner-answer");
+    const decisions = rowsAfterFirst.filter((r) => r.type === "decision-answer");
+    expect(decisions).toHaveLength(1);
+    expect(answers).toHaveLength(1);
+    expect(answers[0]).toMatchObject({
+      type: "owner-answer",
+      workflow: "debug",
+      by: "manager",
+      at: decisions[0]!.at,
+    });
+    expect(ownerStops(rowsAfterFirst)).toMatchObject([{ open: false }]);
+    expect(ownerWaitSpans(rowsAfterFirst)).toHaveLength(1);
+
+    // Second success with no open owner-pause does not append a duplicate owner-answer.
+    const second = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q2 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(second.code, second.err).toBe(0);
+    expect(readRows().filter((r) => r.type === "owner-answer")).toHaveLength(1);
+  });
+
+  it("decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout", async () => {
+    const { main, wt, logs } = linkedWorktree();
+    bindManagedRun(main, "7-x");
+    const wtStatus = seedStatus(logs);
+    fs.mkdirSync(path.join(wt, "docs"), { recursive: true });
+    fs.writeFileSync(path.join(wt, "docs/branch-only-note.md"), "line one\nline two\n");
+    fs.writeFileSync(
+      path.join(wt, "docs/decisions.jsonl"),
+      `${JSON.stringify({
+        schema: 3,
+        ts: 1798416343749,
+        firstTs: 1798416343749,
+        updates: 1,
+        kind: "decision",
+        key: "branch-only-owner-key",
+        repo: "cbartens/bkit",
+        bkit: { version: "6.3.0" },
+        by: { workflow: "build", step: "build-decision" },
+        references: [],
+        summary: "Branch-local owner decision",
+        description: "Only exists in the worktree.",
+        rationale: "Owner approved in branch.",
+        alternatives: [],
+        status: "ACTIVE",
+        decided: { by: "owner", step: 1 },
+      })}\n`,
+    );
+
+    // Branch-local {path}:{line} evidence and --artifact validated from main checkout.
+    const byFileLine = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${wtStatus}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        "--evidence=docs/branch-only-note.md:1",
+        "--artifact=docs/branch-only-note.md",
+      ],
+      main,
+    );
+    expect(byFileLine.code, byFileLine.err).toBe(0);
+    expect(byFileLine.json).toMatchObject({ recorded: 1 });
+
+    // Branch-local docs/decisions.jsonl owner key validated from main checkout.
+    const byKey = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${wtStatus}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--chose=A) Approve",
+        "--step=2",
+        "--question=Q2 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--reason=carries out owner decision",
+        "--words=Q226 B.1",
+        "--evidence=branch-only-owner-key",
+      ],
+      main,
+    );
+    expect(byKey.code, byKey.err).toBe(0);
+    expect(byKey.json).toMatchObject({ recorded: 1 });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 18c1e3811..2089e0197 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -453,16 +453,60 @@ function pauseOf(file: string) {
 }
 
 /** Appends `rows` to `status` in one write; exit 3 leaves a missing or malformed log alone. */
-function appendStatusRows(status: string, rows: Array<Record<string, unknown>>): void {
+function appendStatusRows(
+  status: string,
+  rows:
+    | Array<Record<string, unknown>>
+    | ((existing: readonly Record<string, unknown>[]) => Array<Record<string, unknown>>),
+): void {
   if (!fs.existsSync(status)) throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
   appendLocked(status, (current) => {
     const parsed = parseStatusLines(current, status);
     if ("line" in parsed)
       throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
-    return rows.map((r) => appendLine(r as never)).join("");
+    const next = typeof rows === "function" ? rows(parsed.rows) : rows;
+    return next.map((r) => appendLine(r as never)).join("");
   });
 }
 
+/** Resolves the target file's git checkout top and rejects paths escaping it after realpathSync. */
+function assertInsideCheckout(target: string, targetDir: string): string {
+  const rawTop = git(targetDir, ["rev-parse", "--show-toplevel"]);
+  if (rawTop === null) throw new CommandError(EXIT.USAGE, `${target} is outside a git checkout`);
+  const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
+  const realTarget = fs.existsSync(target)
+    ? fs.realpathSync(target)
+    : fs.existsSync(targetDir)
+      ? path.join(fs.realpathSync(targetDir), path.basename(target))
+      : path.resolve(target);
+  const rel = path.relative(realTop, realTarget);
+  if (rel.startsWith("..") || path.isAbsolute(rel))
+    throw new CommandError(EXIT.USAGE, `${target} resolves outside the checkout ${realTop}`);
+  return realTop;
+}
+
+/** Whether the active run for `workflow` in `rows` has an open `owner-pause` without a subsequent `owner-answer`. */
+function hasOpenOwnerPause(rows: readonly Record<string, unknown>[], workflow: string): boolean {
+  let start = 0;
+  for (let i = 0; i < rows.length; i++) {
+    const r = rows[i]!;
+    if (
+      (r.type === "run-start" || r.type === "workflow-started") &&
+      (r.workflow === workflow || r.workflow === undefined)
+    ) {
+      start = i;
+    }
+  }
+  let open = false;
+  for (let i = start; i < rows.length; i++) {
+    const r = rows[i]!;
+    if (r.workflow !== undefined && r.workflow !== workflow) continue;
+    if (r.type === "owner-pause") open = true;
+    else if (r.type === "owner-answer") open = false;
+  }
+  return open;
+}
+
 /** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
 function appendRow(
   file: string,
@@ -1379,14 +1423,14 @@ export const decisionsCommand: CommandSpec = {
       run: (ctx) => {
         const f = ctx.flags;
         const status = path.resolve(ctx.cwd, String(f.file));
+        const targetDir = path.dirname(status);
         const fromGrill = f.fromGrill as string | undefined;
         const fromSettled = f.fromSettled as string | undefined;
         const by = f.by === undefined ? "worker" : String(f.by);
         if (by !== "worker" && by !== "manager")
           throw new CommandError(EXIT.USAGE, `--by must be worker or manager, not ${by}`);
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const relArtifact = (value: string): string => {
-          const rel = path.relative(top, path.resolve(top, value));
+        const relArtifactAt = (baseTop: string, value: string): string => {
+          const rel = path.relative(baseTop, path.resolve(baseTop, value));
           if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
             throw new CommandError(
               EXIT.USAGE,
@@ -1411,8 +1455,9 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               `--by=manager on decisions record only supports point debug.sensitive-file, not ${String(f.point)}`,
             );
-          const fid = path.basename(path.dirname(status));
-          if (managedRunFor(ctx.cwd, fid) === null)
+          const targetTop = assertInsideCheckout(status, targetDir);
+          const fid = path.basename(targetDir);
+          if (managedRunFor(targetDir, fid) === null)
             throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
           if (f.step === undefined)
             throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
@@ -1430,9 +1475,11 @@ export const decisionsCommand: CommandSpec = {
           const chose = lineFlag("chose", f.chose);
           const reason = lineFlag("reason", f.reason);
           const words = lineFlag("words", f.words);
-          const evidence = validateEvidence(top, f.evidence, true);
+          const evidence = validateEvidence(targetTop, f.evidence, true);
           const artifact =
-            f.artifact === undefined ? undefined : relArtifact(lineFlag("artifact", f.artifact));
+            f.artifact === undefined
+              ? undefined
+              : relArtifactAt(targetTop, lineFlag("artifact", f.artifact));
           const stepInfo = stepFlags(f.step, f.goal);
           if (
             OWNER_ONLY_PROTECTED_PATH.test(question) ||
@@ -1448,10 +1495,11 @@ export const decisionsCommand: CommandSpec = {
           if (!fs.existsSync(status))
             throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
           const runtime = classifyAt(ctx.cwd);
+          const at = statusTimestamp();
           const row: Record<string, unknown> = {
             type: "decision-answer",
             workflow: "debug",
-            at: statusTimestamp(),
+            at,
             point: "debug.sensitive-file",
             by: "manager",
             why: "managed-run",
@@ -1465,10 +1513,19 @@ export const decisionsCommand: CommandSpec = {
             ...(artifact === undefined ? {} : { artifact }),
             ...stepInfo,
           };
-          appendStatusRows(status, [row]);
+          appendStatusRows(status, (existing) =>
+            hasOpenOwnerPause(existing, "debug")
+              ? [row, { type: "owner-answer", workflow: "debug", at, by: "manager" }]
+              : [row],
+          );
           ctx.emit({ recorded: 1 });
           return EXIT.OK;
         }
+        const top =
+          git(targetDir, ["rev-parse", "--show-toplevel"]) ??
+          git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ??
+          ctx.cwd;
+        const relArtifact = (value: string): string => relArtifactAt(top, value);
         if (f.words !== undefined)
           throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
         if (typeof f.point !== "string" || f.point === "")
@@ -1805,15 +1862,18 @@ export const decisionsCommand: CommandSpec = {
             "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it",
           );
         }
-        const fid = path.basename(path.dirname(file));
+        const targetDir = path.dirname(file);
+        const fid = path.basename(targetDir);
         let managerFlags: {
           step?: number;
           goal?: string;
           reason: string;
+          top: string;
           carriedOut?: { words: string; evidence: string };
         } | null = null;
         if (by === "manager") {
-          if (managedRunFor(ctx.cwd, fid) === null)
+          const targetTop = assertInsideCheckout(file, targetDir);
+          if (managedRunFor(targetDir, fid) === null)
             throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
           if (answers.length === 0)
             throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
@@ -1838,15 +1898,15 @@ export const decisionsCommand: CommandSpec = {
             );
           let carriedOut: { words: string; evidence: string } | undefined;
           if (hasWords && hasEvidence) {
-            const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
             carriedOut = {
               words: lineFlag("words", ctx.flags.words),
-              evidence: validateEvidence(top, ctx.flags.evidence, true),
+              evidence: validateEvidence(targetTop, ctx.flags.evidence, true),
             };
           }
           managerFlags = {
             ...stepFlags(ctx.flags.step, ctx.flags.goal),
             reason: lineFlag("reason", ctx.flags.reason),
+            top: targetTop,
             ...(carriedOut === undefined ? {} : { carriedOut }),
           };
         }
@@ -1899,8 +1959,7 @@ export const decisionsCommand: CommandSpec = {
             tasks.set(q, task);
           }
           if (managerFlags !== null) {
-            const { reason, carriedOut, ...why } = managerFlags;
-            const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+            const { reason, carriedOut, top, ...why } = managerFlags;
             const readAt = (rel: string) => readIf(path.resolve(top, rel));
             if (decisionRouted(readIf, file))
               throw new CommandError(
@@ -2113,13 +2172,21 @@ export const decisionsCommand: CommandSpec = {
       run: (ctx) => {
         const file = path.resolve(ctx.cwd, String(ctx.flags.file));
         const items = pauseOf(file).items;
-        const fid = path.basename(path.dirname(file));
-        const bound = items.some((i) => i.by === "manager") && managedRunFor(ctx.cwd, fid) !== null;
+        const targetDir = path.dirname(file);
+        const fid = path.basename(targetDir);
+        const rawAnswers = new Map<number, DecisionAnswerRow>();
+        for (const r of decisionRows(readIf, file)) {
+          if (r.type === "decision-answer") rawAnswers.set(Number(r.q), r as DecisionAnswerRow);
+        }
+        const hasManager =
+          items.some((i) => i.by === "manager") ||
+          [...rawAnswers.values()].some((r) => r.by === "manager");
+        const bound = hasManager && managedRunFor(targetDir, fid) !== null;
         ctx.emit({
           file: path.relative(ctx.cwd, file),
           status: pauseStatus(readIf, file),
           items: items.map((i) => {
-            const stray = i.by === "manager" && !bound;
+            const stray = (i.by === "manager" || rawAnswers.get(i.n)?.by === "manager") && !bound;
             return {
               q: i.n,
               title: i.title,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 66d94317b..48f574471 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1647,4 +1647,131 @@ describe("whoMayAnswer", () => {
       });
     }
   });
+
+  it("whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only", () => {
+    const carriedOut = {
+      words: "Split is right",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
+    };
+    const sensitiveChallenge = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      plan: whoPlan([[3, "HIGH", false]]),
+      items: [
+        [
+          "**Q2 — Task 3 [src/a.ts:10] — Sensitive files:** Architectural redesign touching a protected file. Fix it now?",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — architectural decision on a sensitive file",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    expect(
+      whoMayAnswer(
+        sensitiveChallenge.read,
+        sensitiveChallenge.rel,
+        sensitiveChallenge.item(2),
+        "Fix now",
+        carriedOut,
+      ),
+    ).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+
+    const sensitiveBlockers = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        [
+          "**Q2 — Task 4 [src/b.ts:10] — Sensitive files:** Fix code not gates forbids it for a protected file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Fix code not gates forbids it",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q3 — Task 5 [src/c.ts:10] — Sensitive files:** No downgrades forbids it on a sensitive file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — No downgrades forbids it",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q4 — Task 6 [src/d.ts:10] — Sensitive files:** test-loosened on a protected file test.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — test-loosened",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q5 — Task 7 [src/e.ts:10] — Sensitive files:** exception-refused on a sensitive file test.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — exception-refused",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    for (const q of [2, 3, 4, 5]) {
+      expect(
+        whoMayAnswer(
+          sensitiveBlockers.read,
+          sensitiveBlockers.rel,
+          sensitiveBlockers.item(q),
+          "Fix now",
+          carriedOut,
+        ),
+        `Sensitive files Q${q}`,
+      ).toEqual({
+        by: "owner",
+        point: "workflow:build.hard-blocker-accept",
+      });
+    }
+
+    const boldOverflow = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      plan: whoPlan([[1, "MEDIUM", true]]),
+      items: [
+        [
+          "**Q2 — Overflow finding [src/f.ts:10]:** **Class:** architectural · **Fixable:** false — protected file redesign.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — sensitive file architectural finding",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q3 — Overflow finding [src/g.ts:20] — Sensitive files:** **Fixable:** false on a sensitive file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Sensitive files",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    for (const q of [2, 3]) {
+      expect(
+        whoMayAnswer(
+          boldOverflow.read,
+          boldOverflow.rel,
+          boldOverflow.item(q),
+          "Fix now",
+          carriedOut,
+        ),
+        `Bold overflow Q${q}`,
+      ).toEqual({
+        by: "owner",
+        point: "workflow:build.hard-blocker-accept",
+      });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 3e57fb0e3..0abd1e6ad 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1239,7 +1239,7 @@ export const OWNER_ONLY_PROTECTED_PATH =
   /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
-  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
+  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
 
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
@@ -1275,9 +1275,12 @@ export function whoMayAnswer(
   const isNonFixableChallenge =
     question === "CHALLENGE" &&
     block !== undefined &&
-    (/\*\*Fixable:\*\*\s*false\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
+    (!/\*\*Fixable:\*\*\s*true\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
+  const isUnresolvedChallenge = question === "CHALLENGE" && block === undefined;
   const hasOtherHardBlocker =
-    OTHER_HARD_BLOCKER.test(item.title) || OTHER_HARD_BLOCKER.test(item.text);
+    OTHER_HARD_BLOCKER.test(item.title) ||
+    OTHER_HARD_BLOCKER.test(item.text) ||
+    OTHER_HARD_BLOCKER.test(item.reason);
   const hasCarriedOut =
     carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
   const isFixNow = bareName(option.trim()) === "Fix now";
@@ -1291,8 +1294,12 @@ export function whoMayAnswer(
     item.recommended === null &&
     SENSITIVE_FILE_REF.test(item.reason) &&
     !hasOtherHardBlocker &&
-    !isNonFixableChallenge;
+    !isNonFixableChallenge &&
+    !isUnresolvedChallenge;
   if (isSensitiveTitle || isSensitiveBlocker) {
+    if (hasOtherHardBlocker || isNonFixableChallenge || (isUnresolvedChallenge && task !== null)) {
+      return { by: "owner", point: HARD_BLOCKER_POINT };
+    }
     if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
       return { by: "manager", point: "workflow:build.sensitive-file" };
     }
diff --git a/DETAILS.md b/DETAILS.md
index 7dd5a86a7..630362cab 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2929 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2931 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 41082caad..691dd2409 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -322,9 +322,48 @@ function appendStatusRows(status, rows) {
         const parsed = parseStatusLines(current, status);
         if ("line" in parsed)
             throw new CommandError(EXIT_NO_STATUS, `${status} line ${parsed.line} is ${parsed.problem}`);
-        return rows.map((r) => appendLine(r)).join("");
+        const next = typeof rows === "function" ? rows(parsed.rows) : rows;
+        return next.map((r) => appendLine(r)).join("");
     });
 }
+/** Resolves the target file's git checkout top and rejects paths escaping it after realpathSync. */
+function assertInsideCheckout(target, targetDir) {
+    const rawTop = git(targetDir, ["rev-parse", "--show-toplevel"]);
+    if (rawTop === null)
+        throw new CommandError(EXIT.USAGE, `${target} is outside a git checkout`);
+    const realTop = fs.existsSync(rawTop) ? fs.realpathSync(rawTop) : path.resolve(rawTop);
+    const realTarget = fs.existsSync(target)
+        ? fs.realpathSync(target)
+        : fs.existsSync(targetDir)
+            ? path.join(fs.realpathSync(targetDir), path.basename(target))
+            : path.resolve(target);
+    const rel = path.relative(realTop, realTarget);
+    if (rel.startsWith("..") || path.isAbsolute(rel))
+        throw new CommandError(EXIT.USAGE, `${target} resolves outside the checkout ${realTop}`);
+    return realTop;
+}
+/** Whether the active run for `workflow` in `rows` has an open `owner-pause` without a subsequent `owner-answer`. */
+function hasOpenOwnerPause(rows, workflow) {
+    let start = 0;
+    for (let i = 0; i < rows.length; i++) {
+        const r = rows[i];
+        if ((r.type === "run-start" || r.type === "workflow-started") &&
+            (r.workflow === workflow || r.workflow === undefined)) {
+            start = i;
+        }
+    }
+    let open = false;
+    for (let i = start; i < rows.length; i++) {
+        const r = rows[i];
+        if (r.workflow !== undefined && r.workflow !== workflow)
+            continue;
+        if (r.type === "owner-pause")
+            open = true;
+        else if (r.type === "owner-answer")
+            open = false;
+    }
+    return open;
+}
 /** Appends one engine row to the sibling status log; exit 3 leaves a missing or malformed log alone. */
 function appendRow(file, cwd, row) {
     const abs = path.resolve(cwd, file);
@@ -1094,14 +1133,14 @@ export const decisionsCommand = {
             run: (ctx) => {
                 const f = ctx.flags;
                 const status = path.resolve(ctx.cwd, String(f.file));
+                const targetDir = path.dirname(status);
                 const fromGrill = f.fromGrill;
                 const fromSettled = f.fromSettled;
                 const by = f.by === undefined ? "worker" : String(f.by);
                 if (by !== "worker" && by !== "manager")
                     throw new CommandError(EXIT.USAGE, `--by must be worker or manager, not ${by}`);
-                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                const relArtifact = (value) => {
-                    const rel = path.relative(top, path.resolve(top, value));
+                const relArtifactAt = (baseTop, value) => {
+                    const rel = path.relative(baseTop, path.resolve(baseTop, value));
                     if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
                         throw new CommandError(EXIT.USAGE, `--artifact ${value} must be a path inside the repo, relative to its top`);
                     return rel;
@@ -1114,8 +1153,9 @@ export const decisionsCommand = {
                         throw new CommandError(EXIT.USAGE, `--by=manager on decisions record is only for --workflow=debug, not ${workflow || "(missing)"}`);
                     if (f.point !== undefined && f.point !== "debug.sensitive-file")
                         throw new CommandError(EXIT.USAGE, `--by=manager on decisions record only supports point debug.sensitive-file, not ${String(f.point)}`);
-                    const fid = path.basename(path.dirname(status));
-                    if (managedRunFor(ctx.cwd, fid) === null)
+                    const targetTop = assertInsideCheckout(status, targetDir);
+                    const fid = path.basename(targetDir);
+                    if (managedRunFor(targetDir, fid) === null)
                         throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                     if (f.step === undefined)
                         throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
@@ -1127,8 +1167,10 @@ export const decisionsCommand = {
                     const chose = lineFlag("chose", f.chose);
                     const reason = lineFlag("reason", f.reason);
                     const words = lineFlag("words", f.words);
-                    const evidence = validateEvidence(top, f.evidence, true);
-                    const artifact = f.artifact === undefined ? undefined : relArtifact(lineFlag("artifact", f.artifact));
+                    const evidence = validateEvidence(targetTop, f.evidence, true);
+                    const artifact = f.artifact === undefined
+                        ? undefined
+                        : relArtifactAt(targetTop, lineFlag("artifact", f.artifact));
                     const stepInfo = stepFlags(f.step, f.goal);
                     if (OWNER_ONLY_PROTECTED_PATH.test(question) ||
                         OWNER_ONLY_PROTECTED_PATH.test(reason) ||
@@ -1140,10 +1182,11 @@ export const decisionsCommand = {
                     if (!fs.existsSync(status))
                         throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
                     const runtime = classifyAt(ctx.cwd);
+                    const at = statusTimestamp();
                     const row = {
                         type: "decision-answer",
                         workflow: "debug",
-                        at: statusTimestamp(),
+                        at,
                         point: "debug.sensitive-file",
                         by: "manager",
                         why: "managed-run",
@@ -1157,10 +1200,16 @@ export const decisionsCommand = {
                         ...(artifact === undefined ? {} : { artifact }),
                         ...stepInfo,
                     };
-                    appendStatusRows(status, [row]);
+                    appendStatusRows(status, (existing) => hasOpenOwnerPause(existing, "debug")
+                        ? [row, { type: "owner-answer", workflow: "debug", at, by: "manager" }]
+                        : [row]);
                     ctx.emit({ recorded: 1 });
                     return EXIT.OK;
                 }
+                const top = git(targetDir, ["rev-parse", "--show-toplevel"]) ??
+                    git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ??
+                    ctx.cwd;
+                const relArtifact = (value) => relArtifactAt(top, value);
                 if (f.words !== undefined)
                     throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
                 if (typeof f.point !== "string" || f.point === "")
@@ -1449,10 +1498,12 @@ export const decisionsCommand = {
                 else if (loneFixTask) {
                     throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
                 }
-                const fid = path.basename(path.dirname(file));
+                const targetDir = path.dirname(file);
+                const fid = path.basename(targetDir);
                 let managerFlags = null;
                 if (by === "manager") {
-                    if (managedRunFor(ctx.cwd, fid) === null)
+                    const targetTop = assertInsideCheckout(file, targetDir);
+                    if (managedRunFor(targetDir, fid) === null)
                         throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                     if (answers.length === 0)
                         throw new CommandError(EXIT.USAGE, "--by=manager needs --answer=Q{n}={letter}");
@@ -1468,15 +1519,15 @@ export const decisionsCommand = {
                         throw new CommandError(EXIT.USAGE, "--evidence requires --words (the owner's exact words)");
                     let carriedOut;
                     if (hasWords && hasEvidence) {
-                        const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                         carriedOut = {
                             words: lineFlag("words", ctx.flags.words),
-                            evidence: validateEvidence(top, ctx.flags.evidence, true),
+                            evidence: validateEvidence(targetTop, ctx.flags.evidence, true),
                         };
                     }
                     managerFlags = {
                         ...stepFlags(ctx.flags.step, ctx.flags.goal),
                         reason: lineFlag("reason", ctx.flags.reason),
+                        top: targetTop,
                         ...(carriedOut === undefined ? {} : { carriedOut }),
                     };
                 }
@@ -1516,8 +1567,7 @@ export const decisionsCommand = {
                         tasks.set(q, task);
                     }
                     if (managerFlags !== null) {
-                        const { reason, carriedOut, ...why } = managerFlags;
-                        const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                        const { reason, carriedOut, top, ...why } = managerFlags;
                         const readAt = (rel) => readIf(path.resolve(top, rel));
                         if (decisionRouted(readIf, file))
                             throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
@@ -1662,13 +1712,21 @@ export const decisionsCommand = {
             run: (ctx) => {
                 const file = path.resolve(ctx.cwd, String(ctx.flags.file));
                 const items = pauseOf(file).items;
-                const fid = path.basename(path.dirname(file));
-                const bound = items.some((i) => i.by === "manager") && managedRunFor(ctx.cwd, fid) !== null;
+                const targetDir = path.dirname(file);
+                const fid = path.basename(targetDir);
+                const rawAnswers = new Map();
+                for (const r of decisionRows(readIf, file)) {
+                    if (r.type === "decision-answer")
+                        rawAnswers.set(Number(r.q), r);
+                }
+                const hasManager = items.some((i) => i.by === "manager") ||
+                    [...rawAnswers.values()].some((r) => r.by === "manager");
+                const bound = hasManager && managedRunFor(targetDir, fid) !== null;
                 ctx.emit({
                     file: path.relative(ctx.cwd, file),
                     status: pauseStatus(readIf, file),
                     items: items.map((i) => {
-                        const stray = i.by === "manager" && !bound;
+                        const stray = (i.by === "manager" || rawAnswers.get(i.n)?.by === "manager") && !bound;
                         return {
                             q: i.n,
                             title: i.title,
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 3d8a9b571..7dde937e5 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1060,7 +1060,7 @@ export const BARE_COUNT_QUESTIONS = [
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
-const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
+const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable:(?:\*\*)?\s*false\b|\bClass:(?:\*\*)?\s*architectural\b/i;
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
@@ -1087,8 +1087,11 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
         : parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
     const isNonFixableChallenge = question === "CHALLENGE" &&
         block !== undefined &&
-        (/\*\*Fixable:\*\*\s*false\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
-    const hasOtherHardBlocker = OTHER_HARD_BLOCKER.test(item.title) || OTHER_HARD_BLOCKER.test(item.text);
+        (!/\*\*Fixable:\*\*\s*true\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
+    const isUnresolvedChallenge = question === "CHALLENGE" && block === undefined;
+    const hasOtherHardBlocker = OTHER_HARD_BLOCKER.test(item.title) ||
+        OTHER_HARD_BLOCKER.test(item.text) ||
+        OTHER_HARD_BLOCKER.test(item.reason);
     const hasCarriedOut = carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
     const isFixNow = bareName(option.trim()) === "Fix now";
     const strictlyOwnerPath = OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
@@ -1099,8 +1102,12 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
     const isSensitiveBlocker = item.recommended === null &&
         SENSITIVE_FILE_REF.test(item.reason) &&
         !hasOtherHardBlocker &&
-        !isNonFixableChallenge;
+        !isNonFixableChallenge &&
+        !isUnresolvedChallenge;
     if (isSensitiveTitle || isSensitiveBlocker) {
+        if (hasOtherHardBlocker || isNonFixableChallenge || (isUnresolvedChallenge && task !== null)) {
+            return { by: "owner", point: HARD_BLOCKER_POINT };
+        }
         if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
             return { by: "manager", point: "workflow:build.sensitive-file" };
         }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index d66c20503..acc40c9eb 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2929 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2931 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>58 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -396,10 +396,10 @@ flowchart LR
   n_bkit_core_engine_checks_tips_catalogue -->|30| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_decisions -->|29| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 158404b91..7505ec069 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1020,3 +1020,5 @@
 {"schema":3,"ts":1798362122793,"firstTs":1797686900054,"updates":3,"kind":"deferral","key":"1143-cursor-grok-config-permission-mode-check","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1143","1339","https://github.com/cbartens/bkit/issues/1339"],"status":"CLOSED","reason":"needs-decision","category":"tooling","severity":"MEDIUM","summary":"`bkit check` does not read the user-level mode of the newer unified Cursor CLI, `[ui] permission_mode` in `~/.grok/config.toml`, so a Cursor CLI set to ask before every tool call gets no advisory","description":"Closed without a change: the owner dropped the advisory on 2026-12-27 and closed #1339 as not planned."}
 {"schema":3,"ts":1798362122798,"firstTs":1797462491380,"updates":2,"kind":"deferral","key":"1156-oos-plan-update-stub-verdict-header","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1156","https://github.com/cbartens/bkit/issues/1156","docs/plans/202612/1156-update-step-engine-plan.md","plan-update-stub-keeps-prior-verdict-header"],"status":"TRIAGED","reason":"scope-declared","category":"agentic","severity":"LOW","summary":"The open failure where bkit-plan-update seeds a later plan copy with the prior verdict header still in the body is in scope of #1156","description":"Task 7 of the #1156 plan adds --strip-header to the command that starts a new plan version."}
 {"schema":3,"ts":1798425057865,"firstTs":1798425057865,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-133-4b045a72","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` scrubs all six `PERMITTED_CARRIED_OUT_DECISION_PHRASES` across every point in `CARRIED_OUT_DECISION_POINTS`, letting the unqualified phrase `recorded owner or manager carried-out-decision answer` bypass the Group 4 authority audit on `rule:sensitive-files`, `prompt:sensitive-file-blocked`, `prompt:sensitive-file-fix-now`, and `workflow:debug.sensitive-file`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133: `findGroup4DelegationViolations` scrubs all six `PERMITTED_CARRIED_OUT_DECISION_PHRASES` across every point in `CARRIED_OUT_DECISION_POINTS`, letting the unqualified phrase `recorded owner or manager carried-out-decision answer` bypass the Group 4 authority audit on `rule:sensitive-files`, `prompt:sensitive-file-blocked`, `prompt:sensitive-file-fix-now`, and `workflow:debug.sensitive-file`. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) that own it (rather than a shared flat array across all five points), so an unqualified delegation phrase from one point fails `findGroup4DelegationViolations` on the other Group 4 sensitive-file surfaces","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133","status":"OPEN"}
+{"schema":3,"ts":1798454123079,"firstTs":1798454123079,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-143-513a50be","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only and unqualified delegation phrases bypass the Group 4 authority audit on other protected-file surfaces","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143: `findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only and unqualified delegation phrases bypass the Group 4 authority audit on other protected-file surfaces. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it, so cross-point phrases fail `findGroup4DelegationViolations` on other Group 4 sensitive-file surfaces.","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143","status":"OPEN"}
+{"schema":3,"ts":1798454123082,"firstTs":1798454123082,"updates":1,"kind":"deferral","key":"1360-manager-approve-edits-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-133-727b2619","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1360-manager-approve-edits"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`findGroup4DelegationViolations` still scrubs a flat global `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list (now 9 phrases, including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets/engine enforcement) across every point in `CARRIED_OUT_DECISION_POINTS`","description":"LOW build challenge finding at .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133: `findGroup4DelegationViolations` still scrubs a flat global `PERMITTED_CARRIED_OUT_DECISION_PHRASES` list (now 9 phrases, including an unqualified phrase and an orphaned Round 1 debug phrase omitting secrets/engine enforcement) across every point in `CARRIED_OUT_DECISION_POINTS`. Done when: `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) that own it and removes the orphaned Round 1 debug phrase, so an unqualified or retired delegation phrase fails `findGroup4DelegationViolations` on the other Group 4 sensitive-file surfaces","source":".bkit/core/engine/audits/workflows/ask-point-authority.test.ts:133","status":"OPEN"}
