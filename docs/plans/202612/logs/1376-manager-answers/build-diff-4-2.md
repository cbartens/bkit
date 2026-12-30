diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 53cc6e621..24942a953 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -10156,6 +10156,117 @@ describe("bkit decisions apply --by=manager", () => {
     expect(said(r)).toContain("git push --force");
     expect(answerRows(p.file)).toEqual([]);
   });
+
+  const LEXER = ".bkit/core/hooks/shell-lex.js";
+  const ANTIGRAVITY = ".bkit/core/hooks/antigravity-hook.js";
+  const FEWER_HARD = { [HARD_CASES]: hardCases([["sudo ls", "deny"]]) };
+
+  it("apply --by=manager compares the cases when the question names shell-lex.js or a host deny list", async () => {
+    for (const source of [
+      LEXER,
+      ANTIGRAVITY,
+      ".bkit/core/hooks/guardrails-shell.js",
+      ".bkit/core/engine/install/shell-permissions.ts",
+    ]) {
+      expect.soft(namesGuardFile(source), source).toBe(true);
+    }
+    for (const target of [LEXER, ANTIGRAVITY]) {
+      const p = guardPause(BASE_FILES, FEWER_HARD, target);
+      const r = await fixGuard(p);
+      expect.soft(r.code, `${target}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(r), target).toContain("git stash clear");
+      expect.soft(answerRows(p.file), target).toEqual([]);
+    }
+    // A host's deny list stays with the owner, with or without a lost case.
+    const denyList = guardPause(BASE_FILES, FEWER_HARD, ".claude/settings.json");
+    const refused = await fixGuard(denyList);
+    expect.soft(refused.code, said(refused)).toBe(EXIT_OWNER_ONLY);
+    expect.soft(answerRows(denyList.file)).toEqual([]);
+  });
+
+  it("apply --by=manager refuses a consumer's own hook when there are no must-block cases", async () => {
+    for (const hook of [
+      ".claude/hooks/block-prod.cjs",
+      ".cursor/hooks/block-prod.cjs",
+      ".codex/hooks/block-prod.cjs",
+      ".opencode/plugin/block-prod.js",
+    ]) {
+      const p = guardPause({ [hook]: "// block\n" }, { [hook]: "// block, fixed\n" }, hook);
+      const r = await fixGuard(p);
+      expect.soft(r.code, `${hook}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(r), hook).toMatch(/\bno\b[^"\n]*\bcases\b/i);
+      expect.soft(answerRows(p.file), hook).toEqual([]);
+    }
+    // An application's own `hooks` folder is no host's hook folder.
+    const app = guardPause({}, {}, "src/hooks/useThing.ts");
+    const accepted = await fixGuard(app);
+    expect.soft(accepted.code, said(accepted)).toBe(0);
+  });
+
+  it("apply --by=manager compares the cases when the question names the shell lexer", async () => {
+    const applied = guardPause(BASE_FILES, FEWER_HARD, LEXER);
+    const r = await fixGuard(applied);
+    expect.soft(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
+    expect.soft(said(r)).toContain("git stash clear");
+    expect.soft(answerRows(applied.file)).toEqual([]);
+
+    const debug = guardPause(BASE_FILES, FEWER_HARD, LEXER);
+    const status = seedStatus(path.dirname(debug.file));
+    const recorded = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        `--question=Q1 — Sensitive file: ${LEXER}`,
+        "--chose=A) Approve",
+        "--step=5",
+        "--reason=the lexer misses a case",
+      ],
+      debug.root,
+    );
+    expect.soft(recorded.code, said(recorded)).toBe(EXIT_OWNER_ONLY);
+    expect.soft(said(recorded)).toContain("git stash clear");
+    expect.soft(answerRows(status)).toEqual([]);
+
+    const more = guardPause(
+      BASE_FILES,
+      { [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]) },
+      LEXER,
+    );
+    const accepted = await fixGuard(more);
+    expect.soft(accepted.code, said(accepted)).toBe(0);
+  });
+
+  it("apply --by=manager refuses an edit guard fix when a line of its test went", async () => {
+    const GATE_TEST = ".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts";
+    const gateLines = 'const BLOCKED = [\n  "edit .env",\n  "edit ci.yml",\n];\n';
+    const base = { ...BASE_FILES, [GATE_TEST]: gateLines };
+    const fewer = { [GATE_TEST]: 'const BLOCKED = [\n  "edit .env",\n];\n' };
+    for (const target of [
+      ".bkit/core/hooks/gateguard-engine.js",
+      ".claude/hooks/bkit-gateguard.cjs",
+      ".cursor/hooks/bkit-gateguard.cjs",
+      ".codex/hooks/bkit-gateguard.cjs",
+      ".opencode/plugin/bkit-gateguard.js",
+      ".agents/plugins/bkit/hooks/bkit-gateguard.cjs",
+    ]) {
+      const p = guardPause(base, fewer, target);
+      const r = await fixGuard(p);
+      expect.soft(r.code, `${target}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(r), target).toContain("gateguard-parity.integration.test.ts");
+      expect.soft(said(r), target).toContain("edit ci.yml");
+      expect.soft(answerRows(p.file), target).toEqual([]);
+    }
+    const more = guardPause(
+      base,
+      { [GATE_TEST]: gateLines.replace("];\n", '  "edit .npmrc",\n];\n') },
+      ".bkit/core/hooks/gateguard-engine.js",
+    );
+    const accepted = await fixGuard(more);
+    expect.soft(accepted.code, said(accepted)).toBe(0);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 079cdd1f0..4139967df 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -446,12 +446,21 @@ function shownWorking(flags: RunContext["flags"]): ShownWorking {
 }
 
 /**
- * The files that decide what the guard refuses, and the must-block cases that check it: the shell
- * permissions, the guard hooks and their installed copies, each named outright, by its folder or by
- * a glob or brace pattern over the hooks.
+ * The files that decide what the guards refuse, and the must-block cases that check them: the shell
+ * permissions, the shell and edit guard hooks and their installed copies, each named outright, by
+ * its folder or by a glob or brace pattern over the hooks, and any file named in a host's hook or
+ * plugin folder.
  */
-const GUARD_FILE =
-  /\b(?:shell-permissions(?:\.test)?\.ts\b|guardrails-[\w-]+(?:\.js|\.test\.ts)\b|bkit-guardrails\b|guardrails-[\w-]*[*?{[]|guardrails[*?][\w-]*\.c?js\b)|\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])|(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))/;
+const GUARD_FILE = new RegExp(
+  [
+    String.raw`\b(?:shell-permissions(?:\.test)?\.ts|(?:guardrails|gateguard)-[\w-]+(?:\.js|(?:\.integration)?\.test\.ts)|(?:shell-lex|antigravity-hook)\.js|bkit-(?:guardrails|gateguard))\b`,
+    String.raw`\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
+    String.raw`\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
+    String.raw`(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
+    // A file named in a host's hook or plugin folder.
+    String.raw`(?:\.(?:claude|codex|cursor)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
+  ].join("|"),
+);
 
 /** Whether one of `texts` names a guard file. */
 export const namesGuardFile = (...texts: unknown[]): boolean =>
@@ -460,7 +469,7 @@ export const namesGuardFile = (...texts: unknown[]): boolean =>
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST =
-  /^\.bkit\/core\/engine\/(?:audits\/hooks\/guardrails-[^/]*|install\/shell-permissions)\.test\.ts$/;
+  /^\.bkit\/core\/engine\/(?:audits\/hooks\/(?:guardrails|gateguard)-[^/]*|install\/shell-permissions)\.test\.ts$/;
 
 /** A value as JSON with its object keys sorted, so equal data compares equal. */
 const canonical = (value: unknown): string =>
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 1d2184659..d2583e888 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -6,6 +6,8 @@ import * as path from "node:path";
 
 import { describe, expect, it } from "vitest";
 
+import { runCommand } from "../lib";
+import { COMMANDS } from "../registry";
 import { decisionItems } from "./open-decision";
 import { buildSummary, NEXT_STEP, refOf, type SummaryInput } from "./summary";
 
@@ -3295,6 +3297,352 @@ describe("buildSummary", () => {
     }
   });
 
+  /**
+   * A repo on `feat/412-export-csv`, cut from `dev` (also `origin/dev`) holding `base`; `commit`
+   * commits more files on the branch and `write` leaves one uncommitted. `root` is the caller's to remove.
+   */
+  const guardRepo = (base: Record<string, string>) => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-repo-")));
+    const git = (...args: string[]) => {
+      const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd: root,
+        encoding: "utf-8",
+      });
+      expect(r.status, r.stderr).toBe(0);
+    };
+    const write = (rel: string, text: string) => {
+      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+      fs.writeFileSync(path.join(root, rel), text);
+    };
+    const commit = (files: Record<string, string>) => {
+      for (const [rel, text] of Object.entries(files)) {
+        write(rel, text);
+        git("add", "--", rel);
+      }
+      git("commit", "-q", "-m", "c");
+    };
+    git("init", "-q", "-b", "dev");
+    commit(base);
+    git("update-ref", "refs/remotes/origin/dev", "HEAD");
+    git("switch", "-q", "-c", "feat/412-export-csv");
+    return { root, write, commit };
+  };
+
+  const HARD_CASES = "tests/fixtures/guard-tiers/hard.json";
+  const denied = (commands: string[]) =>
+    `${JSON.stringify(
+      {
+        matrix: commands.map((command) => ({
+          command,
+          expect: { "feature/clean/chat": "deny" },
+        })),
+      },
+      null,
+      2,
+    )}\n`;
+
+  /** The summary of the run holding the manager's approval to fix `target` in `repo`. */
+  const summariseFix = (repo: ReturnType<typeof guardRepo>, target: string) => {
+    const row = managerRow(target);
+    const { decText, statusText } = managerFix(target, row);
+    repo.write(DEC, decText);
+    repo.write(`${LOG}/status.jsonl`, statusText);
+    return () =>
+      buildSummary(
+        input({ root: repo.root, rows: [row], decisionFiles: [DEC], read: readUnder(repo.root) }),
+      );
+  };
+
+  it("workflows summary keeps the guard FAIL after the build is started again", async () => {
+    const guard = ".bkit/core/hooks/guardrails-tiers.js";
+    const plan = "docs/plans/202611/412-export-csv-plan.md";
+    const status = `${LOG}/status.jsonl`;
+    const repo = guardRepo({
+      [guard]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    try {
+      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+      repo.write(plan, donePlan);
+      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z" });
+      const { decText, statusText } = managerFix(guard, row);
+      repo.write(DEC, decText);
+      repo.write(status, `${statusText}\n`);
+
+      const summarise = async () => {
+        const out: string[] = [];
+        const err: string[] = [];
+        const code = await runCommand(
+          [
+            "workflows",
+            "summary",
+            "--workflow=build",
+            `--file=${status}`,
+            `--plan=${plan}`,
+            "--json",
+          ],
+          COMMANDS,
+          {
+            cwd: repo.root,
+            classicVerbs: new Set(),
+            io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+          },
+        );
+        expect(code, err.join("")).toBe(0);
+        const { verdict } = JSON.parse(out.join("")) as { verdict: string };
+        const markdown = fs.readFileSync(path.join(repo.root, LOG, "build-summary.md"), "utf-8");
+        return { verdict, markdown };
+      };
+
+      const first = await summarise();
+      expect(first.verdict).toBe("FAIL");
+      expect(first.markdown).toContain("git stash clear");
+
+      fs.appendFileSync(
+        path.join(repo.root, status),
+        `${JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-30T00:00:00Z",
+          decisionLayout: "rows",
+        })}\n`,
+      );
+      const second = await summarise();
+      expect(second.markdown).toContain("git stash clear");
+      expect(second.verdict).toBe("FAIL");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
+  /** `workflows summary --workflow={workflow}` over the status file of `repo`, and the file it wrote. */
+  const summaryOf = async (repo: ReturnType<typeof guardRepo>, workflow: "build" | "debug") => {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(
+      [
+        "workflows",
+        "summary",
+        `--workflow=${workflow}`,
+        `--file=${path.join(repo.root, LOG, "status.jsonl")}`,
+        "--json",
+      ],
+      COMMANDS,
+      {
+        cwd: repo.root,
+        classicVerbs: new Set(),
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      },
+    );
+    expect(code, err.join("")).toBe(0);
+    const { verdict } = JSON.parse(out.join("")) as { verdict: string };
+    const file = path.join(repo.root, LOG, `${workflow}-summary.md`);
+    return { verdict, markdown: fs.readFileSync(file, "utf-8") };
+  };
+
+  it("workflows summary keeps the guard FAIL after debug is started again", async () => {
+    const guard = ".bkit/core/hooks/guardrails-tiers.js";
+    const repo = guardRepo({
+      [guard]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    const started = (at: string) => ({ type: "workflow-started", workflow: "debug", at });
+    try {
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+      repo.write(
+        `${LOG}/status.jsonl`,
+        [
+          started("2026-12-29T00:00:00Z"),
+          {
+            type: "decision-answer",
+            workflow: "debug",
+            at: "2026-12-29T00:02:00Z",
+            point: "debug.sensitive-file",
+            by: "manager",
+            question: `Q1 — Sensitive file: ${guard}`,
+            chose: "A) Approve",
+            reason: "the gate misses a case",
+          },
+          started("2026-12-30T00:00:00Z"),
+        ]
+          .map((r) => `${JSON.stringify(r)}\n`)
+          .join(""),
+      );
+      repo.commit({ [guard]: "// guard, fixed\n" });
+      expect((await summaryOf(repo, "debug")).verdict, "the cases are untouched").not.toBe("FAIL");
+
+      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
+      const after = await summaryOf(repo, "debug");
+      expect(after.verdict).toBe("FAIL");
+      expect(after.markdown).toContain("git stash clear");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
+  it("a newer owner answer to the same question ends the guard check of an earlier run", async () => {
+    const guard = ".bkit/core/hooks/guardrails-tiers.js";
+    const status = `${LOG}/status.jsonl`;
+    const repo = guardRepo({
+      [guard]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    const line = (r: object) => `${JSON.stringify(r)}\n`;
+    try {
+      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+      repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
+      const { decText, statusText } = managerFix(
+        guard,
+        managerRow(guard, { at: "2026-12-29T00:02:00Z" }),
+      );
+      repo.write(DEC, decText);
+      const restarted = {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-30T00:00:00Z",
+        decisionLayout: "rows",
+      };
+      repo.write(status, `${statusText}\n${line(restarted)}`);
+      expect((await summaryOf(repo, "build")).markdown).toContain("git stash clear");
+
+      fs.appendFileSync(
+        path.join(repo.root, status),
+        line({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-30T00:01:00Z",
+          file: DEC,
+          q: 1,
+          answer: "Stop — the owner's choice (owner, 2026-12-30)",
+          by: "owner",
+        }),
+      );
+      expect((await summaryOf(repo, "build")).markdown).not.toContain("git stash clear");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
+  it("an owner answer to a different question with the same title keeps the guard check of an earlier run", async () => {
+    const guard = ".bkit/core/hooks/guardrails-tiers.js";
+    const status = `${LOG}/status.jsonl`;
+    const repo = guardRepo({
+      [guard]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    const line = (r: object) => `${JSON.stringify(r)}\n`;
+    /** A verify pause titled `Task 4` whose question is about `subject`. */
+    const taskPause = (subject: string) =>
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "Verify attempt: 1",
+        "",
+        `**Q1 — Task 4:** ${subject}`,
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: none — only you can decide",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n");
+    /** The owner's `Stop` to a new pause about `subject`, then the summary after it. */
+    const ownerAnswers = async (n: number, subject: string) => {
+      const file = `${LOG}/build-decision-1-${n}.md`;
+      repo.write(file, taskPause(subject));
+      fs.appendFileSync(
+        path.join(repo.root, status),
+        line({
+          type: "decision-answer",
+          workflow: "build",
+          at: `2026-12-30T00:0${n}:00Z`,
+          file,
+          q: 1,
+          answer: "Stop — the owner's choice (owner, 2026-12-30)",
+          by: "owner",
+        }),
+      );
+      return summaryOf(repo, "build");
+    };
+    try {
+      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+      repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
+      const { statusText } = managerFix(
+        guard,
+        managerRow(guard, { question: "Task 4", at: "2026-12-29T00:02:00Z" }),
+      );
+      repo.write(DEC, taskPause(`Fix \`${guard}\`, which misses a case.`));
+      const restarted = {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-30T00:00:00Z",
+        decisionLayout: "rows",
+      };
+      repo.write(status, `${statusText}\n${line(restarted)}`);
+
+      const unrelated = await ownerAnswers(2, "The export misses its header row.");
+      expect(unrelated.markdown).toContain("git stash clear");
+      expect(unrelated.verdict).toBe("FAIL");
+
+      const otherGuard = await ownerAnswers(3, "Fix `.bkit/core/hooks/shell-lex.js`.");
+      expect(otherGuard.markdown).toContain("git stash clear");
+
+      const sameGuard = await ownerAnswers(4, `Keep the change to \`${guard}\`?`);
+      expect(sameGuard.markdown).not.toContain("git stash clear");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
+  it("a guard fix that names the shell lexer gives FAIL when a case went", () => {
+    const lexer = ".bkit/core/hooks/shell-lex.js";
+    const repo = guardRepo({
+      [lexer]: "// lexer\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    try {
+      repo.commit({ [lexer]: "// lexer, fixed\n" });
+      const summarise = summariseFix(repo, lexer);
+      expect(summarise().verdict, "the cases are untouched").toBe("CONCERNS");
+
+      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
+      const after = summarise();
+      expect(after.verdict).toBe("FAIL");
+      expect(after.markdown).toContain("git stash clear");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
+  it("an edit guard fix gives FAIL when a line of its test went", () => {
+    const gateTest = ".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts";
+    for (const target of [
+      ".bkit/core/hooks/gateguard-engine.js",
+      ".claude/hooks/bkit-gateguard.cjs",
+    ]) {
+      const repo = guardRepo({
+        [target]: "// edit guard\n",
+        [HARD_CASES]: denied(["sudo ls"]),
+        [gateTest]: 'const BLOCKED = [\n  "edit .env",\n  "edit ci.yml",\n];\n',
+      });
+      try {
+        repo.commit({ [target]: "// edit guard, fixed\n" });
+        const summarise = summariseFix(repo, target);
+        expect.soft(summarise().verdict, `${target}: the test is untouched`).toBe("CONCERNS");
+
+        repo.commit({ [gateTest]: 'const BLOCKED = [\n  "edit .env",\n];\n' });
+        const after = summarise();
+        expect.soft(after.verdict, `${target}: a line went`).toBe("FAIL");
+        expect.soft(after.markdown, target).toContain("edit ci.yml");
+      } finally {
+        fs.rmSync(repo.root, { recursive: true, force: true });
+      }
+    }
+  });
+
   it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
     const words = "Q199 A";
     const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 66749cbd3..4d0ba2889 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -165,6 +165,8 @@ export interface SummaryInput {
   ref?: string;
   /** This run's status rows, in `at` order. */
   rows: Row[];
+  /** build and debug: every status row outside this run, read only for manager-approved guard fixes. */
+  earlierRows?: Row[];
   /** Active-run status rows for manager unstick extraction (including workflow-less rows). */
   unstickRows?: Row[];
   /** The plan files the run worked from, repo-relative path and text. */
@@ -566,6 +568,59 @@ function choiceLine(
   return `${base} ${state}${tail}`;
 }
 
+/** The guard files that `texts` name, each as written, without sentence punctuation or a line number. */
+const guardFilesIn = (...texts: unknown[]): string[] =>
+  texts
+    .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
+    .map((word) => word.replace(/(?::\d+|[.,:!?])+$/, ""))
+    .filter((word) => namesGuardFile(word));
+
+/**
+ * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
+ * covers. An owner answer covers it when it answers the same file and question number, or a
+ * question with the same title that names every guard file the approval names.
+ */
+function earlierGuardFix(
+  earlier: Row[],
+  current: Row[],
+  read: (rel: string) => string | null,
+): boolean {
+  const questionOf = (r: Row) => {
+    const file = str(r.file);
+    const item =
+      file !== undefined && typeof r.q === "number" && read(file) !== null
+        ? decisionItems(read, file).find((d) => d.n === r.q)
+        : undefined;
+    return {
+      item,
+      place: file !== undefined && typeof r.q === "number" ? `${file}\0${r.q}` : undefined,
+      title: (str(r.question) ?? item?.title)?.replace(/^Q\d+\s*—\s*/, ""),
+    };
+  };
+  const answers = [...earlier, ...current]
+    .filter((r) => r.type === "decision-answer")
+    .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)));
+  const outside = new Set(earlier);
+  return answers.some((r, k) => {
+    if (!outside.has(r) || r.by !== "manager") return false;
+    if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? "")) return false;
+    const { item, place, title } = questionOf(r);
+    const texts = [r.question, r.chose, r.reason, r.artifact, item?.title, item?.text];
+    if (!namesGuardFile(...texts)) return false;
+    const approved = guardFilesIn(...texts);
+    return !answers.slice(k + 1).some((o) => {
+      if (o.by !== "owner" || o.why === "rerun") return false;
+      const owned = questionOf(o);
+      if (place !== undefined && owned.place === place) return true;
+      if (title === undefined || owned.title !== title || approved.length === 0) return false;
+      const asked = new Set(
+        guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text),
+      );
+      return approved.every((file) => asked.has(file));
+    });
+  });
+}
+
 export function buildSummary(input: SummaryInput): Summary {
   const { workflow } = input;
   const groups = stepGroups(input.rows);
@@ -887,6 +942,7 @@ export function buildSummary(input: SummaryInput): Summary {
     }
   }
   // The fix is often written after the answer, so the cases are compared again here.
+  guardFix ||= earlierGuardFix(input.earlierRows ?? [], input.rows, read);
   if (guardFix) {
     const problem = mustBlockProblem(input.root ?? process.cwd());
     if (problem !== null) fails.push(`Manager-approved guard fix: ${problem}`);
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 097401260..c9f283cc2 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3493,6 +3493,10 @@ function summaryVerb(ctx: RunContext): number {
     fid,
     ref: refOf(fid, readIssueTracker(tree)),
     rows,
+    earlierRows:
+      workflow === "build" || workflow === "debug"
+        ? (events as Array<Record<string, unknown>>).filter((e) => !(rows as unknown[]).includes(e))
+        : undefined,
     unstickRows,
     plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
     deferrals,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index be7c8be69..af9543379 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -27,3 +27,7 @@
 {"schema":3,"ts":1798605772387,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":27,"lastConfirmed":1798605772387}
 {"schema":3,"ts":1798606064655,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":28,"lastConfirmed":1798606064655}
 {"schema":3,"ts":1798606929689,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":29,"lastConfirmed":1798606929689}
+{"schema":3,"ts":1798607224120,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":30,"lastConfirmed":1798607224120}
+{"schema":3,"ts":1798607762435,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":31,"lastConfirmed":1798607762435}
+{"schema":3,"ts":1798608019609,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":32,"lastConfirmed":1798608019609}
+{"schema":3,"ts":1798608319376,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":33,"lastConfirmed":1798608319376}
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 3b07aa8b9..8575c899b 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -294,16 +294,24 @@ function shownWorking(flags) {
     return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
 }
 /**
- * The files that decide what the guard refuses, and the must-block cases that check it: the shell
- * permissions, the guard hooks and their installed copies, each named outright, by its folder or by
- * a glob or brace pattern over the hooks.
+ * The files that decide what the guards refuse, and the must-block cases that check them: the shell
+ * permissions, the shell and edit guard hooks and their installed copies, each named outright, by
+ * its folder or by a glob or brace pattern over the hooks, and any file named in a host's hook or
+ * plugin folder.
  */
-const GUARD_FILE = /\b(?:shell-permissions(?:\.test)?\.ts\b|guardrails-[\w-]+(?:\.js|\.test\.ts)\b|bkit-guardrails\b|guardrails-[\w-]*[*?{[]|guardrails[*?][\w-]*\.c?js\b)|\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])|(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))/;
+const GUARD_FILE = new RegExp([
+    String.raw `\b(?:shell-permissions(?:\.test)?\.ts|(?:guardrails|gateguard)-[\w-]+(?:\.js|(?:\.integration)?\.test\.ts)|(?:shell-lex|antigravity-hook)\.js|bkit-(?:guardrails|gateguard))\b`,
+    String.raw `\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
+    String.raw `\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
+    String.raw `(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
+    // A file named in a host's hook or plugin folder.
+    String.raw `(?:\.(?:claude|codex|cursor)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
+].join("|"));
 /** Whether one of `texts` names a guard file. */
 export const namesGuardFile = (...texts) => texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
-const CASE_TEST = /^\.bkit\/core\/engine\/(?:audits\/hooks\/guardrails-[^/]*|install\/shell-permissions)\.test\.ts$/;
+const CASE_TEST = /^\.bkit\/core\/engine\/(?:audits\/hooks\/(?:guardrails|gateguard)-[^/]*|install\/shell-permissions)\.test\.ts$/;
 /** A value as JSON with its object keys sorted, so equal data compares equal. */
 const canonical = (value) => JSON.stringify(value, (_key, v) => v !== null && typeof v === "object" && !Array.isArray(v)
     ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 192097bd8..8491e54e6 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -422,6 +422,55 @@ function choiceLine(row, workflow, read, planReview) {
             : "Not confirmed: ship reports it and defers it.";
     return `${base} ${state}${tail}`;
 }
+/** The guard files that `texts` name, each as written, without sentence punctuation or a line number. */
+const guardFilesIn = (...texts) => texts
+    .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
+    .map((word) => word.replace(/(?::\d+|[.,:!?])+$/, ""))
+    .filter((word) => namesGuardFile(word));
+/**
+ * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
+ * covers. An owner answer covers it when it answers the same file and question number, or a
+ * question with the same title that names every guard file the approval names.
+ */
+function earlierGuardFix(earlier, current, read) {
+    const questionOf = (r) => {
+        const file = str(r.file);
+        const item = file !== undefined && typeof r.q === "number" && read(file) !== null
+            ? decisionItems(read, file).find((d) => d.n === r.q)
+            : undefined;
+        return {
+            item,
+            place: file !== undefined && typeof r.q === "number" ? `${file}\0${r.q}` : undefined,
+            title: (str(r.question) ?? item?.title)?.replace(/^Q\d+\s*—\s*/, ""),
+        };
+    };
+    const answers = [...earlier, ...current]
+        .filter((r) => r.type === "decision-answer")
+        .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)));
+    const outside = new Set(earlier);
+    return answers.some((r, k) => {
+        if (!outside.has(r) || r.by !== "manager")
+            return false;
+        if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? ""))
+            return false;
+        const { item, place, title } = questionOf(r);
+        const texts = [r.question, r.chose, r.reason, r.artifact, item?.title, item?.text];
+        if (!namesGuardFile(...texts))
+            return false;
+        const approved = guardFilesIn(...texts);
+        return !answers.slice(k + 1).some((o) => {
+            if (o.by !== "owner" || o.why === "rerun")
+                return false;
+            const owned = questionOf(o);
+            if (place !== undefined && owned.place === place)
+                return true;
+            if (title === undefined || owned.title !== title || approved.length === 0)
+                return false;
+            const asked = new Set(guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text));
+            return approved.every((file) => asked.has(file));
+        });
+    });
+}
 export function buildSummary(input) {
     const { workflow } = input;
     const groups = stepGroups(input.rows);
@@ -712,6 +761,7 @@ export function buildSummary(input) {
         }
     }
     // The fix is often written after the answer, so the cases are compared again here.
+    guardFix ||= earlierGuardFix(input.earlierRows ?? [], input.rows, read);
     if (guardFix) {
         const problem = mustBlockProblem(input.root ?? process.cwd());
         if (problem !== null)
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 4208caf7a..c00e375b5 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2844,6 +2844,9 @@ function summaryVerb(ctx) {
         fid,
         ref: refOf(fid, readIssueTracker(tree)),
         rows,
+        earlierRows: workflow === "build" || workflow === "debug"
+            ? events.filter((e) => !rows.includes(e))
+            : undefined,
         unstickRows,
         plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
         deferrals,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index ac0f16a89..9d57ede1a 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1057,3 +1057,4 @@
 {"schema":3,"ts":1798604214523,"firstTs":1798604214523,"updates":1,"kind":"deferral","key":"1376-manager-answers-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-2025-d4c6bf3f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1376-manager-answers"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An ordinary gap in an app page such as `src/app/releases/page.tsx` stops an unattended run, because its `Fix now` now goes to the owner","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:2025: An ordinary gap in an app page such as `src/app/releases/page.tsx` stops an unattended run, because its `Fix now` now goes to the owner. Done when: an ordinary gap in a source file under `src/` whose folder is called `release`, `releases` or `secrets` goes to the manager for `Fix now`, and every path in the two existing owner-only tests still goes to the owner","source":".bkit/core/engine/commands/workflow/open-decision.ts:2025","status":"OPEN"}
 {"schema":3,"ts":1798604214526,"firstTs":1798604214526,"updates":1,"kind":"deferral","key":"1376-manager-answers-challenge-low-bkit-core-engine-commands-workflow-summary-ts-874-dadc8f1e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1376-manager-answers"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In debug, the owner approves the guard change that a manager's fix ended up making, and the summary still reads `FAIL` for the rest of the run","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:874: In debug, the owner approves the guard change that a manager's fix ended up making, and the summary still reads `FAIL` for the rest of the run. Done when: an owner's approval in debug that is newer than the manager's approval of the same file ends the guard `FAIL`, and an `owner-answer` row that carries `by: manager` does not","source":".bkit/core/engine/commands/workflow/summary.ts:874","status":"OPEN"}
 {"schema":3,"ts":1798604214527,"firstTs":1798604214527,"updates":1,"kind":"deferral","key":"1376-manager-answers-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1430-3ed67e5b","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1376-manager-answers"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A manager answers a question that names an owner-only folder or the hook folder without its last slash, and the engine does not recognise it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1430: A manager answers a question that names an owner-only folder or the hook folder without its last slash, and the engine does not recognise it. Done when: a folder that is recognised with its last slash is also recognised without it when it stands as a path (in inline code, or as the file of a `Sensitive files` title), and plain prose such as \"the infra team\" still does not match","source":".bkit/core/engine/commands/workflow/open-decision.ts:1430","status":"OPEN"}
+{"schema":3,"ts":1798608180456,"firstTs":1798608180456,"updates":1,"kind":"deferral","key":"1376-owner-only-path-list-missing-names-and-slow-lines","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1376-manager-answers","https://github.com/cbartens/bkit/issues/1376"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The list of files only the owner may approve misses some common names, and four of its lines are slow on very long repeated text","description":"Landing review of group 3, LOW, at OWNER_ONLY_PROTECTED_PATH in .bkit/core/engine/commands/workflow/open-decision.ts. (a) The list does not recognise some common names, such as id_ecdsa, *.p12, *.pfx, *.keystore, .netrc, .woodpecker.yml, eas.json, fastlane/Fastfile and a root opencode.json. The sentence 'The manager asks the owner about any other file of these kinds' in .bkit/core/.bkit/workflows.md covers them until then. (b) The charts/, buildspec, cloudbuild and service-account lines take about 9 s on 100 KB of repeated text, growing with the square of the length. Done when: the names in (a) go to the owner, and the lines in (b) run in time that grows in line with the length.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1423","status":"OPEN"}
