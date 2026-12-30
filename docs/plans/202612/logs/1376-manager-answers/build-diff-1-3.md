diff --git a/.bkit/cli.md b/.bkit/cli.md
index 106282be6..423804691 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -176,8 +176,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 53f6f7aaa..ee1558bbb 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -176,8 +176,8 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--runner-up` `--ruled-out` `--overturns` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index 7854f9bfd..60a264fab 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -1199,3 +1199,93 @@ describe("bkit-text-ceiling on the real repo", () => {
     expect(r.out).toContain("--approved");
   });
 });
+
+describe("bkit-text-ceiling manager raises per issue", () => {
+  const UPDATE_1376 = ["update", "--reason", "needed", "--manager-issue", "1376"];
+
+  /** Runs the manager's update, then the same with the approved counts it printed. */
+  const managerRaise = (fx: Fixture) => {
+    const first = run(UPDATE_1376, fx);
+    const approved = /--approved (\S+)/.exec(first.out)?.[1];
+    expect(approved, first.out).toBeDefined();
+    const r = run([...UPDATE_1376, "--approved", String(approved)], fx);
+    expect(r.status, r.out).toBe(0);
+  };
+  const countsOf = (fx: Fixture): unknown =>
+    JSON.parse(fs.readFileSync(fx.record, "utf-8")).managerRaises;
+  const setCounts = (fx: Fixture, managerRaises: Record<string, number>) => {
+    const rec = JSON.parse(fs.readFileSync(fx.record, "utf-8"));
+    fs.writeFileSync(fx.record, `${JSON.stringify({ ...rec, managerRaises }, null, 2)}\n`);
+  };
+
+  it("a manager raise past 250 words on one issue is refused", () => {
+    const atCap = makeFixture({ "a.md": 260 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
+    const allowed = run(UPDATE_1376, atCap);
+    expect(allowed.out).toContain("--manager-issue 1376");
+    expect(allowed.out).toContain("--approved workflows=260");
+    expect(allowed.out).toMatch(/\b250\b/);
+
+    const past = makeFixture({ "a.md": 261 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
+    const counted = makeFixture({ "a.md": 70 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
+    setCounts(counted, { "1376": 200 });
+    for (const fx of [past, counted]) {
+      const before = fs.readFileSync(fx.record, "utf-8");
+      const r = run(UPDATE_1376, fx);
+      expect(r.status).toBe(1);
+      expect(r.out).toMatch(/\b250\b/);
+      expect(r.out).not.toContain("--approved");
+      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
+    }
+  });
+
+  it("raises on one issue add up through lower and a merge", () => {
+    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5, "p2.md": 5 });
+    const git = gitIn(fx);
+    const ok = (...a: string[]) => expect(git(...a).status, a.join(" ")).toBe(0);
+    const grow = (rel: string, n: number) => {
+      fs.writeFileSync(path.join(fx.root, rel), words(n));
+      ok("add", "--", rel);
+    };
+    const P1 = ".bkit/core/prompts/p1.md";
+    ok("init", "-q", "-b", "main");
+    ok("add", "-A");
+    ok("commit", "-q", "-m", "baseline");
+
+    grow(P1, 25);
+    managerRaise(fx);
+    ok("commit", "-q", "-am", "first raise");
+    expect(countsOf(fx)).toEqual({ "1376": 20 });
+    grow(P1, 35);
+    managerRaise(fx);
+    ok("commit", "-q", "-am", "second raise");
+    expect(countsOf(fx)).toEqual({ "1376": 30 });
+
+    grow(P1, 15);
+    const lowered = run(["lower"], fx);
+    expect(lowered.status, lowered.out).toBe(0);
+    ok("commit", "-q", "-am", "lower");
+    expect(countsOf(fx)).toEqual({ "1376": 30 });
+
+    ok("branch", "b");
+    grow(P1, 20);
+    managerRaise(fx);
+    ok("commit", "-q", "-am", "main side");
+    ok("checkout", "-q", "b");
+    grow(".bkit/core/workflows/a.md", 50);
+    managerRaise(fx);
+    ok("commit", "-q", "-am", "b side");
+    ok("checkout", "-q", "main");
+    expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
+    const settled = run(["lower"], fx);
+    expect(settled.status, settled.out).toBe(0);
+    expect(countsOf(fx)).toEqual({ "1376": 75 });
+  });
+
+  it("the update refusal names the manager's cap per issue", () => {
+    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
+    const r = run(["update", "--reason", "needed"], fx);
+    expect(r.status).toBe(1);
+    expect(r.out).toMatch(/\b250\b/);
+    expect(r.out).toMatch(/\bissue\b/i);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b43b40e96..a153405cd 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -15,6 +15,7 @@ import {
   EXIT_BAD_DECISION,
   EXIT_HARD_BLOCKERS,
   EXIT_OWNER_ONLY,
+  namesGuardFile,
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import {
@@ -52,7 +53,8 @@ afterEach(() => {
   else process.env.BKIT_RUNTIME = runtimeBefore;
 });
 
-async function run(argv: string[], cwd: string) {
+/** Runs `bkit` with `argv` as given: a manager answer gets none of the fields `run` adds. */
+async function runAsGiven(argv: string[], cwd: string) {
   const out: string[] = [];
   const err: string[] = [];
   const code = await runCommand([...argv, "--json"], COMMANDS, {
@@ -63,6 +65,39 @@ async function run(argv: string[], cwd: string) {
   return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
 }
 
+/** `runAsGiven`, adding the fields every manager answer carries, so a test names only what it varies. */
+const run = (argv: string[], cwd: string) => runAsGiven(withShownWorking(argv), cwd);
+
+/** `argv` of a manager `apply` or `record`, with each missing show-your-working flag added. */
+function withShownWorking(argv: string[]): string[] {
+  const verb = argv[1];
+  if (!argv.includes("--by=manager") || (verb !== "apply" && verb !== "record")) return argv;
+  const value = (flag: string) =>
+    argv.find((a) => a.startsWith(`--${flag}=`))?.slice(flag.length + 3);
+  const out = [...argv];
+  if (value("runner-up") === undefined) out.push("--runner-up=the other option: it loses");
+  if (value("overturns") === undefined) out.push("--overturns=none");
+  const step = value("step");
+  if ((step === "1" || step === "2" || step === "3") && value("ruled-out") === undefined) {
+    const others = verb === "record" ? ["B"] : otherLetters(value("file"), argv);
+    out.push(...others.map((letter) => `--ruled-out=${letter}=${step}`));
+  }
+  return out;
+}
+
+/** The option letters of the answered questions that `argv`'s `--answer` flags do not pick. */
+function otherLetters(file: string | undefined, argv: string[]): string[] {
+  if (file === undefined || !fs.existsSync(file)) return [];
+  const items = parseDecisionItems(fs.readFileSync(file, "utf-8"));
+  return argv.flatMap((a) => {
+    const picked = /^--answer=Q([0-9]+)=([A-Z])$/.exec(a);
+    const item = items.find((i) => i.n === Number(picked?.[1]));
+    return (item?.options ?? [])
+      .map((_, k) => String.fromCharCode(65 + k))
+      .filter((letter) => letter !== picked![2]);
+  });
+}
+
 /** A git checkout with a feature log directory; returns the checkout and the log dir. */
 function checkout() {
   const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-"));
@@ -5564,6 +5599,7 @@ describe("bkit decisions route", () => {
         `--file=${f.file}`,
         "--answer=Q1=A",
         "--step=2",
+        "--ruled-out=B=2",
         "--reason=the gap needs one more round",
       ],
       f.root,
@@ -8376,6 +8412,7 @@ describe("bkit decisions apply --by=manager", () => {
       file,
       "--answer=Q1=A",
       "--step=2",
+      "--ruled-out=B=2",
       "--reason=another round is cheaper than a decision",
     );
     expect(r.code, r.err).toBe(0);
@@ -8764,14 +8801,6 @@ describe("bkit decisions apply --by=manager", () => {
       ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
       sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
     );
-    const noBoth = await manager(
-      root,
-      file,
-      "--answer=Q1=B",
-      "--step=2",
-      "--reason=carries out owner decision",
-    );
-    expect(noBoth.code).toBe(EXIT_OWNER_ONLY);
     const noEvidence = await manager(
       root,
       file,
@@ -8806,6 +8835,17 @@ describe("bkit decisions apply --by=manager", () => {
     expect(badEvidence.code).toBe(2);
     expect(said(badEvidence)).not.toMatch(/unknown flag/i);
     expect(answerRows(file)).toEqual([]);
+    const noBoth = await manager(
+      root,
+      file,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+    );
+    expect(noBoth.code, noBoth.err).toBe(0);
+    expect(answerRows(file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
+    expect(answerRows(file)[0]!.words).toBeUndefined();
+    expect(answerRows(file)[0]!.evidence).toBeUndefined();
   });
 
   it("apply --by=manager refuses a carried-out decision outside a bound managed run", async () => {
@@ -9385,7 +9425,7 @@ describe("bkit decisions apply --by=manager", () => {
       "--answer=Q1=B",
       "--answer=Q2=B",
       "--answer=Q3=B",
-      "--step=2",
+      "--step=5",
       "--reason=carries out owner decision",
       `--words=${OWNER_WORDS}`,
       `--evidence=${OWNER_EVIDENCE}`,
@@ -9442,7 +9482,7 @@ describe("bkit decisions apply --by=manager", () => {
       mixed,
       "--answer=Q1=A",
       "--answer=Q2=B",
-      "--step=2",
+      "--step=5",
       "--reason=carries out owner decision",
       `--words=${OWNER_WORDS}`,
       `--evidence=${OWNER_EVIDENCE}`,
@@ -9820,6 +9860,250 @@ describe("bkit decisions apply --by=manager", () => {
       expect(applied.code, `safe apply ${safe}: ${said(applied)}`).toBe(0);
     }
   });
+
+  /** `apply --by=manager` with only the flags the call names. */
+  const asGiven = (root: string, file: string, ...extra: string[]) =>
+    runAsGiven(["decisions", "apply", "--by=manager", `--file=${file}`, ...extra], root);
+  const RUNNER_UP = "--runner-up=Decide: asking now stalls a run that one more round finishes";
+
+  it("apply --by=manager refuses an answer with no runner-up", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = verifyPause(logs);
+    const call = [
+      "--answer=Q1=A",
+      "--step=4",
+      "--goal=Fewer tokens",
+      "--reason=go",
+      "--overturns=none",
+    ];
+    const refused = await asGiven(root, file, ...call);
+    expect(refused.code).not.toBe(0);
+    expect(said(refused)).toContain("--runner-up");
+    expect(answerRows(file)).toEqual([]);
+    const ok = await asGiven(root, file, ...call, RUNNER_UP);
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(file)).toHaveLength(1);
+    expect(String(answerRows(file)[0]!.runnerUp)).toContain("asking now stalls a run");
+  });
+
+  it("apply --by=manager refuses a ruling-out step while another option is left", async () => {
+    for (const step of [1, 2, 3]) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        gap(1, "Task 2 gap", "B) Fix now — step 1: fix required", ["C) Stop — the run ends here"]),
+      );
+      const call = [
+        "--answer=Q1=B",
+        `--step=${step}`,
+        "--reason=fix required",
+        "--runner-up=Accept: the gap would ship",
+        "--overturns=none",
+      ];
+      const oneLeft = await asGiven(root, file, ...call, `--ruled-out=A=${step}`);
+      expect(oneLeft.code, `step ${step}`).not.toBe(0);
+      expect(said(oneLeft)).toContain("--ruled-out");
+      expect(said(oneLeft)).not.toMatch(/unknown flag/i);
+      expect(answerRows(file)).toEqual([]);
+      const ok = await asGiven(
+        root,
+        file,
+        ...call,
+        `--ruled-out=A=${step}`,
+        `--ruled-out=C=${step}`,
+      );
+      expect(ok.code, ok.err).toBe(0);
+      expect(answerRows(file)).toHaveLength(1);
+      expect(JSON.stringify(answerRows(file)[0]!.ruledOut)).toMatch(/A.*C/);
+    }
+  });
+
+  it("apply --by=manager refuses an answer that does not say what it overturns", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = verifyPause(logs);
+    const call = ["--answer=Q1=A", "--step=4", "--goal=Fewer tokens", "--reason=go", RUNNER_UP];
+    const refused = await asGiven(root, file, ...call);
+    expect(refused.code).not.toBe(0);
+    expect(said(refused)).toContain("--overturns");
+    expect(answerRows(file)).toEqual([]);
+    const ok = await asGiven(root, file, ...call, "--overturns=none");
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(file)).toEqual([expect.objectContaining({ q: 1, overturns: "none" })]);
+  });
+
+  it("apply --by=manager sends an answer that overturns a decision to the owner", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = verifyPause(logs);
+    const r = await asGiven(
+      root,
+      file,
+      "--answer=Q1=A",
+      "--step=4",
+      "--goal=Fewer tokens",
+      "--reason=go",
+      RUNNER_UP,
+      "--overturns=1376-sensitive-file-list-approved",
+    );
+    expect(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
+    expect(said(r)).toMatch(/owner decides/i);
+    expect(answerRows(file)).toEqual([]);
+  });
+
+  it("apply --by=manager records a protected fix that no earlier decision covers", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
+    );
+    const r = await manager(root, file, "--answer=Q1=B", "--step=2", "--reason=the fix is needed");
+    expect(r.code, said(r)).toBe(0);
+    const rows = answerRows(file);
+    expect(rows).toEqual([
+      expect.objectContaining({ q: 1, by: "manager", point: "build.sensitive-file" }),
+    ]);
+    expect(String(rows[0]!.answer)).toMatch(/^Fix now/);
+    expect(rows[0]!.words).toBeUndefined();
+    expect(rows[0]!.evidence).toBeUndefined();
+  });
+
+  /** The must-block case files, as data and as a guard test. */
+  const HARD_CASES = "tests/fixtures/guard-tiers/hard.json";
+  const CASES_TEST = ".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts";
+  const GUARD_FILE = ".bkit/core/hooks/guardrails-tiers.js";
+  const hardCases = (cases: Array<[string, string]>) =>
+    `${JSON.stringify(
+      {
+        matrix: cases.map(([command, verdict]) => ({
+          command,
+          expect: { "feature/clean/chat": verdict },
+        })),
+      },
+      null,
+      2,
+    )}\n`;
+  const BASE_CASES: Array<[string, string]> = [
+    ["sudo ls", "deny"],
+    ["git stash clear", "deny"],
+  ];
+  const BASE_TEST = 'const MUST_BLOCK = [\n  "sudo ls",\n  "git stash clear",\n];\n';
+
+  const gitAt = (root: string, ...args: string[]) => {
+    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd: root,
+      encoding: "utf-8",
+    });
+    expect(r.status, r.stderr).toBe(0);
+  };
+  const commitFiles = (root: string, files: Record<string, string>) => {
+    for (const [rel, text] of Object.entries(files)) {
+      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+      fs.writeFileSync(path.join(root, rel), text);
+      gitAt(root, "add", "--", rel);
+    }
+    gitAt(root, "commit", "-q", "--allow-empty", "-m", "c");
+  };
+
+  /**
+   * A bound checkout on `feat/7-x`, cut from `dev` (also `origin/dev`) holding `base` and the
+   * guard, then `change` committed on the branch; with a pause asking to fix the guard file.
+   */
+  const guardPause = (base: Record<string, string>, change: Record<string, string>) => {
+    const { root, logs } = checkout();
+    bind(root);
+    commitFiles(root, { [GUARD_FILE]: "// guard\n", ...base });
+    gitAt(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    gitAt(root, "switch", "-q", "-c", "feat/7-x");
+    commitFiles(root, change);
+    const file = pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      sensitiveItem(GUARD_FILE),
+    );
+    return { root, file };
+  };
+  const fixGuard = (p: { root: string; file: string }) =>
+    manager(p.root, p.file, "--answer=Q1=B", "--step=2", "--reason=the guard misses a case");
+  const BASE_FILES = { [HARD_CASES]: hardCases(BASE_CASES), [CASES_TEST]: BASE_TEST };
+
+  it("apply --by=manager refuses a guard fix when a must-block case changed or went", async () => {
+    const changes: Array<[string, Record<string, string>, string]> = [
+      [
+        "a case that now allows",
+        {
+          [HARD_CASES]: hardCases([
+            ["sudo ls", "allow"],
+            ["git stash clear", "deny"],
+          ]),
+        },
+        "sudo ls",
+      ],
+      ["a removed case", { [HARD_CASES]: hardCases([["sudo ls", "deny"]]) }, "git stash clear"],
+      [
+        "a removed guard test line",
+        { [CASES_TEST]: 'const MUST_BLOCK = [\n  "sudo ls",\n];\n' },
+        "git stash clear",
+      ],
+    ];
+    for (const [name, change, named] of changes) {
+      const p = guardPause(BASE_FILES, change);
+      const r = await fixGuard(p);
+      expect(r.code, `${name}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect(said(r), name).toContain(named);
+      expect(answerRows(p.file), name).toEqual([]);
+    }
+  });
+
+  it("apply --by=manager accepts a guard fix that only adds must-block cases", async () => {
+    const p = guardPause(BASE_FILES, {
+      [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]),
+      [CASES_TEST]: BASE_TEST.replace("];\n", '  "git stash drop",\n];\n'),
+    });
+    const r = await fixGuard(p);
+    expect(r.code, said(r)).toBe(0);
+    expect(answerRows(p.file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
+  });
+
+  it("namesGuardFile finds a guard file named by a glob or brace pattern", () => {
+    for (const text of [
+      ".bkit/core/hooks/guardrails-*.js",
+      ".bkit/core/hooks/guardrails-{cmd,tiers}.js",
+      ".bkit/core/hooks/guardrails-[ct]*.js",
+      ".bkit/core/hooks/guardrails-*",
+      ".bkit/core/hooks/*.js",
+      ".claude/hooks/bkit-*.cjs",
+      ".{claude,codex,cursor}/hooks/*.cjs",
+      ".opencode/plugin/*.js",
+      ".opencode/plugin/bkit-*.js",
+      ".agents/plugins/bkit/hooks/*.cjs",
+      ".agents/plugins/bkit/hooks/bkit-{gateguard,guardrails}.cjs",
+    ]) {
+      expect(namesGuardFile(text), text).toBe(true);
+    }
+    for (const text of [
+      ".husky/pre-push",
+      "src/hooks/useThing.ts",
+      "src/hooks/*.ts",
+      "src/plugin/*.js",
+      "the guardrails-only note",
+    ]) {
+      expect(namesGuardFile(text), text).toBe(false);
+    }
+  });
+
+  it("apply --by=manager refuses a guard fix with no must-block cases to compare", async () => {
+    const p = guardPause({}, {});
+    const r = await fixGuard(p);
+    expect(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
+    expect(said(r)).toMatch(/\bno\b[^"\n]*\bcases\b/i);
+    expect(answerRows(p.file)).toEqual([]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -9983,8 +10267,8 @@ describe("bkit decisions counts in a bound managed run", () => {
     expect(q1).not.toMatch(/^Q1: owner only\b/);
     expect(q1).toMatch(/manager/i);
     expect(q1).toContain("B) Fix now");
-    expect(q1).toContain("--words");
-    expect(q1).toContain("--evidence");
+    expect(q1).not.toContain("--words");
+    expect(q1).not.toContain("--evidence");
     expect(q1).toMatch(/owner[^\n]*A\) Accept/i);
     expect(show.find((l) => l.startsWith("Q2:"))).toBe(
       "Q2: owner only (workflow:build.sensitive-file).",
@@ -9994,8 +10278,8 @@ describe("bkit decisions counts in a bound managed run", () => {
     );
     const managerCmd = show.find((l) => l.includes("--by=manager"));
     expect(managerCmd).toBeDefined();
-    expect(managerCmd).toContain("--words");
-    expect(managerCmd).toContain("--evidence");
+    expect(managerCmd).not.toContain("--words");
+    expect(managerCmd).not.toContain("--evidence");
 
     const { root: ciRoot, logs: ciLogs } = checkout();
     bindManagedRun(ciRoot);
@@ -10982,6 +11266,84 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     expect(answerItem.answer).toBeNull();
     expect(answerItem.flag).toEqual(expect.stringContaining("outside an active managed run"));
   });
+
+  const debugApproval = (status: string, ...extra: string[]) => [
+    "decisions",
+    "record",
+    `--file=${status}`,
+    "--workflow=debug",
+    "--by=manager",
+    "--chose=A) Approve",
+    "--step=2",
+    "--ruled-out=B=2",
+    "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+    "--reason=the fix is needed",
+    ...extra,
+  ];
+  const approvals = (status: string) =>
+    fs
+      .readFileSync(status, "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>)
+      .filter((r) => r.type === "decision-answer");
+
+  it("record --by=manager needs a runner-up and what it overturns", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = seedStatus(logs);
+    const owner = [
+      "--words=Q226 B.1",
+      "--evidence=https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
+    ];
+    const runnerUp = "--runner-up=B) Stop: the fix would wait for no reason";
+
+    const neither = await runAsGiven(debugApproval(status, ...owner), root);
+    expect(neither.code).not.toBe(0);
+    expect(approvals(status)).toEqual([]);
+
+    const noRunnerUp = await runAsGiven(debugApproval(status, ...owner, "--overturns=none"), root);
+    expect(noRunnerUp.code).not.toBe(0);
+    expect(noRunnerUp.err + JSON.stringify(noRunnerUp.json)).toContain("--runner-up");
+
+    const noOverturns = await runAsGiven(debugApproval(status, ...owner, runnerUp), root);
+    expect(noOverturns.code).not.toBe(0);
+    expect(noOverturns.err + JSON.stringify(noOverturns.json)).toContain("--overturns");
+
+    const overturning = await runAsGiven(
+      debugApproval(status, ...owner, runnerUp, "--overturns=1376-sensitive-file-list-approved"),
+      root,
+    );
+    expect(overturning.code, overturning.err).toBe(EXIT_OWNER_ONLY);
+    expect(approvals(status)).toEqual([]);
+
+    const ok = await runAsGiven(
+      debugApproval(status, ...owner, runnerUp, "--overturns=none"),
+      root,
+    );
+    expect(ok.code, ok.err).toBe(0);
+    expect(approvals(status)).toEqual([
+      expect.objectContaining({ by: "manager", overturns: "none" }),
+    ]);
+    expect(String(approvals(status)[0]!.runnerUp)).toContain("wait for no reason");
+  });
+
+  it("record --by=manager approves a debug edit without an owner's words", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const status = seedStatus(logs);
+    const r = await run(debugApproval(status), root);
+    expect(r.code, r.err).toBe(0);
+    expect(approvals(status)).toEqual([
+      expect.objectContaining({
+        by: "manager",
+        point: "debug.sensitive-file",
+        chose: "A) Approve",
+      }),
+    ]);
+    expect(approvals(status)[0]!.words).toBeUndefined();
+    expect(approvals(status)[0]!.evidence).toBeUndefined();
+  });
 });
 
 describe("UNPROVEN attended worker guard and verified manager closures", () => {
@@ -11427,7 +11789,7 @@ describe("UNPROVEN attended worker guard and verified manager closures", () => {
         `--file=${file}`,
         "--answer=Q1=A",
         "--answer=Q2=A",
-        "--step=3",
+        "--step=5",
         "--reason=mixed batch",
       ],
       root,
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 556c1e765..63294cf66 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -64,6 +64,7 @@ import {
   loopProgress,
   loopTier,
 } from "./counters.js";
+import { featureBase } from "./feature-base.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { type FixLoop, LOOPS, loopGateStep } from "./loop-defs.js";
 import {
@@ -411,6 +412,132 @@ function containedReadAt(top: string, file: string): (rel: string) => string | n
   };
 }
 
+/** The options and the deciding step of a manager's answer, as the row records them. */
+interface ShownWorking {
+  runnerUp: string;
+  overturns: string;
+  ruledOut?: Array<{ option: string; step: number }>;
+}
+
+/** The `--runner-up`, `--overturns` and `--ruled-out` flags of a manager answer; a usage error when one is missing or malformed. */
+function shownWorking(flags: RunContext["flags"]): ShownWorking {
+  const runnerUp = flags.runnerUp === undefined ? "" : lineFlag("runner-up", flags.runnerUp);
+  if (!/^[^:]+:\s*\S/.test(runnerUp))
+    throw new CommandError(EXIT.USAGE, '--by=manager needs --runner-up="{option}: {why it lost}"');
+  if (flags.overturns === undefined)
+    throw new CommandError(
+      EXIT.USAGE,
+      "--by=manager needs --overturns=none, or the decision key or link that the choice overturns",
+    );
+  const overturns = lineFlag("overturns", flags.overturns);
+  const ruledOut = ((flags.ruledOut as string[] | undefined) ?? []).map((value) => {
+    const m = /^([A-Z])=([1-9])$/.exec(value);
+    if (m === null || Number(m[2]) > DECISION_STEP.facts)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--ruled-out=${value} is not {option letter}={step 1-${DECISION_STEP.facts}}`,
+      );
+    return { option: m[1]!, step: Number(m[2]) };
+  });
+  ruledOut.sort((a, b) => a.option.localeCompare(b.option));
+  if (new Set(ruledOut.map((r) => r.option)).size < ruledOut.length)
+    throw new CommandError(EXIT.USAGE, "--ruled-out names one option twice");
+  return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
+}
+
+/**
+ * The files that decide what the guard refuses: the shell permissions, the guard hooks and their
+ * installed copies, each named outright or by a glob or brace pattern over the hooks.
+ */
+const GUARD_FILE =
+  /\b(?:shell-permissions\.ts\b|guardrails-[\w-]+\.js\b|bkit-guardrails\b|guardrails-[\w-]*[*?{[]|guardrails[*?][\w-]*\.c?js\b)|(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:bkit-)?[*{]/;
+
+/** Whether one of `texts` names a guard file. */
+export const namesGuardFile = (...texts: unknown[]): boolean =>
+  texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
+
+const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
+const CASE_TEST = /^\.bkit\/core\/engine\/audits\/hooks\/guardrails-[^/]*\.test\.ts$/;
+
+/** A value as JSON with its object keys sorted, so equal data compares equal. */
+const canonical = (value: unknown): string =>
+  JSON.stringify(value, (_key, v: unknown) =>
+    v !== null && typeof v === "object" && !Array.isArray(v)
+      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
+      : v,
+  ) ?? "";
+
+/** The name of the first entry of `was` that `now` no longer holds unchanged; null when all are there. */
+function lostCase(was: unknown, now: unknown, name: string): string | null {
+  if (Array.isArray(was)) {
+    const left = Array.isArray(now) ? now.map(canonical) : [];
+    for (const entry of was) {
+      const at = left.indexOf(canonical(entry));
+      if (at < 0) {
+        const command = (entry as { command?: unknown } | null)?.command;
+        return typeof command === "string" ? command : canonical(entry);
+      }
+      left.splice(at, 1);
+    }
+    return null;
+  }
+  if (was !== null && typeof was === "object") {
+    for (const [key, value] of Object.entries(was)) {
+      const lost = lostCase(value, (now as Record<string, unknown> | undefined)?.[key], key);
+      if (lost !== null) return lost;
+    }
+    return null;
+  }
+  return canonical(was) === canonical(now) ? null : name;
+}
+
+/** The first line of `was` that `now` does not keep, in order; null when only lines were added. */
+function lostLine(was: string, now: string): string | null {
+  const lines = now.split("\n");
+  let from = 0;
+  for (const line of was.split("\n")) {
+    const at = lines.indexOf(line, from);
+    if (at < 0) return line.trim();
+    from = at + 1;
+  }
+  return null;
+}
+
+/**
+ * Why a guard fix in the checkout `top` may not stand on the manager's answer: a must-block case of
+ * the commit the work started from changed or went, or that commit holds none to compare. Null when
+ * every case is still there. A case in a fixture is data; a guard test is compared line by line.
+ */
+export function mustBlockProblem(top: string): string | null {
+  const base = featureBase(top);
+  const listed = git(top, [
+    "ls-tree",
+    "-r",
+    "--name-only",
+    base,
+    "--",
+    "tests/fixtures/guard-tiers",
+    ".bkit/core/engine/audits/hooks",
+  ]);
+  const files = (listed ?? "").split("\n").filter((f) => CASE_DATA.test(f) || CASE_TEST.test(f));
+  if (files.length === 0) return `there are no must-block cases to compare at ${base}`;
+  for (const file of files) {
+    const was = git(top, ["show", `${base}:${file}`]);
+    if (was === null) return `${file} cannot be read at ${base}`;
+    const read = readTextFile(path.join(top, file));
+    const now = read.ok ? read.text.trim() : "";
+    let lost: string | null;
+    if (CASE_DATA.test(file)) {
+      const before = parseJson(was);
+      if (!before.ok) return `${file} is not JSON at ${base}`;
+      const after = parseJson(now);
+      lost = lostCase(before.value, after.ok ? after.value : undefined, file);
+    } else lost = lostLine(was, now);
+    if (lost !== null) return `a must-block case changed or went in ${file}: ${lost}`;
+  }
+  return null;
+}
+
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -427,10 +554,8 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const readAt = containedReadAt(top, file);
   const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
   const lines = ["Who may answer:"];
-  let hasCarriedOutEligible = false;
   for (const it of items) {
     const manager: string[] = [];
-    const managerCarriedOut: string[] = [];
     const owner: string[] = [];
     let ownerPoint = "";
     const unprovenProof =
@@ -450,18 +575,12 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
       }
       const who = whoMayAnswer(readAt, file, it, option);
       if (who.by === "manager") manager.push(label);
-      else if (
-        who.point === "workflow:build.sensitive-file" &&
-        whoMayAnswer(readAt, file, it, option, { words: "_", evidence: "_" }).by === "manager"
-      ) {
-        managerCarriedOut.push(label);
-        hasCarriedOutEligible = true;
-      } else {
+      else {
         owner.push(label);
         ownerPoint = who.point;
       }
     });
-    if (manager.length === 0 && managerCarriedOut.length === 0) {
+    if (manager.length === 0) {
       if (unprovenProof !== null && !unprovenProof.eligible) {
         lines.push(
           `Q${it.n}: owner only (${ownerPoint}; cause: ${unprovenProof.cause} — next: ${unprovenProof.nextAction}).`,
@@ -470,12 +589,7 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
         lines.push(`Q${it.n}: owner only (${ownerPoint}).`);
       }
     } else {
-      const parts: string[] = [];
-      if (manager.length > 0) parts.push(`manager may answer ${manager.join(", ")}.`);
-      if (managerCarriedOut.length > 0)
-        parts.push(
-          `manager may answer ${managerCarriedOut.join(", ")} with --words and --evidence when carrying out an earlier owner decision.`,
-        );
+      const parts = [`manager may answer ${manager.join(", ")}.`];
       if (owner.length > 0) parts.push(`Only the owner may answer ${owner.join(", ")}.`);
       lines.push(`Q${it.n}: ${parts.join(" ")}`);
     }
@@ -494,9 +608,8 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const commands = [
     "",
     "Manager command:",
-    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"${
-      hasCarriedOutEligible ? ' --words="{owner words}" --evidence="{decision link or key}"' : ""
-    }`,
+    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
+    `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
   ];
   if (known) commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
   else
@@ -1151,6 +1264,14 @@ function validateEvidence(top: string, value: unknown, ownerOnly = false): strin
   );
 }
 
+/** A usage error when `--words` or `--evidence` comes without the other. */
+function requireWordsWithEvidence(flags: RunContext["flags"]): void {
+  if (flags.words !== undefined && flags.evidence === undefined)
+    throw new CommandError(EXIT.USAGE, "--words requires --evidence (decision link or key)");
+  if (flags.evidence !== undefined && flags.words === undefined)
+    throw new CommandError(EXIT.USAGE, "--evidence requires --words (the owner's exact words)");
+}
+
 /** `--step` and `--goal` as the row fields they set; a usage error for a step that cannot decide or the goals step with no goal. */
 function stepFlags(step: unknown, goal: unknown): { step?: number; goal?: string } {
   if (step === undefined) {
@@ -1617,19 +1738,35 @@ export const decisionsCommand: CommandSpec = {
         {
           name: "words",
           type: "string",
-          help: "--by=manager: the owner's exact words from the decision being carried out",
+          help: "--by=manager: the owner's exact words, when the edit carries out an earlier owner decision",
+        },
+        {
+          name: "runner-up",
+          type: "string",
+          help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
+        },
+        {
+          name: "ruled-out",
+          type: "string",
+          repeatable: true,
+          help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided",
+        },
+        {
+          name: "overturns",
+          type: "string",
+          help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
         },
         {
           name: "evidence",
           type: "string",
-          help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and for --by=manager (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+          help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and with --by=manager --words (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
         },
       ],
       output: { recorded: "the number of rows appended" },
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
         [EXIT_OWNER_ONLY]:
-          "a manager sensitive-file approval named a CI workflow, environment or secrets file; nothing written",
+          "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
       },
       run: (ctx) => {
         const f = ctx.flags;
@@ -1671,22 +1808,22 @@ export const decisionsCommand: CommandSpec = {
           if (managedRunFor(targetDir, fid) === null)
             throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
           if (f.step === undefined)
-            throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
-          if (f.words === undefined)
-            throw new CommandError(
-              EXIT.USAGE,
-              "--by=manager needs --words (the owner's exact words)",
-            );
-          if (f.evidence === undefined)
             throw new CommandError(
               EXIT.USAGE,
-              "--by=manager needs --evidence (decision link or owner-decided key)",
+              `--by=manager needs --step (1-${LAST_DECISION_STEP})`,
             );
+          requireWordsWithEvidence(f);
+          const shown = shownWorking(f);
           const question = lineFlag("question", f.question);
           const chose = lineFlag("chose", f.chose);
           const reason = lineFlag("reason", f.reason);
-          const words = lineFlag("words", f.words);
-          const evidence = validateEvidence(targetTop, f.evidence, true);
+          const carriedOut =
+            f.words === undefined
+              ? {}
+              : {
+                  words: lineFlag("words", f.words),
+                  evidence: validateEvidence(targetTop, f.evidence, true),
+                };
           const artifact =
             f.artifact === undefined
               ? undefined
@@ -1700,7 +1837,7 @@ export const decisionsCommand: CommandSpec = {
           ) {
             ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
             ctx.log(
-              "only the owner may approve a CI workflow, environment or secrets file (workflow:debug.sensitive-file)",
+              "only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file (workflow:debug.sensitive-file)",
             );
             return EXIT_OWNER_ONLY;
           }
@@ -1709,6 +1846,29 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               `--by=manager on decisions record requires an Approve choice, not ${chose}`,
             );
+          if (shown.overturns !== "none") {
+            ctx.emit({ recorded: 0, refused: [{ overturns: shown.overturns }] });
+            ctx.log(`the choice overturns ${shown.overturns}, so the owner decides`);
+            return EXIT_OWNER_ONLY;
+          }
+          const picked = /^([A-Z])\)/.exec(chose.trim())?.[1];
+          const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
+          if (
+            (stepInfo.step! <= DECISION_STEP.facts && ruled.length === 0) ||
+            ruled.includes(picked ?? "")
+          )
+            throw new CommandError(
+              EXIT.USAGE,
+              `step ${stepInfo.step} needs --ruled-out={letter}={step} for every option but the chosen one`,
+            );
+          if (namesGuardFile(question, chose, reason, artifact)) {
+            const problem = mustBlockProblem(targetTop);
+            if (problem !== null) {
+              ctx.emit({ recorded: 0, refused: [{ guard: problem }] });
+              ctx.log(`the owner decides this guard fix: ${problem}`);
+              return EXIT_OWNER_ONLY;
+            }
+          }
           if (!fs.existsSync(status))
             throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
           const runtime = classifyAt(ctx.cwd);
@@ -1724,11 +1884,11 @@ export const decisionsCommand: CommandSpec = {
             question,
             chose,
             reason,
-            words,
-            evidence,
+            ...carriedOut,
             assumed: false,
             ...(artifact === undefined ? {} : { artifact }),
             ...stepInfo,
+            ...shown,
           };
           appendStatusRows(status, (existing) =>
             hasOpenOwnerPause(existing, "debug")
@@ -1743,8 +1903,14 @@ export const decisionsCommand: CommandSpec = {
           git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ??
           ctx.cwd;
         const relArtifact = (value: string): string => relArtifactAt(top, value);
-        if (f.words !== undefined)
-          throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
+        for (const [flag, value] of [
+          ["words", f.words],
+          ["runner-up", f.runnerUp],
+          ["ruled-out", f.ruledOut],
+          ["overturns", f.overturns],
+        ])
+          if (value !== undefined)
+            throw new CommandError(EXIT.USAGE, `--${String(flag)} is only for --by=manager`);
         if (typeof f.point !== "string" || f.point === "")
           throw new CommandError(EXIT.USAGE, "--point is required");
         const isSettle = (SETTLE_POINTS as readonly string[]).includes(f.point);
@@ -1906,6 +2072,22 @@ export const decisionsCommand: CommandSpec = {
           type: "string",
           help: "--by=manager: the owner's exact words when approving a protected edit carrying out an owner decision",
         },
+        {
+          name: "runner-up",
+          type: "string",
+          help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
+        },
+        {
+          name: "ruled-out",
+          type: "string",
+          repeatable: true,
+          help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided, in a call that answers one question",
+        },
+        {
+          name: "overturns",
+          type: "string",
+          help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
+        },
         {
           name: "evidence",
           type: "string",
@@ -1947,7 +2129,7 @@ export const decisionsCommand: CommandSpec = {
         [EXIT_BAD_DECISION]:
           "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
         [EXIT_OWNER_ONLY]:
-          "--by=manager: an answer only the owner may give (or an unclassified pause); nothing written for any answer in the call",
+          "--by=manager: an answer only the owner may give (or an unclassified pause), a choice that overturns a decision, or a guard fix whose must-block cases changed, went or cannot be compared; nothing written for any answer in the call",
         [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
       },
       run: (ctx) => {
@@ -1963,8 +2145,17 @@ export const decisionsCommand: CommandSpec = {
         const pause = pauseOf(file, readAt);
         const statusNow = () => pauseStatus(readAt, file);
         if (by !== "manager")
-          for (const name of ["step", "goal", "reason", "words", "evidence"])
-            if (ctx.flags[name] !== undefined)
+          for (const name of [
+            "step",
+            "goal",
+            "reason",
+            "words",
+            "evidence",
+            "runner-up",
+            "ruled-out",
+            "overturns",
+          ])
+            if (ctx.flags[name.replace(/-(\w)/g, (_m, c: string) => c.toUpperCase())] !== undefined)
               throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
         if (by === "worker") {
           if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
@@ -2127,6 +2318,7 @@ export const decisionsCommand: CommandSpec = {
           reason: string;
           top: string;
           carriedOut?: { words: string; evidence: string };
+          shown: ShownWorking;
         } | null = null;
         if (by === "manager") {
           const targetTop = managerTop!;
@@ -2144,20 +2336,9 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               `--by=manager needs --step (1-${LAST_DECISION_STEP})`,
             );
-          const hasWords = ctx.flags.words !== undefined;
-          const hasEvidence = ctx.flags.evidence !== undefined;
-          if (hasWords && !hasEvidence)
-            throw new CommandError(
-              EXIT.USAGE,
-              "--words requires --evidence (decision link or key)",
-            );
-          if (hasEvidence && !hasWords)
-            throw new CommandError(
-              EXIT.USAGE,
-              "--evidence requires --words (the owner's exact words)",
-            );
+          requireWordsWithEvidence(ctx.flags);
           let carriedOut: { words: string; evidence: string } | undefined;
-          if (hasWords && hasEvidence) {
+          if (ctx.flags.words !== undefined) {
             carriedOut = {
               words: lineFlag("words", ctx.flags.words),
               evidence: validateEvidence(targetTop, ctx.flags.evidence, true),
@@ -2168,7 +2349,14 @@ export const decisionsCommand: CommandSpec = {
             reason: lineFlag("reason", ctx.flags.reason),
             top: targetTop,
             ...(carriedOut === undefined ? {} : { carriedOut }),
+            shown: shownWorking(ctx.flags),
           };
+          const { overturns } = managerFlags.shown;
+          if (overturns !== "none") {
+            ctx.emit({ status: statusNow(), refused: [{ overturns }] });
+            ctx.log(`the choice overturns ${overturns}, so the owner decides`);
+            return EXIT_OWNER_ONLY;
+          }
         }
         // The full check the fold applies, so a row is written exactly when it counts. An old
         // file passes.
@@ -2219,8 +2407,26 @@ export const decisionsCommand: CommandSpec = {
             tasks.set(q, task);
           }
           if (managerFlags !== null) {
-            const { reason, carriedOut, top, ...why } = managerFlags;
+            const { reason, carriedOut, top, shown, ...why } = managerFlags;
             const readAt = containedReadAt(top, file);
+            const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
+            const byStep = why.step! <= DECISION_STEP.facts;
+            if (byStep || ruled.length > 0) {
+              const [only, ...more] = [...picked];
+              const it = pause.items.find((i) => i.n === only![0])!;
+              const others = it.options
+                .map((_option, k) => letterAt(k))
+                .filter((_letter, k) => it.options[k] !== only![1]);
+              if (
+                more.length > 0 ||
+                ruled.some((letter) => !others.includes(letter)) ||
+                (byStep && others.some((letter) => !ruled.includes(letter)))
+              )
+                throw new CommandError(
+                  EXIT.USAGE,
+                  `a step 1-${DECISION_STEP.facts} answer and --ruled-out answer one question; --ruled-out={letter}={step} names only its other options, and step 1-${DECISION_STEP.facts} needs all of them (${others.join(", ")})`,
+                );
+            }
             if (decisionRouted(readIf, file))
               throw new CommandError(
                 EXIT.USAGE,
@@ -2317,6 +2523,16 @@ export const decisionsCommand: CommandSpec = {
                 "--words and --evidence apply only when answering Fix now on a Sensitive files item",
               );
             }
+            const guardFix = [...picked].some(([q, option]) => {
+              const it = pause.items.find((i) => i.n === q)!;
+              return option !== "Stop" && namesGuardFile(it.title, it.text);
+            });
+            const guardProblem = guardFix ? mustBlockProblem(top) : null;
+            if (guardProblem !== null) {
+              ctx.emit({ status: statusNow(), refused: [{ guard: guardProblem }] });
+              ctx.log(`the owner decides this guard fix: ${guardProblem}`);
+              return EXIT_OWNER_ONLY;
+            }
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
@@ -2335,6 +2551,7 @@ export const decisionsCommand: CommandSpec = {
                     chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                     reason,
                     ...why,
+                    ...shown,
                     runtime,
                     verified: true,
                     assumed: false,
@@ -2363,6 +2580,7 @@ export const decisionsCommand: CommandSpec = {
                   chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                   reason,
                   ...why,
+                  ...shown,
                   runtime,
                   ...(carriedOut !== undefined && isSensitiveFix
                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
@@ -2488,7 +2706,7 @@ export const decisionsCommand: CommandSpec = {
         items:
           "[{q, title, answer, by, assumed, rejected, deferred, fixTask, words?, evidence?, flag?}], answer null while unanswered, or with a flag when a manager answer stands outside an active managed run bound to the file's FID",
         approvedSensitive:
-          "verified owner-approved Sensitive-file changes from a PLAN_REVIEW decision file, or null when absent or unauthorized",
+          "verified Sensitive-file changes that the owner, or the manager of an active managed run, approved in a PLAN_REVIEW decision file, or null when absent or unauthorized",
       },
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -2529,6 +2747,7 @@ export const decisionsCommand: CommandSpec = {
             bound = inside && managedRunFor(realTop, fid) !== null;
           }
         }
+        const strayManager = !bound && items.some((i) => i.n === 1 && i.by === "manager");
         ctx.emit({
           file: path.relative(ctx.cwd, file),
           status: pauseStatus(readIf, file),
@@ -2550,7 +2769,7 @@ export const decisionsCommand: CommandSpec = {
               ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
             };
           }),
-          approvedSensitive,
+          approvedSensitive: strayManager ? null : approvedSensitive,
         });
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 52fec3548..27478714e 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -8,6 +8,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
   approvedPlanReviewSensitiveChanges,
+  OWNER_ONLY_PROTECTED_PATH,
   PROVENANCE_VERSION,
   checkProblem,
   decisionHeader,
@@ -1561,6 +1562,173 @@ describe("whoMayAnswer", () => {
     }
   });
 
+  /** A Sensitive files gap item for `file`, which carries out no earlier decision. */
+  const protectedItem = (n: number, file: string) =>
+    whoItem(
+      n,
+      `Task 3 — ${file} — Sensitive files`,
+      "none — only you can approve a sensitive-file change",
+    );
+
+  /** A plan review listing `change` as its sensitive-file change, over a plan that declares it. */
+  const listingReview = (change: string) =>
+    whoPause({
+      question: "PLAN_REVIEW",
+      from: "plan",
+      plan: [
+        "# Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        `**Sensitive-file changes:** ${change}`,
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+      items: [
+        [
+          "**Q1 — Plan review:** Is the plan ready?",
+          "",
+          `Sensitive-file changes: ${change}`,
+          "",
+          "A) Accept — the plan is built",
+          "B) Stop — the run ends here",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+  const GATE_CHANGE = "`scripts/gate/bkit-text-ceiling.mjs` — count words per issue";
+  const CI_CHANGE = "`.github/workflows/ci.yml` — add cache step";
+
+  it("a protected-file fix that no earlier decision covers goes to the manager", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs")],
+    });
+    const q2 = d.item(2);
+    expect(q2.recommended).toBeNull();
+    expect(whoMayAnswer(d.read, d.rel, q2, "Fix now")).toEqual({
+      by: "manager",
+      point: "workflow:build.sensitive-file",
+    });
+    expect(whoMayAnswer(d.read, d.rel, q2, "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.sensitive-file",
+    });
+  });
+
+  it("a plan review that lists protected changes goes to the manager", () => {
+    const d = listingReview(GATE_CHANGE);
+    expect(whoMayAnswer(d.read, d.rel, d.item(1), "Accept").by).toBe("manager");
+
+    const statusPath = path.join(d.logDir, "status.jsonl");
+    const acceptedBy = (answer: string, row: { by: string; assumed: boolean }) => {
+      fs.writeFileSync(
+        statusPath,
+        [
+          startRow(true),
+          statusRow("decision-counts", { sourceChanged: false, gate: "PASS" }),
+          answerRow(1, answer, { ...row, questionHash: planReviewHash(d.read(d.rel)!) }),
+        ]
+          .map((r) => JSON.stringify(r))
+          .join("\n") + "\n",
+      );
+      return approvedPlanReviewSensitiveChanges(d.read, d.rel);
+    };
+    expect(acceptedBy("Accept — ready", { by: "owner", assumed: false })).toBe(GATE_CHANGE);
+    expect(acceptedBy("Accept (assumed) — ready", { by: "manager", assumed: true })).toBe(
+      GATE_CHANGE,
+    );
+
+    const ci = listingReview(CI_CHANGE);
+    expect(whoMayAnswer(ci.read, ci.rel, ci.item(1), "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.sensitive-file",
+    });
+  });
+
+  it("CI, environment, serious findings and verify gaps stay with the owner", () => {
+    const gaps = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs"),
+        protectedItem(3, ".github/workflows/ci.yml"),
+        protectedItem(4, ".env.local"),
+        whoItem(5, "Task 4", "B) Fix now — step 1: it is broken"),
+      ],
+    });
+    const who = (n: number, option: string) =>
+      whoMayAnswer(gaps.read, gaps.rel, gaps.item(n), option);
+    expect(who(2, "Fix now").by, "the control: a plain protected fix").toBe("manager");
+    for (const [n, option] of [
+      [2, "Accept"],
+      [3, "Fix now"],
+      [3, "Accept"],
+      [4, "Fix now"],
+      [4, "Accept"],
+      [5, "Accept"],
+    ] as const) {
+      expect(who(n, option).by, `Q${n} ${option}`).toBe("owner");
+    }
+    const serious = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: whoPlan([[3, "HIGH", true]]),
+      items: [whoItem(2, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: unsafe")],
+    });
+    expect(whoMayAnswer(serious.read, serious.rel, serious.item(2), "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+  });
+
+  it("release, deployment, infrastructure and repository-access files stay with the owner", () => {
+    const outside = [
+      ".github/release.yml",
+      ".releaserc.json",
+      ".npmrc",
+      "scripts/deploy.sh",
+      "scripts/deploy/run.sh",
+      "scripts/release/publish.mjs",
+      "scripts/release-tools/tag.mjs",
+      "scripts/publish.sh",
+      "scripts/publish*",
+      "deploy/prod.yaml",
+      "./deployment/prod.yaml",
+      "tools/release/",
+      "infra/main.tf",
+      "vercel.json",
+      "Dockerfile",
+      ".github/CODEOWNERS",
+      ".github/rulesets/main.json",
+    ];
+    for (const file of outside) {
+      const d = whoPause({
+        question: "VERIFY_GAPS",
+        from: "verify",
+        items: [protectedItem(2, file)],
+      });
+      expect(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("owner");
+      const review = listingReview(`\`${file}\` — change it`);
+      expect(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by, file).toBe(
+        "owner",
+      );
+    }
+    for (const file of [
+      "scripts/gate/bkit-text-ceiling.mjs",
+      ".bkit/core/engine/audits/repo/release-workflow.test.ts",
+      "docs/deployments.md",
+      "src/publish.ts",
+      "https://github.com/a/b/releases/tag/v1.0.0",
+    ]) {
+      expect(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
+    }
+  });
+
   it("an unknown pause question is the owner's and reads unclassified", () => {
     const d = whoPause({
       question: "SOMETHING_NEW",
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 421f794f9..04b189c18 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -949,7 +949,9 @@ export function routeProblem(read: ReadText, rel: string): string | null {
     const needsOwner =
       planReviewSensitiveChanges(q1.text) !== null ||
       planUntickedSensitiveChanges(read, rel, header) !== null;
-    if (needsOwner && (q1.by !== "owner" || q1.assumed)) {
+    const managerApproved =
+      q1.by === "manager" && approvedPlanReviewSensitiveChanges(read, rel) !== null;
+    if (needsOwner && !managerApproved && (q1.by !== "owner" || q1.assumed)) {
       return "Q1 requires an unassumed owner Accept for unconfirmed Sensitive-file changes";
     }
   }
@@ -1414,8 +1416,32 @@ export interface WhoMayAnswer {
 }
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-export const OWNER_ONLY_PROTECTED_PATH =
-  /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex|agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*bkit)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
+/**
+ * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
+ * releases, deployment, infrastructure, repository access and branch protection.
+ */
+export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
+  [
+    String.raw`\.github[/\\]+(?:\.[/\\]+)*(?:workflows|actions|rulesets)(?=$|[^A-Za-z0-9_-])`,
+    String.raw`(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])`,
+    String.raw`(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])`,
+    String.raw`(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex|agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*bkit)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])`,
+    // Releases.
+    String.raw`\.github[/\\]+release(?:-drafter)?\.ya?ml\b`,
+    String.raw`(?:^|[^A-Za-z0-9_-])(?:\.releaserc(?![A-Za-z0-9_-])|release\.config\.[cm]?[jt]s\b|\.goreleaser\.ya?ml\b|\.changeset[/\\]+config\.json\b|\.npmrc(?![A-Za-z0-9_-]))`,
+    // Deployment and infrastructure.
+    String.raw`(?:^|[^A-Za-z0-9$_-])scripts[/\\]+(?:[\w.-]+[/\\]+)*(?:deploy|release|publish)`,
+    String.raw`(?:^|[^A-Za-z0-9_.-])(?:release|deploy|deployment)[/\\]`,
+    String.raw`(?:^|[^A-Za-z0-9_.-])(?:infra|infrastructure|terraform|k8s|helm)[/\\]+[\w.*{-]`,
+    String.raw`[\w*-]\.tf(?:vars)?(?![A-Za-z0-9_])`,
+    String.raw`(?:^|[^A-Za-z0-9_-])(?:vercel\.json|netlify\.toml|wrangler\.(?:toml|jsonc?)|fly\.toml|(?:docker-)?compose(?:\.[\w-]+)?\.ya?ml|Dockerfile)(?![A-Za-z0-9_])`,
+    // Repository access and branch protection.
+    String.raw`(?:^|[^A-Za-z0-9_-])CODEOWNERS(?![A-Za-z0-9_-])`,
+    String.raw`\.github[/\\]+settings\.ya?ml\b`,
+    String.raw`branch-protection[\w-]*\.(?:json|ya?ml|sh|[cm]?[jt]s)\b`,
+  ].join("|"),
+  "i",
+);
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
   /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
@@ -1914,15 +1940,15 @@ export function planUntickedSensitiveChanges(
 
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
- * review (without listed sensitive-file changes), the loop question and every fix, stop or retry
+ * review (with listed sensitive-file changes, only its `Accept`, and none that names a path in
+ * `OWNER_ONLY_PROTECTED_PATH`), the loop question and every fix, stop or retry
  * on a verify, holistic, tests or challenge pause go to the manager; an `UNPROVEN` `Accept` backed
  * by a live hash-matched `history-equivalent` proof goes to the manager under
- * `workflow:build.test-proof-equivalent`; accepting a gap, a hard blocker, a `PLAN_REVIEW` carrying
- * listed sensitive-file changes, an owner-only pause question, an unknown question and a challenge
- * finding the manager may not accept go to the owner. A `Fix now` on a `Sensitive files` item or a
- * review finding held only by a protected file may be answered by the manager only when
- * `carriedOut` supplies the owner's words and decision link and the item does not name a CI
- * workflow or environment file.
+ * `workflow:build.test-proof-equivalent`; accepting a gap, a hard blocker, an owner-only pause
+ * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ * A `Fix now` on a `Sensitive files` item or a review finding held only by a protected file goes to
+ * the manager unless the item names a path in `OWNER_ONLY_PROTECTED_PATH`; `carriedOut` (the
+ * owner's words and decision link) never moves such a file to the manager.
  */
 export function whoMayAnswer(
   read: ReadText,
@@ -1950,13 +1976,22 @@ export function whoMayAnswer(
   ];
   const managerPoint = typeof entry === "string" ? entry : entry?.[from];
   if (managerPoint === undefined) return { by: "owner", point: "unclassified" };
-  // Ahead of the carried-out route: no manager words approve a plan review's listed changes.
-  if (
-    (question === "PLAN_REVIEW" || from === "plan") &&
-    (planReviewSensitiveChanges(item.text) !== null ||
-      planUntickedSensitiveChanges(read, rel, folded.header) !== null)
-  ) {
-    return { by: "owner", point: "workflow:build.sensitive-file" };
+  // The option's name in an answer that may carry `(assumed)` and a reason.
+  const pick = bareName(option.trim().split(" — ")[0]!).replace(/ \(assumed\)$/, "");
+  if (question === "PLAN_REVIEW" || from === "plan") {
+    const listed = [
+      planReviewSensitiveChanges(item.text),
+      planUntickedSensitiveChanges(read, rel, folded.header),
+    ].filter((list) => list !== null);
+    if (listed.length > 0) {
+      const ownerPath = [item.title, item.text, ...listed].some((t) =>
+        OWNER_ONLY_PROTECTED_PATH.test(t),
+      );
+      return {
+        by: pick === "Accept" && !ownerPath ? "manager" : "owner",
+        point: "workflow:build.sensitive-file",
+      };
+    }
   }
   const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
   const text = plan === "" ? null : read(plan);
@@ -1975,7 +2010,7 @@ export function whoMayAnswer(
     OTHER_HARD_BLOCKER.test(item.reason);
   const hasCarriedOut =
     carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
-  const isFixNow = bareName(option.trim()) === "Fix now";
+  const isFixNow = pick === "Fix now";
   const strictlyOwnerPath =
     OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
   if (strictlyOwnerPath && (isFixNow || hasCarriedOut)) {
@@ -1992,7 +2027,7 @@ export function whoMayAnswer(
     if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge) {
       return { by: "owner", point: HARD_BLOCKER_POINT };
     }
-    if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
+    if (isFixNow && !strictlyOwnerPath) {
       return { by: "manager", point: "workflow:build.sensitive-file" };
     }
     return { by: "owner", point: "workflow:build.sensitive-file" };
@@ -2068,11 +2103,12 @@ export function hasOwnerPlanReview(
 }
 
 /**
- * Returns the verified owner-approved `Sensitive-file changes` text from a `PLAN_REVIEW` decision
- * file when `Q1` has a folded `Accept` recorded by `owner` (`by === "owner"`, `!assumed`,
- * `!rejected`, `!deferred`) and its question text explicitly lists non-empty `Sensitive-file
- * changes` covering the whole plan list, which it returns. Returns `null` for non-`PLAN_REVIEW` files, `by: worker`, `by: manager`,
- * assumed/rejected/deferred/Stop answers, or generic reviews omitting the list.
+ * Returns the verified approved `Sensitive-file changes` text from a `PLAN_REVIEW` decision file
+ * when `Q1` has a folded `Accept` recorded by `owner` (`!assumed`) or `manager` (`Accept (assumed)`,
+ * and no listed path is in `OWNER_ONLY_PROTECTED_PATH`), neither rejected nor
+ * deferred, and its question text explicitly lists non-empty `Sensitive-file changes` covering the
+ * whole plan list, which it returns. Returns `null` for non-`PLAN_REVIEW` files, `by: worker`,
+ * rejected/deferred/Stop answers, or generic reviews omitting the list.
  */
 export function approvedPlanReviewSensitiveChanges(
   read: ReadText,
@@ -2093,17 +2129,10 @@ export function approvedPlanReviewSensitiveChanges(
   if (pauseProblem(strictRead, rel) !== null) return null;
   const items = decisionItems(strictRead, rel);
   const q1 = items.find((i) => i.n === 1);
-  if (
-    q1 === undefined ||
-    q1.decision === null ||
-    !/^Accept(?:$|[ \t]+—)/.test(q1.decision) ||
-    q1.by !== "owner" ||
-    q1.assumed ||
-    q1.rejected ||
-    q1.deferred
-  ) {
-    return null;
-  }
+  if (q1 === undefined || q1.decision === null || q1.rejected || q1.deferred) return null;
+  const byManager = q1.by === "manager" && ACCEPTED.test(q1.decision);
+  const byOwner = q1.by === "owner" && !q1.assumed && /^Accept(?:$|[ \t]+—)/.test(q1.decision);
+  if (!byManager && !byOwner) return null;
   const referenced = readReferencedPlanText(read, rel, header, statusRel);
   if (referenced === null || referenced.text === null) return null;
   const runPlan = readRunPlanText(read, rel, statusRel);
@@ -2117,6 +2146,8 @@ export function approvedPlanReviewSensitiveChanges(
   }
   const planSensitive = extractSensitiveChanges(referenced.text);
   if (planSensitive === "") return null;
+  if (byManager && [q1.text, planSensitive].some((t) => OWNER_ONLY_PROTECTED_PATH.test(t)))
+    return null;
   return planReviewSensitiveChanges(q1.text, planSensitive) === planSensitive
     ? planSensitive
     : null;
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 5252ba81b..04af1eb0b 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3100,6 +3100,132 @@ describe("buildSummary", () => {
     expect(section).toContain(evidence);
   });
 
+  /** A verify pause asking to fix `target`, and the status log holding it and the manager's `row`. */
+  const managerFix = (target: string, row: object) => ({
+    decText: [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "",
+      `**Q1 — ${target} (Sensitive files):** Approve this sensitive-file change?`,
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n"),
+    statusText: [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-29T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      { type: "decision-counts", workflow: "build", at: "2026-12-29T00:01:00Z", file: DEC },
+      row,
+    ]
+      .map((r) => JSON.stringify(r))
+      .join("\n"),
+  });
+  const managerRow = (target: string, over: Record<string, unknown> = {}) =>
+    buildRow(1, {
+      point: "build.sensitive-file",
+      question: `${target} (Sensitive files)`,
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — the gate misses a case (manager, 2026-12-29)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "the gate misses a case",
+      step: 2,
+      runnerUp: "Accept: the missed case would ship",
+      overturns: "none",
+      ...over,
+    });
+
+  /** Reads a file under `root`, or null when it is missing. */
+  const readUnder = (root: string) => (rel: string) => {
+    const file = path.join(root, rel);
+    return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
+  };
+
+  it("a manager decision is listed with its runner-up and gives CONCERNS", () => {
+    const target = "scripts/gate/bkit-text-ceiling.mjs";
+    const row = managerRow(target);
+    const { decText, statusText } = managerFix(target, row);
+    const summary = buildSummary(
+      input({
+        rows: [row],
+        decisionFiles: [DEC],
+        read: readFrom({ [DEC]: decText, [`${LOG}/status.jsonl`]: statusText }),
+      }),
+    );
+    expect(summary.verdict).toBe("CONCERNS");
+    expect(summary.markdown).toContain("Fix now");
+    expect(summary.markdown).toContain("the missed case would ship");
+    expect(summary.markdown).toMatch(/\bstep\b[ :]*2\b/i);
+  });
+
+  it("a manager-approved guard fix that changed a must-block case gives FAIL", () => {
+    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-guard-"));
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
+    const hardCases = (verdict: string) =>
+      `${JSON.stringify(
+        { matrix: [{ command: "sudo ls", expect: { "feature/clean/chat": verdict } }] },
+        null,
+        2,
+      )}\n`;
+    try {
+      const guard = ".bkit/core/hooks/guardrails-tiers.js";
+      const cases = "tests/fixtures/guard-tiers/hard.json";
+      git("init", "-q", "-b", "dev");
+      commit({ [guard]: "// guard\n", [cases]: hardCases("deny") });
+      git("update-ref", "refs/remotes/origin/dev", "HEAD");
+      git("switch", "-q", "-c", "feat/412-export-csv");
+      commit({ [guard]: "// guard, fixed\n" });
+      const row = managerRow(guard);
+      const { decText, statusText } = managerFix(guard, row);
+      write(DEC, decText);
+      write(`${LOG}/status.jsonl`, statusText);
+      const summarise = () =>
+        buildSummary(
+          input({
+            root,
+            rows: [row],
+            decisionFiles: [DEC],
+            read: readUnder(root),
+          }),
+        );
+      expect(summarise().verdict, "the cases are untouched").toBe("CONCERNS");
+
+      commit({ [cases]: hardCases("allow") });
+      const weakened = summarise();
+      expect(weakened.verdict).toBe("FAIL");
+      expect(weakened.markdown).toContain("sudo ls");
+    } finally {
+      fs.rmSync(root, { recursive: true, force: true });
+    }
+  });
+
   it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
     const words = "Q199 A";
     const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 26de8d0a1..66749cbd3 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -3,6 +3,7 @@
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
 
+import { mustBlockProblem, namesGuardFile } from "./decisions.js";
 import { coversList, type Plan, type Workstream } from "./plans.js";
 import { issueIdOf, type FidTracker } from "./fids.js";
 import {
@@ -402,6 +403,16 @@ function exceptionEntries(lines: string[], fieldLines: number[]): string[] {
   return out;
 }
 
+/** A manager row's pick, runner-up and deciding step, as a suffix of its summary line. */
+function shownWorkingOf(row: Row | undefined): string {
+  const parts = [
+    ["picked", str(row?.chose)],
+    ["runner-up", str(row?.runnerUp)],
+    ["decided at step", typeof row?.step === "number" ? String(row.step) : undefined],
+  ].flatMap(([label, value]) => (value === undefined ? [] : [`${label} ${value}`]));
+  return parts.length === 0 ? "" : ` — ${parts.join("; ")}`;
+}
+
 /** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and `debug.sensitive-file` key and deduplicating others. */
 function choiceRowsOf(rows: Row[]): Row[] {
   const byKey = new Map<string, number>();
@@ -835,20 +846,34 @@ export function buildSummary(input: SummaryInput): Summary {
     concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
   // A manager's answer is never the owner's: every verdict built on one reads CONCERNS.
   const managerConcerned = new Set<string>();
-  for (const rel of decided)
+  // Whether the manager approved a change to a guard file, so its must-block cases are compared again.
+  let guardFix = false;
+  for (const rel of decided) {
+    const answers = decisionRows(read, rel, "build").filter(
+      (r) => r.type === "decision-answer" && r.by === "manager",
+    );
     for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager")) {
       managerConcerned.add(`${rel}\0${i.n}`);
-      concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
+      const row = answers.filter((r) => Number((r as Row).q) === i.n).at(-1) as Row | undefined;
+      guardFix ||= !/^Stop\b/.test(i.decision ?? "") && namesGuardFile(i.title, i.text);
+      concerns.push(
+        `Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}${shownWorkingOf(row)}`,
+      );
     }
+  }
   for (const r of choiceRowsOf(ownChoices)) {
     if (r.by !== "manager") continue;
     const file = str(r.file) ?? str(r.artifact) ?? "";
     const key = `${file}\0${String(r.q ?? "")}`;
     if (file !== "" && managerConcerned.has(key)) continue;
+    let item: DecisionItem | undefined;
     if (file !== "" && typeof r.q === "number" && read(file) !== null) {
-      const foldedItem = decisionItems(read, file).find((d) => d.n === r.q);
-      if (foldedItem !== undefined && foldedItem.by !== "manager") continue;
+      item = decisionItems(read, file).find((d) => d.n === r.q);
+      if (item !== undefined && item.by !== "manager") continue;
     }
+    guardFix ||=
+      !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") &&
+      namesGuardFile(r.question, r.chose, r.reason, r.artifact, item?.title, item?.text);
     if (
       r.point === "build.sensitive-file" ||
       r.point === "debug.sensitive-file" ||
@@ -857,10 +882,15 @@ export function buildSummary(input: SummaryInput): Summary {
     ) {
       const ev = str(r.evidence) === undefined ? "" : ` (${str(r.evidence)})`;
       concerns.push(
-        `Protected edit approved by the manager, not the owner: ${String(r.question ?? "")}${ev}`,
+        `Protected edit approved by the manager, not the owner: ${String(r.question ?? "")}${ev}${shownWorkingOf(r)}`,
       );
     }
   }
+  // The fix is often written after the answer, so the cases are compared again here.
+  if (guardFix) {
+    const problem = mustBlockProblem(input.root ?? process.cwd());
+    if (problem !== null) fails.push(`Manager-approved guard fix: ${problem}`);
+  }
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
   const suppressedPlan =
     workflow === "ship" || workflow === "build"
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 0f60427a4..9a45cf669 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -979,6 +979,12 @@ export type DecisionAnswerRow = {
   /** Owner's exact words and decision link when the manager approves an edit carrying out an owner decision. */
   words?: string;
   evidence?: string;
+  /** A manager answer's second-best option and why it lost (`{option}: {why}`). */
+  runnerUp?: string;
+  /** The options a manager answer ruled out, each with the `Decision order` step (1-3) that ruled it out. */
+  ruledOut?: Array<{ option: string; step: number }>;
+  /** `none` on a manager answer: the choice overturns no recorded decision or owner's answer. */
+  overturns?: string;
   /** True only on engine-verified `by: "manager"` closures (e.g. `workflow:build.test-proof-equivalent`). */
   verified?: boolean;
   /** `proofId` of the matching live-verified `test-proof` row in `status.jsonl`. */
@@ -1006,6 +1012,10 @@ export type DecisionRecordRow = {
   /** The `Decision order` step that picked the choice, and the goal when one decided. */
   step?: number;
   goal?: string;
+  /** A manager answer's second-best option, ruled-out options and `overturns`, as on `DecisionAnswerRow`. */
+  runnerUp?: string;
+  ruledOut?: Array<{ option: string; step: number }>;
+  overturns?: string;
 } & Record<string, unknown>;
 
 /**
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f9f648065..7c199eb75 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -13,3 +13,6 @@
 {"schema":3,"ts":1798587856146,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798587856146}
 {"schema":3,"ts":1798587910190,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798587910190}
 {"schema":3,"ts":1798589118784,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":16,"lastConfirmed":1798589118784}
+{"schema":3,"ts":1798589628770,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798589628770}
+{"schema":3,"ts":1798591387827,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798591387827}
+{"schema":3,"ts":1798591641327,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":19,"lastConfirmed":1798591641327}
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..6d453cb12 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "a7682cb81cde4399dfd3a8cff49261846f8fb41e0975910be5498e8c1ae44e38",
+    ".bkit/cli.md": "4651db8c47ea016e6eebecaf0ec1161468ad8d1a070787cd2a14eac203076346",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 7db78a7a1..851fada98 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,6 +37,7 @@ import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/
 import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../lib.js";
 import { activeUsedFixRounds, askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, loopTier, } from "./counters.js";
+import { featureBase } from "./feature-base.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
 import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
@@ -273,6 +274,114 @@ function containedReadAt(top, file) {
         return read.ok ? read.text : null;
     };
 }
+/** The `--runner-up`, `--overturns` and `--ruled-out` flags of a manager answer; a usage error when one is missing or malformed. */
+function shownWorking(flags) {
+    const runnerUp = flags.runnerUp === undefined ? "" : lineFlag("runner-up", flags.runnerUp);
+    if (!/^[^:]+:\s*\S/.test(runnerUp))
+        throw new CommandError(EXIT.USAGE, '--by=manager needs --runner-up="{option}: {why it lost}"');
+    if (flags.overturns === undefined)
+        throw new CommandError(EXIT.USAGE, "--by=manager needs --overturns=none, or the decision key or link that the choice overturns");
+    const overturns = lineFlag("overturns", flags.overturns);
+    const ruledOut = (flags.ruledOut ?? []).map((value) => {
+        const m = /^([A-Z])=([1-9])$/.exec(value);
+        if (m === null || Number(m[2]) > DECISION_STEP.facts)
+            throw new CommandError(EXIT.USAGE, `--ruled-out=${value} is not {option letter}={step 1-${DECISION_STEP.facts}}`);
+        return { option: m[1], step: Number(m[2]) };
+    });
+    ruledOut.sort((a, b) => a.option.localeCompare(b.option));
+    if (new Set(ruledOut.map((r) => r.option)).size < ruledOut.length)
+        throw new CommandError(EXIT.USAGE, "--ruled-out names one option twice");
+    return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
+}
+/**
+ * The files that decide what the guard refuses: the shell permissions, the guard hooks and their
+ * installed copies, each named outright or by a glob or brace pattern over the hooks.
+ */
+const GUARD_FILE = /\b(?:shell-permissions\.ts\b|guardrails-[\w-]+\.js\b|bkit-guardrails\b|guardrails-[\w-]*[*?{[]|guardrails[*?][\w-]*\.c?js\b)|(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:bkit-)?[*{]/;
+/** Whether one of `texts` names a guard file. */
+export const namesGuardFile = (...texts) => texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
+const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
+const CASE_TEST = /^\.bkit\/core\/engine\/audits\/hooks\/guardrails-[^/]*\.test\.ts$/;
+/** A value as JSON with its object keys sorted, so equal data compares equal. */
+const canonical = (value) => JSON.stringify(value, (_key, v) => v !== null && typeof v === "object" && !Array.isArray(v)
+    ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
+    : v) ?? "";
+/** The name of the first entry of `was` that `now` no longer holds unchanged; null when all are there. */
+function lostCase(was, now, name) {
+    if (Array.isArray(was)) {
+        const left = Array.isArray(now) ? now.map(canonical) : [];
+        for (const entry of was) {
+            const at = left.indexOf(canonical(entry));
+            if (at < 0) {
+                const command = entry?.command;
+                return typeof command === "string" ? command : canonical(entry);
+            }
+            left.splice(at, 1);
+        }
+        return null;
+    }
+    if (was !== null && typeof was === "object") {
+        for (const [key, value] of Object.entries(was)) {
+            const lost = lostCase(value, now?.[key], key);
+            if (lost !== null)
+                return lost;
+        }
+        return null;
+    }
+    return canonical(was) === canonical(now) ? null : name;
+}
+/** The first line of `was` that `now` does not keep, in order; null when only lines were added. */
+function lostLine(was, now) {
+    const lines = now.split("\n");
+    let from = 0;
+    for (const line of was.split("\n")) {
+        const at = lines.indexOf(line, from);
+        if (at < 0)
+            return line.trim();
+        from = at + 1;
+    }
+    return null;
+}
+/**
+ * Why a guard fix in the checkout `top` may not stand on the manager's answer: a must-block case of
+ * the commit the work started from changed or went, or that commit holds none to compare. Null when
+ * every case is still there. A case in a fixture is data; a guard test is compared line by line.
+ */
+export function mustBlockProblem(top) {
+    const base = featureBase(top);
+    const listed = git(top, [
+        "ls-tree",
+        "-r",
+        "--name-only",
+        base,
+        "--",
+        "tests/fixtures/guard-tiers",
+        ".bkit/core/engine/audits/hooks",
+    ]);
+    const files = (listed ?? "").split("\n").filter((f) => CASE_DATA.test(f) || CASE_TEST.test(f));
+    if (files.length === 0)
+        return `there are no must-block cases to compare at ${base}`;
+    for (const file of files) {
+        const was = git(top, ["show", `${base}:${file}`]);
+        if (was === null)
+            return `${file} cannot be read at ${base}`;
+        const read = readTextFile(path.join(top, file));
+        const now = read.ok ? read.text.trim() : "";
+        let lost;
+        if (CASE_DATA.test(file)) {
+            const before = parseJson(was);
+            if (!before.ok)
+                return `${file} is not JSON at ${base}`;
+            const after = parseJson(now);
+            lost = lostCase(before.value, after.ok ? after.value : undefined, file);
+        }
+        else
+            lost = lostLine(was, now);
+        if (lost !== null)
+            return `a must-block case changed or went in ${file}: ${lost}`;
+    }
+    return null;
+}
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -291,10 +400,8 @@ function whoMayAnswerParts(file) {
     const readAt = containedReadAt(top, file);
     const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
     const lines = ["Who may answer:"];
-    let hasCarriedOutEligible = false;
     for (const it of items) {
         const manager = [];
-        const managerCarriedOut = [];
         const owner = [];
         let ownerPoint = "";
         const unprovenProof = questionHeader === "UNPROVEN" ? verifyUnprovenProofOnDisk(top, file, it) : null;
@@ -313,17 +420,12 @@ function whoMayAnswerParts(file) {
             const who = whoMayAnswer(readAt, file, it, option);
             if (who.by === "manager")
                 manager.push(label);
-            else if (who.point === "workflow:build.sensitive-file" &&
-                whoMayAnswer(readAt, file, it, option, { words: "_", evidence: "_" }).by === "manager") {
-                managerCarriedOut.push(label);
-                hasCarriedOutEligible = true;
-            }
             else {
                 owner.push(label);
                 ownerPoint = who.point;
             }
         });
-        if (manager.length === 0 && managerCarriedOut.length === 0) {
+        if (manager.length === 0) {
             if (unprovenProof !== null && !unprovenProof.eligible) {
                 lines.push(`Q${it.n}: owner only (${ownerPoint}; cause: ${unprovenProof.cause} — next: ${unprovenProof.nextAction}).`);
             }
@@ -332,11 +434,7 @@ function whoMayAnswerParts(file) {
             }
         }
         else {
-            const parts = [];
-            if (manager.length > 0)
-                parts.push(`manager may answer ${manager.join(", ")}.`);
-            if (managerCarriedOut.length > 0)
-                parts.push(`manager may answer ${managerCarriedOut.join(", ")} with --words and --evidence when carrying out an earlier owner decision.`);
+            const parts = [`manager may answer ${manager.join(", ")}.`];
             if (owner.length > 0)
                 parts.push(`Only the owner may answer ${owner.join(", ")}.`);
             lines.push(`Q${it.n}: ${parts.join(" ")}`);
@@ -357,7 +455,8 @@ function whoMayAnswerParts(file) {
     const commands = [
         "",
         "Manager command:",
-        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-6} --reason="{why}"${hasCarriedOutEligible ? ' --words="{owner words}" --evidence="{decision link or key}"' : ""}`,
+        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
+        `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
     ];
     if (known)
         commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
@@ -880,6 +979,13 @@ function validateEvidence(top, value, ownerOnly = false) {
         return ev;
     throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a repo {path}:{line}, a docs/decisions.jsonl key, an http(s):// URL, ladder:{rung} or goal:{name}`);
 }
+/** A usage error when `--words` or `--evidence` comes without the other. */
+function requireWordsWithEvidence(flags) {
+    if (flags.words !== undefined && flags.evidence === undefined)
+        throw new CommandError(EXIT.USAGE, "--words requires --evidence (decision link or key)");
+    if (flags.evidence !== undefined && flags.words === undefined)
+        throw new CommandError(EXIT.USAGE, "--evidence requires --words (the owner's exact words)");
+}
 /** `--step` and `--goal` as the row fields they set; a usage error for a step that cannot decide or the goals step with no goal. */
 function stepFlags(step, goal) {
     if (step === undefined) {
@@ -1278,18 +1384,34 @@ export const decisionsCommand = {
                 {
                     name: "words",
                     type: "string",
-                    help: "--by=manager: the owner's exact words from the decision being carried out",
+                    help: "--by=manager: the owner's exact words, when the edit carries out an earlier owner decision",
+                },
+                {
+                    name: "runner-up",
+                    type: "string",
+                    help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
+                },
+                {
+                    name: "ruled-out",
+                    type: "string",
+                    repeatable: true,
+                    help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided",
+                },
+                {
+                    name: "overturns",
+                    type: "string",
+                    help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
                 },
                 {
                     name: "evidence",
                     type: "string",
-                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and for --by=manager (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and with --by=manager --words (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
                 },
             ],
             output: { recorded: "the number of rows appended" },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
-                [EXIT_OWNER_ONLY]: "a manager sensitive-file approval named a CI workflow, environment or secrets file; nothing written",
+                [EXIT_OWNER_ONLY]: "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
             },
             run: (ctx) => {
                 const f = ctx.flags;
@@ -1319,16 +1441,18 @@ export const decisionsCommand = {
                     if (managedRunFor(targetDir, fid) === null)
                         throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
                     if (f.step === undefined)
-                        throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
-                    if (f.words === undefined)
-                        throw new CommandError(EXIT.USAGE, "--by=manager needs --words (the owner's exact words)");
-                    if (f.evidence === undefined)
-                        throw new CommandError(EXIT.USAGE, "--by=manager needs --evidence (decision link or owner-decided key)");
+                        throw new CommandError(EXIT.USAGE, `--by=manager needs --step (1-${LAST_DECISION_STEP})`);
+                    requireWordsWithEvidence(f);
+                    const shown = shownWorking(f);
                     const question = lineFlag("question", f.question);
                     const chose = lineFlag("chose", f.chose);
                     const reason = lineFlag("reason", f.reason);
-                    const words = lineFlag("words", f.words);
-                    const evidence = validateEvidence(targetTop, f.evidence, true);
+                    const carriedOut = f.words === undefined
+                        ? {}
+                        : {
+                            words: lineFlag("words", f.words),
+                            evidence: validateEvidence(targetTop, f.evidence, true),
+                        };
                     const artifact = f.artifact === undefined
                         ? undefined
                         : relArtifactAt(targetTop, lineFlag("artifact", f.artifact));
@@ -1338,11 +1462,29 @@ export const decisionsCommand = {
                         OWNER_ONLY_PROTECTED_PATH.test(reason) ||
                         (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))) {
                         ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
-                        ctx.log("only the owner may approve a CI workflow, environment or secrets file (workflow:debug.sensitive-file)");
+                        ctx.log("only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file (workflow:debug.sensitive-file)");
                         return EXIT_OWNER_ONLY;
                     }
                     if (bareName(chose.trim()) !== "Approve")
                         throw new CommandError(EXIT.USAGE, `--by=manager on decisions record requires an Approve choice, not ${chose}`);
+                    if (shown.overturns !== "none") {
+                        ctx.emit({ recorded: 0, refused: [{ overturns: shown.overturns }] });
+                        ctx.log(`the choice overturns ${shown.overturns}, so the owner decides`);
+                        return EXIT_OWNER_ONLY;
+                    }
+                    const picked = /^([A-Z])\)/.exec(chose.trim())?.[1];
+                    const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
+                    if ((stepInfo.step <= DECISION_STEP.facts && ruled.length === 0) ||
+                        ruled.includes(picked ?? ""))
+                        throw new CommandError(EXIT.USAGE, `step ${stepInfo.step} needs --ruled-out={letter}={step} for every option but the chosen one`);
+                    if (namesGuardFile(question, chose, reason, artifact)) {
+                        const problem = mustBlockProblem(targetTop);
+                        if (problem !== null) {
+                            ctx.emit({ recorded: 0, refused: [{ guard: problem }] });
+                            ctx.log(`the owner decides this guard fix: ${problem}`);
+                            return EXIT_OWNER_ONLY;
+                        }
+                    }
                     if (!fs.existsSync(status))
                         throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
                     const runtime = classifyAt(ctx.cwd);
@@ -1358,11 +1500,11 @@ export const decisionsCommand = {
                         question,
                         chose,
                         reason,
-                        words,
-                        evidence,
+                        ...carriedOut,
                         assumed: false,
                         ...(artifact === undefined ? {} : { artifact }),
                         ...stepInfo,
+                        ...shown,
                     };
                     appendStatusRows(status, (existing) => hasOpenOwnerPause(existing, "debug")
                         ? [row, { type: "owner-answer", workflow: "debug", at, by: "manager" }]
@@ -1374,8 +1516,14 @@ export const decisionsCommand = {
                     git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ??
                     ctx.cwd;
                 const relArtifact = (value) => relArtifactAt(top, value);
-                if (f.words !== undefined)
-                    throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
+                for (const [flag, value] of [
+                    ["words", f.words],
+                    ["runner-up", f.runnerUp],
+                    ["ruled-out", f.ruledOut],
+                    ["overturns", f.overturns],
+                ])
+                    if (value !== undefined)
+                        throw new CommandError(EXIT.USAGE, `--${String(flag)} is only for --by=manager`);
                 if (typeof f.point !== "string" || f.point === "")
                     throw new CommandError(EXIT.USAGE, "--point is required");
                 const isSettle = SETTLE_POINTS.includes(f.point);
@@ -1517,6 +1665,22 @@ export const decisionsCommand = {
                     type: "string",
                     help: "--by=manager: the owner's exact words when approving a protected edit carrying out an owner decision",
                 },
+                {
+                    name: "runner-up",
+                    type: "string",
+                    help: '--by=manager: the second-best option and why it lost, "{option}: {why it lost}"',
+                },
+                {
+                    name: "ruled-out",
+                    type: "string",
+                    repeatable: true,
+                    help: "--by=manager: {letter}={step 1-3} for each option a rule, security or fact ruled out; required for every other option when step 1-3 decided, in a call that answers one question",
+                },
+                {
+                    name: "overturns",
+                    type: "string",
+                    help: "--by=manager: none, or the decision key or link the choice overturns (the owner decides then)",
+                },
                 {
                     name: "evidence",
                     type: "string",
@@ -1553,7 +1717,7 @@ export const decisionsCommand = {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
                 [EXIT_HARD_BLOCKERS]: "--by=worker: hard blockers remain (headless → handover with bkit:question; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
                 [EXIT_BAD_DECISION]: "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
-                [EXIT_OWNER_ONLY]: "--by=manager: an answer only the owner may give (or an unclassified pause); nothing written for any answer in the call",
+                [EXIT_OWNER_ONLY]: "--by=manager: an answer only the owner may give (or an unclassified pause), a choice that overturns a decision, or a guard fix whose must-block cases changed, went or cannot be compared; nothing written for any answer in the call",
                 [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
             },
             run: (ctx) => {
@@ -1569,8 +1733,17 @@ export const decisionsCommand = {
                 const pause = pauseOf(file, readAt);
                 const statusNow = () => pauseStatus(readAt, file);
                 if (by !== "manager")
-                    for (const name of ["step", "goal", "reason", "words", "evidence"])
-                        if (ctx.flags[name] !== undefined)
+                    for (const name of [
+                        "step",
+                        "goal",
+                        "reason",
+                        "words",
+                        "evidence",
+                        "runner-up",
+                        "ruled-out",
+                        "overturns",
+                    ])
+                        if (ctx.flags[name.replace(/-(\w)/g, (_m, c) => c.toUpperCase())] !== undefined)
                             throw new CommandError(EXIT.USAGE, `unknown flag --${name}`);
                 if (by === "worker") {
                     if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
@@ -1713,14 +1886,9 @@ export const decisionsCommand = {
                         throw new CommandError(EXIT.USAGE, "--by=manager takes --answer, not --confirm, --reject, --q or --reason-file");
                     if (ctx.flags.step === undefined)
                         throw new CommandError(EXIT.USAGE, `--by=manager needs --step (1-${LAST_DECISION_STEP})`);
-                    const hasWords = ctx.flags.words !== undefined;
-                    const hasEvidence = ctx.flags.evidence !== undefined;
-                    if (hasWords && !hasEvidence)
-                        throw new CommandError(EXIT.USAGE, "--words requires --evidence (decision link or key)");
-                    if (hasEvidence && !hasWords)
-                        throw new CommandError(EXIT.USAGE, "--evidence requires --words (the owner's exact words)");
+                    requireWordsWithEvidence(ctx.flags);
                     let carriedOut;
-                    if (hasWords && hasEvidence) {
+                    if (ctx.flags.words !== undefined) {
                         carriedOut = {
                             words: lineFlag("words", ctx.flags.words),
                             evidence: validateEvidence(targetTop, ctx.flags.evidence, true),
@@ -1731,7 +1899,14 @@ export const decisionsCommand = {
                         reason: lineFlag("reason", ctx.flags.reason),
                         top: targetTop,
                         ...(carriedOut === undefined ? {} : { carriedOut }),
+                        shown: shownWorking(ctx.flags),
                     };
+                    const { overturns } = managerFlags.shown;
+                    if (overturns !== "none") {
+                        ctx.emit({ status: statusNow(), refused: [{ overturns }] });
+                        ctx.log(`the choice overturns ${overturns}, so the owner decides`);
+                        return EXIT_OWNER_ONLY;
+                    }
                 }
                 // The full check the fold applies, so a row is written exactly when it counts. An old
                 // file passes.
@@ -1769,8 +1944,21 @@ export const decisionsCommand = {
                         tasks.set(q, task);
                     }
                     if (managerFlags !== null) {
-                        const { reason, carriedOut, top, ...why } = managerFlags;
+                        const { reason, carriedOut, top, shown, ...why } = managerFlags;
                         const readAt = containedReadAt(top, file);
+                        const ruled = shown.ruledOut?.map((r) => r.option) ?? [];
+                        const byStep = why.step <= DECISION_STEP.facts;
+                        if (byStep || ruled.length > 0) {
+                            const [only, ...more] = [...picked];
+                            const it = pause.items.find((i) => i.n === only[0]);
+                            const others = it.options
+                                .map((_option, k) => letterAt(k))
+                                .filter((_letter, k) => it.options[k] !== only[1]);
+                            if (more.length > 0 ||
+                                ruled.some((letter) => !others.includes(letter)) ||
+                                (byStep && others.some((letter) => !ruled.includes(letter))))
+                                throw new CommandError(EXIT.USAGE, `a step 1-${DECISION_STEP.facts} answer and --ruled-out answer one question; --ruled-out={letter}={step} names only its other options, and step 1-${DECISION_STEP.facts} needs all of them (${others.join(", ")})`);
+                        }
                         if (decisionRouted(readIf, file))
                             throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
                         const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
@@ -1840,6 +2028,16 @@ export const decisionsCommand = {
                             ![...picked].some(([q, option]) => whoByQ.get(q)?.point === "workflow:build.sensitive-file" && option === "Fix now")) {
                             throw new CommandError(EXIT.USAGE, "--words and --evidence apply only when answering Fix now on a Sensitive files item");
                         }
+                        const guardFix = [...picked].some(([q, option]) => {
+                            const it = pause.items.find((i) => i.n === q);
+                            return option !== "Stop" && namesGuardFile(it.title, it.text);
+                        });
+                        const guardProblem = guardFix ? mustBlockProblem(top) : null;
+                        if (guardProblem !== null) {
+                            ctx.emit({ status: statusNow(), refused: [{ guard: guardProblem }] });
+                            ctx.log(`the owner decides this guard fix: ${guardProblem}`);
+                            return EXIT_OWNER_ONLY;
+                        }
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
@@ -1852,6 +2050,7 @@ export const decisionsCommand = {
                                     chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                                     reason,
                                     ...why,
+                                    ...shown,
                                     runtime,
                                     verified: true,
                                     assumed: false,
@@ -1872,6 +2071,7 @@ export const decisionsCommand = {
                                 chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                                 reason,
                                 ...why,
+                                ...shown,
                                 runtime,
                                 ...(carriedOut !== undefined && isSensitiveFix
                                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
@@ -1961,7 +2161,7 @@ export const decisionsCommand = {
                 file: "the decision file read",
                 status: "the pause's Status: OPEN | ASSUMED | DECIDED",
                 items: "[{q, title, answer, by, assumed, rejected, deferred, fixTask, words?, evidence?, flag?}], answer null while unanswered, or with a flag when a manager answer stands outside an active managed run bound to the file's FID",
-                approvedSensitive: "verified owner-approved Sensitive-file changes from a PLAN_REVIEW decision file, or null when absent or unauthorized",
+                approvedSensitive: "verified Sensitive-file changes that the owner, or the manager of an active managed run, approved in a PLAN_REVIEW decision file, or null when absent or unauthorized",
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file has a malformed line",
@@ -2001,6 +2201,7 @@ export const decisionsCommand = {
                         bound = inside && managedRunFor(realTop, fid) !== null;
                     }
                 }
+                const strayManager = !bound && items.some((i) => i.n === 1 && i.by === "manager");
                 ctx.emit({
                     file: path.relative(ctx.cwd, file),
                     status: pauseStatus(readIf, file),
@@ -2022,7 +2223,7 @@ export const decisionsCommand = {
                             ...(stray ? { flag: `manager answer outside an active managed run for ${fid}` } : {}),
                         };
                     }),
-                    approvedSensitive,
+                    approvedSensitive: strayManager ? null : approvedSensitive,
                 });
                 return EXIT.OK;
             },
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index ae63a4f82..472e52c5b 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -798,7 +798,8 @@ export function routeProblem(read, rel) {
             return `Q1 is ${q1.decision === null ? "undecided" : `"${q1.decision}"`}, not Accept`;
         const needsOwner = planReviewSensitiveChanges(q1.text) !== null ||
             planUntickedSensitiveChanges(read, rel, header) !== null;
-        if (needsOwner && (q1.by !== "owner" || q1.assumed)) {
+        const managerApproved = q1.by === "manager" && approvedPlanReviewSensitiveChanges(read, rel) !== null;
+        if (needsOwner && !managerApproved && (q1.by !== "owner" || q1.assumed)) {
             return "Q1 requires an unassumed owner Accept for unconfirmed Sensitive-file changes";
         }
     }
@@ -1209,7 +1210,29 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]+(?:\.[/\\]+)*workflows(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])|(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex|agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*bkit)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])/i;
+/**
+ * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
+ * releases, deployment, infrastructure, repository access and branch protection.
+ */
+export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
+    String.raw `\.github[/\\]+(?:\.[/\\]+)*(?:workflows|actions|rulesets)(?=$|[^A-Za-z0-9_-])`,
+    String.raw `(?:^|[^A-Za-z0-9$])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[^A-Za-z0-9_-])`,
+    String.raw `(?:^|[^A-Za-z0-9$])scripts[/\\]+(?:\.[/\\]+)*secrets(?=$|[^A-Za-z0-9_-])`,
+    String.raw `(?:^|[^A-Za-z0-9$])\.(?:claude|cursor|codex|agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*bkit)[/\\]+(?:\.[/\\]+)*bkit-cloud\.md(?=$|[^A-Za-z0-9_-])`,
+    // Releases.
+    String.raw `\.github[/\\]+release(?:-drafter)?\.ya?ml\b`,
+    String.raw `(?:^|[^A-Za-z0-9_-])(?:\.releaserc(?![A-Za-z0-9_-])|release\.config\.[cm]?[jt]s\b|\.goreleaser\.ya?ml\b|\.changeset[/\\]+config\.json\b|\.npmrc(?![A-Za-z0-9_-]))`,
+    // Deployment and infrastructure.
+    String.raw `(?:^|[^A-Za-z0-9$_-])scripts[/\\]+(?:[\w.-]+[/\\]+)*(?:deploy|release|publish)`,
+    String.raw `(?:^|[^A-Za-z0-9_.-])(?:release|deploy|deployment)[/\\]`,
+    String.raw `(?:^|[^A-Za-z0-9_.-])(?:infra|infrastructure|terraform|k8s|helm)[/\\]+[\w.*{-]`,
+    String.raw `[\w*-]\.tf(?:vars)?(?![A-Za-z0-9_])`,
+    String.raw `(?:^|[^A-Za-z0-9_-])(?:vercel\.json|netlify\.toml|wrangler\.(?:toml|jsonc?)|fly\.toml|(?:docker-)?compose(?:\.[\w-]+)?\.ya?ml|Dockerfile)(?![A-Za-z0-9_])`,
+    // Repository access and branch protection.
+    String.raw `(?:^|[^A-Za-z0-9_-])CODEOWNERS(?![A-Za-z0-9_-])`,
+    String.raw `\.github[/\\]+settings\.ya?ml\b`,
+    String.raw `branch-protection[\w-]*\.(?:json|ya?ml|sh|[cm]?[jt]s)\b`,
+].join("|"), "i");
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
 /**
@@ -1632,15 +1655,15 @@ export function planUntickedSensitiveChanges(read, rel, header, statusRel = "")
 }
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
- * review (without listed sensitive-file changes), the loop question and every fix, stop or retry
+ * review (with listed sensitive-file changes, only its `Accept`, and none that names a path in
+ * `OWNER_ONLY_PROTECTED_PATH`), the loop question and every fix, stop or retry
  * on a verify, holistic, tests or challenge pause go to the manager; an `UNPROVEN` `Accept` backed
  * by a live hash-matched `history-equivalent` proof goes to the manager under
- * `workflow:build.test-proof-equivalent`; accepting a gap, a hard blocker, a `PLAN_REVIEW` carrying
- * listed sensitive-file changes, an owner-only pause question, an unknown question and a challenge
- * finding the manager may not accept go to the owner. A `Fix now` on a `Sensitive files` item or a
- * review finding held only by a protected file may be answered by the manager only when
- * `carriedOut` supplies the owner's words and decision link and the item does not name a CI
- * workflow or environment file.
+ * `workflow:build.test-proof-equivalent`; accepting a gap, a hard blocker, an owner-only pause
+ * question, an unknown question and a challenge finding the manager may not accept go to the owner.
+ * A `Fix now` on a `Sensitive files` item or a review finding held only by a protected file goes to
+ * the manager unless the item names a path in `OWNER_ONLY_PROTECTED_PATH`; `carriedOut` (the
+ * owner's words and decision link) never moves such a file to the manager.
  */
 export function whoMayAnswer(read, rel, item, option, carriedOut) {
     const folded = foldDecision(read, rel);
@@ -1659,11 +1682,20 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
     const managerPoint = typeof entry === "string" ? entry : entry?.[from];
     if (managerPoint === undefined)
         return { by: "owner", point: "unclassified" };
-    // Ahead of the carried-out route: no manager words approve a plan review's listed changes.
-    if ((question === "PLAN_REVIEW" || from === "plan") &&
-        (planReviewSensitiveChanges(item.text) !== null ||
-            planUntickedSensitiveChanges(read, rel, folded.header) !== null)) {
-        return { by: "owner", point: "workflow:build.sensitive-file" };
+    // The option's name in an answer that may carry `(assumed)` and a reason.
+    const pick = bareName(option.trim().split(" — ")[0]).replace(/ \(assumed\)$/, "");
+    if (question === "PLAN_REVIEW" || from === "plan") {
+        const listed = [
+            planReviewSensitiveChanges(item.text),
+            planUntickedSensitiveChanges(read, rel, folded.header),
+        ].filter((list) => list !== null);
+        if (listed.length > 0) {
+            const ownerPath = [item.title, item.text, ...listed].some((t) => OWNER_ONLY_PROTECTED_PATH.test(t));
+            return {
+                by: pick === "Accept" && !ownerPath ? "manager" : "owner",
+                point: "workflow:build.sensitive-file",
+            };
+        }
     }
     const task = /^task\s+(\d+)\b/i.exec(item.title.trim());
     const text = plan === "" ? null : read(plan);
@@ -1678,7 +1710,7 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
         OTHER_HARD_BLOCKER.test(item.text) ||
         OTHER_HARD_BLOCKER.test(item.reason);
     const hasCarriedOut = carriedOut !== undefined && carriedOut.words.trim() !== "" && carriedOut.evidence.trim() !== "";
-    const isFixNow = bareName(option.trim()) === "Fix now";
+    const isFixNow = pick === "Fix now";
     const strictlyOwnerPath = OWNER_ONLY_PROTECTED_PATH.test(item.title) || OWNER_ONLY_PROTECTED_PATH.test(item.text);
     if (strictlyOwnerPath && (isFixNow || hasCarriedOut)) {
         return { by: "owner", point: "workflow:build.sensitive-file" };
@@ -1693,7 +1725,7 @@ export function whoMayAnswer(read, rel, item, option, carriedOut) {
         if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge) {
             return { by: "owner", point: HARD_BLOCKER_POINT };
         }
-        if (hasCarriedOut && isFixNow && !strictlyOwnerPath) {
+        if (isFixNow && !strictlyOwnerPath) {
             return { by: "manager", point: "workflow:build.sensitive-file" };
         }
         return { by: "owner", point: "workflow:build.sensitive-file" };
@@ -1768,11 +1800,12 @@ export function hasOwnerPlanReview(read, statusRel, decisionFiles) {
     return false;
 }
 /**
- * Returns the verified owner-approved `Sensitive-file changes` text from a `PLAN_REVIEW` decision
- * file when `Q1` has a folded `Accept` recorded by `owner` (`by === "owner"`, `!assumed`,
- * `!rejected`, `!deferred`) and its question text explicitly lists non-empty `Sensitive-file
- * changes` covering the whole plan list, which it returns. Returns `null` for non-`PLAN_REVIEW` files, `by: worker`, `by: manager`,
- * assumed/rejected/deferred/Stop answers, or generic reviews omitting the list.
+ * Returns the verified approved `Sensitive-file changes` text from a `PLAN_REVIEW` decision file
+ * when `Q1` has a folded `Accept` recorded by `owner` (`!assumed`) or `manager` (`Accept (assumed)`,
+ * and no listed path is in `OWNER_ONLY_PROTECTED_PATH`), neither rejected nor
+ * deferred, and its question text explicitly lists non-empty `Sensitive-file changes` covering the
+ * whole plan list, which it returns. Returns `null` for non-`PLAN_REVIEW` files, `by: worker`,
+ * rejected/deferred/Stop answers, or generic reviews omitting the list.
  */
 export function approvedPlanReviewSensitiveChanges(read, rel, statusRel = "") {
     const text = read(rel);
@@ -1793,15 +1826,12 @@ export function approvedPlanReviewSensitiveChanges(read, rel, statusRel = "") {
         return null;
     const items = decisionItems(strictRead, rel);
     const q1 = items.find((i) => i.n === 1);
-    if (q1 === undefined ||
-        q1.decision === null ||
-        !/^Accept(?:$|[ \t]+—)/.test(q1.decision) ||
-        q1.by !== "owner" ||
-        q1.assumed ||
-        q1.rejected ||
-        q1.deferred) {
+    if (q1 === undefined || q1.decision === null || q1.rejected || q1.deferred)
+        return null;
+    const byManager = q1.by === "manager" && ACCEPTED.test(q1.decision);
+    const byOwner = q1.by === "owner" && !q1.assumed && /^Accept(?:$|[ \t]+—)/.test(q1.decision);
+    if (!byManager && !byOwner)
         return null;
-    }
     const referenced = readReferencedPlanText(read, rel, header, statusRel);
     if (referenced === null || referenced.text === null)
         return null;
@@ -1815,6 +1845,8 @@ export function approvedPlanReviewSensitiveChanges(read, rel, statusRel = "") {
     const planSensitive = extractSensitiveChanges(referenced.text);
     if (planSensitive === "")
         return null;
+    if (byManager && [q1.text, planSensitive].some((t) => OWNER_ONLY_PROTECTED_PATH.test(t)))
+        return null;
     return planReviewSensitiveChanges(q1.text, planSensitive) === planSensitive
         ? planSensitive
         : null;
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index ef4b13efa..192097bd8 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -2,6 +2,7 @@
 // verdict, reasons and the recommended next command, from the run's status rows,
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
+import { mustBlockProblem, namesGuardFile } from "./decisions.js";
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
@@ -273,6 +274,15 @@ function exceptionEntries(lines, fieldLines) {
     }
     return out;
 }
+/** A manager row's pick, runner-up and deciding step, as a suffix of its summary line. */
+function shownWorkingOf(row) {
+    const parts = [
+        ["picked", str(row?.chose)],
+        ["runner-up", str(row?.runnerUp)],
+        ["decided at step", typeof row?.step === "number" ? String(row.step) : undefined],
+    ].flatMap(([label, value]) => (value === undefined ? [] : [`${label} ${value}`]));
+    return parts.length === 0 ? "" : ` — ${parts.join("; ")}`;
+}
 /** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and `debug.sensitive-file` key and deduplicating others. */
 function choiceRowsOf(rows) {
     const byKey = new Map();
@@ -666,11 +676,17 @@ export function buildSummary(input) {
         concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
     // A manager's answer is never the owner's: every verdict built on one reads CONCERNS.
     const managerConcerned = new Set();
-    for (const rel of decided)
+    // Whether the manager approved a change to a guard file, so its must-block cases are compared again.
+    let guardFix = false;
+    for (const rel of decided) {
+        const answers = decisionRows(read, rel, "build").filter((r) => r.type === "decision-answer" && r.by === "manager");
         for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager")) {
             managerConcerned.add(`${rel}\0${i.n}`);
-            concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
+            const row = answers.filter((r) => Number(r.q) === i.n).at(-1);
+            guardFix ||= !/^Stop\b/.test(i.decision ?? "") && namesGuardFile(i.title, i.text);
+            concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}${shownWorkingOf(row)}`);
         }
+    }
     for (const r of choiceRowsOf(ownChoices)) {
         if (r.by !== "manager")
             continue;
@@ -678,19 +694,29 @@ export function buildSummary(input) {
         const key = `${file}\0${String(r.q ?? "")}`;
         if (file !== "" && managerConcerned.has(key))
             continue;
+        let item;
         if (file !== "" && typeof r.q === "number" && read(file) !== null) {
-            const foldedItem = decisionItems(read, file).find((d) => d.n === r.q);
-            if (foldedItem !== undefined && foldedItem.by !== "manager")
+            item = decisionItems(read, file).find((d) => d.n === r.q);
+            if (item !== undefined && item.by !== "manager")
                 continue;
         }
+        guardFix ||=
+            !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") &&
+                namesGuardFile(r.question, r.chose, r.reason, r.artifact, item?.title, item?.text);
         if (r.point === "build.sensitive-file" ||
             r.point === "debug.sensitive-file" ||
             str(r.words) !== undefined ||
             str(r.evidence) !== undefined) {
             const ev = str(r.evidence) === undefined ? "" : ` (${str(r.evidence)})`;
-            concerns.push(`Protected edit approved by the manager, not the owner: ${String(r.question ?? "")}${ev}`);
+            concerns.push(`Protected edit approved by the manager, not the owner: ${String(r.question ?? "")}${ev}${shownWorkingOf(r)}`);
         }
     }
+    // The fix is often written after the answer, so the cases are compared again here.
+    if (guardFix) {
+        const problem = mustBlockProblem(input.root ?? process.cwd());
+        if (problem !== null)
+            fails.push(`Manager-approved guard fix: ${problem}`);
+    }
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
     const suppressedPlan = workflow === "ship" || workflow === "build"
         ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 98b1ac661..b56ab415c 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -519,3 +519,4 @@
 {"schema":3,"ts":1798584159623,"firstTs":1798584159623,"updates":1,"kind":"failure","key":"claude-deny-git-push-plus-matches-later-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320","https://github.com/cbartens/bkit/issues/1399",".claude/settings.json"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"The Claude deny pattern `Bash(git push * +*)` also refuses commands that push nothing with force, because it matches any ` +` after `git push` in the same command text.","description":"In managed run #1147 a cloud worker's plain push was denied because the same shell call later ran `date -u +%FT%TZ`. A read-only text search whose pattern held the words was refused as well. A deny rule has no retry, so the build stopped for 41 minutes and asked the owner (Q15). Checked with a harmless copy of the pattern on `ls`: same refusal text.","remediation":"Decide whether the pattern can go, because the guard hook already denies a `+ref` force push by reading the parsed command. If it stays, narrow it. Done when: a plain push followed by `date +%F` in one call runs, and `git push origin +dev` is still denied on Claude."}
 {"schema":3,"ts":1798584159624,"firstTs":1798584159624,"updates":1,"kind":"failure","key":"decisions-route-rerun-in-cloud-records-manager-answer-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1318",".bkit/core/engine/commands/workflow/decisions.ts","https://github.com/cbartens/bkit/issues/1293"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"In a cloud build of a managed run, `bkit decisions route --rerun` records the manager's answer as the owner's, because the clone holds no `active` file.","description":"`answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts` writes `by: manager` only when `managedRunFor` finds the run's `active` file in the outbox under the Git folder. That file exists only on the manager's computer. In the cloud build of #1318 the manager directed the rerun of a red gate, and the `decision-answer` row of `build-decision-1-2.md` holds `by: owner`. The answer text says \"the owner resumed the run\" in every case, also with `by: manager`.","remediation":"Give a cloud worker a way to state that its run is managed, such as `--by=manager` on `route --rerun`, and let the answer text name who answered. Done when: a rerun directed by the manager in a clone without an `active` file writes `by: manager`, and its text does not name the owner."}
 {"schema":3,"ts":1798584071142,"firstTs":1798584071142,"updates":1,"kind":"failure","key":"ledgers-triage-tests-carried-over-out-of-goal-challenge-row","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":["1318-protect-github-token",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/jsonl.md","1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"`bkit ledgers triage` marks an out-of-goal challenge deferral `unjustified` when another feature's build challenge wrote it","description":".bkit/jsonl.md § Deferral Reason says the four tests never apply to an `out-of-goal` row from `build-challenge`. The exemption at .bkit/core/engine/commands/workflow/ledgers.ts:3107-3111 holds only when the row's key starts with the feature or issue being triaged. When the issue filed for such a finding is built, triage for that later feature tests the row and appends an `unjustified` verdict, which every later row must carry. Seen on 2026-12-30 in the deferred sweep of 1318-protect-github-token, on the row that 1041-host-neutral-install's challenge wrote. Effect: the unjustified rate counts one deferral too many.","remediation":"Exempt every `out-of-goal` row whose key holds `-challenge-out-of-goal-`, whichever feature wrote it, with a test that triages feature B over a row from feature A.","source":".bkit/core/engine/commands/workflow/ledgers.ts:3107"}
+{"schema":3,"ts":1798591307323,"firstTs":1798591307323,"updates":1,"kind":"failure","key":"resume-filter-drops-manager-unproven-accept-verified","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1376",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/open-decision.ts"],"category":"agentic","severity":"MEDIUM","status":"OPEN","summary":"Suspected: the resume filter may drop a manager's verified UNPROVEN Accept, because it passes the whole answer text to whoMayAnswer","description":"Found by reading the code, not reproduced. workflows.ts passes optionAnswer(row.answer) to whoMayAnswer, which for a verified row is 'Accept (verified) — {reason}'. The UNPROVEN branch compares option.trim() with 'Accept'.","rootCause":"whoMayAnswer expects an option name in the UNPROVEN branch, and the resume filter passes the answer with its suffix and reason.","remediation":"Use the option name (the parsed pick in whoMayAnswer) in the UNPROVEN branch, with a resume test."}
diff --git a/scripts/gate/bkit-text-ceiling.mjs b/scripts/gate/bkit-text-ceiling.mjs
index b4ac31b3a..faeb9b18e 100644
--- a/scripts/gate/bkit-text-ceiling.mjs
+++ b/scripts/gate/bkit-text-ceiling.mjs
@@ -12,7 +12,10 @@
  *           show the owner, and the command to run after the owner's yes in chat, which adds
  *           --approved <source>=<new ceiling>,... ; refuses when those are not the current totals.
  *           Refuses when no total is above its ceiling, and names each other worktree of the repo
- *           whose total on disk is above its own record, with a cd command
+ *           whose total on disk is above its own record, with a cd command.
+ *           --manager-issue <N> marks a raise the manager approves for issue N's in-scope wording:
+ *           the words added are counted per issue in the record's managerRaises, and a raise that
+ *           would take that count past 250 is refused
  * Counted text: check counts the *.md files on disk. Inside a git work tree, lower and update count
  *   them as staged in the index, name each file whose unstaged changes they leave out and each
  *   counted file whose staged change is not yet in HEAD, and refuse before any count while a
@@ -31,6 +34,8 @@
  *   merge --squash, checkout -m, any of these while a rebase is paused unless it replays REBASE_HEAD,
  *   anything unknown):
  *   min(ours, ours + theirs - base) words.
+ *   managerRaises: a merge or rebase adds up what both sides added to each issue (ours + theirs -
+ *   base); every other conflict takes min(ours, ours + theirs - base).
  *   A total at most that becomes the ceiling, with the reason of the higher side in a merge or
  *   rebase (ours on a tie) and of ours otherwise; above it, lower refuses. lower never runs git add.
  * Options: --root <dir> (default: repo root), --record <file> (default: scripts/gate/bkit-text-ceiling.json).
@@ -64,6 +69,8 @@ const UPDATE = 'pnpm bkit:text:ceiling update --reason "<why>"';
 const RAISE =
   "Only the owner approves a raise. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason";
 const RECORD_REL = "scripts/gate/bkit-text-ceiling.json";
+/** The most words the manager may add to the ceilings for one issue. */
+const MANAGER_CAP = 250;
 
 class CeilingError extends Error {}
 
@@ -282,10 +289,11 @@ function settleConflict(root, recordPath, ctx) {
     const valid =
       rec !== null &&
       typeof rec === "object" &&
-      Object.keys(SOURCES).every((n) => rec[n] === undefined || validCeiling(rec[n]?.ceiling));
+      Object.keys(SOURCES).every((n) => rec[n] === undefined || validCeiling(rec[n]?.ceiling)) &&
+      validRaises(rec.managerRaises);
     if (!valid) {
       throw new CeilingError(
-        `lower refused: the ${side} side of ${shown} is missing or holds a ceiling that is not a whole number; the record is unchanged.`,
+        `lower refused: the ${side} side of ${shown} is missing or holds a ceiling or a managerRaises count that is not a whole number; the record is unchanged.`,
       );
     }
     sides[side] = rec;
@@ -325,19 +333,35 @@ function settleConflict(root, recordPath, ctx) {
       : "this conflict is not a merge or a rebase bringing in its own commit, and only a merge or a rebase carries a raise from the other side";
     throw new CeilingError(`lower refused: ${what}; the record is unchanged.\n${over.join("\n")}`);
   }
-  writeRecord(recordPath, rec);
+  const raises = {};
+  for (const issue of Object.keys({ ...ours.managerRaises, ...theirs.managerRaises })) {
+    const [b, o, t] = [base, ours, theirs].map((r) => r.managerRaises?.[issue] ?? 0);
+    const count = merge ? o + t - b : Math.min(o, o + t - b);
+    if (count > 0) raises[issue] = count;
+  }
+  writeRecord(recordPath, withRaises(rec, raises));
   return { shown, merge };
 }
 
+/** True for an absent managerRaises, or one whole number per issue. */
+const validRaises = (raises) =>
+  raises === undefined ||
+  (raises !== null && typeof raises === "object" && Object.values(raises).every(validCeiling));
+
+/** `rec` with `raises` as its managerRaises; without the key when no issue has a count. */
+const withRaises = (rec, raises) =>
+  Object.keys(raises ?? {}).length > 0 ? { ...rec, managerRaises: raises } : rec;
+
 function writeRecord(recordPath, rec) {
   const ordered = {};
   const known = Object.keys(SOURCES).filter((n) => rec[n]);
   const other = Object.keys(rec)
-    .filter((n) => !(n in SOURCES))
+    .filter((n) => !(n in SOURCES) && n !== "managerRaises")
     .sort();
   for (const k of [...known, ...other]) {
     ordered[k] = { ceiling: rec[k].ceiling, reason: rec[k].reason };
   }
+  if (rec.managerRaises) ordered.managerRaises = rec.managerRaises;
   fs.mkdirSync(path.dirname(recordPath), { recursive: true });
   fs.writeFileSync(recordPath, `${JSON.stringify(ordered, null, 2)}\n`);
 }
@@ -436,7 +460,7 @@ function next(ctx, reasonFor) {
       reason: old && old.ceiling === total ? old.reason : (reasonFor ?? old?.reason ?? ""),
     };
   }
-  return rec;
+  return withRaises(rec, ctx.record?.managerRaises);
 }
 
 /** `s` quoted for a POSIX shell. */
@@ -501,9 +525,10 @@ function nothingToRaise(root, ctx, why) {
  * The write path of `update`. Refuses when no total is above its ceiling, and names any other
  * worktree of the repo where one is. Refuses with the counts and the command to run next unless
  * `approved` names every changed source's new ceiling. Returns one aligned line per source with its
- * old ceiling, the signed change and the new ceiling.
+ * old ceiling, the signed change and the new ceiling. With `managerIssue`, the words added also go
+ * to that issue's managerRaises count, which may not pass MANAGER_CAP.
  */
-export function updateCeilings({ root, record, reason, approved }) {
+export function updateCeilings({ root, record, reason, approved, managerIssue }) {
   const recordPath = path.resolve(record ?? path.join(root, RECORD_REL));
   const ctx = load(path.resolve(root), recordPath, { staged: "update" });
   noteStaged(ctx);
@@ -519,7 +544,33 @@ export function updateCeilings({ root, record, reason, approved }) {
   if (rising.length === 0) {
     throw new CeilingError(nothingToRaise(path.resolve(root), ctx, why));
   }
+  if (managerIssue !== undefined && !/^[1-9][0-9]*$/.test(managerIssue)) {
+    throw new CeilingError(
+      `update refused: --manager-issue takes the issue number, not "${managerIssue}".`,
+    );
+  }
   const proposed = next(ctx, why);
+  let counted = "";
+  if (managerIssue !== undefined) {
+    const raises = ctx.record?.managerRaises;
+    if (!validRaises(raises)) {
+      throw new CeilingError(
+        "update refused: the record's managerRaises holds a count that is not a whole number; the record is unchanged.",
+      );
+    }
+    const before = raises?.[managerIssue] ?? 0;
+    const added = rising.reduce(
+      (sum, n) => sum + ctx.state[n].total - (ctx.record?.[n]?.ceiling ?? 0),
+      0,
+    );
+    counted = `Manager words for issue ${managerIssue}: ${before} + ${added} = ${before + added} of ${MANAGER_CAP}`;
+    if (before + added > MANAGER_CAP) {
+      throw new CeilingError(
+        `update refused: the manager may add at most ${MANAGER_CAP} words per issue. ${counted}. The record is unchanged. Shorten the text, or ask the owner and run without --manager-issue.`,
+      );
+    }
+    proposed.managerRaises = { ...raises, [managerIssue]: before + added };
+  }
   const rows = Object.keys(SOURCES).map((n) => {
     const old = ctx.record?.[n]?.ceiling;
     const now = proposed[n].ceiling;
@@ -547,14 +598,15 @@ export function updateCeilings({ root, record, reason, approved }) {
     const cause = approved
       ? `the counts differ from the approved ones: approved ${approved}, now ${counts}`
       : "the owner approves the counts first";
+    const issueFlag = managerIssue === undefined ? "" : ` --manager-issue ${managerIssue}`;
     throw new CeilingError(
-      `update refused: ${cause}. The record is unchanged.\n${shown}\n` +
-        "Show the owner these counts and ask for approval. In an active managed run, the manager may approve the counts when all the added wording carries out an owner decision, and --reason names that decision. After approval (the owner's yes in chat, or the manager's), run:\n" +
-        `  pnpm bkit:text:ceiling update --reason ${shellQuote(why)} --approved ${counts}`,
+      `update refused: ${cause}. The record is unchanged.\n${shown}\n${counted === "" ? "" : `${counted}\n`}` +
+        `Show the owner these counts and ask for approval. In an active managed run, the manager may approve the counts for in-scope wording, up to ${MANAGER_CAP} words per issue, with --manager-issue <N>; a raise whose added wording all carries out an owner decision has no cap, passes no --manager-issue, and --reason names that decision. After approval (the owner's yes in chat, or the manager's), run:\n` +
+        `  pnpm bkit:text:ceiling update --reason ${shellQuote(why)}${issueFlag} --approved ${counts}`,
     );
   }
   writeRecord(recordPath, proposed);
-  return shown;
+  return counted === "" ? shown : `${shown}\n${counted}`;
 }
 
 function main(argv) {
@@ -618,11 +670,12 @@ function main(argv) {
       record: recordPath,
       reason: opt("reason"),
       approved: opt("approved"),
+      managerIssue: opt("manager-issue"),
     });
     console.log(`[bkit:text:ceiling] ceilings updated to the current totals\n${shown}`);
   } else {
     console.error(
-      "Usage: bkit-text-ceiling.mjs check|lower|update [--worktree] [--reason <why>] [--approved <counts>] [--root <dir>] [--record <file>]",
+      "Usage: bkit-text-ceiling.mjs check|lower|update [--worktree] [--reason <why>] [--approved <counts>] [--manager-issue <N>] [--root <dir>] [--record <file>]",
     );
     process.exit(1);
   }
