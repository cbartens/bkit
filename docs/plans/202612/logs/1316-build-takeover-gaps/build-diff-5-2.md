diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 3b55b1b4b..f47b6a142 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -559,6 +559,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index b452142bb..9ec5db53a 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -558,6 +558,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 793e76b04..effc834a4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -664,7 +664,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A resume keeps the same `{RUN}`. A run after `DONE` / `FAILED` takes the next `{RUN}`.
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
-- `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
+- `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record. While the plan is what the last `build-plan-convert` commit holds and no step after Step 4 has run since, a build input keeps the earlier input's plan section, or none when that input held none, and prints `converted: true`, so the converted plan is still checked against the text the conversion read; with a comment newer than the plan it prints no `converted` key, so the plan is converted again.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 1b8879143..c708c8752 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -6015,4 +6015,19 @@ describe("accepted conditions at Plan Convert", () => {
     for (const line of commandLines(section(build, /Decision Pause/), "tests plan-check"))
       expect(line).not.toContain("--input=");
   });
+
+  it("Step 4 compares an earlier conversion with its input on a resume", () => {
+    const build = workflow("build");
+    const step2 = section(build, /Step 2 — Worktree Setup/);
+    const input = step2.indexOf("workflows input");
+    expect(input, "Step 2 builds no input").toBeGreaterThan(-1);
+    // A later session holds `CONVERTED` only from what `workflows input` prints.
+    expect(
+      step2
+        .slice(input)
+        .split("\n")
+        .filter((line) => line.includes("`converted`"))
+        .filter((line) => line.includes("`CONVERTED`")),
+    ).toHaveLength(1);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
index 0d6e0ae68..b33b13539 100644
--- a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
@@ -211,9 +211,10 @@ it("same-attempt holistic gate rerun accepts both rows and updates the gate arti
 
 const PLAN = "docs/plans/202611/1-gate-rerun-plan.md";
 const GROUP_STEP = "build-group-gate-1";
-type FailingCase = { file: string; name: string };
+/** One failing case of the report; `{root}` in its path stands for the checkout. */
+type FailingCase = { file?: string; classname?: string; name: string };
 /** The test group 2's open task names; the gate reports it as `{file} > {name}`. */
-const LATER: FailingCase = { file: "src/gate.test.ts", name: "later suite > gate assertion" };
+const LATER = { file: "src/gate.test.ts", name: "later suite > gate assertion" };
 
 const planTask = (n: number, file: string, name: string, box = " ") =>
   [
@@ -233,7 +234,11 @@ const planGroup = (n: number, ...tasks: string[]) =>
   ].join("\n");
 
 /** A build whose group 1 verify is recorded and whose group gate is red on `failing`. */
-function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS" }) {
+function redGroupGate(
+  failing: FailingCase[],
+  verify: object = { verdict: "PASS" },
+  { planned = LATER.file, tracked = [] as string[] } = {},
+) {
   const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-group-gate-")));
   dirs.push(cwd);
   const env = {
@@ -252,7 +257,10 @@ function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS"
   git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
   fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
   fs.mkdirSync(path.join(cwd, "tmp"), { recursive: true });
-  fs.writeFileSync(path.join(cwd, "tmp/failing.json"), JSON.stringify(failing));
+  fs.writeFileSync(
+    path.join(cwd, "tmp/failing.json"),
+    JSON.stringify(failing).replaceAll("{root}", cwd),
+  );
   fs.writeFileSync(
     path.join(cwd, "package.json"),
     JSON.stringify({ scripts: { [GATE]: "exit 23", "bkit:gate:changed": 'node gate.mjs "$@"' } }),
@@ -264,7 +272,8 @@ function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS"
       'import path from "node:path";',
       'const failing = JSON.parse(fs.readFileSync("tmp/failing.json", "utf-8"));',
       'const xml = (s) => s.replaceAll(">", "&gt;");',
-      'const cases = failing.map((c) => `<testcase name="${xml(c.name)}" file="${c.file}"><failure message="red"/></testcase>`);',
+      'const where = (c) => c.file === undefined ? `classname="${c.classname}"` : `file="${c.file}"`;',
+      'const cases = failing.map((c) => `<testcase name="${xml(c.name)}" ${where(c)}><failure message="red"/></testcase>`);',
       'if (cases.length === 0) cases.push(\'<testcase name="passes" file="src/ok.test.ts"/>\');',
       'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="${cases.length}" failures="${failing.length}">${cases.join("")}</testsuite>`);',
       "process.exit(1);",
@@ -272,7 +281,11 @@ function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS"
   );
   fs.writeFileSync(path.join(cwd, ".gitignore"), "docs/plans/\ntmp/\n");
   fs.writeFileSync(path.join(cwd, "feature.ts"), "export const version = 1;\n");
-  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts");
+  for (const file of tracked) {
+    fs.mkdirSync(path.join(cwd, path.dirname(file)), { recursive: true });
+    fs.writeFileSync(path.join(cwd, file), "// a test file\n");
+  }
+  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts", ...tracked);
   git("-c", "commit.gpgsign=false", "commit", "-qm", "declare consumer gates");
   fs.writeFileSync(
     path.join(cwd, PLAN),
@@ -281,7 +294,7 @@ function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS"
       planGroup(1, planTask(1, "src/own.test.ts", "own case")),
       planGroup(
         2,
-        planTask(2, LATER.file, "gate assertion"),
+        planTask(2, planned, "gate assertion"),
         planTask(3, "src/done.test.ts", "done case", "x"),
       ),
     ].join("\n\n") + "\n",
@@ -443,3 +456,42 @@ it("a bare planned name that fits two failing tests starts a fix round", () => {
   });
   expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" });
 });
+
+/** The gate's route when the later group plans `planned` and the report names the case by `where`. */
+function routeFor(planned: string, where: Partial<FailingCase>, tracked: string[] = [planned]) {
+  const red = redGroupGate([{ ...where, name: LATER.name }], undefined, { planned, tracked });
+  expect(red.gateRow()).toMatchObject({
+    verdict: "FAIL",
+    failedTests: [expect.stringContaining(` > ${LATER.name}`)],
+  });
+  return red.next().next;
+}
+
+it("a gate red only on a later group's test goes on for each runner's file form", () => {
+  // `node --test` writes an absolute path.
+  const node = "scripts/gate/a.test.mjs";
+  expect(routeFor(node, { file: `{root}/${node}` }), "absolute path").toBe("continue");
+  // bats writes the file's base name as the class name.
+  expect(routeFor("scripts/ci/b.bats", { classname: "b.bats" }), "bats base name").toBe("continue");
+  // A workspace package's runner writes the path from its own folder.
+  expect(
+    routeFor("packages/api/src/a.test.ts", { file: "src/a.test.ts" }),
+    "package-relative path",
+  ).toBe("continue");
+});
+
+it("a report path that fits two tracked files starts a fix round", () => {
+  const bats = "scripts/ci/b.bats";
+  const report = { classname: "b.bats" };
+  expect(routeFor(bats, report)).toBe("continue");
+  expect(routeFor(bats, report, [bats, "scripts/other/b.bats"])).toBe("fix");
+
+  // An absolute path outside the checkout names no tracked file.
+  expect(routeFor(bats, { file: `{root}-other/${bats}` }), "outside the checkout").toBe("fix");
+
+  // A reported path that is itself a tracked file counts only as that file.
+  const own = "src/a.test.ts";
+  const nested = `packages/api/${own}`;
+  expect(routeFor(own, { file: own }, [own, nested]), "planned by its own path").toBe("continue");
+  expect(routeFor(nested, { file: own }, [own, nested]), "planned by a longer path").toBe("fix");
+});
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index 60fe4db61..e3f7cf26c 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -18,7 +18,7 @@ import { stepBase } from "./step-base.js";
 import { WORKFLOW_STEPS } from "./step-table.js";
 import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { sameTestName } from "./test-identity.js";
+import { safeRelative, sameTestName } from "./test-identity.js";
 
 export {
   LOOPS,
@@ -38,7 +38,12 @@ const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
  * and an unticked task of a group after `group` names each one in TEST FIRST. One planned test
  * covers at most one failing test: a name that fits several covers none.
  */
-function redOnLaterTestsOnly(gate: StatusRow, statusPath: string, group: number): boolean {
+function redOnLaterTestsOnly(
+  gate: StatusRow,
+  statusPath: string,
+  group: number,
+  root: string,
+): boolean {
   const { failedTests } = gate;
   if (!Array.isArray(failedTests) || failedTests.length === 0) return false;
   if (gate.failedTestsTruncated === true) return false;
@@ -47,10 +52,24 @@ function redOnLaterTestsOnly(gate: StatusRow, statusPath: string, group: number)
   const later = parsePlanBlocks(plan.text)
     .tasks.filter((t) => !t.done && t.group > group)
     .flatMap((t) => t.testFirst?.tests ?? []);
+  const listed = runGit(root, ["ls-files", "-z"]);
+  const tracked = listed.ok ? listed.stdout.split("\0").filter(Boolean) : [];
+  const real = (file: string) => (fs.existsSync(file) ? fs.realpathSync(file) : file);
+  // The tracked file a reported path names: itself, else the only one ending in it.
+  const trackedAs = (file: string) => {
+    const absolute = path.isAbsolute(file);
+    const rel = safeRelative(absolute ? path.relative(real(root), real(file)) : file);
+    if (rel === null) return null;
+    if (tracked.includes(rel)) return rel;
+    if (absolute) return null;
+    const hits = tracked.filter((t) => t.endsWith(`/${rel}`));
+    return hits.length === 1 ? hits[0]! : null;
+  };
   const fits = (planned: (typeof later)[number], label: unknown) => {
     const [file, ...name] = String(label).split(" > ");
+    const test = path.posix.normalize(planned.test);
     return (
-      path.posix.normalize(planned.test) === path.posix.normalize(file!) &&
+      (test === path.posix.normalize(file!) || test === trackedAs(file!)) &&
       sameTestName(planned.name, name.join(" > "))
     );
   };
@@ -277,7 +296,7 @@ export const loopsCommand: CommandSpec = {
           name === "verify" &&
           gate?.verdict === "FAIL" &&
           checkClean &&
-          redOnLaterTestsOnly(gate, file, group!)
+          redOnLaterTestsOnly(gate, file, group!, root)
         )
           next = "continue";
         else if (gateRerun && gateVerdict === "PASS") next = "continue";
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3dd40d2e3..334b3f884 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -13,6 +13,7 @@ import { tipsText } from "../tips";
 import { newRecord, writeRecord } from "./ledgers";
 import { EXIT_LOCK_BUSY } from "./locks";
 import { chatFingerprint } from "./run-facts";
+import { stepsCommand } from "./steps";
 import { sessionPublication } from "./tracker";
 import { artifactLinks } from "./workflows";
 import {
@@ -5062,6 +5063,192 @@ describe("bkit workflows input", () => {
     });
   });
 
+  it("workflows input keeps the text a conversion read", async () => {
+    const plan = `docs/plans/${M}/${FID}-plan.md`;
+    const ORIGINAL =
+      "# Plan\n\n## Success Criteria\n\n- Exports keep their header row.\n- Empty exports say so.\n";
+    const CONVERTED =
+      "# Plan\n\n## Success Criteria\n\n- Exports keep their header row.\n\n### TASK GROUP 1: export\n";
+    const at = "2026-10-01T06:00:00Z";
+    const rel = (n: number) => `${REL}/build-input-${n}.md`;
+    const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf-8");
+    /** The input with the plan's own date cut from its heading. */
+    const undated = (text: string) => text.replace(/^(## Plan — \S+) — .*$/m, "$1");
+
+    /** A build run whose plan was converted, with the rows its Steps 1 to 4 leave. */
+    async function converted() {
+      const cwd = withIssue();
+      git(cwd, "checkout", "-qb", `feat/${FID}`);
+      write(cwd, plan, ORIGINAL);
+      commitAt(cwd, plan, at);
+      const started = await run(cwd, wf("start", "build"));
+      expect(started.code, started.err).toBe(0);
+      const step = async (verb: "done" | "finish", name: string, ...extra: string[]) => {
+        const err: string[] = [];
+        const code = await runCommand(
+          [
+            "steps",
+            verb,
+            "--workflow=build",
+            `--step=${name}`,
+            `--file=${statusOf(cwd)}`,
+            ...extra,
+          ],
+          [stepsCommand],
+          { classicVerbs: new Set(), cwd, io: { stdout: () => {}, stderr: (t) => err.push(t) } },
+        );
+        expect(code, err.join("")).toBe(0);
+      };
+      const build = async (n: number) => {
+        const r = await run(cwd, [
+          "workflows",
+          "input",
+          "--workflow=build",
+          `--fid=${FID}`,
+          `--month=${M}`,
+          `--run=${n}`,
+          `--file=${statusOf(cwd)}`,
+          "--prompt-file=s/prompt.md",
+          ...ISSUE,
+          `--plan=${plan}`,
+        ]);
+        expect(r.code, r.err).toBe(0);
+        return { json: r.json as { converted?: boolean }, text: read(cwd, rel(n)) };
+      };
+      const setup = async (n: number) => {
+        await step("done", "build-start-workflow", "--commit=none");
+        await step(
+          "finish",
+          "build-worktree-setup",
+          `--required-derived-artifact=${rel(n)}`,
+          "--message=chore: worktree-setup",
+        );
+      };
+      const first = await build(1);
+      await setup(1);
+      await step("finish", "build-branch-sync", "--message=chore: branch-sync");
+      write(cwd, plan, CONVERTED);
+      await step(
+        "finish",
+        "build-plan-convert",
+        "--attempt-of=build-plan-convert:next",
+        `--artifact=${plan}`,
+        "--message=chore: plan-convert attempt 1",
+      );
+      expect(git(cwd, "status", "--porcelain", "--", plan)).toBe("");
+      return { cwd, step, build, setup, first, token: started.json.lock.token as string };
+    }
+
+    // A resume of the same run reads what the conversion read; the rest is today's.
+    const { cwd, step, build, setup, first, token } = await converted();
+    write(cwd, "s/prompt.md", "/bkit-build #12\n\nagain\n");
+    const prompt = (text: string) =>
+      text.replace("/bkit-design #12\n\nplease", "/bkit-build #12\n\nagain");
+    const resumed = await build(1);
+    expect(undated(resumed.text)).toBe(undated(prompt(first.text)));
+    expect(resumed.json).toMatchObject({ converted: true });
+    expect(first.json).not.toHaveProperty("converted");
+
+    // The rows a resume's own Step 2 leaves do not end that.
+    await setup(1);
+    const twice = await build(1);
+    expect(undated(twice.text)).toBe(undated(prompt(first.text)));
+    expect(twice.json).toMatchObject({ converted: true });
+
+    // A new run reads it from the folder the last run's files moved into.
+    // Rows sort by the text of `at`, which the engine writes to the second.
+    const ended = new Date().toISOString().replace(/\.\d+Z$/, "Z");
+    fs.appendFileSync(
+      statusOf(cwd),
+      jsonl([{ type: "workflow-failed", workflow: "build", at: ended }]),
+    );
+    const next = await run(cwd, wf("start", "build", "--lock-held", `--token=${token}`));
+    expect(next.json, next.err).toMatchObject({ resumed: false, run: 2 });
+    expect(fs.existsSync(path.join(cwd, REL, "build-run-1", "build-input-1.md"))).toBe(true);
+    const newRun = await build(2);
+    expect(undated(newRun.text)).toBe(undated(prompt(first.text)));
+    expect(newRun.json).toMatchObject({ converted: true });
+
+    // Once a step after Step 4 has run, the input is today's again.
+    await step("done", "build-plan-current", "--commit=none");
+    const later = await build(2);
+    expect(later.text).toContain(CONVERTED.trimEnd());
+    expect(later.text).not.toContain("Empty exports say so.");
+    expect(later.json).not.toHaveProperty("converted");
+
+    // A plan that a person changed after the conversion is their plan, committed or not.
+    const theirs = `${CONVERTED}\n- Exports name their columns.\n`;
+    for (const keep of [() => {}, (cwd: string) => commitAt(cwd, plan, "2026-10-03T00:00:00Z")]) {
+      const changed = await converted();
+      write(changed.cwd, plan, theirs);
+      keep(changed.cwd);
+      const after = await changed.build(1);
+      expect(after.text).toContain(theirs.trimEnd());
+      expect(after.text).not.toContain("Empty exports say so.");
+      expect(after.json).not.toHaveProperty("converted");
+    }
+  });
+
+  /**
+   * A build whose input was written from `original` (no plan file when null), then
+   * whose converted plan and `build-plan-convert` row were committed at `convertedAt`.
+   */
+  async function rebuiltAfterConvert(original: string | null, convertedAt: string) {
+    const cwd = withIssue();
+    const plan = `docs/plans/${M}/${FID}-plan.md`;
+    if (original !== null) {
+      write(cwd, plan, original);
+      commitAt(cwd, plan, "2026-09-30T00:00:00Z");
+    }
+    const build = input("build", ...ISSUE, `--plan=${plan}`);
+    await run(cwd, build);
+    const row = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-convert",
+      status: "DONE",
+      at: convertedAt,
+      parentSha: git(cwd, "rev-parse", "HEAD").trim(),
+      artifacts: [plan],
+    };
+    write(cwd, plan, "# Plan\n\n### TASK GROUP 1: converted\n");
+    write(cwd, `${REL}/status.jsonl`, jsonl([row]));
+    git(cwd, "add", "--", `${REL}/status.jsonl`, plan);
+    spawnSync("git", ["commit", "-qm", "chore: plan-convert"], {
+      cwd,
+      env: { ...process.env, GIT_AUTHOR_DATE: convertedAt, GIT_COMMITTER_DATE: convertedAt },
+    });
+    const r = await run(cwd, build);
+    return {
+      json: r.json,
+      text: fs.readFileSync(path.join(cwd, REL, "build-input-2.md"), "utf-8"),
+    };
+  }
+
+  it("a comment newer than the converted plan keeps the earlier plan text and prints no converted key", async () => {
+    // The "later" comment is posted after this conversion.
+    const r = await rebuiltAfterConvert("# Plan\n\n- Kept line.\n", "2026-10-01T06:00:00Z");
+    expect(r.json).toMatchObject({ newerThanPlan: 1 });
+    expect(r.json).not.toHaveProperty("converted");
+    expect(r.text).toContain("- Kept line.");
+    expect(r.text).not.toContain("TASK GROUP 1");
+  });
+
+  it("the kept plan section holds the plan's own Design and Audit Report headings", async () => {
+    const original =
+      "# Plan\n\n## Design — exports\n\n- Below design.\n\n## Audit Report — exports\n\n- Below audit.";
+    const r = await rebuiltAfterConvert(`${original}\n`, "2026-10-03T00:00:00Z");
+    expect(r.json).toMatchObject({ converted: true });
+    expect(r.text).toContain(original);
+  });
+
+  it("a plan converted from the issue alone leaves the input without a plan section", async () => {
+    const r = await rebuiltAfterConvert(null, "2026-10-03T00:00:00Z");
+    expect(r.json).toMatchObject({ converted: true });
+    expect(r.text).not.toContain("## Plan — ");
+    expect(r.text).not.toContain("TASK GROUP 1");
+  });
+
   it("a missing prompt file exits 13", async () => {
     const cwd = repo();
     expect((await run(cwd, input("design"))).code).toBe(13);
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c9f283cc2..05e6a1588 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -172,6 +172,7 @@ import {
   hasOwnerPlanReview,
   openDecision,
   optionAnswer,
+  rowCommit,
   whoMayAnswer,
 } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
@@ -187,6 +188,7 @@ import {
   readStatusRowsAt,
   str,
 } from "./status.js";
+import { WORKFLOW_STEPS } from "./step-table.js";
 import {
   COMMENT_FILE_OUTPUT,
   POST_FLAG,
@@ -3739,6 +3741,53 @@ function newerThanPlan(cwd: string, plan: string | undefined, parts: IssuePart[]
   }).length;
 }
 
+/** Build steps that run once the plan is converted and checked (Step 5 on). */
+const AFTER_PLAN_CONVERT = new Set(
+  WORKFLOW_STEPS.build.filter((s) => s.number > 4).map((s) => s.step),
+);
+
+/**
+ * The plan section of the earlier build input (empty when it holds none), while the plan on
+ * disk is byte for byte what the last conversion committed and no step after Step 4 has run
+ * since; else null.
+ */
+function inputBeforeConvert(
+  cwd: string,
+  status: string,
+  plan: string,
+  run: number,
+): [string, string][] | null {
+  if (!fs.existsSync(status)) return null;
+  const rows = readStatusRows(status).filter(
+    (r) => r.type === "step-done" && r.workflow === "build",
+  );
+  const converts = (r: StatusRow) =>
+    r.step === "build-plan-convert" &&
+    r.status === "DONE" &&
+    Array.isArray(r.artifacts) &&
+    r.artifacts.includes(plan);
+  const at = rows.map(converts).lastIndexOf(true);
+  const row = rows[at];
+  if (typeof row?.parentSha !== "string") return null;
+  if (rows.slice(at + 1).some((r) => AFTER_PLAN_CONVERT.has(String(r.step)))) return null;
+  const top = repoRoot(cwd);
+  const statusRel = path.relative(fs.realpathSync(top), fs.realpathSync(status));
+  const commit = rowCommit(top, row.parentSha, statusRel, JSON.stringify(row));
+  const wrote = commit === null ? null : git(cwd, ["rev-parse", `${commit}:./${plan}`]);
+  if (wrote === null || wrote !== git(cwd, ["hash-object", "--", plan])) return null;
+  // This run's input, else the newest one an earlier run's files were moved with.
+  const dir = path.dirname(status);
+  const earlier = Array.from({ length: run }, (_, i) => run - i)
+    .map((n) => path.join(dir, n === run ? "" : `build-run-${n}`, `build-input-${n}.md`))
+    .find((file) => fs.existsSync(file));
+  if (earlier === undefined) return null;
+  const text = fs.readFileSync(earlier, "utf-8");
+  const start = text.lastIndexOf(`\n## Plan — ${plan} — `);
+  if (start < 0) return [];
+  const [heading, ...body] = text.slice(start + 1).split("\n\n");
+  return [[heading!.slice("## ".length), body.join("\n\n").replace(/\s+$/, "")]];
+}
+
 function inputVerb(ctx: RunContext): number {
   const workflow = workflowName(String(ctx.flags.workflow));
   const fid = String(ctx.flags.fid);
@@ -3761,11 +3810,15 @@ function inputVerb(ctx: RunContext): number {
   const issue = inputIssueParts(ctx);
   for (const part of issue) sections.push([issueHeading(part), part.text]);
   const plan = str(ctx.flags.plan);
-  if (plan && fs.existsSync(path.resolve(ctx.cwd, plan)))
-    sections.push([
-      `Plan — ${plan} — ${fileDate(ctx.cwd, plan)}`,
-      inputText(ctx.cwd, plan, "plan"),
-    ]);
+  let unconverted: [string, string][] | null = null;
+  if (plan && fs.existsSync(path.resolve(ctx.cwd, plan))) {
+    if (workflow === "build") unconverted = inputBeforeConvert(ctx.cwd, status, plan, run);
+    sections.push(
+      ...(unconverted ?? [
+        [`Plan — ${plan} — ${fileDate(ctx.cwd, plan)}`, inputText(ctx.cwd, plan, "plan")],
+      ]),
+    );
+  }
   const design = str(ctx.flags.design);
   if (design) {
     const text = inputText(ctx.cwd, design, "design");
@@ -3787,6 +3840,7 @@ function inputVerb(ctx: RunContext): number {
     path: path.relative(ctx.cwd, abs),
     bytes: Buffer.byteLength(body),
     newerThanPlan: newerThanPlan(ctx.cwd, plan, issue),
+    ...(unconverted && !newerThanPlan(ctx.cwd, plan, issue) && { converted: true }),
   });
   return EXIT.OK;
 }
@@ -4461,6 +4515,8 @@ export const workflowsCommand: CommandSpec = {
         bytes: "its size in bytes",
         newerThanPlan:
           "issue comments posted after the plan's last commit (0 with no plan, or one with uncommitted changes)",
+        converted:
+          "true when the build input keeps the plan a conversion read and no issue comment is newer than the plan, else absent: check the plan against this input",
       },
       exitCodes: {
         [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 70b5eeb66..7eec63b5c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -510,6 +510,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 1fe6c4fef..35fe4a6a5 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -596,6 +596,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json"<!-- bkit:tracker true end --> --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b33877a8f..5677db17e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11401,6 +11401,7 @@ Emit the long-branch advisory `[bkit-build] feature branch is {BEHIND_DEV} commi
 Long-branch advisory emitted
 Blocker check attempted
 **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
+**If** `converted` = true → `CONVERTED` = true.
 Input file written (`workflows input`)
 Merge `origin/dev` when the feature branch's `docs/` is behind it. The command resolves conflicts itself: ledgers by union, and other `docs/` files on `dev`'s side:
 Docs synced (`branches sync`)
diff --git a/.bkit/version b/.bkit/version
index 87f76096d..a5d0a1e8a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "94239dfe3af3b508764a9b756d706f54176131912fb3befe99355276cbcbb1c5",
+    ".claude/commands/bkit-build.md": "f787f26cdd17f6f15dcab627075e736993266793fc9113f9d564b4e3d04ee254",
     ".claude/commands/bkit-debug.md": "6aacdc6664ec49ac741f80752f42fcbc8af43d83a4a7513a36b61e803fcbb492",
     ".claude/commands/bkit-design.md": "b23669ba4fd40b8b5b0f9d920795bef8c723b8e1d552eef9a979d9f1980a67af",
     ".claude/commands/bkit-plan.md": "3cf516e7064fb67684afcc0464f19fb1b801446177824d6af812a29a7f30a226",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "e0985c3fe80829ec83ee93238fc51e9b0553a2ba00364d30ec51724b67ddb44d",
+    ".cursor/commands/bkit-build.md": "43f2d3fbbd0ab892352f8d2ae86696e0bb239cd99d01faf52464323d020058a6",
     ".cursor/commands/bkit-debug.md": "947316155808630d4632351fabff870f43405d2e32f0b3d0efe4ff2934e2359f",
     ".cursor/commands/bkit-design.md": "2d665fadb1be6f2175b606e2467b7ee37bfd9a5323bff54db325f66be9177962",
     ".cursor/commands/bkit-plan.md": "b69cd757e0a07ae16701d770b006f014b5ae0c38ec3edc6e69831799bbe4a065",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "0be0327ed7381832dffca3e72e7c59e3e1ace4c01d62378291e89e5934b6796c",
+    ".opencode/commands/bkit-build.md": "fa9cdc4b36f42535da402eed476cb0cc36568150965f387ea5ba60297e8aa6c9",
     ".opencode/commands/bkit-debug.md": "3ce2b001dd517aac6ded50037b20b0baa9030ebf445fff3becbe9f65b521e84e",
     ".opencode/commands/bkit-design.md": "ea07dae7c2ad748e292d1c85ee25d5a7cc0572ed8b22b615ac833ef8743859f8",
     ".opencode/commands/bkit-plan.md": "8e950bfc843de9192b4a2476dbc43272a884fabaaf758192830b73b8c56b75d6",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "ff2bffdf009bfca5dad25f5d5d49a48700be253d073d1cd3529e32319cde4bc6",
+    ".bkit/workflows.md": "265bdfd50b70d1384fd0f29517cefae9b3ff26d2e0240af0d89e46e7c22d6124",
     ".bkit/README.md": "c7643294cdd10e6e5ccbab039fd2b9055a6912847f180e9b24a6711b1f2fd171",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index e1bb569b4..55f9e8ad5 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -664,7 +664,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A resume keeps the same `{RUN}`. A run after `DONE` / `FAILED` takes the next `{RUN}`.
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
-- `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
+- `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record. While the plan is what the last `build-plan-convert` commit holds and no step after Step 4 has run since, a build input keeps the earlier input's plan section, or none when that input held none, and prints `converted: true`, so the converted plan is still checked against the text the conversion read; with a comment newer than the plan it prints no `converted` key, so the plan is converted again.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 0762a23f8..6aa93bc2d 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -554,6 +554,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 980f2fc83..4f68649a7 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -553,6 +553,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index d32928b4a..3320b06fa 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -557,6 +557,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" workflows input --workflow=build --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
+   **If** `converted` = true → `CONVERTED` = true.
 5. Finish:
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
diff --git a/DETAILS.md b/DETAILS.md
index 04e640b8c..b4ce2d60c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3084 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3089 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index a79bd9e97..5c580540d 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -10,7 +10,7 @@ import { stepBase } from "./step-base.js";
 import { WORKFLOW_STEPS } from "./step-table.js";
 import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { sameTestName } from "./test-identity.js";
+import { safeRelative, sameTestName } from "./test-identity.js";
 export { LOOPS, buildLoops, findLoopByCheckFix, OTHER_FIX_TESTS, loopGateStep, fixTestStep, gatedCheckStep, } from "./loop-defs.js";
 const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
 /**
@@ -18,7 +18,7 @@ const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
  * and an unticked task of a group after `group` names each one in TEST FIRST. One planned test
  * covers at most one failing test: a name that fits several covers none.
  */
-function redOnLaterTestsOnly(gate, statusPath, group) {
+function redOnLaterTestsOnly(gate, statusPath, group, root) {
     const { failedTests } = gate;
     if (!Array.isArray(failedTests) || failedTests.length === 0)
         return false;
@@ -30,9 +30,26 @@ function redOnLaterTestsOnly(gate, statusPath, group) {
     const later = parsePlanBlocks(plan.text)
         .tasks.filter((t) => !t.done && t.group > group)
         .flatMap((t) => t.testFirst?.tests ?? []);
+    const listed = runGit(root, ["ls-files", "-z"]);
+    const tracked = listed.ok ? listed.stdout.split("\0").filter(Boolean) : [];
+    const real = (file) => (fs.existsSync(file) ? fs.realpathSync(file) : file);
+    // The tracked file a reported path names: itself, else the only one ending in it.
+    const trackedAs = (file) => {
+        const absolute = path.isAbsolute(file);
+        const rel = safeRelative(absolute ? path.relative(real(root), real(file)) : file);
+        if (rel === null)
+            return null;
+        if (tracked.includes(rel))
+            return rel;
+        if (absolute)
+            return null;
+        const hits = tracked.filter((t) => t.endsWith(`/${rel}`));
+        return hits.length === 1 ? hits[0] : null;
+    };
     const fits = (planned, label) => {
         const [file, ...name] = String(label).split(" > ");
-        return (path.posix.normalize(planned.test) === path.posix.normalize(file) &&
+        const test = path.posix.normalize(planned.test);
+        return ((test === path.posix.normalize(file) || test === trackedAs(file)) &&
             sameTestName(planned.name, name.join(" > ")));
     };
     return failedTests.every((label) => later.some((t) => fits(t, label) && failedTests.filter((other) => fits(t, other)).length === 1));
@@ -226,7 +243,7 @@ export const loopsCommand = {
                 else if (name === "verify" &&
                     gate?.verdict === "FAIL" &&
                     checkClean &&
-                    redOnLaterTestsOnly(gate, file, group))
+                    redOnLaterTestsOnly(gate, file, group, root))
                     next = "continue";
                 else if (gateRerun && gateVerdict === "PASS")
                     next = "continue";
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index c00e375b5..c5ec1d3e7 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -46,11 +46,12 @@ import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps,
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, monthBuckets, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
-import { DECISION_LAYOUT, decisionItems, hasOwnerPlanReview, openDecision, optionAnswer, whoMayAnswer, } from "./open-decision.js";
+import { DECISION_LAYOUT, decisionItems, hasOwnerPlanReview, openDecision, optionAnswer, rowCommit, whoMayAnswer, } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
 import { FEATURE_STATUS } from "./roadmap.js";
 import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents, readStatusRows, readStatusRowsAt, str, } from "./status.js";
+import { WORKFLOW_STEPS } from "./step-table.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
@@ -3063,6 +3064,47 @@ function newerThanPlan(cwd, plan, parts) {
         return p.kind === "comment" && at !== undefined && at > since;
     }).length;
 }
+/** Build steps that run once the plan is converted and checked (Step 5 on). */
+const AFTER_PLAN_CONVERT = new Set(WORKFLOW_STEPS.build.filter((s) => s.number > 4).map((s) => s.step));
+/**
+ * The plan section of the earlier build input (empty when it holds none), while the plan on
+ * disk is byte for byte what the last conversion committed and no step after Step 4 has run
+ * since; else null.
+ */
+function inputBeforeConvert(cwd, status, plan, run) {
+    if (!fs.existsSync(status))
+        return null;
+    const rows = readStatusRows(status).filter((r) => r.type === "step-done" && r.workflow === "build");
+    const converts = (r) => r.step === "build-plan-convert" &&
+        r.status === "DONE" &&
+        Array.isArray(r.artifacts) &&
+        r.artifacts.includes(plan);
+    const at = rows.map(converts).lastIndexOf(true);
+    const row = rows[at];
+    if (typeof row?.parentSha !== "string")
+        return null;
+    if (rows.slice(at + 1).some((r) => AFTER_PLAN_CONVERT.has(String(r.step))))
+        return null;
+    const top = repoRoot(cwd);
+    const statusRel = path.relative(fs.realpathSync(top), fs.realpathSync(status));
+    const commit = rowCommit(top, row.parentSha, statusRel, JSON.stringify(row));
+    const wrote = commit === null ? null : git(cwd, ["rev-parse", `${commit}:./${plan}`]);
+    if (wrote === null || wrote !== git(cwd, ["hash-object", "--", plan]))
+        return null;
+    // This run's input, else the newest one an earlier run's files were moved with.
+    const dir = path.dirname(status);
+    const earlier = Array.from({ length: run }, (_, i) => run - i)
+        .map((n) => path.join(dir, n === run ? "" : `build-run-${n}`, `build-input-${n}.md`))
+        .find((file) => fs.existsSync(file));
+    if (earlier === undefined)
+        return null;
+    const text = fs.readFileSync(earlier, "utf-8");
+    const start = text.lastIndexOf(`\n## Plan — ${plan} — `);
+    if (start < 0)
+        return [];
+    const [heading, ...body] = text.slice(start + 1).split("\n\n");
+    return [[heading.slice("## ".length), body.join("\n\n").replace(/\s+$/, "")]];
+}
 function inputVerb(ctx) {
     const workflow = workflowName(String(ctx.flags.workflow));
     const fid = String(ctx.flags.fid);
@@ -3086,11 +3128,14 @@ function inputVerb(ctx) {
     for (const part of issue)
         sections.push([issueHeading(part), part.text]);
     const plan = str(ctx.flags.plan);
-    if (plan && fs.existsSync(path.resolve(ctx.cwd, plan)))
-        sections.push([
-            `Plan — ${plan} — ${fileDate(ctx.cwd, plan)}`,
-            inputText(ctx.cwd, plan, "plan"),
-        ]);
+    let unconverted = null;
+    if (plan && fs.existsSync(path.resolve(ctx.cwd, plan))) {
+        if (workflow === "build")
+            unconverted = inputBeforeConvert(ctx.cwd, status, plan, run);
+        sections.push(...(unconverted ?? [
+            [`Plan — ${plan} — ${fileDate(ctx.cwd, plan)}`, inputText(ctx.cwd, plan, "plan")],
+        ]));
+    }
     const design = str(ctx.flags.design);
     if (design) {
         const text = inputText(ctx.cwd, design, "design");
@@ -3112,6 +3157,7 @@ function inputVerb(ctx) {
         path: path.relative(ctx.cwd, abs),
         bytes: Buffer.byteLength(body),
         newerThanPlan: newerThanPlan(ctx.cwd, plan, issue),
+        ...(unconverted && !newerThanPlan(ctx.cwd, plan, issue) && { converted: true }),
     });
     return EXIT.OK;
 }
@@ -3732,6 +3778,7 @@ export const workflowsCommand = {
                 path: "the input file written, relative to cwd",
                 bytes: "its size in bytes",
                 newerThanPlan: "issue comments posted after the plan's last commit (0 with no plan, or one with uncommitted changes)",
+                converted: "true when the build input keeps the plan a conversion read and no issue comment is newer than the plan, else absent: check the plan against this input",
             },
             exitCodes: {
                 [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 3fb520f2e..0e80ef7d8 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3084 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3089 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -305,7 +305,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>153 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>9 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_loops["loops<br/>5 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>56 symbols · 1 files"]
@@ -333,7 +333,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>92 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>142 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
     end
@@ -378,7 +378,7 @@ flowchart LR
   nscripts_gate["scripts/gate<br/>100 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|111| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|113| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|61| n_bkit_core_engine_commands_lib
@@ -389,11 +389,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|45| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_workflows -->|43| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|42| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|42| n_bkit_core_engine_commands_workflow_test_identity
-  n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|40| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
@@ -435,6 +435,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_issues
+  n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_counters -->|20| n_bkit_core_engine_shared_settings
@@ -448,7 +449,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
@@ -676,6 +676,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
+  n_bkit_core_engine_commands_workflow_loops -->|6| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_ledgers_status
@@ -1146,6 +1147,7 @@ flowchart LR
   linkStyle 317 stroke:#59636e80,stroke-width:2px
   linkStyle 318 stroke:#59636e80,stroke-width:2px
   linkStyle 319 stroke:#59636e80,stroke-width:2px
+  linkStyle 320 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 0a0f219d4..e19472465 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,10 @@
     "reason": "Q42 A: #1376 lets the manager decide what passes the three-part test (owner, 30 December 2026); Q37 A: 109 more words for #1316 (owner, 30 December 2026)"
   },
   "workflows": {
-    "ceiling": 59103,
-    "reason": "Q42 A: #1376 lets the manager decide what passes the three-part test (owner, 30 December 2026)"
+    "ceiling": 59111,
+    "reason": "Plan Convert keeps comparing a converted plan after a restart: Step 2 holds CONVERTED from workflows input"
+  },
+  "managerRaises": {
+    "1316": 8
   }
 }
