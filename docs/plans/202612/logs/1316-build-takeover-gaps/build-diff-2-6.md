diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c1569732f..c1428d5fc 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1957,7 +1957,7 @@ Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests
 
 - **Orchestrator-owned:** agent gate runs (execute, gaps-remediate, verify) are self-reported in their logs; the group gate writes a `build-group-gate` row (`verdict`, `scope`), so a skipped gate is visible.
 - **Unit tier only:** includes the coverage floor where the consumer chains one into `bkit:gate:static-unit`, never integration. Integration runs once, at Step 12, then again at pre-push and in CI before anything merges. A group gate that re-ran the whole suite would multiply its cost by the group count, so it tests only the group's own changes, while unit tests import the same code and catch most breaks a later group would hit. Cost: an integration-only break surfaces at Step 12 against the whole diff, fixed by the Steps 13-14 diagnose and fix rounds; the failing test names the area.
-- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked tasks of later groups name in `TEST FIRST` (takeovers included) starts no fix round, and `loops next` prints `continue`. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last. Tests are matched by file and name; no named failing test, a cut failing-test list or any other failing test starts a fix round. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
+- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked later-group tasks name in `TEST FIRST` (takeovers included) starts no fix round; `loops next` prints `continue`. Those tests must pass in the later group's gate, or the holistic gate if that group is last. Match file and name, one each; no named failing test, a cut list or any other failing test starts a fix round. A project's gate must report every failed stage. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
 
 ### Test-first
 
diff --git a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
index 2f8e8ef0c..0d6e0ae68 100644
--- a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
@@ -434,3 +434,12 @@ it("a gate also red on another test starts a fix round", () => {
   const gaps = redGroupGate([LATER], { verdict: "CONCERNS", failures: 1 });
   expect(gaps.next().next).toBe("fix");
 });
+
+it("a bare planned name that fits two failing tests starts a fix round", () => {
+  const other = { file: LATER.file, name: "other suite > gate assertion" };
+  const red = redGroupGate([LATER, other]);
+  expect(red.gateRow()).toMatchObject({
+    failedTests: [`${LATER.file} > ${LATER.name}`, `${LATER.file} > ${other.name}`],
+  });
+  expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" });
+});
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index 98327e396..60fe4db61 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -35,7 +35,8 @@ const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
 
 /**
  * Whether a red gate's `test-run` row names failing tests (`{file} > {name}`), the list is whole,
- * and an unticked task of a group after `group` names each one in TEST FIRST.
+ * and an unticked task of a group after `group` names each one in TEST FIRST. One planned test
+ * covers at most one failing test: a name that fits several covers none.
  */
 function redOnLaterTestsOnly(gate: StatusRow, statusPath: string, group: number): boolean {
   const { failedTests } = gate;
@@ -46,14 +47,16 @@ function redOnLaterTestsOnly(gate: StatusRow, statusPath: string, group: number)
   const later = parsePlanBlocks(plan.text)
     .tasks.filter((t) => !t.done && t.group > group)
     .flatMap((t) => t.testFirst?.tests ?? []);
-  return failedTests.every((label) => {
+  const fits = (planned: (typeof later)[number], label: unknown) => {
     const [file, ...name] = String(label).split(" > ");
-    return later.some(
-      (t) =>
-        path.posix.normalize(t.test) === path.posix.normalize(file!) &&
-        sameTestName(t.name, name.join(" > ")),
+    return (
+      path.posix.normalize(planned.test) === path.posix.normalize(file!) &&
+      sameTestName(planned.name, name.join(" > "))
     );
-  });
+  };
+  return failedTests.every((label) =>
+    later.some((t) => fits(t, label) && failedTests.filter((other) => fits(t, other)).length === 1),
+  );
 }
 
 export const loopsCommand: CommandSpec = {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 563e532fb..aa2a74642 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3539,6 +3539,283 @@ describe("bkit tests plan-check", () => {
     expect(none.json.problems).toEqual([]);
   });
 
+  /** The exit code and problems of the plan check against `input.md`. */
+  const compared = async () => {
+    const r = await check("--input=input.md");
+    return { code: r.code, problems: r.json.problems };
+  };
+  const HELD = { code: 0, problems: [] };
+  /** The plan is refused for exactly the condition holding `text`. */
+  const lostOnly = (text: string) => ({
+    code: 1,
+    problems: [
+      expect.objectContaining({ kind: "accepted", message: expect.stringContaining(text) }),
+    ],
+  });
+
+  it("plan-check accepts a condition wrapped over two plan lines", async () => {
+    writeInput([KEPT], [DECIDED]);
+    converted(
+      "## Success Criteria",
+      "",
+      "- A takeover group that a `Fix now` task adds",
+      "  is reported pending.",
+      "- **Decided (owner, 2026-12-29):** An interrupted takeover",
+      "  keeps today's fallback.",
+    );
+    expect(await compared()).toEqual(HELD);
+
+    // The issue body wraps the criterion, the plan does not.
+    writeInput(["- A takeover group that a `Fix now` task adds", "  is reported pending."], []);
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(HELD);
+  });
+
+  it("plan-check accepts a criteria table with other separator padding", async () => {
+    writeInput(["| Case | Result |", "|---|---|", "|red gate|fix round|"], []);
+    const table = (result: string) =>
+      converted(
+        "## Success Criteria",
+        "",
+        "| Case     | Result    |",
+        "| -------- | --------- |",
+        `| red gate | ${result} |`,
+      );
+    table("fix round");
+    expect(await compared()).toEqual(HELD);
+
+    table("no round ");
+    expect(await compared()).toEqual(lostOnly("fix round"));
+  });
+
+  it("plan-check accepts a condition the plan formatter rewrote", async () => {
+    writeInput(
+      ["* The check *must* stay green for __every__ host, see <https://example.com/a>."],
+      [],
+    );
+    const rewritten = (verb: string) =>
+      converted(
+        "## Success Criteria",
+        "",
+        `- The check _${verb}_ stay green for **every** host, see https://example.com/a.`,
+      );
+    rewritten("must");
+    expect(await compared()).toEqual(HELD);
+
+    rewritten("may");
+    expect(await compared()).toEqual(lostOnly("stay green"));
+  });
+
+  it("plan-check accepts a condition with emphasis marks on part of a word", async () => {
+    const PLAIN = "- The gate STOPs on a red and cannot be restarted.";
+    const MARKED = "- The gate **STOP**s on a red and can*not* be re***start***ed.";
+
+    writeInput([MARKED], []);
+    converted("## Success Criteria", "", PLAIN);
+    expect(await compared()).toEqual(HELD);
+
+    // The plan adds the marks, the issue body has none.
+    writeInput([PLAIN], []);
+    converted("## Success Criteria", "", MARKED);
+    expect(await compared()).toEqual(HELD);
+
+    // A changed or missing condition is still refused.
+    writeInput([MARKED], []);
+    converted("## Success Criteria", "", "- The gate STOPs on a green and cannot be restarted.");
+    expect(await compared()).toEqual(lostOnly("on a red"));
+    converted("## Success Criteria", "", "- Another condition.");
+    expect(await compared()).toEqual(lostOnly("on a red"));
+
+    // Underscores inside a name are part of it, not emphasis marks.
+    writeInput(["- The field snake_case_name is kept."], []);
+    converted("## Success Criteria", "", "- The field snake_case_name is kept.");
+    expect(await compared()).toEqual(HELD);
+    converted("## Success Criteria", "", "- The field snakecasename is kept.");
+    expect(await compared()).toEqual(lostOnly("snake_case_name"));
+  });
+
+  it("plan-check ignores a multi-line HTML comment in the criteria", async () => {
+    const hint = [
+      "<!-- How will we know it works?",
+      "Delete this hint before filing.",
+      "- **Decided (owner, date):** an example only.",
+      "-->",
+    ];
+    writeInput([...hint, KEPT], []);
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(HELD);
+
+    // A criterion after the comment closes still counts.
+    writeInput([...hint, KEPT, LOST], []);
+    expect(await compared()).toEqual(lostOnly("A converted plan that lost a line is refused."));
+  });
+
+  it("plan-check ignores a comment that runs on after text or a list marker", async () => {
+    converted("## Success Criteria", "", "- A b c. Then d.", "- e");
+
+    for (const lines of [
+      ["- A b c. <!-- hint one", "  hint two --> Then d.", "- e"],
+      ["- A b c. <!-- hint one", "  hint two", "  hint three -->", "  Then d.", "- e"],
+      ["- A b c. Then d.", "- <!-- hint one", "  hint two -->", "- e"],
+    ]) {
+      writeInput(lines, []);
+      expect(await compared()).toEqual(HELD);
+    }
+
+    // A marker that no `-->` closes before the next item hides nothing.
+    writeInput(["- A b c. Then d. <!--", "- A converted plan --> is refused.", "- e"], []);
+    expect(await compared()).toEqual({
+      code: 1,
+      problems: [
+        expect.objectContaining({ message: expect.stringContaining("<!--") }),
+        expect.objectContaining({ message: expect.stringContaining("A converted plan") }),
+      ],
+    });
+  });
+
+  it("plan-check ignores a comment block in every container and hides no condition after it", async () => {
+    /** The lines before a comment block, its opening prefix and the prefix of its later lines. */
+    const forms: Array<[string[], string, string]> = [
+      [["- A b c.", ""], "", ""],
+      [["- A b c.", ""], " ", ""],
+      [["- A b c."], "- ", "  "],
+      [["- A b c."], "-\t", "\t"],
+      [["- A b c."], "10. ", "    "],
+      [["- A b c."], "  ", "  "],
+      [["- A b c."], "  - ", "    "],
+      [["- A b c.", ""], "> ", "> "],
+      [["- A b c.", ""], "> - ", ">   "],
+      [["- A b c."], "- > ", "  > "],
+    ];
+    for (const [before, open, next] of forms) {
+      for (const inner of ["", "- x y", "```", "## Notes", "| x |", DECIDED]) {
+        converted("## Success Criteria", "", "- A b c.", "- D e f.");
+        const comment = [`${open}<!-- hint`, next + inner, `${next}hint -->`];
+        writeInput([...before, ...comment, "- D e f."], []);
+        expect(await compared(), JSON.stringify(comment)).toEqual(HELD);
+
+        // The text after the closing marker still counts.
+        const tail = [...comment.slice(0, 2), `${next}hint --> G h i.`];
+        writeInput([...before, ...tail, "- D e f."], []);
+        expect(await compared(), JSON.stringify(tail)).toEqual(lostOnly(": G h i."));
+      }
+
+      // A marker with no `-->` of its own hides neither the next item nor a later comment's text.
+      converted("## Success Criteria", "", "- A b c.", `${open}<!-- hint`, "");
+      writeInput([...before, `${open}<!-- hint`, "", "- D e f.", "", "<!-- note -->"], []);
+      expect(await compared(), JSON.stringify(open)).toEqual(lostOnly(": D e f."));
+    }
+
+    // A list item ends its comment, whatever follows further down.
+    converted("## Success Criteria", "", "- A b c.", "- <!-- hint");
+    writeInput(["- A b c.", "- <!-- hint", "- D e f. --> G"], []);
+    expect(await compared()).toEqual(lostOnly("D e f."));
+  });
+
+  it("plan-check ends a comment inside a paragraph with that paragraph", async () => {
+    converted("## Success Criteria", "", "- A b c. Then d.");
+    for (const lines of [
+      ["- A b c. <!-- hint", "| x |", "  hint --> Then d."],
+      ["- A b c. <!-- hint", `  ${DECIDED.slice(2)}`, "  --> Then d."],
+      ["- [ ] A b c. <!-- hint", "hint --> Then <!-- x --> d."],
+      ["> A b c. <!-- hint", "> hint --> Then d."],
+    ]) {
+      writeInput(lines, []);
+      expect(await compared(), JSON.stringify(lines)).toEqual(HELD);
+    }
+
+    for (const rest of [
+      ["", "  hint -->"],
+      ["  - x y", "  hint -->"],
+      ["  ```", "  hint -->", "  ```"],
+      ["> hint -->"],
+      ["  x y <!-- z -->"],
+    ]) {
+      converted("## Success Criteria", "", "- A b c. <!-- hint", ...rest);
+      writeInput(["- A b c. <!-- hint", ...rest, "- D e f."], []);
+      expect(await compared(), JSON.stringify(rest)).toEqual(lostOnly(": D e f."));
+    }
+  });
+
+  it("plan-check ends a code fence with the quote or list item it opens in", async () => {
+    converted("## Success Criteria", "", "- A b c.");
+    for (const lines of [
+      // Never closed: the fence ends with its container.
+      ["> ```", "> error text", "", "More text."],
+      ["> ~~~", "> error text", "More text."],
+      ["- ```", "  error text", "", "More text."],
+      ["- step", "", "  ```", "  error text", "- next"],
+      ["1. > ```", "   > error text", "   More text."],
+      ["> - ```", ">   error text", "> More text."],
+      ["- - ```", "    error text", "  - next"],
+      // Closed: the fence after a marker opens on that line.
+      ["- ```js", "  x", "  ```"],
+      ["10. ~~~", "    x", "", "    ~~~"],
+      ["> - ```", ">   x", ">   ```"],
+      // The closing marks of another container are text or a new fence.
+      ["```", "> ```", "- ```", "```"],
+      ["> ```", "```", "x", "```"],
+      ["- ```", "```", "x", "```"],
+      // Not a fence: indented code, or text of the open paragraph.
+      ["Text.", "", "    ```", "", "More text."],
+      ["The total is", "14. ```"],
+      ["-", "", "  ```", "x", "```"],
+      ["    code", "2. ```", "   x", "   ```"],
+      ["- z", "````", "x", "````"],
+      // A comment kept as text ends the fence that opens in it.
+      ["<!-- hint", "```", "<!-- note -->"],
+    ]) {
+      for (const heading of ["## Success Criteria", "### Success Criteria"]) {
+        fs.writeFileSync(
+          path.join(cwd, "input.md"),
+          [...lines, "", heading, "", "- A b c.", "- D e f.", ""].join("\n"),
+        );
+        expect(await compared(), JSON.stringify(lines)).toEqual(lostOnly(": D e f."));
+      }
+    }
+  });
+
+  it("plan-check reads on after a quoted heading in the criteria", async () => {
+    for (const title of ["Notes", "Success Criteria"]) {
+      const quote = ["- A b c.", "", `> ## ${title}`, ">", "> - x"];
+      converted("## Success Criteria", "", ...quote);
+      writeInput([...quote, "", "- D e f."], []);
+      expect(await compared(), title).toEqual(lostOnly(": D e f."));
+    }
+
+    // Neither does an indented heading end the section, and the plan formatter may move it.
+    converted("## Success Criteria", "", "- A b c.", "", "### Notes");
+    writeInput(["- A b c.", "", " ### Notes", "", "- D e f."], []);
+    expect(await compared()).toEqual(lostOnly(": D e f."));
+  });
+
+  it("plan-check refuses a condition with words added before or after it", async () => {
+    const condition = "The refusal lifts for every host";
+    writeInput([`- ${condition}`], []);
+    const plan = (...lines: string[]) => converted("## Success Criteria", "", ...lines);
+
+    plan(`- ${condition}`);
+    expect(await compared()).toEqual(HELD);
+
+    for (const changed of [
+      [`- ${condition} except Codex and OpenCode, which stay refused`],
+      [`- Not needed: ${condition}`],
+      // The exception sits on the item's wrapped line.
+      [`- ${condition}`, "  except Codex and OpenCode, which stay refused"],
+    ]) {
+      plan(...changed);
+      expect(await compared()).toEqual(lostOnly(condition));
+    }
+
+    // Under `### Dropped`, the link to the replacing comment may follow it.
+    plan("### Dropped", "", `- ${condition} https://github.com/o/r/issues/1#issuecomment-2`);
+    expect(await compared()).toEqual(HELD);
+
+    writeInput([], [DECIDED]);
+    plan(`${DECIDED} Except on Codex.`);
+    expect(await compared()).toEqual(lostOnly("An interrupted takeover keeps today's fallback."));
+  });
+
   it("plan-check refuses a task without DONE WHEN", async () => {
     write("plan.md", groupBlock(1, okTask(1), taskBlock(2, testFirstField(1))));
     const r = await check();
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 7aeeba9c4..8cfc13e56 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -1241,48 +1241,267 @@ function ledgerRowProblems(root: string, text: string): PlanProblem[] {
   ];
 }
 
-/** A line without its list marker and bold marks, its spaces collapsed. */
-const conditionText = (line: string) =>
-  line
-    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
-    .replace(/\*\*|__/g, "")
+/** A line with its tabs as spaces up to the next Markdown tab stop. */
+function expandTabs(line: string): string {
+  let out = "";
+  for (const char of line) out += char === "\t" ? " ".repeat(4 - (out.length % 4)) : char;
+  return out;
+}
+
+/** The start of a quote or a list item, with the spaces before its content. */
+const CONTAINER_START = /^ {0,3}(?:(>) ?|(?:[-*+]|\d{1,9}[.)])(?: {1,4}(?=\S)| |$))/;
+
+/** The container starts that end an open paragraph: a quote, or an item with text, numbered 1 if at all. */
+const INTERRUPTS_PARAGRAPH = /^ *(?:>|(?:[-*+]|1[.)]) +\S)/;
+
+/** A blank line, heading, fence, thematic break or comment: none of them continues a paragraph. */
+const ENDS_PARAGRAPH = /^ {0,3}(?:#{1,6}(?: |$)|`{3,}[^`]*$|~{3}|<!--|([-*_])(?: *\1){2,} *$)|^ *$/;
+
+/** A line's text inside the open containers, and how many of them it continues. */
+function insideContainers(line: string, containers: RegExp[]): { rest: string; depth: number } {
+  let rest = line;
+  let depth = 0;
+  for (const prefix of containers) {
+    const m = prefix.exec(rest);
+    if (m === null) break;
+    rest = rest.slice(m[0].length);
+    depth++;
+  }
+  return { rest, depth };
+}
+
+/**
+ * The last line of a comment block opened at line `at`, and the text after its `-->`: null when
+ * another comment opens on a later line first. Null when its containers end before a `-->`.
+ */
+function commentEnd(
+  lines: string[],
+  at: number,
+  containers: RegExp[],
+): { last: number; tail: string | null } | null {
+  const opener = lines[at]!;
+  const same = opener.indexOf("-->", opener.indexOf("<!--") + 2);
+  if (same >= 0) return { last: at, tail: opener.slice(same + 3) };
+  let nested = false;
+  for (let i = at + 1; i < lines.length; i++) {
+    const line = lines[i]!;
+    if (insideContainers(line, containers).depth < containers.length) return null;
+    const [before, ...after] = line.split("-->");
+    nested ||= before!.includes("<!--");
+    if (after.length > 0) return { last: i, tail: nested ? null : after.join("-->") };
+  }
+  return null;
+}
+
+/**
+ * A paragraph or heading without its HTML comments. A marker in a code span stays, and so does
+ * one that no `-->` follows before the next `<!--`.
+ */
+const withoutComments = (text: string) =>
+  text.replace(/(`+)[^`]*\1|<!--(?:-?>|(?:(?!<!--)[\s\S])*?-->)/g, (m) =>
+    m.startsWith("`") ? m : "",
+  );
+
+/**
+ * A pair of emphasis marks and the text between them. A `*` mark between two letters or digits
+ * can open or close a pair, as in Markdown; a `_` mark inside a word is text.
+ */
+const EMPHASIS =
+  /(?<![\p{L}\p{N}\\*_])(\*{1,3}|_{1,3})(?!\s)(.*?)(?<![\s\\])\1(?![*_])(?:(?![\p{L}\p{N}])|(?<=[\p{L}\p{N}]\*{1,3})(?<=[\p{L}\p{N}]\1))|(?<=[\p{L}\p{N}])(\*{1,3})(?=[\p{L}\p{N}])(.*?)(?<![\s\\*])\3(?![*_])(?:(?![\p{L}\p{N}])|(?<=[\p{L}\p{N}]\*{1,3}))/gu;
+
+/** A condition without emphasis marks, link brackets and escapes outside code spans, its spaces collapsed. */
+function plainText(text: string): string {
+  const spans: string[] = [];
+  let plain = text.replace(/(`+)[^`]*\1/g, (span) => `\u0000${spans.push(span) - 1}\u0000`);
+  for (let before = ""; before !== plain;) {
+    before = plain;
+    plain = plain.replace(EMPHASIS, "$2$4");
+  }
+  return plain
+    .replace(/<((?:https?:\/\/|mailto:)[^\s<>]+)>/g, "$1")
+    .replace(/\\(?=[!-/:-@[-`{-~])/g, "")
+    .replace(/\u0000(\d+)\u0000/g, (_, n: string) => spans[Number(n)]!)
     .replace(/\s+/g, " ")
     .trim();
+}
+
+/** A table row with one space of padding per cell and one dash per separator run. */
+const tableRow = (line: string) =>
+  `| ${line
+    .trim()
+    .replace(/^\||(?<!\\)\|$/g, "")
+    .split(/(?<!\\)\|/)
+    .map((cell) => cell.trim().replace(/^(:?)-+(:?)$/, "$1-$2"))
+    .join(" | ")} |`;
+
+const LIST_MARKER = /^\s*(?:[-*+]|\d+[.)])(?:\s+|$)/;
+
+const TASK_BOX = /^\s*\[[ xX]\](?:\s+|$)/;
+
+const THEMATIC_BREAK = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
+
+type MarkdownBlock = { level: number; title: string } | { item: string };
+
+/**
+ * The headings and items of a Markdown text in order. An item is a list item or a paragraph with
+ * its wrapped lines, one table row or one fenced line; a `Decided (owner` line starts its own.
+ * A code fence ends with the quote or list item it opens in, and a heading inside one is an item.
+ * Quote marks and HTML comments are left out. A comment that starts its line, list item or quote
+ * may run over any lines inside it; one that opens after text ends with its paragraph. A comment
+ * that is never closed stays as text.
+ */
+function markdownBlocks(text: string): MarkdownBlock[] {
+  const blocks: MarkdownBlock[] = [];
+  let item: string[] = [];
+  /** Whether `item` holds an open paragraph, which a plain line continues. */
+  let paragraph = false;
+  const add = (value: string) => {
+    if (value !== "") blocks.push({ item: value });
+  };
+  const isRow = (line: string) => line.trimStart().startsWith("|");
+  const close = () => {
+    let part: string[] = [];
+    const flush = () => {
+      add(plainText(part.join(" ")));
+      part = [];
+    };
+    for (const line of withoutComments(item.join("\n")).split("\n")) {
+      if (isRow(line)) {
+        flush();
+        add(plainText(tableRow(line)));
+        continue;
+      }
+      if (plainText(line).startsWith("Decided (owner")) flush();
+      part.push(line);
+    }
+    flush();
+    item = [];
+    paragraph = false;
+  };
+  const lines = text.split(/\r?\n/).map(expandTabs);
+  /** The prefix that continues each open quote and list item, outermost first. */
+  let containers: RegExp[] = [];
+  let fence: string | null = null;
+  /** Whether the line above opened a container and holds nothing else. */
+  let emptyStart = false;
+  /** The last line of a comment kept as text because another one opens inside it. */
+  let keptUntil = -1;
+  for (let i = 0; i < lines.length; i++) {
+    let { rest, depth } = insideContainers(lines[i]!, containers);
+    // A fence ends with the quote or list item it opens in, and with a comment kept as text.
+    if (depth < containers.length || i === keptUntil + 1) fence = null;
+    if (fence === null) {
+      // A blank line right after an empty list marker ends that item.
+      if (emptyStart && depth === containers.length && rest.trim() === "") depth--;
+      const inParagraph = paragraph && depth === containers.length;
+      const inner = containers.slice(0, depth);
+      while (!THEMATIC_BREAK.test(rest)) {
+        const start = CONTAINER_START.exec(rest);
+        if (start === null) break;
+        if (inParagraph && inner.length === depth && !INTERRUPTS_PARAGRAPH.test(rest)) break;
+        const width = Math.max(start[0].length, start[0].trimEnd().length + 1);
+        inner.push(start[1] === undefined ? new RegExp(`^(?: {${width}}| *$)`) : /^ {0,3}> ?/);
+        rest = rest.slice(start[0].length);
+      }
+      if (inner.length > depth) close();
+      emptyStart = inner.length > depth && rest.trim() === "";
+      // A plain line below an open paragraph continues it, whatever its indentation.
+      if (!paragraph || ENDS_PARAGRAPH.test(rest)) containers = inner;
+      if (/^ {0,3}<!--/.test(rest)) {
+        close();
+        const end = commentEnd(lines, i, containers);
+        if (typeof end?.tail === "string") {
+          if (end.tail.trim() !== "") item.push(end.tail);
+          i = end.last;
+        } else {
+          add(plainText(rest));
+          keptUntil = Math.max(keptUntil, end?.last ?? -1);
+        }
+        continue;
+      }
+    }
+    // Four spaces make a line code or text, not a fence.
+    const next: string | null = rest.startsWith("    ") ? fence : nextFence(rest, fence);
+    if (next !== null || fence !== null) {
+      close();
+      if (next === fence) add(rest.replace(/\s+/g, " ").trim());
+      fence = next;
+      continue;
+    }
+    const heading = /^ {0,3}(#{1,6})\s+(.*)$/.exec(rest);
+    if (heading !== null) {
+      close();
+      const title = withoutComments(heading[2]!).trim();
+      if (containers.length > 0) add(plainText(title));
+      // An indented heading neither opens nor ends a section.
+      else if (rest.startsWith("#")) blocks.push({ level: heading[1]!.length, title });
+    } else if (rest.trim() === "" || THEMATIC_BREAK.test(rest)) {
+      close();
+    } else {
+      // Indented code is an item, but not a paragraph.
+      const continued: boolean = paragraph || !rest.startsWith("    ");
+      const bare = rest.replace(LIST_MARKER, "");
+      // A comment never runs from one table row into the next.
+      if (bare !== rest || isRow(item[0] ?? "")) close();
+      item.push(item.length === 0 ? bare.replace(TASK_BOX, "") : bare);
+      paragraph = continued;
+    }
+  }
+  close();
+  return blocks;
+}
 
 /**
- * The accepted conditions of a build input file: each line of its last `Success Criteria`
- * section, and each line anywhere in it that starts with `Decided (owner`.
+ * The accepted conditions of a build input file: each item of its last `Success Criteria`
+ * section, and each item anywhere in it that starts with `Decided (owner`.
  */
 function acceptedConditions(input: string): string[] {
   let criteria: string[] = [];
   const decided: string[] = [];
   /** The heading level of the open `Success Criteria` section; 0 outside one. */
   let level = 0;
-  let fence: string | null = null;
-  for (const line of input.split(/\r?\n/)) {
-    const fenced = fence !== null;
-    fence = nextFence(line, fence);
-    const heading = fenced || fence !== null ? null : /^(#{1,6})\s+(.*)$/.exec(line);
-    if (heading !== null) {
-      if (/^\**Success Criteria\**:?$/i.test(heading[2]!.trim())) {
-        level = heading[1]!.length;
+  for (const block of markdownBlocks(input)) {
+    if ("title" in block) {
+      if (/^\**Success Criteria\**:?$/i.test(block.title)) {
+        level = block.level;
         criteria = [];
-      } else if (heading[1]!.length <= level) level = 0;
-      continue;
-    }
-    const text = conditionText(line);
-    if (text === "" || text.startsWith("<!--")) continue;
-    if (text.startsWith("Decided (owner")) decided.push(text);
-    else if (level > 0) criteria.push(text);
+      } else if (block.level <= level) level = 0;
+    } else if (block.item.startsWith("Decided (owner")) decided.push(block.item);
+    else if (level > 0) criteria.push(block.item);
   }
   return [...new Set([...criteria, ...decided])];
 }
 
-/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+/** The text a `### Dropped` item may add after its condition: a link to the replacing comment. */
+const REPLACEMENT_LINK =
+  /^[\s(—–:-]*(?:(?:replaced|superseded|dropped)\s+(?:by|in)\s*:?\s*)?(?:\[[^\]]*\]\()?https?:\/\/[^\s)]+[).]*$/i;
+
+/**
+ * One plan-check problem for each accepted condition of the input that no whole plan item holds.
+ * An item under `Dropped` may add a link to the replacing comment.
+ */
 function acceptedProblems(input: string, plan: string): PlanProblem[] {
-  const held = plan.split(/\r?\n/).map(conditionText);
+  const held = new Set<string>();
+  const dropped: string[] = [];
+  let level = 0;
+  for (const block of markdownBlocks(plan)) {
+    if ("title" in block) {
+      if (/^\**Dropped\**:?$/i.test(block.title)) level = block.level;
+      else if (block.level <= level) level = 0;
+      continue;
+    }
+    held.add(block.item);
+    if (level > 0) dropped.push(block.item);
+  }
   return acceptedConditions(input)
-    .filter((condition) => !held.some((line) => line.includes(condition)))
+    .filter(
+      (condition) =>
+        !held.has(condition) &&
+        !dropped.some(
+          (item) =>
+            item.startsWith(condition) && REPLACEMENT_LINK.test(item.slice(condition.length)),
+        ),
+    )
     .map((condition) => ({
       line: 1,
       kind: "accepted",
@@ -4281,7 +4500,7 @@ export const testsCommand: CommandSpec = {
         {
           name: "input",
           type: "string",
-          help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+          help: "the build input file: also refuse a converted plan that lost or changed an item of its last Success Criteria section or a `Decided (owner` line, comparing whole items without list or emphasis marks, line wraps, link brackets, table padding or HTML comments; an item under Dropped may add its replacing link",
         },
         {
           name: "no-packing",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f35a7516b..7f9ba9802 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -18,3 +18,13 @@
 {"schema":3,"ts":1798601001536,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":19,"lastConfirmed":1798601001536}
 {"schema":3,"ts":1798601640650,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":20,"lastConfirmed":1798601640650}
 {"schema":3,"ts":1798601682240,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":46,"lastConfirmed":1798601682240}
+{"schema":3,"ts":1798605491141,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":21,"lastConfirmed":1798605491141}
+{"schema":3,"ts":1798606295076,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":22,"lastConfirmed":1798606295076}
+{"schema":3,"ts":1798606640597,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":23,"lastConfirmed":1798606640597}
+{"schema":3,"ts":1798607172563,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":24,"lastConfirmed":1798607172563}
+{"schema":3,"ts":1798608206388,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":25,"lastConfirmed":1798608206388}
+{"schema":3,"ts":1798608990421,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":26,"lastConfirmed":1798608990421}
+{"schema":3,"ts":1798612643354,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":27,"lastConfirmed":1798612643354}
+{"schema":3,"ts":1798613334673,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":28,"lastConfirmed":1798613334673}
+{"schema":3,"ts":1798615771850,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":29,"lastConfirmed":1798615771850}
+{"schema":3,"ts":1798616375438,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":30,"lastConfirmed":1798616375438}
diff --git a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
index f823f8e23..8f015dc72 100644
--- a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
+++ b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
@@ -392,6 +392,43 @@ function run(stage, cmd, args, env = process.env) {
   return res.status ?? 1;
 }
 
+/** The modification time of each JUnit report under `reportDir` that holds a failing case. */
+function failingReports(reportDir) {
+  const found = new Map();
+  if (!reportDir || !fs.existsSync(reportDir)) return found;
+  for (const name of fs.readdirSync(reportDir, { recursive: true })) {
+    if (!name.endsWith(".xml")) continue;
+    const file = path.join(reportDir, name);
+    if (/<(?:failure|error)\b/.test(fs.readFileSync(file, "utf-8")))
+      found.set(file, fs.statSync(file, { bigint: true }).mtimeNs);
+  }
+  return found;
+}
+
+/**
+ * Returns `stage(name, code)`, called right after each stage runs: a non-zero code adds `name` to
+ * `failed` and, when the stage wrote no failing case into `reportDir`, writes one that names it.
+ * A stage you add therefore reports its failure by going through `stage`.
+ */
+function stageRecorder(reportDir, failed) {
+  let seen = failingReports(reportDir);
+  return (name, code) => {
+    if (code !== 0) {
+      failed.push(name);
+      const reported = [...failingReports(reportDir)].some(
+        ([file, time]) => seen.get(file) !== time,
+      );
+      if (!reported)
+        writeStaticJunit(
+          reportDir,
+          `stage-${name.replace(/[^\w.-]/g, "-")}`,
+          buildStaticJunitXml(name, [], { exitCode: code }),
+        );
+    }
+    seen = failingReports(reportDir);
+  };
+}
+
 /**
  * Run a static stage (lint, format, typecheck) and emit per-file JUnit XML into `$BKIT_TEST_REPORT_DIR`
  * when set, labelling every failing file with its rule(s) and scope-entry reason.
@@ -501,9 +538,7 @@ function runCli() {
       : [];
 
   const failed = [];
-  const stage = (name, code) => {
-    if (code !== 0) failed.push(name);
-  };
+  const stage = stageRecorder(reportDir, failed);
 
   // ---------------------------------------------------------------------------
   // 2. Test batches (one invocation per runner and package, never per file)
diff --git a/.bkit/version b/.bkit/version
index f0e69847f..158c6cb23 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "2e46664793b9b02599cbc766f5f172c2de05572a45f336d608092365760db3c1",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "65c5e54679fc4d47944e8de3283387d8da75aeb06d92348bf20ae15032907883",
+    ".bkit/workflows.md": "7b4b372d6c67768517fcfdcd0d783e6418d4fab5ad330ba6e6d290a7b34f365f",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 16e0629bc..cf42d3094 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1957,7 +1957,7 @@ Build Step 8 runs `bkit:gate:static-unit` on the files the group changed (`tests
 
 - **Orchestrator-owned:** agent gate runs (execute, gaps-remediate, verify) are self-reported in their logs; the group gate writes a `build-group-gate` row (`verdict`, `scope`), so a skipped gate is visible.
 - **Unit tier only:** includes the coverage floor where the consumer chains one into `bkit:gate:static-unit`, never integration. Integration runs once, at Step 12, then again at pre-push and in CI before anything merges. A group gate that re-ran the whole suite would multiply its cost by the group count, so it tests only the group's own changes, while unit tests import the same code and catch most breaks a later group would hit. Cost: an integration-only break surfaces at Step 12 against the whole diff, fixed by the Steps 13-14 diagnose and fix rounds; the failing test names the area.
-- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked tasks of later groups name in `TEST FIRST` (takeovers included) starts no fix round, and `loops next` prints `continue`. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last. Tests are matched by file and name; no named failing test, a cut failing-test list or any other failing test starts a fix round. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
+- **Strict, no exceptions:** the end of a group is where a build can stop (verify budget exhausted, session lost, `/bkit-ship` resume) → it must hold a tree that passes the unit gate. No expected-red declaration. One exception: after a clean verify, a gate red only on tests that unticked later-group tasks name in `TEST FIRST` (takeovers included) starts no fix round; `loops next` prints `continue`. Those tests must pass in the later group's gate, or the holistic gate if that group is last. Match file and name, one each; no named failing test, a cut list or any other failing test starts a fix round. A project's gate must report every failed stage. Otherwise a red gate is an ordering defect (signature change split from callers, deletion before replacement, tests deferred to a later task): `@bkit-plan-generate` orders its groups to keep every group gate green, putting the tasks in one group when it cannot. A red gate whose failing tests also fail on the base commit is not an ordering defect of the branch: the pause says so and recommends `Stop`, the owner fixes `dev` (adopt mode: merges `dev` into the branch) and resumes, and the resume re-runs the gate.
 
 ### Test-first
 
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index e64a5779a..a79bd9e97 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -15,7 +15,8 @@ export { LOOPS, buildLoops, findLoopByCheckFix, OTHER_FIX_TESTS, loopGateStep, f
 const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
 /**
  * Whether a red gate's `test-run` row names failing tests (`{file} > {name}`), the list is whole,
- * and an unticked task of a group after `group` names each one in TEST FIRST.
+ * and an unticked task of a group after `group` names each one in TEST FIRST. One planned test
+ * covers at most one failing test: a name that fits several covers none.
  */
 function redOnLaterTestsOnly(gate, statusPath, group) {
     const { failedTests } = gate;
@@ -29,11 +30,12 @@ function redOnLaterTestsOnly(gate, statusPath, group) {
     const later = parsePlanBlocks(plan.text)
         .tasks.filter((t) => !t.done && t.group > group)
         .flatMap((t) => t.testFirst?.tests ?? []);
-    return failedTests.every((label) => {
+    const fits = (planned, label) => {
         const [file, ...name] = String(label).split(" > ");
-        return later.some((t) => path.posix.normalize(t.test) === path.posix.normalize(file) &&
-            sameTestName(t.name, name.join(" > ")));
-    });
+        return (path.posix.normalize(planned.test) === path.posix.normalize(file) &&
+            sameTestName(planned.name, name.join(" > ")));
+    };
+    return failedTests.every((label) => later.some((t) => fits(t, label) && failedTests.filter((other) => fits(t, other)).length === 1));
 }
 export const loopsCommand = {
     noun: "loops",
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index ea901ac14..600a74aaf 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -910,50 +910,262 @@ function ledgerRowProblems(root, text) {
         },
     ];
 }
-/** A line without its list marker and bold marks, its spaces collapsed. */
-const conditionText = (line) => line
-    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
-    .replace(/\*\*|__/g, "")
-    .replace(/\s+/g, " ")
-    .trim();
+/** A line with its tabs as spaces up to the next Markdown tab stop. */
+function expandTabs(line) {
+    let out = "";
+    for (const char of line)
+        out += char === "\t" ? " ".repeat(4 - (out.length % 4)) : char;
+    return out;
+}
+/** The start of a quote or a list item, with the spaces before its content. */
+const CONTAINER_START = /^ {0,3}(?:(>) ?|(?:[-*+]|\d{1,9}[.)])(?: {1,4}(?=\S)| |$))/;
+/** The container starts that end an open paragraph: a quote, or an item with text, numbered 1 if at all. */
+const INTERRUPTS_PARAGRAPH = /^ *(?:>|(?:[-*+]|1[.)]) +\S)/;
+/** A blank line, heading, fence, thematic break or comment: none of them continues a paragraph. */
+const ENDS_PARAGRAPH = /^ {0,3}(?:#{1,6}(?: |$)|`{3,}[^`]*$|~{3}|<!--|([-*_])(?: *\1){2,} *$)|^ *$/;
+/** A line's text inside the open containers, and how many of them it continues. */
+function insideContainers(line, containers) {
+    let rest = line;
+    let depth = 0;
+    for (const prefix of containers) {
+        const m = prefix.exec(rest);
+        if (m === null)
+            break;
+        rest = rest.slice(m[0].length);
+        depth++;
+    }
+    return { rest, depth };
+}
+/**
+ * The last line of a comment block opened at line `at`, and the text after its `-->`: null when
+ * another comment opens on a later line first. Null when its containers end before a `-->`.
+ */
+function commentEnd(lines, at, containers) {
+    const opener = lines[at];
+    const same = opener.indexOf("-->", opener.indexOf("<!--") + 2);
+    if (same >= 0)
+        return { last: at, tail: opener.slice(same + 3) };
+    let nested = false;
+    for (let i = at + 1; i < lines.length; i++) {
+        const line = lines[i];
+        if (insideContainers(line, containers).depth < containers.length)
+            return null;
+        const [before, ...after] = line.split("-->");
+        nested ||= before.includes("<!--");
+        if (after.length > 0)
+            return { last: i, tail: nested ? null : after.join("-->") };
+    }
+    return null;
+}
+/**
+ * A paragraph or heading without its HTML comments. A marker in a code span stays, and so does
+ * one that no `-->` follows before the next `<!--`.
+ */
+const withoutComments = (text) => text.replace(/(`+)[^`]*\1|<!--(?:-?>|(?:(?!<!--)[\s\S])*?-->)/g, (m) => m.startsWith("`") ? m : "");
+/**
+ * A pair of emphasis marks and the text between them. A `*` mark between two letters or digits
+ * can open or close a pair, as in Markdown; a `_` mark inside a word is text.
+ */
+const EMPHASIS = /(?<![\p{L}\p{N}\\*_])(\*{1,3}|_{1,3})(?!\s)(.*?)(?<![\s\\])\1(?![*_])(?:(?![\p{L}\p{N}])|(?<=[\p{L}\p{N}]\*{1,3})(?<=[\p{L}\p{N}]\1))|(?<=[\p{L}\p{N}])(\*{1,3})(?=[\p{L}\p{N}])(.*?)(?<![\s\\*])\3(?![*_])(?:(?![\p{L}\p{N}])|(?<=[\p{L}\p{N}]\*{1,3}))/gu;
+/** A condition without emphasis marks, link brackets and escapes outside code spans, its spaces collapsed. */
+function plainText(text) {
+    const spans = [];
+    let plain = text.replace(/(`+)[^`]*\1/g, (span) => `\u0000${spans.push(span) - 1}\u0000`);
+    for (let before = ""; before !== plain;) {
+        before = plain;
+        plain = plain.replace(EMPHASIS, "$2$4");
+    }
+    return plain
+        .replace(/<((?:https?:\/\/|mailto:)[^\s<>]+)>/g, "$1")
+        .replace(/\\(?=[!-/:-@[-`{-~])/g, "")
+        .replace(/\u0000(\d+)\u0000/g, (_, n) => spans[Number(n)])
+        .replace(/\s+/g, " ")
+        .trim();
+}
+/** A table row with one space of padding per cell and one dash per separator run. */
+const tableRow = (line) => `| ${line
+    .trim()
+    .replace(/^\||(?<!\\)\|$/g, "")
+    .split(/(?<!\\)\|/)
+    .map((cell) => cell.trim().replace(/^(:?)-+(:?)$/, "$1-$2"))
+    .join(" | ")} |`;
+const LIST_MARKER = /^\s*(?:[-*+]|\d+[.)])(?:\s+|$)/;
+const TASK_BOX = /^\s*\[[ xX]\](?:\s+|$)/;
+const THEMATIC_BREAK = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
 /**
- * The accepted conditions of a build input file: each line of its last `Success Criteria`
- * section, and each line anywhere in it that starts with `Decided (owner`.
+ * The headings and items of a Markdown text in order. An item is a list item or a paragraph with
+ * its wrapped lines, one table row or one fenced line; a `Decided (owner` line starts its own.
+ * A code fence ends with the quote or list item it opens in, and a heading inside one is an item.
+ * Quote marks and HTML comments are left out. A comment that starts its line, list item or quote
+ * may run over any lines inside it; one that opens after text ends with its paragraph. A comment
+ * that is never closed stays as text.
+ */
+function markdownBlocks(text) {
+    const blocks = [];
+    let item = [];
+    /** Whether `item` holds an open paragraph, which a plain line continues. */
+    let paragraph = false;
+    const add = (value) => {
+        if (value !== "")
+            blocks.push({ item: value });
+    };
+    const isRow = (line) => line.trimStart().startsWith("|");
+    const close = () => {
+        let part = [];
+        const flush = () => {
+            add(plainText(part.join(" ")));
+            part = [];
+        };
+        for (const line of withoutComments(item.join("\n")).split("\n")) {
+            if (isRow(line)) {
+                flush();
+                add(plainText(tableRow(line)));
+                continue;
+            }
+            if (plainText(line).startsWith("Decided (owner"))
+                flush();
+            part.push(line);
+        }
+        flush();
+        item = [];
+        paragraph = false;
+    };
+    const lines = text.split(/\r?\n/).map(expandTabs);
+    /** The prefix that continues each open quote and list item, outermost first. */
+    let containers = [];
+    let fence = null;
+    /** Whether the line above opened a container and holds nothing else. */
+    let emptyStart = false;
+    /** The last line of a comment kept as text because another one opens inside it. */
+    let keptUntil = -1;
+    for (let i = 0; i < lines.length; i++) {
+        let { rest, depth } = insideContainers(lines[i], containers);
+        // A fence ends with the quote or list item it opens in, and with a comment kept as text.
+        if (depth < containers.length || i === keptUntil + 1)
+            fence = null;
+        if (fence === null) {
+            // A blank line right after an empty list marker ends that item.
+            if (emptyStart && depth === containers.length && rest.trim() === "")
+                depth--;
+            const inParagraph = paragraph && depth === containers.length;
+            const inner = containers.slice(0, depth);
+            while (!THEMATIC_BREAK.test(rest)) {
+                const start = CONTAINER_START.exec(rest);
+                if (start === null)
+                    break;
+                if (inParagraph && inner.length === depth && !INTERRUPTS_PARAGRAPH.test(rest))
+                    break;
+                const width = Math.max(start[0].length, start[0].trimEnd().length + 1);
+                inner.push(start[1] === undefined ? new RegExp(`^(?: {${width}}| *$)`) : /^ {0,3}> ?/);
+                rest = rest.slice(start[0].length);
+            }
+            if (inner.length > depth)
+                close();
+            emptyStart = inner.length > depth && rest.trim() === "";
+            // A plain line below an open paragraph continues it, whatever its indentation.
+            if (!paragraph || ENDS_PARAGRAPH.test(rest))
+                containers = inner;
+            if (/^ {0,3}<!--/.test(rest)) {
+                close();
+                const end = commentEnd(lines, i, containers);
+                if (typeof end?.tail === "string") {
+                    if (end.tail.trim() !== "")
+                        item.push(end.tail);
+                    i = end.last;
+                }
+                else {
+                    add(plainText(rest));
+                    keptUntil = Math.max(keptUntil, end?.last ?? -1);
+                }
+                continue;
+            }
+        }
+        // Four spaces make a line code or text, not a fence.
+        const next = rest.startsWith("    ") ? fence : nextFence(rest, fence);
+        if (next !== null || fence !== null) {
+            close();
+            if (next === fence)
+                add(rest.replace(/\s+/g, " ").trim());
+            fence = next;
+            continue;
+        }
+        const heading = /^ {0,3}(#{1,6})\s+(.*)$/.exec(rest);
+        if (heading !== null) {
+            close();
+            const title = withoutComments(heading[2]).trim();
+            if (containers.length > 0)
+                add(plainText(title));
+            // An indented heading neither opens nor ends a section.
+            else if (rest.startsWith("#"))
+                blocks.push({ level: heading[1].length, title });
+        }
+        else if (rest.trim() === "" || THEMATIC_BREAK.test(rest)) {
+            close();
+        }
+        else {
+            // Indented code is an item, but not a paragraph.
+            const continued = paragraph || !rest.startsWith("    ");
+            const bare = rest.replace(LIST_MARKER, "");
+            // A comment never runs from one table row into the next.
+            if (bare !== rest || isRow(item[0] ?? ""))
+                close();
+            item.push(item.length === 0 ? bare.replace(TASK_BOX, "") : bare);
+            paragraph = continued;
+        }
+    }
+    close();
+    return blocks;
+}
+/**
+ * The accepted conditions of a build input file: each item of its last `Success Criteria`
+ * section, and each item anywhere in it that starts with `Decided (owner`.
  */
 function acceptedConditions(input) {
     let criteria = [];
     const decided = [];
     /** The heading level of the open `Success Criteria` section; 0 outside one. */
     let level = 0;
-    let fence = null;
-    for (const line of input.split(/\r?\n/)) {
-        const fenced = fence !== null;
-        fence = nextFence(line, fence);
-        const heading = fenced || fence !== null ? null : /^(#{1,6})\s+(.*)$/.exec(line);
-        if (heading !== null) {
-            if (/^\**Success Criteria\**:?$/i.test(heading[2].trim())) {
-                level = heading[1].length;
+    for (const block of markdownBlocks(input)) {
+        if ("title" in block) {
+            if (/^\**Success Criteria\**:?$/i.test(block.title)) {
+                level = block.level;
                 criteria = [];
             }
-            else if (heading[1].length <= level)
+            else if (block.level <= level)
                 level = 0;
-            continue;
         }
-        const text = conditionText(line);
-        if (text === "" || text.startsWith("<!--"))
-            continue;
-        if (text.startsWith("Decided (owner"))
-            decided.push(text);
+        else if (block.item.startsWith("Decided (owner"))
+            decided.push(block.item);
         else if (level > 0)
-            criteria.push(text);
+            criteria.push(block.item);
     }
     return [...new Set([...criteria, ...decided])];
 }
-/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+/** The text a `### Dropped` item may add after its condition: a link to the replacing comment. */
+const REPLACEMENT_LINK = /^[\s(—–:-]*(?:(?:replaced|superseded|dropped)\s+(?:by|in)\s*:?\s*)?(?:\[[^\]]*\]\()?https?:\/\/[^\s)]+[).]*$/i;
+/**
+ * One plan-check problem for each accepted condition of the input that no whole plan item holds.
+ * An item under `Dropped` may add a link to the replacing comment.
+ */
 function acceptedProblems(input, plan) {
-    const held = plan.split(/\r?\n/).map(conditionText);
+    const held = new Set();
+    const dropped = [];
+    let level = 0;
+    for (const block of markdownBlocks(plan)) {
+        if ("title" in block) {
+            if (/^\**Dropped\**:?$/i.test(block.title))
+                level = block.level;
+            else if (block.level <= level)
+                level = 0;
+            continue;
+        }
+        held.add(block.item);
+        if (level > 0)
+            dropped.push(block.item);
+    }
     return acceptedConditions(input)
-        .filter((condition) => !held.some((line) => line.includes(condition)))
+        .filter((condition) => !held.has(condition) &&
+        !dropped.some((item) => item.startsWith(condition) && REPLACEMENT_LINK.test(item.slice(condition.length))))
         .map((condition) => ({
         line: 1,
         kind: "accepted",
@@ -3433,7 +3645,7 @@ export const testsCommand = {
                 {
                     name: "input",
                     type: "string",
-                    help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+                    help: "the build input file: also refuse a converted plan that lost or changed an item of its last Success Criteria section or a `Decided (owner` line, comparing whole items without list or emphasis marks, line wraps, link brackets, table padding or HTML comments; an item under Dropped may add its replacing link",
                 },
                 {
                     name: "no-packing",
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 5779fd576..a30722d6f 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -525,3 +525,6 @@
 {"schema":3,"ts":1798597227808,"firstTs":1798550778807,"updates":2,"kind":"failure","key":"cross-group-test-dependency","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-plan-review-1.md",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md"],"category":"correctness","severity":"MEDIUM","status":"CLOSED","summary":"A build has no route for a red test that only a later task group can clear","description":"The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears.","remediation":"Fixed in #1316: after a clean verify, a group gate red only on tests that later groups' open tasks name in TEST FIRST goes on to that group without a fix round."}
 {"schema":3,"ts":1798597227811,"firstTs":1797820025525,"updates":2,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Solved in #1316: a red gate whose every named failing test a later group's open task names goes on to that group, also on a gate re-run. Not solved: a red without a named failing test, such as a type error inside a planned test, still starts a fix round, and decisions route looks for pending takeovers in the current group only.","status":"OPEN"}
 {"schema":3,"ts":1798598606947,"firstTs":1798598606947,"updates":1,"kind":"failure","key":"plan-task-ledger-rows-refused-for-build-execute-agent","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316","docs/plans/202612/1316-build-takeover-gaps-plan.md",".bkit/jsonl.md"],"category":"workflow","severity":"MEDIUM","summary":"A plan task that adds a decision row or closes a deferral row cannot be finished by the build's execute agent, because the ledger writer check refuses it","description":"Task 4 of the #1316 plan asks for a docs/decisions.jsonl row and a closed docs/deferrals.jsonl row. bkit ledgers append refuses both for bkit-build-plan-tasks and accepts the failures rows of the same task.","remediation":"Route such rows to the build orchestrator or a ledger utility agent, or have the plan review refuse a task that asks the execute agent for them.","status":"OPEN"}
+{"schema":3,"ts":1798608047935,"firstTs":1798608047935,"updates":1,"kind":"failure","key":"plan-check-misses-a-fence-that-opens-after-a-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts"],"category":"correctness","severity":"MEDIUM","summary":"tests plan-check --input does not see a code fence that opens right after a list marker, so its closing fence hides every later Success Criteria heading","description":"markdownBlocks passes the line with its list marker to nextFence. For the input `- ```js` / `  x` / `  ``` ` the first line is read as text and the closing fence as an opening one, so a later Success Criteria section is not compared and a plan that lost a criterion passes. A fence in a quote also stays open after the quote ends.","remediation":"Pass the text inside the open containers (insideContainers) to nextFence, and end a fence when its list item or quote ends.","status":"OPEN"}
+{"schema":3,"ts":1798612529449,"firstTs":1798608047935,"updates":2,"kind":"failure","key":"plan-check-misses-a-fence-that-opens-after-a-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/logs/1316-build-takeover-gaps/build-plan-gaps-remediate-2-3-log.md"],"category":"correctness","severity":"MEDIUM","summary":"tests plan-check --input does not see a code fence that opens right after a list marker, so its closing fence hides every later Success Criteria heading","description":"markdownBlocks passes the line with its list marker to nextFence. For the input `- ```js` / `  x` / `  ``` ` the first line is read as text and the closing fence as an opening one, so a later Success Criteria section is not compared and a plan that lost a criterion passes. A fence in a quote also stays open after the quote ends.","remediation":"Fixed: markdownBlocks reads fences on the text inside the open containers and ends a fence with its list item or quote. Test: `plan-check ends a code fence with the quote or list item it opens in`.","status":"CLOSED"}
+{"schema":3,"ts":1798616426916,"firstTs":1798616426916,"updates":1,"kind":"failure","key":"second-used-up-verify-pause-refuses-its-own-gap-items","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/decisions.ts",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/workflows/bkit-build.md"],"category":"workflow","severity":"MEDIUM","summary":"At a second used-up verify pause, a decision file with one question per gap can never pass `decisions check`","description":"Decision Pause step 2 of bkit-build.md asks for one question per verify gap. When an earlier pause of the same loop and group had already met the limit, `decisions counts` (repeatStop in decisions.ts) always builds the loop question with the options Try again and Stop. `itemProblem` in open-decision.ts refuses that loop question as soon as the file holds an item, with the message that it was built for a different question count, and running `decisions counts` again gives the same result. Seen in the #1316 build at group 2, verify attempt 5.","remediation":"Let one of the two give way: accept gap items beside a Stop loop question, or have the workflow text and `decisions counts` say that a repeated used-up pause takes no items.","status":"OPEN"}
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 8d1406bfe..6be09c92b 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -605,6 +605,42 @@ export function writeStaticJunit(reportDir, stage, xml) {
   return target;
 }
 
+/** The modification time of each JUnit report under `reportDir` that holds a failing case. */
+function failingReports(reportDir) {
+  const found = new Map();
+  if (!reportDir || !fs.existsSync(reportDir)) return found;
+  for (const name of fs.readdirSync(reportDir, { recursive: true })) {
+    if (!name.endsWith(".xml")) continue;
+    const file = path.join(reportDir, name);
+    if (/<(?:failure|error)\b/.test(fs.readFileSync(file, "utf-8")))
+      found.set(file, fs.statSync(file, { bigint: true }).mtimeNs);
+  }
+  return found;
+}
+
+/**
+ * Returns `stage(name, code)`, called right after each stage runs: a non-zero code adds `name` to
+ * `failed` and, when the stage wrote no failing case into `reportDir`, writes one that names it.
+ */
+function stageRecorder(reportDir, failed) {
+  let seen = failingReports(reportDir);
+  return (name, code) => {
+    if (code !== 0) {
+      failed.push(name);
+      const reported = [...failingReports(reportDir)].some(
+        ([file, time]) => seen.get(file) !== time,
+      );
+      if (!reported)
+        writeStaticJunit(
+          reportDir,
+          `stage-${name.replace(/[^\w.-]/g, "-")}`,
+          buildStaticJunitXml(name, [], { exitCode: code }),
+        );
+    }
+    seen = failingReports(reportDir);
+  };
+}
+
 function runStaticStage(
   stage,
   cmd,
@@ -702,9 +738,7 @@ function runCli() {
     reportDir && kind !== "vitest" ? path.join(reportDir, `${kind}-${process.pid}.xml`) : "";
 
   const failed = [];
-  const stage = (name, code) => {
-    if (code !== 0) failed.push(name);
-  };
+  const stage = stageRecorder(reportDir, failed);
 
   if (plan.fullVitestUnit) {
     stage(
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index ddb9b6c29..da96e3c83 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -81,6 +81,16 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
     body,
     [
       'printf "%s | lock=%s\\n" "$*" "$LOCAL_STACK_LOCK_WAIT_S" >> "$MECHANICAL_CALLS"',
+      // A stage that fails and writes its own failing case, as a Vitest run does.
+      'if [ -n "$MECHANICAL_OWN_REPORT" ]; then',
+      '  case "$*" in "related --run"*)',
+      '    mkdir -p "$BKIT_TEST_REPORT_DIR"',
+      '    printf "%s" "$MECHANICAL_OWN_REPORT" > "$BKIT_TEST_REPORT_DIR/vitest-$$.xml"',
+      "    exit 1 ;;",
+      "  esac",
+      "fi",
+      // Fails the one command whose arguments match exactly (`check` is part of other commands).
+      'if [ "$*" = "$MECHANICAL_FAIL_ONLY" ]; then exit 3; fi',
       'if [ -n "$MECHANICAL_FAIL" ]; then',
       '  case "$*" in *"$MECHANICAL_FAIL"*) echo "mechanical fixture failure: $*" >&2; exit 3 ;; esac',
       "fi",
@@ -91,7 +101,7 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
   return {
     repo,
     calls: () => (existsSync(log) ? readFileSync(log, "utf-8") : ""),
-    run: (files, fail = "") => {
+    run: (files, fail = "", env = {}) => {
       rmSync(log, { force: true });
       return spawnSync(
         process.execPath,
@@ -106,6 +116,7 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
             MECHANICAL_CALLS: log,
             MECHANICAL_FAIL: fail,
             LOCAL_STACK_LOCK_WAIT_S: "23",
+            ...env,
           },
         },
       );
@@ -763,3 +774,171 @@ test("both gate and template emit parseable JUnit XML for warning-only lint, sco
     assert.match(fallbackCases[0].detail, /fatal <config> error/);
   }
 });
+
+/** A new empty report folder, removed when the test ends. */
+function reportDirectory(t) {
+  const dir = mkdtempSync(join(tmpdir(), "bkit-gate-reports-"));
+  t.after(() => rmSync(dir, { recursive: true, force: true }));
+  return dir;
+}
+
+/** The names of the failing cases in `dir`, sorted; none when no report holds a failure. */
+const failingNames = (dir) => (reportFailures(dir) ?? []).map((c) => c.name).sort();
+
+/** `names` is exactly one failing case, and it names `stage`. */
+function assertOnlyStage(names, stage, message) {
+  assert.equal(names.length, 1, `${message}: ${JSON.stringify(names)}`);
+  assert.match(names[0], new RegExp(`\\b${stage}\\b`), message);
+}
+
+/** `names` is the stage's own failing case and one more that names `stage`, in either order. */
+function assertOwnCaseAndStage(names, stage, message) {
+  assert.equal(names.length, 2, `${message}: ${JSON.stringify(names)}`);
+  assert.ok(names.includes("later group assertion"), `${message}: ${JSON.stringify(names)}`);
+  assert.ok(
+    names.some((name) => new RegExp(`\\b${stage}\\b`).test(name)),
+    `${message}: ${JSON.stringify(names)}`,
+  );
+}
+
+const ownFailingReport =
+  '<testsuite tests="1" failures="1"><testcase name="later group assertion">' +
+  '<failure message="red"/></testcase></testsuite>';
+
+test("every failing stage writes a JUnit case", (t) => {
+  const fx = mechanicalGateFixture(t);
+  const manifest = JSON.parse(readFileSync(join(fx.repo, "package.json"), "utf-8"));
+  manifest.scripts["bkit:lint:prose"] = "bkit ci prose --glob='docs/**/*.md'";
+  writeFileSync(join(fx.repo, "package.json"), JSON.stringify(manifest));
+  const inputs = [".bkit/core/.agents/docs.md", ".bkit/core/engine/example.ts", "docs/changed.md"];
+  const gateRun = (files, { exact = "", fail = "", own = "" } = {}) => {
+    const reports = reportDirectory(t);
+    const res = fx.run(files, fail, {
+      BKIT_TEST_REPORT_DIR: reports,
+      MECHANICAL_FAIL_ONLY: exact,
+      MECHANICAL_OWN_REPORT: own,
+    });
+    return { res, out: res.stdout + res.stderr, names: failingNames(reports) };
+  };
+
+  const clean = gateRun(inputs);
+  assert.equal(clean.res.status, 0, clean.out);
+  assert.deepEqual(clean.names, []);
+
+  for (const [stage, how] of [
+    ["slop", { exact: "bkit:slop:delta" }],
+    ["prose", { exact: "ci prose --glob=docs/changed.md" }],
+    // A Vitest run that fails before it writes its report.
+    ["related", { fail: "related --run" }],
+    ["instructions", { exact: ".bkit/core/engine/tools/instructions.ts" }],
+    ["mirror", { exact: "check" }],
+    ["graph", { exact: "bkit:graph:check" }],
+    // Stages that write their own report get no second case.
+    ["lint", { fail: "--type-aware" }],
+    ["types", { exact: "typecheck" }],
+  ]) {
+    const red = gateRun(inputs, how);
+    assert.equal(red.res.status, 1, `${stage}: ${red.out}`);
+    assertOnlyStage(red.names, stage, `${stage}: ${red.out}`);
+  }
+
+  // The ceiling test is missing, so the named stage fails without running anything.
+  mkdirSync(join(fx.repo, ".bkit/core/prompts"), { recursive: true });
+  writeFileSync(join(fx.repo, ".bkit/core/prompts/a.md"), "# Prompt\n");
+  const missing = gateRun([".bkit/core/prompts/a.md"]);
+  assert.equal(missing.res.status, 1, missing.out);
+  assert.ok(
+    missing.names.some((name) => /\bnamed\b/.test(name)),
+    `named: ${JSON.stringify(missing.names)} ${missing.out}`,
+  );
+
+  // A stage with its own failing case keeps that one only, and a second red stage still shows.
+  writeFileSync(join(fx.repo, "docs/changed.md"), "| A | B |\n| --- | --- |\n| a | b |\n");
+  const tables = gateRun(["docs/changed.md"], { own: ownFailingReport });
+  assert.equal(tables.res.status, 1, tables.out);
+  assertOwnCaseAndStage(tables.names, "tables", tables.out);
+});
+
+/**
+ * A scratch consumer holding the template gate with two stages of its own added: `licences`, and
+ * `audit`, which writes its own report. `LICENCES_EXIT` and `AUDIT_EXIT` set their exit codes.
+ */
+function templateGateFixture(t) {
+  const repo = gitRepo(t, { "src/a.ts": "export const a = 1;\n" });
+  const template = readFileSync(
+    join(root, ".bkit/templates/scripts/ci/bkit-gate-changed.mjs"),
+    "utf-8",
+  );
+  const exitWith = (name) => `["-e", "process.exit(Number(process.env.${name} || 0))"]`;
+  const added = [
+    `  stage("licences", run("licences", process.execPath, ${exitWith("LICENCES_EXIT")}));`,
+    `  stage("audit", runStaticStage("audit", process.execPath, ${exitWith("AUDIT_EXIT")}, { reportDir }));`,
+    "",
+    "  if (failed.length > 0) {",
+  ].join("\n");
+  const copy = template.replace("  if (failed.length > 0) {", () => added);
+  assert.notEqual(copy, template, "the template no longer holds the anchor for an added stage");
+  mkdirSync(join(repo, "scripts/ci"), { recursive: true });
+  writeFileSync(join(repo, "scripts/ci/bkit-gate-changed.mjs"), copy);
+  const bin = join(repo, "node_modules/.bin");
+  mkdirSync(bin, { recursive: true });
+  for (const name of ["vitest", "prettier"])
+    symlinkSync(join(root, "tests/fixtures/gh/bin/gh"), join(bin, name));
+  const body = join(repo, "tool.sh");
+  writeFileSync(
+    body,
+    [
+      'case "$*" in',
+      '  "related --run"*)',
+      '    for arg in "$@"; do',
+      '      case "$arg" in --outputFile.junit=*) out="${arg#*=}" ;; esac',
+      "    done",
+      '    if [ -n "$TEMPLATE_OWN_REPORT" ]; then',
+      '      mkdir -p "$BKIT_TEST_REPORT_DIR"',
+      '      printf "%s" "$TEMPLATE_OWN_REPORT" > "$out"',
+      "      exit 1",
+      "    fi",
+      '    exit "${RELATED_EXIT:-0}" ;;',
+      "esac",
+      "exit 0",
+      "",
+    ].join("\n"),
+  );
+  return (env = {}) => {
+    const reports = reportDirectory(t);
+    const res = spawnSync(process.execPath, ["scripts/ci/bkit-gate-changed.mjs", "src/a.ts"], {
+      cwd: repo,
+      encoding: "utf-8",
+      env: {
+        ...process.env,
+        BKIT_FAKE_TOOL_SCRIPT: body,
+        BKIT_TEST_REPORT_DIR: reports,
+        ...env,
+      },
+    });
+    return { res, out: res.stdout + res.stderr, names: failingNames(reports) };
+  };
+}
+
+test("the template gate writes a JUnit case for a failing stage without a report", (t) => {
+  const gateRun = templateGateFixture(t);
+
+  const clean = gateRun();
+  assert.equal(clean.res.status, 0, clean.out);
+  assert.deepEqual(clean.names, []);
+
+  for (const [stage, env] of [
+    ["licences", { LICENCES_EXIT: "3" }],
+    ["related", { RELATED_EXIT: "3" }],
+    // Its own report already holds the failure, so no second case.
+    ["audit", { AUDIT_EXIT: "3" }],
+  ]) {
+    const red = gateRun(env);
+    assert.equal(red.res.status, 1, `${stage}: ${red.out}`);
+    assertOnlyStage(red.names, stage, `${stage}: ${red.out}`);
+  }
+
+  const both = gateRun({ TEMPLATE_OWN_REPORT: ownFailingReport, LICENCES_EXIT: "3" });
+  assert.equal(both.res.status, 1, both.out);
+  assertOwnCaseAndStage(both.names, "licences", both.out);
+});
