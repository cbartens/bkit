diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 73dde46b3..7bc3b8443 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8896,6 +8896,99 @@ describe("bkit decisions apply --by=manager", () => {
       evidence: OWNER_EVIDENCE,
     });
   });
+
+  it("apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    writePlan(root, [[3, "MEDIUM"]]);
+    const mixed = pauseFile(
+      logs,
+      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
+      [
+        ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
+        ...sensitiveItem("scripts/gate/bkit-text-ceiling.mjs", 2),
+      ],
+    );
+    const mixedRes = await manager(
+      root,
+      mixed,
+      "--answer=Q1=A",
+      "--answer=Q2=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(mixedRes.code, mixedRes.err).toBe(0);
+    const mixedRows = answerRows(mixed);
+    expect(mixedRows).toHaveLength(2);
+    const rowByQ = new Map(mixedRows.map((row) => [row.q as number, row]));
+    expect(rowByQ.get(1)?.words).toBeUndefined();
+    expect(rowByQ.get(1)?.evidence).toBeUndefined();
+    expect(rowByQ.get(2)).toMatchObject({
+      words: OWNER_WORDS,
+      evidence: OWNER_EVIDENCE,
+    });
+    const mixedRead = await run(["decisions", "answers", `--file=${mixed}`], root);
+    expect(mixedRead.code, mixedRead.err).toBe(0);
+    const mixedItems = mixedRead.json.items as Array<{
+      q: number;
+      words?: string;
+      evidence?: string;
+    }>;
+    const itemByQ = new Map(mixedItems.map((item) => [item.q, item]));
+    expect(itemByQ.get(1)?.words).toBeUndefined();
+    expect(itemByQ.get(1)?.evidence).toBeUndefined();
+    expect(itemByQ.get(2)).toMatchObject({
+      words: OWNER_WORDS,
+      evidence: OWNER_EVIDENCE,
+    });
+
+    const { root: planRoot, logs: planLogs } = checkout();
+    bind(planRoot);
+    const planPause = pauseFile(
+      planLogs,
+      ["Question: PLAN_REVIEW", "From: plan"],
+      [
+        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
+        "A) Accept — the plan is built",
+        "B) Stop — the run ends here",
+        "Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const planRes = await manager(
+      planRoot,
+      planPause,
+      "--answer=Q1=A",
+      "--step=5",
+      "--reason=ready",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(planRes.code, said(planRes)).toBe(2);
+    expect(answerRows(planPause)).toEqual([]);
+
+    const { root: gapRoot, logs: gapLogs } = checkout();
+    bind(gapRoot);
+    const nonSensitive = pauseFile(
+      gapLogs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      gap(1, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
+    );
+    const gapRes = await manager(
+      gapRoot,
+      nonSensitive,
+      "--answer=Q1=B",
+      "--step=1",
+      "--reason=the retry has no cap",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(gapRes.code, said(gapRes)).toBe(2);
+    expect(answerRows(nonSensitive)).toEqual([]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -9016,6 +9109,95 @@ describe("bkit decisions counts in a bound managed run", () => {
     expect(text).toContain("Q1: owner only (unclassified)");
   });
 
+  it("counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const out = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      out,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — scripts/gate/bkit-text-ceiling.mjs (Sensitive files):** Task needs to edit `scripts/gate/bkit-text-ceiling.mjs`. Approve this sensitive-file change?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        "",
+        "**Q2 — .github/workflows/bkit-ci.yml (Sensitive files):** Task needs to edit `.github/workflows/bkit-ci.yml`. Approve this sensitive-file change?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        "",
+        "**Q3 — .env.local (Sensitive files):** Task needs to edit `.env.local`. Approve this sensitive-file change?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    seedStatus(logs);
+    const r = await run(["decisions", "counts", `--decision=${out}`], root);
+    expect(r.code, r.err).toBe(0);
+    const show = r.json.show as string[];
+    const text = show.join("\n");
+    expect(text).toContain("Who may answer:");
+    const q1 = show.find((l) => l.startsWith("Q1:"));
+    expect(q1).toBeDefined();
+    expect(q1).not.toMatch(/^Q1: owner only\b/);
+    expect(q1).toMatch(/manager/i);
+    expect(q1).toContain("B) Fix now");
+    expect(q1).toContain("--words");
+    expect(q1).toContain("--evidence");
+    expect(q1).toMatch(/owner[^\n]*A\) Accept/i);
+    expect(show.find((l) => l.startsWith("Q2:"))).toBe(
+      "Q2: owner only (workflow:build.sensitive-file).",
+    );
+    expect(show.find((l) => l.startsWith("Q3:"))).toBe(
+      "Q3: owner only (workflow:build.sensitive-file).",
+    );
+    const managerCmd = show.find((l) => l.includes("--by=manager"));
+    expect(managerCmd).toBeDefined();
+    expect(managerCmd).toContain("--words");
+    expect(managerCmd).toContain("--evidence");
+
+    const { root: ciRoot, logs: ciLogs } = checkout();
+    bindManagedRun(ciRoot);
+    const ciOut = path.join(ciLogs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      ciOut,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — .github/workflows/bkit-ci.yml (Sensitive files):** Task needs to edit `.github/workflows/bkit-ci.yml`. Approve this sensitive-file change?",
+        "A) Accept — the item is recorded as accepted and the build moves on",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    seedStatus(ciLogs);
+    const ciRes = await run(["decisions", "counts", `--decision=${ciOut}`], ciRoot);
+    expect(ciRes.code, ciRes.err).toBe(0);
+    const ciShow = ciRes.json.show as string[];
+    expect(ciShow.find((l) => l.startsWith("Q1:"))).toBe(
+      "Q1: owner only (workflow:build.sensitive-file).",
+    );
+    const ciManagerCmd = ciShow.find((l) => l.includes("--by=manager"));
+    expect(ciManagerCmd).toBeDefined();
+    expect(ciManagerCmd).not.toContain("--words");
+    expect(ciManagerCmd).not.toContain("--evidence");
+  });
+
   it.each([{ host: undefined }, { host: "mystery-host" }])(
     "counts shows the manager command and both owner command forms with the absolute decision file path",
     async ({ host }) => {
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 1326d8658..18c1e3811 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -315,26 +315,39 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
   const readAt = (rel: string) => readIf(path.resolve(top, rel));
   const lines = ["Who may answer:"];
+  let hasCarriedOutEligible = false;
   for (const it of items) {
     const manager: string[] = [];
+    const managerCarriedOut: string[] = [];
     const owner: string[] = [];
     let ownerPoint = "";
     it.options.forEach((option, i) => {
       const who = whoMayAnswer(readAt, file, it, option);
       const label = `${letterAt(i)}) ${option}`;
       if (who.by === "manager") manager.push(label);
-      else {
+      else if (
+        who.point === "workflow:build.sensitive-file" &&
+        whoMayAnswer(readAt, file, it, option, { words: "_", evidence: "_" }).by === "manager"
+      ) {
+        managerCarriedOut.push(label);
+        hasCarriedOutEligible = true;
+      } else {
         owner.push(label);
         ownerPoint = who.point;
       }
     });
-    if (manager.length === 0) lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
-    else
-      lines.push(
-        `Q${it.n}: manager may answer ${manager.join(", ")}.${
-          owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`
-        }`,
-      );
+    if (manager.length === 0 && managerCarriedOut.length === 0)
+      lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
+    else {
+      const parts: string[] = [];
+      if (manager.length > 0) parts.push(`manager may answer ${manager.join(", ")}.`);
+      if (managerCarriedOut.length > 0)
+        parts.push(
+          `manager may answer ${managerCarriedOut.join(", ")} with --words and --evidence when carrying out an earlier owner decision.`,
+        );
+      if (owner.length > 0) parts.push(`Only the owner may answer ${owner.join(", ")}.`);
+      lines.push(`Q${it.n}: ${parts.join(" ")}`);
+    }
   }
   const questions = lines;
   const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
@@ -350,7 +363,9 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const commands = [
     "",
     "Manager command:",
-    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`,
+    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"${
+      hasCarriedOutEligible ? ' --words="{owner words}" --evidence="{decision link or key}"' : ""
+    }`,
   ];
   if (known) commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
   else
@@ -1900,14 +1915,20 @@ export const decisionsCommand: CommandSpec = {
                 EXIT.USAGE,
                 `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`,
               );
+            const whoByQ = new Map(
+              [...picked].map(([q, option]) => [
+                q,
+                whoMayAnswer(
+                  readAt,
+                  file,
+                  pause.items.find((i) => i.n === q)!,
+                  option,
+                  carriedOut,
+                ),
+              ]),
+            );
             const denied = [...picked].flatMap(([q, option]) => {
-              const who = whoMayAnswer(
-                readAt,
-                file,
-                pause.items.find((i) => i.n === q)!,
-                option,
-                carriedOut,
-              );
+              const who = whoByQ.get(q)!;
               return who.by === "owner" ? [{ q, option, point: who.point }] : [];
             });
             if (denied.length > 0) {
@@ -1927,12 +1948,25 @@ export const decisionsCommand: CommandSpec = {
               );
               return EXIT_OWNER_ONLY;
             }
+            if (
+              carriedOut !== undefined &&
+              ![...picked].some(
+                ([q, option]) =>
+                  whoByQ.get(q)!.point === "workflow:build.sensitive-file" && option === "Fix now",
+              )
+            ) {
+              throw new CommandError(
+                EXIT.USAGE,
+                "--words and --evidence apply only when answering Fix now on a Sensitive files item",
+              );
+            }
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
               const accepted = option === "Accept";
-              const who = whoMayAnswer(readAt, file, it, option, carriedOut);
-              const isSensitive = who.point === "workflow:build.sensitive-file";
+              const who = whoByQ.get(q)!;
+              const isSensitiveFix =
+                who.point === "workflow:build.sensitive-file" && option === "Fix now";
               answerRow(
                 file,
                 ctx.cwd,
@@ -1949,7 +1983,7 @@ export const decisionsCommand: CommandSpec = {
                   reason,
                   ...why,
                   runtime,
-                  ...(carriedOut !== undefined && isSensitive
+                  ...(carriedOut !== undefined && isSensitiveFix
                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                     : {}),
                   ...(accepted ? { assumed: true } : {}),
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index d131c0820..41082caad 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -201,8 +201,10 @@ function whoMayAnswerParts(file) {
     const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
     const readAt = (rel) => readIf(path.resolve(top, rel));
     const lines = ["Who may answer:"];
+    let hasCarriedOutEligible = false;
     for (const it of items) {
         const manager = [];
+        const managerCarriedOut = [];
         const owner = [];
         let ownerPoint = "";
         it.options.forEach((option, i) => {
@@ -210,15 +212,28 @@ function whoMayAnswerParts(file) {
             const label = `${letterAt(i)}) ${option}`;
             if (who.by === "manager")
                 manager.push(label);
+            else if (who.point === "workflow:build.sensitive-file" &&
+                whoMayAnswer(readAt, file, it, option, { words: "_", evidence: "_" }).by === "manager") {
+                managerCarriedOut.push(label);
+                hasCarriedOutEligible = true;
+            }
             else {
                 owner.push(label);
                 ownerPoint = who.point;
             }
         });
-        if (manager.length === 0)
+        if (manager.length === 0 && managerCarriedOut.length === 0)
             lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
-        else
-            lines.push(`Q${it.n}: manager may answer ${manager.join(", ")}.${owner.length === 0 ? "" : ` Only the owner may answer ${owner.join(", ")}.`}`);
+        else {
+            const parts = [];
+            if (manager.length > 0)
+                parts.push(`manager may answer ${manager.join(", ")}.`);
+            if (managerCarriedOut.length > 0)
+                parts.push(`manager may answer ${managerCarriedOut.join(", ")} with --words and --evidence when carrying out an earlier owner decision.`);
+            if (owner.length > 0)
+                parts.push(`Only the owner may answer ${owner.join(", ")}.`);
+            lines.push(`Q${it.n}: ${parts.join(" ")}`);
+        }
     }
     const questions = lines;
     const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
@@ -235,7 +250,7 @@ function whoMayAnswerParts(file) {
     const commands = [
         "",
         "Manager command:",
-        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"`,
+        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"${hasCarriedOutEligible ? ' --words="{owner words}" --evidence="{decision link or key}"' : ""}`,
     ];
     if (known)
         commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
@@ -1509,8 +1524,12 @@ export const decisionsCommand = {
                         const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
                         if (acted.length > 0)
                             throw new CommandError(EXIT.USAGE, `${acted.map((q) => `Q${q}`).join(", ")}: the build already acted on the recorded answer (a fix task is recorded); no manager answer is written`);
+                        const whoByQ = new Map([...picked].map(([q, option]) => [
+                            q,
+                            whoMayAnswer(readAt, file, pause.items.find((i) => i.n === q), option, carriedOut),
+                        ]));
                         const denied = [...picked].flatMap(([q, option]) => {
-                            const who = whoMayAnswer(readAt, file, pause.items.find((i) => i.n === q), option, carriedOut);
+                            const who = whoByQ.get(q);
                             return who.by === "owner" ? [{ q, option, point: who.point }] : [];
                         });
                         if (denied.length > 0) {
@@ -1528,12 +1547,16 @@ export const decisionsCommand = {
                             ctx.log(`only the owner may change an owner answer: ${ownerHeld.map((q) => `Q${q}`).join(", ")} (the owner already answered; he can change it with --by=owner)`);
                             return EXIT_OWNER_ONLY;
                         }
+                        if (carriedOut !== undefined &&
+                            ![...picked].some(([q, option]) => whoByQ.get(q).point === "workflow:build.sensitive-file" && option === "Fix now")) {
+                            throw new CommandError(EXIT.USAGE, "--words and --evidence apply only when answering Fix now on a Sensitive files item");
+                        }
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
                             const accepted = option === "Accept";
-                            const who = whoMayAnswer(readAt, file, it, option, carriedOut);
-                            const isSensitive = who.point === "workflow:build.sensitive-file";
+                            const who = whoByQ.get(q);
+                            const isSensitiveFix = who.point === "workflow:build.sensitive-file" && option === "Fix now";
                             answerRow(file, ctx.cwd, q, accepted
                                 ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
                                 : `${option} \u2014 ${reason} (manager, ${today()})`, "manager", {
@@ -1544,7 +1567,7 @@ export const decisionsCommand = {
                                 reason,
                                 ...why,
                                 runtime,
-                                ...(carriedOut !== undefined && isSensitive
+                                ...(carriedOut !== undefined && isSensitiveFix
                                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                                     : {}),
                                 ...(accepted ? { assumed: true } : {}),
