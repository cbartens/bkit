diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index c7bbfc59e..0a0ff20ed 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8455,6 +8455,258 @@ describe("bkit decisions apply --by=manager", () => {
     expect(said(other)).toContain("workflow:build.test-exception");
     expect(answerRows(unprovenFile)).toEqual([]);
   });
+
+  it("apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths", async () => {
+    const cases: Array<{ label: string; lines: string[] }> = [
+      { label: ".envrc", lines: sensitiveItem(".envrc") },
+      { label: ".env-prod", lines: sensitiveItem(".env-prod") },
+      { label: ".env_local", lines: sensitiveItem(".env_local") },
+      {
+        label: "sentence-final .env.",
+        lines: [
+          "**Q1 — Environment config (Sensitive files):** Task needs to edit .env. Approve this change?",
+          "A) Accept — the item is recorded as accepted and the build moves on",
+          "B) Fix now — a fix task is added to the plan",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ],
+      },
+      {
+        label: "markdown-wrapped **.env** and .env.local?",
+        lines: [
+          "**Q1 — Environment config (Sensitive files):** Should task update **.env** or .env.local?",
+          "A) Accept — the item is recorded as accepted and the build moves on",
+          "B) Fix now — a fix task is added to the plan",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ],
+      },
+      { label: "backslash CI workflow", lines: sensitiveItem(".github\\workflows\\bkit-ci.yml") },
+      { label: "bare .github/workflows", lines: sensitiveItem(".github/workflows") },
+    ];
+    for (const c of cases) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(logs, ["Question: VERIFY_GAPS", "From: verify", "Group: 1"], c.lines);
+      const r = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(r.code, `${c.label}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(file), c.label).toEqual([]);
+    }
+  });
+
+  it("apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** keep it short.\n",
+    );
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      `${JSON.stringify({
+        schema: 3,
+        ts: 1798416343749,
+        firstTs: 1798416343749,
+        updates: 1,
+        kind: "decision",
+        key: "agent-assumed-key",
+        repo: "cbartens/bkit",
+        bkit: { version: "6.3.0" },
+        by: { workflow: "build", step: "build-decision" },
+        references: [],
+        summary: "Agent-assumed decision",
+        description: "Assumed by an agent, not the owner.",
+        rationale: "Assumed at step 5.",
+        alternatives: [],
+        status: "ACTIVE",
+        decided: { by: "agent", step: 5 },
+      })}\n`,
+    );
+    const file = pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
+    );
+    for (const bad of ["ladder:maintainability", "goal:Fewer tokens", "agent-assumed-key"]) {
+      const r = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${bad}`,
+      );
+      expect(r.code, `${bad}: ${said(r)}`).toBe(2);
+      expect(said(r), bad).not.toMatch(/ladder:|goal:/);
+      expect(answerRows(file), bad).toEqual([]);
+    }
+  });
+
+  it("apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files", async () => {
+    const { root: gateRoot, logs: gateLogs } = checkout();
+    bind(gateRoot);
+    const gateFile = pauseFile(
+      gateLogs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      [
+        "**Q1 — Task 3 [src/a.ts:10]:** Fix code not gates forbids it: linter opt-out on a protected file.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — Fix code not gates forbids it on protected file",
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
+        "**Q1 — Task 4 [src/b.ts:10]:** exception-refused: planned test for a sensitive file was refused.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — exception-refused on sensitive file",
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
+        "**Q1 — Task 5 [src/c.ts:10]:** Architectural decision on a protected file. Fix it now?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — architectural decision on a protected file",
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
+  });
+
+  it("apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file", async () => {
+    const { root: ciRoot, logs: ciLogs } = checkout();
+    bind(ciRoot);
+    writePlan(ciRoot, [[3, "HIGH"]]);
+    const ciFile = pauseFile(
+      ciLogs,
+      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
+      [
+        "**Q1 — Task 3 [.github/workflows/bkit-ci.yml:12]:** CI workflow check misses a lane. Fix it now?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: B) Fix now — step 1: CI lane check is incomplete",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const ci = await manager(
+      ciRoot,
+      ciFile,
+      "--answer=Q1=B",
+      "--step=1",
+      "--reason=fix CI lane check",
+    );
+    expect(ci.code, said(ci)).toBe(EXIT_OWNER_ONLY);
+    expect(said(ci)).toContain("workflow:build.sensitive-file");
+    expect(answerRows(ciFile)).toEqual([]);
+
+    const { root: envRoot, logs: envLogs } = checkout();
+    bind(envRoot);
+    const envFile = pauseFile(
+      envLogs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      [
+        "**Q1 — Task 4 [.env.local:3]:** Local config in `.env.local` is missing a key. Fix it now?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: B) Fix now — step 1: restore missing key",
+        "Default if unanswered: the run waits for you",
+        "",
+      ],
+    );
+    const env = await manager(
+      envRoot,
+      envFile,
+      "--answer=Q1=B",
+      "--step=1",
+      "--reason=restore missing key",
+    );
+    expect(env.code, said(env)).toBe(EXIT_OWNER_ONLY);
+    expect(said(env)).toContain("workflow:build.sensitive-file");
+    expect(answerRows(envFile)).toEqual([]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index b7ced9910..06aa1c0a4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -736,6 +736,14 @@ function hasDecisionKey(top: string, target: string): boolean {
   return rows.some((row) => row.kind === "decision");
 }
 
+/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target` and `decided.by === "owner"`. */
+function hasOwnerDecisionKey(top: string, target: string): boolean {
+  const file = path.join(top, "docs", "decisions.jsonl");
+  if (!fs.existsSync(file)) return false;
+  const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
+  return rows.some((row) => row.kind === "decision" && row.decided?.by === "owner");
+}
+
 const CREDENTIAL_URL_PARAMS = new Set([
   "token",
   "access_token",
@@ -794,8 +802,8 @@ function hasCredentialUrlParam(u: URL): boolean {
   return false;
 }
 
-/** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
-function validateEvidence(top: string, value: unknown): string {
+/** Validate `--evidence` for a settle point or, with `ownerOnly`, for a carried-out owner decision (`{path}:{line}`, owner-decided decision key, or http(s) URL). */
+function validateEvidence(top: string, value: unknown, ownerOnly = false): string {
   const ev = lineFlag("evidence", value);
   if (/^https?:\/\//i.test(ev)) {
     const safe = redactUrlCredentials(ev);
@@ -821,6 +829,11 @@ function validateEvidence(top: string, value: unknown): string {
     throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
   }
   if (ev.startsWith("ladder:")) {
+    if (ownerOnly)
+      throw new CommandError(
+        EXIT.USAGE,
+        "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL",
+      );
     const rung = ev.slice("ladder:".length);
     if (LADDER_RUNGS.has(rung)) return ev;
     throw new CommandError(
@@ -829,6 +842,11 @@ function validateEvidence(top: string, value: unknown): string {
     );
   }
   if (ev.startsWith("goal:")) {
+    if (ownerOnly)
+      throw new CommandError(
+        EXIT.USAGE,
+        "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL",
+      );
     const name = ev.slice("goal:".length);
     if (name !== "" && projectGoalNames(top).has(name)) return ev;
     throw new CommandError(
@@ -863,6 +881,13 @@ function validateEvidence(top: string, value: unknown): string {
       );
     return ev;
   }
+  if (ownerOnly) {
+    if (hasOwnerDecisionKey(top, ev)) return ev;
+    throw new CommandError(
+      EXIT.USAGE,
+      "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL",
+    );
+  }
   if (hasDecisionKey(top, ev)) return ev;
   throw new CommandError(
     EXIT.USAGE,
@@ -1708,7 +1733,7 @@ export const decisionsCommand: CommandSpec = {
             const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
             carriedOut = {
               words: lineFlag("words", ctx.flags.words),
-              evidence: validateEvidence(top, ctx.flags.evidence),
+              evidence: validateEvidence(top, ctx.flags.evidence, true),
             };
           }
           managerFlags = {
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index ac4fed694..66d94317b 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1571,4 +1571,80 @@ describe("whoMayAnswer", () => {
       }
     }
   });
+
+  it("whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files", () => {
+    const carriedOut = {
+      words: "Split is right",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
+    };
+    const challenge = whoPause({
+      question: "CHALLENGE",
+      from: "challenge",
+      plan: whoPlan([[3, "HIGH", false]]),
+      items: [
+        [
+          "**Q2 — Task 3 [src/a.ts:10]:** Architectural gap in a protected file flow. Fix it now?",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — architectural decision on a protected file",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    expect(
+      whoMayAnswer(challenge.read, challenge.rel, challenge.item(2), "Fix now", carriedOut),
+    ).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+
+    const blockers = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        [
+          "**Q2 — Task 4 [src/b.ts:10]:** No downgrades / Fix code not gates forbids it for a sensitive file.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — Fix code not gates forbids it",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q3 — Task 5 [src/c.ts:10]:** test-loosened on a protected file test.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — test-loosened on protected file coverage",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q4 — Task 6 [src/d.ts:10]:** exception-refused for a sensitive file test.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — exception-refused on sensitive file test",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+        [
+          "**Q5 — Task 7 [src/e.ts:10]:** no-test-first for a protected file change.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — no-test-first for protected file edit",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    for (const q of [2, 3, 4, 5]) {
+      expect(
+        whoMayAnswer(blockers.read, blockers.rel, blockers.item(q), "Fix now", carriedOut),
+        `Q${q}`,
+      ).toEqual({
+        by: "owner",
+        point: "workflow:build.hard-blocker-accept",
+      });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 2966a1257..89c245d88 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1236,8 +1236,10 @@ export interface WhoMayAnswer {
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 const OWNER_ONLY_PROTECTED_PATH =
-  /\.github\/workflows\/|(?:^|[\s`'"([/\\])\.env(?:\.[A-Za-z0-9_.-]+)?(?=$|[\s`'")\]:,;])/i;
-const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected file\b/i;
+  /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])/i;
+const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
+const OTHER_HARD_BLOCKER =
+  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
 
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
@@ -1264,16 +1266,32 @@ export function whoMayAnswer(
   ];
   const managerPoint = typeof entry === "string" ? entry : entry?.[from];
   if (managerPoint === undefined) return { by: "owner", point: "unclassified" };
+  const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
+  const text = plan === "" ? null : read(plan);
+  const block =
+    task === null || text === null
+      ? undefined
+      : parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
+  const isNonFixableChallenge =
+    question === "CHALLENGE" &&
+    block !== undefined &&
+    (/\*\*Fixable:\*\*\s*false\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
+  const hasOtherHardBlocker =
+    OTHER_HARD_BLOCKER.test(item.title) || OTHER_HARD_BLOCKER.test(item.text);
   const hasCarriedOut =
     carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
   const isFixNow = bareName(option.trim()) === "Fix now";
   const strictlyOwnerPath =
     OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
+  if (strictlyOwnerPath && (isFixNow || hasCarriedOut)) {
+    return { by: "owner", point: "workflow:build.sensitive-file" };
+  }
   const isSensitiveTitle = /\bSensitive files\b/i.test(item.title);
   const isSensitiveBlocker =
     item.recommended === null &&
-    SENSITIVE_FILE_REF.test(item.text) &&
-    !/\btest exception\b/i.test(item.text);
+    SENSITIVE_FILE_REF.test(item.reason) &&
+    !hasOtherHardBlocker &&
+    !isNonFixableChallenge;
   if (isSensitiveTitle || isSensitiveBlocker) {
     if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
       return { by: "manager", point: "workflow:build.sensitive-file" };
@@ -1287,12 +1305,9 @@ export function whoMayAnswer(
   if (bareName(option.trim()) !== "Accept") return manager;
   if (question === "PLAN_REVIEW") return manager;
   if (question !== "CHALLENGE") return owner;
-  const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
-  const text = plan === "" ? null : read(plan);
-  if (task === null || text === null) return owner;
-  const block = parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
-  const severity = block === undefined ? undefined : SEVERITY.exec(block)?.[1];
-  const fixable = block !== undefined && /\*\*Fixable:\*\*\s*true\b/.test(block);
+  if (block === undefined) return owner;
+  const severity = SEVERITY.exec(block)?.[1];
+  const fixable = /\*\*Fixable:\*\*\s*true\b/.test(block);
   return (severity === "MEDIUM" || severity === "LOW") && fixable ? manager : owner;
 }
 
diff --git a/DETAILS.md b/DETAILS.md
index fa46ae898..97e9740ff 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2927 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2928 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 46c81ddf8..32489aa4b 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -551,6 +551,14 @@ function hasDecisionKey(top, target) {
     const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
     return rows.some((row) => row.kind === "decision");
 }
+/** True when `docs/decisions.jsonl` folds to an `ACTIVE` `kind: "decision"` winner with `key === target` and `decided.by === "owner"`. */
+function hasOwnerDecisionKey(top, target) {
+    const file = path.join(top, "docs", "decisions.jsonl");
+    if (!fs.existsSync(file))
+        return false;
+    const { rows } = queryLedger(fs.readFileSync(file, "utf-8"), { key: target, status: "ACTIVE" });
+    return rows.some((row) => row.kind === "decision" && row.decided?.by === "owner");
+}
 const CREDENTIAL_URL_PARAMS = new Set([
     "token",
     "access_token",
@@ -606,8 +614,8 @@ function hasCredentialUrlParam(u) {
     }
     return false;
 }
-/** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
-function validateEvidence(top, value) {
+/** Validate `--evidence` for a settle point or, with `ownerOnly`, for a carried-out owner decision (`{path}:{line}`, owner-decided decision key, or http(s) URL). */
+function validateEvidence(top, value, ownerOnly = false) {
     const ev = lineFlag("evidence", value);
     if (/^https?:\/\//i.test(ev)) {
         const safe = redactUrlCredentials(ev);
@@ -625,12 +633,16 @@ function validateEvidence(top, value) {
         throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
     }
     if (ev.startsWith("ladder:")) {
+        if (ownerOnly)
+            throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
         const rung = ev.slice("ladder:".length);
         if (LADDER_RUNGS.has(rung))
             return ev;
         throw new CommandError(EXIT.USAGE, `--evidence ${ev}: unknown ladder rung "${rung}"; expected one of usability, maintainability, speed, cost`);
     }
     if (ev.startsWith("goal:")) {
+        if (ownerOnly)
+            throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
         const name = ev.slice("goal:".length);
         if (name !== "" && projectGoalNames(top).has(name))
             return ev;
@@ -657,6 +669,11 @@ function validateEvidence(top, value) {
             throw new CommandError(EXIT.USAGE, `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`);
         return ev;
     }
+    if (ownerOnly) {
+        if (hasOwnerDecisionKey(top, ev))
+            return ev;
+        throw new CommandError(EXIT.USAGE, "--evidence must be a repo {path}:{line}, an owner-decided docs/decisions.jsonl key, or an http(s):// URL");
+    }
     if (hasDecisionKey(top, ev))
         return ev;
     throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a repo {path}:{line}, a docs/decisions.jsonl key, an http(s):// URL, ladder:{rung} or goal:{name}`);
@@ -1368,7 +1385,7 @@ export const decisionsCommand = {
                         const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                         carriedOut = {
                             words: lineFlag("words", ctx.flags.words),
-                            evidence: validateEvidence(top, ctx.flags.evidence),
+                            evidence: validateEvidence(top, ctx.flags.evidence, true),
                         };
                     }
                     managerFlags = {
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index a0ae4e0e1..1f525e5da 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1058,8 +1058,9 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-const OWNER_ONLY_PROTECTED_PATH = /\.github\/workflows\/|(?:^|[\s`'"([/\\])\.env(?:\.[A-Za-z0-9_.-]+)?(?=$|[\s`'")\]:,;])/i;
-const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected file\b/i;
+const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])/i;
+const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
+const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
@@ -1079,13 +1080,26 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
     const managerPoint = typeof entry === "string" ? entry : entry?.[from];
     if (managerPoint === undefined)
         return { by: "owner", point: "unclassified" };
+    const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
+    const text = plan === "" ? null : read(plan);
+    const block = task === null || text === null
+        ? undefined
+        : parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
+    const isNonFixableChallenge = question === "CHALLENGE" &&
+        block !== undefined &&
+        (/\*\*Fixable:\*\*\s*false\b/i.test(block) || /\*\*Class:\*\*\s*architectural\b/i.test(block));
+    const hasOtherHardBlocker = OTHER_HARD_BLOCKER.test(item.title) || OTHER_HARD_BLOCKER.test(item.text);
     const hasCarriedOut = carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
     const isFixNow = bareName(option.trim()) === "Fix now";
     const strictlyOwnerPath = OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
+    if (strictlyOwnerPath && (isFixNow || hasCarriedOut)) {
+        return { by: "owner", point: "workflow:build.sensitive-file" };
+    }
     const isSensitiveTitle = /\bSensitive files\b/i.test(item.title);
     const isSensitiveBlocker = item.recommended === null &&
-        SENSITIVE_FILE_REF.test(item.text) &&
-        !/\btest exception\b/i.test(item.text);
+        SENSITIVE_FILE_REF.test(item.reason) &&
+        !hasOtherHardBlocker &&
+        !isNonFixableChallenge;
     if (isSensitiveTitle || isSensitiveBlocker) {
         if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
             return { by: "manager", point: "workflow:build.sensitive-file" };
@@ -1104,13 +1118,10 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
         return manager;
     if (question !== "CHALLENGE")
         return owner;
-    const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
-    const text = plan === "" ? null : read(plan);
-    if (task === null || text === null)
+    if (block === undefined)
         return owner;
-    const block = parsePlanBlocks(text).tasks.find((t) => t.task === Number(task[1]))?.text;
-    const severity = block === undefined ? undefined : SEVERITY.exec(block)?.[1];
-    const fixable = block !== undefined && /\*\*Fixable:\*\*\s*true\b/.test(block);
+    const severity = SEVERITY.exec(block)?.[1];
+    const fixable = /\*\*Fixable:\*\*\s*true\b/.test(block);
     return (severity === "MEDIUM" || severity === "LOW") && fixable ? manager : owner;
 }
 /** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 47e9ff222..1de5b8da2 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2927 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2928 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|573| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>58 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>55 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
