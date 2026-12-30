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
index 563e532fb..23c42cb36 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3539,6 +3539,483 @@ describe("bkit tests plan-check", () => {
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
+  /** An input of a session prompt heading and then `lines`. */
+  const writeLines = (...lines: string[]) =>
+    fs.writeFileSync(path.join(cwd, "input.md"), ["## Session Prompt", "", ...lines].join("\n"));
+  /** The plan check could not read the input and names its line `line`. */
+  const unreadAt = (line: number) => ({
+    code: 1,
+    problems: [
+      expect.objectContaining({
+        message: expect.stringMatching(new RegExp(`could not read the input.*\\b${line}\\b`)),
+      }),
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
+  it("plan-check accepts rare Markdown forms that change nothing", async () => {
+    /** The criteria lines of the input, then the plan's. */
+    const forms: Array<[string[], string[]]> = [
+      // A bold mark beside an underscore of a name.
+      [["- The **snake**_case_name field is kept."], ["- The snake_case_name field is kept."]],
+      // A wrap before a number, in the plan and in the input.
+      [
+        ["- The gate stops after 30. Then it ends."],
+        ["- The gate stops after", "  30. Then it ends."],
+      ],
+      [
+        ["- The gate stops after", "  30. Then it ends."],
+        ["- The gate stops after 30. Then it ends."],
+      ],
+      // A wrap before a table bar.
+      [["- Run `a | b` to test."], ["- Run `a", "  | b` to test."]],
+      [["- Choose a | b here."], ["- Choose a", "  | b here."]],
+    ];
+    for (const [input, plan] of forms) {
+      writeInput(input, []);
+      converted("## Success Criteria", "", ...plan);
+      expect(await compared(), JSON.stringify([input, plan])).toEqual(HELD);
+    }
+  });
+
+  it("plan-check refuses a change inside rare Markdown forms", async () => {
+    const table = (row: string) => ["| Case | Result |", "|---|---|", row];
+    /** The criteria lines of the input, the changed plan's, and text of the lost condition. */
+    const forms: Array<[string[], string[], string]> = [
+      // A changed number at the start of a wrapped line.
+      [
+        ["- The gate stops after", "  30. Then it ends."],
+        ["- The gate stops after", "  60. Then it ends."],
+        "The gate stops after",
+      ],
+      // Text after an escaped comment marker is visible.
+      [["- Keep \\<!-- a --> here."], ["- Keep \\<!-- b --> here."], "Keep"],
+      // Underscores in two table cells are not one pair of marks.
+      [table("| _a | b_ |"), table("| a | b |"), "_a"],
+      // Marks inside a double-backtick code span are code.
+      [["- Keep ``_a_ ` b`` here."], ["- Keep ``a ` b`` here."], "_a_"],
+      // These asterisks pair with nothing, so Markdown shows them.
+      [["- Pass **kwargs and a*b on."], ["- Pass *kwargs and ab on."], "kwargs"],
+    ];
+    for (const [input, plan, lost] of forms) {
+      writeInput(input, []);
+      converted("## Success Criteria", "", ...plan);
+      expect(await compared(), JSON.stringify([input, plan])).toEqual(lostOnly(lost));
+    }
+  });
+
+  it("plan-check says it could not read an input whose criteria heading the parser misses", async () => {
+    const criteria = ["", "- A b c.", "- D e f.", ""];
+    converted("## Success Criteria", ...criteria);
+    const writeRaw = (...lines: string[]) =>
+      fs.writeFileSync(path.join(cwd, "input.md"), ["## Session Prompt", "", ...lines].join("\n"));
+
+    for (const [before, heading] of [
+      // The heading is part of the HTML block that `</details>` starts.
+      [["Build it.", "", "</details>"], "## Success Criteria"],
+      // Markdown accepts no non-breaking space after the `##`.
+      [["Build it.", ""], "##\u00a0Success Criteria"],
+    ] as Array<[string[], string]>) {
+      writeRaw(...before, heading, ...criteria);
+      // The missed heading is the only such line of the input.
+      const at = lineOf("input.md", heading);
+      const r = await compared();
+      expect(r.code, JSON.stringify([before, heading])).toBe(1);
+      expect(r.problems).toEqual([
+        expect.objectContaining({ message: expect.stringContaining("could not read the input") }),
+      ]);
+      expect(r.problems[0].message).toMatch(new RegExp(`\\b${at}\\b`));
+    }
+
+    // Control: a heading inside a closed code block or a comment is no heading.
+    writeRaw(
+      ...["```md", "## Success Criteria", "- X y z.", "```", ""],
+      ...["<!--", "## Success Criteria", "- Q r s.", "-->", ""],
+      "## Success Criteria",
+      ...criteria,
+    );
+    expect(await compared()).toEqual(HELD);
+  });
+
+  it("plan-check refuses a change in a wide table row, a link title or a decision below a table", async () => {
+    const table = (row: string) => ["| Case | Result |", "|---|---|", row];
+    const link = (title: string) => [`- See [https://a.b/c](https://a.b/c "${title}").`];
+    const decided = "**Decided (owner, x):** Keep it.";
+    /**
+     * The input's criteria and the lines below its open questions, the plan's unchanged and changed
+     * lines, and text of the lost condition.
+     */
+    const forms: Array<[string[], string[], string[], string[], string]> = [
+      // A `|` in a code span without a backslash makes a cell beyond the header.
+      [
+        table("| x | Run `a | b` then stop |"),
+        [],
+        table("| x | Run `a | b` then stop |"),
+        table("| x | Run `a | b` then go on |"),
+        "then stop",
+      ],
+      // The title of a link whose text equals its address.
+      [link("one"), [], link("one"), link("two"), "https://a.b/c"],
+      // Markdown reads a line directly below a table as one more row. This table is no criterion,
+      // so only the decision counts.
+      [[KEPT], [...table("| c | d |"), decided], [KEPT, "", decided], [KEPT], "Keep it."],
+    ];
+    for (const [criteria, below, same, changed, lost] of forms) {
+      writeInput(criteria, below);
+      converted("## Success Criteria", "", ...same);
+      expect(await compared(), JSON.stringify([criteria, same])).toEqual(HELD);
+      converted("## Success Criteria", "", ...changed);
+      expect(await compared(), JSON.stringify([criteria, changed])).toEqual(lostOnly(lost));
+    }
+  });
+
+  it("plan-check accepts a link text with emphasis and an escaped bracket", async () => {
+    const see = (text: string) => `- See [${text} page](https://a.b/c).`;
+    writeInput([see("the **a** \\[b\\]")], []);
+    converted("## Success Criteria", "", see("the a \\[b\\]"));
+    expect(await compared()).toEqual(HELD);
+
+    // A changed link text is still refused.
+    converted("## Success Criteria", "", see("the a \\[c\\]"));
+    expect(await compared()).toEqual(lostOnly("See"));
+  });
+
+  it("plan-check says it could not read an input whose open code block is closed by a later one", async () => {
+    converted("## Success Criteria", "", "- A b c.");
+    // The indented closing marks leave the list item, so they open a block that hides the criteria.
+    const open = ["1. Run the command:", "   ```bash", "npm test", "   ```", ""];
+    const criteria = ["## Success Criteria", "", "- A b c.", "- D e f.", ""];
+
+    for (const marks of ["```js", "```"]) {
+      writeLines(...open, ...criteria, marks, "x();", "```");
+      // The first missed line of the input is the hidden heading.
+      const at = lineOf("input.md", "## Success Criteria");
+      expect(await compared(), marks).toEqual(unreadAt(at));
+    }
+  });
+
+  it("plan-check reports a missed heading between comment marks that are no comment", async () => {
+    converted("## Success Criteria", "", "- A b c.");
+
+    // Marks in a code span, or behind a backslash, open no comment.
+    for (const opening of ["Write `<!--` here.", "Write \\<!-- here."]) {
+      // The heading is part of the HTML block that `</details>` starts.
+      writeLines(
+        ...[opening, "", "</details>"],
+        ...["## Success Criteria", "", "- A b c.", "- D e f.", ""],
+        "End it with `-->`.",
+      );
+      const at = lineOf("input.md", "## Success Criteria");
+      expect(await compared(), opening).toEqual(unreadAt(at));
+    }
+  });
+
+  it("plan-check accepts a criteria heading quoted in an indented or a four-mark code block", async () => {
+    converted("## Success Criteria", "", "- A b c.", "- D e f.");
+    const criteria = ["", "## Success Criteria", "", "- A b c.", "- D e f.", ""];
+
+    for (const quoted of [
+      // The four marks close only at four marks, so the three-mark block inside is text.
+      ["````md", "```md", "## Success Criteria", "- X y z.", "```", "````"],
+      // An indented block has no closing marks to miss.
+      ["    ## Success Criteria", "    - X y z."],
+    ]) {
+      writeLines("Build it.", "", ...quoted, ...criteria);
+      expect(await compared(), JSON.stringify(quoted)).toEqual(HELD);
+    }
+  });
+
+  it("plan-check accepts a bold Success criteria line that is no heading", async () => {
+    converted("## Success Criteria", "", "- A b c.");
+
+    // A line without a `#` is no missed heading.
+    for (const line of ["- **Success criteria:**", "**Success Criteria**"]) {
+      writeLines("Build it.", "", line);
+      expect(await compared(), line).toEqual(HELD);
+    }
+
+    // Control: the heading that `</details>` hides holds a `#`, so it is still reported.
+    writeLines("Build it.", "", "</details>", "## Success Criteria", "", "- A b c.");
+    const at = lineOf("input.md", "## Success Criteria");
+    expect(await compared()).toEqual(unreadAt(at));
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
index 7aeeba9c4..cb1e9006a 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -22,6 +22,8 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
+import { Lexer, lexer, walkTokens, type Token } from "marked";
+
 import {
   BKIT_GATE_CHANGED_SCRIPT,
   BKIT_LINT_FILE_SCRIPT,
@@ -71,7 +73,6 @@ import {
   derivedTestMatrix,
   fenceNeverClosed,
   isEngineAppendedGroupTitle,
-  nextFence,
   parsePlanBlocks,
   reuseInventory,
   spanValue,
@@ -1241,48 +1242,198 @@ function ledgerRowProblems(root: string, text: string): PlanProblem[] {
   ];
 }
 
-/** A line without its list marker and bold marks, its spaces collapsed. */
-const conditionText = (line: string) =>
-  line
-    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
-    .replace(/\*\*|__/g, "")
-    .replace(/\s+/g, " ")
-    .trim();
+/** An HTML comment, up to the first `-->` that no other `<!--` precedes. */
+const COMMENT = /<!--(?:-?>|(?:(?!<!--)[\s\S])*?-->)/g;
+
+/** A line with only the words `Success Criteria` and marks, and one that starts an owner decision. */
+const CRITERIA_LINE = /^[^\p{L}\p{N}]*Success\s+Criteria[^\p{L}\p{N}]*$/iu;
+const DECIDED_LINE = /^(?:[^\p{L}\p{N}]|\d+[.)]|\[[xX]\])*Decided\s+\(owner/u;
+/**
+ * A fenced code block with closing marks and no line that opens another block, also behind list or
+ * quote marks: closing marks below such a line belong to that other block.
+ */
+const CLOSED_CODE =
+  /^ {0,3}(`{3,}(?!`)|~{3,}(?!~))(?:(?!\n(?:[ \t>*+-]|\d+[.)])*\1[`~]*\s*[^\s`~])[\s\S])*\n {0,3}\1[`~]*\s*$/;
+
+/**
+ * Inline Markdown as its visible text: no comments, emphasis marks or escapes. Code spans and
+ * other marks stay as written. A link keeps its address and title, unless its text is the address
+ * and it has no title.
+ */
+function inlineText(tokens: Token[]): string {
+  const parts = tokens.map((token) => {
+    if (token.type === "br") return "\n";
+    if (token.type === "checkbox") return "";
+    if (token.type === "html") return token.raw.replace(COMMENT, "");
+    if (token.type === "escape") return token.text;
+    const inner = "tokens" in token ? inlineText(token.tokens ?? []) : "";
+    if (token.type === "strong" || token.type === "em") return inner;
+    if (token.type === "link") {
+      if (!token.raw.startsWith("[") || (inner === token.href && !token.title)) return inner;
+      return `[${inner}](${token.href}${token.title ? ` "${token.title}"` : ""})`;
+    }
+    if (inner === "" || !("text" in token)) return token.raw;
+    return token.raw.replace(token.text, () => inner);
+  });
+  return parts.join("");
+}
+
+/** `closed` is set only for a line of a code block. */
+type MarkdownBlock = { level: number; title: string } | { item: string; closed?: boolean };
 
 /**
- * The accepted conditions of a build input file: each line of its last `Success Criteria`
- * section, and each line anywhere in it that starts with `Decided (owner`.
+ * The headings and items of a Markdown text in order. An item is a paragraph, table row or code
+ * line; a line that starts with `Decided (owner` starts its own. A heading that is underlined or
+ * inside a quote or list is an item, and an indented one is left out. A comment that is never
+ * closed stays as text. An indented code block is always closed, and one left open keeps its empty
+ * lines, so that it always has an item.
  */
-function acceptedConditions(input: string): string[] {
+function markdownBlocks(tokens: Token[], nested = false): MarkdownBlock[] {
+  const items = (lines: string[], closed?: boolean): MarkdownBlock[] =>
+    lines.flatMap((line) =>
+      line.trim() || closed === false ? [{ item: line.trim().replace(/\s+/g, " "), closed }] : [],
+    );
+  return tokens.flatMap((token): MarkdownBlock[] => {
+    if (["space", "hr", "checkbox"].includes(token.type)) return [];
+    if (token.type === "heading" && !nested && /^ *#/.test(token.raw))
+      return token.raw.startsWith("#")
+        ? [{ level: token.depth, title: inlineText(token.tokens ?? []).trim() }]
+        : [];
+    if (token.type === "list") return markdownBlocks(token.items, true);
+    if (token.type === "blockquote" || token.type === "list_item")
+      return markdownBlocks(token.tokens ?? [], true);
+    if (token.type === "table") {
+      // Read from the raw lines, because the token drops the cells beyond the header.
+      const cell = (raw: string) =>
+        inlineText(Lexer.lexInline(raw.replaceAll("\\|", "|").trim())).replaceAll("|", "\\|");
+      const row = (line: string) => {
+        const cells = line.split(/(?<!\\)\|/).map(cell);
+        return cells.join(" | ").replace(/^ \| |[ |]+$/g, "");
+      };
+      const lines = token.raw.trim().split("\n");
+      return items([lines[0]!, ...lines.slice(2)].map(row));
+    }
+    if (token.type === "code") {
+      const closed = token.codeBlockStyle === "indented" || CLOSED_CODE.test(token.raw);
+      return items(token.text.split("\n"), closed);
+    }
+    if (token.type === "html" && /^ *<!--/.test(token.raw)) {
+      // At most one leading space, so that the text after an indented comment is no code block.
+      const rest = token.raw.replace(COMMENT, "").replace(/^ +/, " ");
+      return markdownBlocks(lexer(rest.replaceAll("<!--", "\\<!--")), nested);
+    }
+    const text = inlineText("tokens" in token ? (token.tokens ?? []) : [token]);
+    return items(text.split(/\n(?=\s*Decided \(owner)/));
+  });
+}
+
+/**
+ * The accepted conditions of a build input file: each item of its last `Success Criteria`
+ * section, and each item anywhere in it that starts with `Decided (owner`. `read` counts those
+ * items and the `Success Criteria` lines read as a heading or a criterion. It also counts those
+ * lines in closed code, but only when the input leaves no code block open.
+ */
+function acceptedConditions(input: string): { conditions: string[]; read: number } {
   let criteria: string[] = [];
   const decided: string[] = [];
+  let read = 0;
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
+  const blocks = markdownBlocks(lexer(input));
+  const open = blocks.some((block) => "item" in block && block.closed === false);
+  for (const block of blocks) {
+    if ("title" in block) {
+      if (CRITERIA_LINE.test(block.title)) {
+        read++;
+        level = block.level;
         criteria = [];
-      } else if (heading[1]!.length <= level) level = 0;
-      continue;
+      } else if (block.level <= level) level = 0;
+    } else if (block.item.startsWith("Decided (owner")) {
+      read++;
+      decided.push(block.item);
+    } else {
+      if (level > 0 && block.item) criteria.push(block.item);
+      if (CRITERIA_LINE.test(block.item) && (level > 0 || (block.closed && !open))) read++;
     }
-    const text = conditionText(line);
-    if (text === "" || text.startsWith("<!--")) continue;
-    if (text.startsWith("Decided (owner")) decided.push(text);
-    else if (level > 0) criteria.push(text);
   }
-  return [...new Set([...criteria, ...decided])];
+  return { conditions: [...new Set([...criteria, ...decided])], read };
+}
+
+/**
+ * A Markdown text without the comments that the parser reads as such, each line in its place. For
+ * the parser, each comment starts with its own position, which shows the ones that it returns.
+ */
+function withoutComments(text: string): string {
+  const placed = text.replace(COMMENT, (c, at) => c.replace(/^<!--(?!-?>)/, `$&${at}:`));
+  let read = "";
+  walkTokens(lexer(placed), (token) => {
+    if (token.type === "html") read += token.raw.match(COMMENT)?.join("") ?? "";
+  });
+  return text.replace(COMMENT, (c, at) => (read.includes(`<!--${at}:`) ? c.replace(/./g, "") : c));
+}
+
+/**
+ * The number of the first input line outside the parser's comments that looks like a
+ * `Success Criteria` heading or an owner decision but that the reader misses: the reader's count
+ * stays the same when the line's words are changed. Only a line with a `#` looks like a heading. A
+ * line also counts when it looks like one without the comment marks that the parser reads as text,
+ * such as those in a code block.
+ */
+function unreadLine(input: string, read: number): number | undefined {
+  const lines = input.split(/\r\n|\r|\n/);
+  const text = lines.join("\n");
+  const bare = text.replace(COMMENT, (c) => c.replace(/./g, ""));
+  const shown = [withoutComments(text), bare].map((t) => t.split("\n"));
+  const looks = (l: string) => (l.includes("#") && CRITERIA_LINE.test(l)) || DECIDED_LINE.test(l);
+  const at = lines.findIndex((_, i) => {
+    if (!shown.some((s) => looks(s[i]!))) return false;
+    const changed = lines.map((l, j) => (j === i ? l.replace(/Success|Decided/gi, "x") : l));
+    return acceptedConditions(changed.join("\n")).read === read;
+  });
+  return at < 0 ? undefined : at + 1;
 }
 
-/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+/** The text a `### Dropped` item may add after its condition: a link to the replacing comment. */
+const REPLACEMENT_LINK =
+  /^[\s(—–:-]*(?:(?:replaced|superseded|dropped)\s+(?:by|in)\s*:?\s*)?(?:\[[^\]]*\]\()?https?:\/\/[^\s)]+[).]*$/i;
+
+/**
+ * One plan-check problem for each accepted condition of the input that no whole plan item holds,
+ * or only one for an input the reader misses a line of. An item under `Dropped` may add a link to
+ * the replacing comment.
+ */
 function acceptedProblems(input: string, plan: string): PlanProblem[] {
-  const held = plan.split(/\r?\n/).map(conditionText);
-  return acceptedConditions(input)
-    .filter((condition) => !held.some((line) => line.includes(condition)))
+  const { conditions, read } = acceptedConditions(input);
+  const unread = unreadLine(input, read);
+  if (unread !== undefined)
+    return [
+      {
+        line: 1,
+        kind: "accepted",
+        message: `could not read the input: its line ${unread} looks like a Success Criteria heading or an owner decision, but Markdown does not read it as one — correct that line or the lines above it in the input`,
+      },
+    ];
+  const held = new Set<string>();
+  const dropped: string[] = [];
+  let level = 0;
+  for (const block of markdownBlocks(lexer(plan))) {
+    if ("title" in block) {
+      if (/^\**Dropped\**:?$/i.test(block.title)) level = block.level;
+      else if (block.level <= level) level = 0;
+      continue;
+    }
+    held.add(block.item);
+    if (level > 0) dropped.push(block.item);
+  }
+  return conditions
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
@@ -4281,7 +4432,7 @@ export const testsCommand: CommandSpec = {
         {
           name: "input",
           type: "string",
-          help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+          help: "the build input file: also refuse a converted plan that lost or changed an item of its last Success Criteria section or a `Decided (owner` line, comparing whole items without list or emphasis marks, line wraps, link brackets, table padding or HTML comments; an item under Dropped may add its replacing link. An input is refused as unreadable, with the line number, when a `Success Criteria` line with a `#` or a `Decided (owner` line is not read as such",
         },
         {
           name: "no-packing",
@@ -4295,7 +4446,7 @@ export const testsCommand: CommandSpec = {
           "[{group, title, tasks, tests, kb}]: each group's tasks, planned TEST FIRST tests and size",
         tasks: "[{task, group, tests, files}]: each task's planned tests and distinct test files",
         problems:
-          "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only) — each refuses the plan",
+          "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only: a lost condition, or an input line the check could not read) — each refuses the plan",
         existence:
           "[{line, task, message}]: READ / UPDATE / DELETE files or symbols not found; refuses only with --existence=refuse",
         existing:
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f35a7516b..e28168250 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -18,3 +18,23 @@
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
+{"schema":3,"ts":1798618453662,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":31,"lastConfirmed":1798618453662}
+{"schema":3,"ts":1798621264023,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":32,"lastConfirmed":1798621264023}
+{"schema":3,"ts":1798622478011,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":33,"lastConfirmed":1798622478011}
+{"schema":3,"ts":1798623909583,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":34,"lastConfirmed":1798623909583}
+{"schema":3,"ts":1798624962342,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":35,"lastConfirmed":1798624962342}
+{"schema":3,"ts":1798625917081,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":36,"lastConfirmed":1798625917081}
+{"schema":3,"ts":1798626899313,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":37,"lastConfirmed":1798626899313}
+{"schema":3,"ts":1798626912944,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":38,"lastConfirmed":1798626912944}
+{"schema":3,"ts":1798627703837,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":39,"lastConfirmed":1798627703837}
+{"schema":3,"ts":1798629860587,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":40,"lastConfirmed":1798629860587}
diff --git a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
index f823f8e23..4f13c51d5 100644
--- a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
+++ b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
@@ -392,6 +392,44 @@ function run(stage, cmd, args, env = process.env) {
   return res.status ?? 1;
 }
 
+/** The modification time of each JUnit report under `reportDir` that holds a failing case. */
+function failingReports(reportDir) {
+  const found = new Map();
+  if (!reportDir || !fs.existsSync(reportDir)) return found;
+  for (const name of fs.readdirSync(reportDir, { recursive: true })) {
+    if (!name.endsWith(".xml")) continue;
+    const file = path.join(reportDir, name);
+    const stat = fs.statSync(file, { bigint: true, throwIfNoEntry: false });
+    if (stat?.isFile() && /<(?:failure|error)\b/.test(fs.readFileSync(file, "utf-8")))
+      found.set(file, stat.mtimeNs);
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
@@ -501,9 +539,7 @@ function runCli() {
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
index ea901ac14..5a2570c73 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -20,6 +20,7 @@ import { createHash, randomBytes } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { Lexer, lexer, walkTokens } from "marked";
 import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../../install/manifest.js";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
@@ -32,7 +33,7 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings.js";
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
-import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, nextFence, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
+import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 import { RED_PROVEN, RED_STEP, baselineDiff, blobText, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, lineDiff, redKey, resolveContainedPath, sameTestName, testBlock, testSpan, } from "./test-identity.js";
@@ -910,50 +911,195 @@ function ledgerRowProblems(root, text) {
         },
     ];
 }
-/** A line without its list marker and bold marks, its spaces collapsed. */
-const conditionText = (line) => line
-    .replace(/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/, "")
-    .replace(/\*\*|__/g, "")
-    .replace(/\s+/g, " ")
-    .trim();
+/** An HTML comment, up to the first `-->` that no other `<!--` precedes. */
+const COMMENT = /<!--(?:-?>|(?:(?!<!--)[\s\S])*?-->)/g;
+/** A line with only the words `Success Criteria` and marks, and one that starts an owner decision. */
+const CRITERIA_LINE = /^[^\p{L}\p{N}]*Success\s+Criteria[^\p{L}\p{N}]*$/iu;
+const DECIDED_LINE = /^(?:[^\p{L}\p{N}]|\d+[.)]|\[[xX]\])*Decided\s+\(owner/u;
 /**
- * The accepted conditions of a build input file: each line of its last `Success Criteria`
- * section, and each line anywhere in it that starts with `Decided (owner`.
+ * A fenced code block with closing marks and no line that opens another block, also behind list or
+ * quote marks: closing marks below such a line belong to that other block.
+ */
+const CLOSED_CODE = /^ {0,3}(`{3,}(?!`)|~{3,}(?!~))(?:(?!\n(?:[ \t>*+-]|\d+[.)])*\1[`~]*\s*[^\s`~])[\s\S])*\n {0,3}\1[`~]*\s*$/;
+/**
+ * Inline Markdown as its visible text: no comments, emphasis marks or escapes. Code spans and
+ * other marks stay as written. A link keeps its address and title, unless its text is the address
+ * and it has no title.
+ */
+function inlineText(tokens) {
+    const parts = tokens.map((token) => {
+        if (token.type === "br")
+            return "\n";
+        if (token.type === "checkbox")
+            return "";
+        if (token.type === "html")
+            return token.raw.replace(COMMENT, "");
+        if (token.type === "escape")
+            return token.text;
+        const inner = "tokens" in token ? inlineText(token.tokens ?? []) : "";
+        if (token.type === "strong" || token.type === "em")
+            return inner;
+        if (token.type === "link") {
+            if (!token.raw.startsWith("[") || (inner === token.href && !token.title))
+                return inner;
+            return `[${inner}](${token.href}${token.title ? ` "${token.title}"` : ""})`;
+        }
+        if (inner === "" || !("text" in token))
+            return token.raw;
+        return token.raw.replace(token.text, () => inner);
+    });
+    return parts.join("");
+}
+/**
+ * The headings and items of a Markdown text in order. An item is a paragraph, table row or code
+ * line; a line that starts with `Decided (owner` starts its own. A heading that is underlined or
+ * inside a quote or list is an item, and an indented one is left out. A comment that is never
+ * closed stays as text. An indented code block is always closed, and one left open keeps its empty
+ * lines, so that it always has an item.
+ */
+function markdownBlocks(tokens, nested = false) {
+    const items = (lines, closed) => lines.flatMap((line) => line.trim() || closed === false ? [{ item: line.trim().replace(/\s+/g, " "), closed }] : []);
+    return tokens.flatMap((token) => {
+        if (["space", "hr", "checkbox"].includes(token.type))
+            return [];
+        if (token.type === "heading" && !nested && /^ *#/.test(token.raw))
+            return token.raw.startsWith("#")
+                ? [{ level: token.depth, title: inlineText(token.tokens ?? []).trim() }]
+                : [];
+        if (token.type === "list")
+            return markdownBlocks(token.items, true);
+        if (token.type === "blockquote" || token.type === "list_item")
+            return markdownBlocks(token.tokens ?? [], true);
+        if (token.type === "table") {
+            // Read from the raw lines, because the token drops the cells beyond the header.
+            const cell = (raw) => inlineText(Lexer.lexInline(raw.replaceAll("\\|", "|").trim())).replaceAll("|", "\\|");
+            const row = (line) => {
+                const cells = line.split(/(?<!\\)\|/).map(cell);
+                return cells.join(" | ").replace(/^ \| |[ |]+$/g, "");
+            };
+            const lines = token.raw.trim().split("\n");
+            return items([lines[0], ...lines.slice(2)].map(row));
+        }
+        if (token.type === "code") {
+            const closed = token.codeBlockStyle === "indented" || CLOSED_CODE.test(token.raw);
+            return items(token.text.split("\n"), closed);
+        }
+        if (token.type === "html" && /^ *<!--/.test(token.raw)) {
+            // At most one leading space, so that the text after an indented comment is no code block.
+            const rest = token.raw.replace(COMMENT, "").replace(/^ +/, " ");
+            return markdownBlocks(lexer(rest.replaceAll("<!--", "\\<!--")), nested);
+        }
+        const text = inlineText("tokens" in token ? (token.tokens ?? []) : [token]);
+        return items(text.split(/\n(?=\s*Decided \(owner)/));
+    });
+}
+/**
+ * The accepted conditions of a build input file: each item of its last `Success Criteria`
+ * section, and each item anywhere in it that starts with `Decided (owner`. `read` counts those
+ * items and the `Success Criteria` lines read as a heading or a criterion. It also counts those
+ * lines in closed code, but only when the input leaves no code block open.
  */
 function acceptedConditions(input) {
     let criteria = [];
     const decided = [];
+    let read = 0;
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
+    const blocks = markdownBlocks(lexer(input));
+    const open = blocks.some((block) => "item" in block && block.closed === false);
+    for (const block of blocks) {
+        if ("title" in block) {
+            if (CRITERIA_LINE.test(block.title)) {
+                read++;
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
-        else if (level > 0)
-            criteria.push(text);
+        else if (block.item.startsWith("Decided (owner")) {
+            read++;
+            decided.push(block.item);
+        }
+        else {
+            if (level > 0 && block.item)
+                criteria.push(block.item);
+            if (CRITERIA_LINE.test(block.item) && (level > 0 || (block.closed && !open)))
+                read++;
+        }
     }
-    return [...new Set([...criteria, ...decided])];
+    return { conditions: [...new Set([...criteria, ...decided])], read };
 }
-/** One plan-check problem for each accepted condition of the input that no plan line holds. */
+/**
+ * A Markdown text without the comments that the parser reads as such, each line in its place. For
+ * the parser, each comment starts with its own position, which shows the ones that it returns.
+ */
+function withoutComments(text) {
+    const placed = text.replace(COMMENT, (c, at) => c.replace(/^<!--(?!-?>)/, `$&${at}:`));
+    let read = "";
+    walkTokens(lexer(placed), (token) => {
+        if (token.type === "html")
+            read += token.raw.match(COMMENT)?.join("") ?? "";
+    });
+    return text.replace(COMMENT, (c, at) => (read.includes(`<!--${at}:`) ? c.replace(/./g, "") : c));
+}
+/**
+ * The number of the first input line outside the parser's comments that looks like a
+ * `Success Criteria` heading or an owner decision but that the reader misses: the reader's count
+ * stays the same when the line's words are changed. Only a line with a `#` looks like a heading. A
+ * line also counts when it looks like one without the comment marks that the parser reads as text,
+ * such as those in a code block.
+ */
+function unreadLine(input, read) {
+    const lines = input.split(/\r\n|\r|\n/);
+    const text = lines.join("\n");
+    const bare = text.replace(COMMENT, (c) => c.replace(/./g, ""));
+    const shown = [withoutComments(text), bare].map((t) => t.split("\n"));
+    const looks = (l) => (l.includes("#") && CRITERIA_LINE.test(l)) || DECIDED_LINE.test(l);
+    const at = lines.findIndex((_, i) => {
+        if (!shown.some((s) => looks(s[i])))
+            return false;
+        const changed = lines.map((l, j) => (j === i ? l.replace(/Success|Decided/gi, "x") : l));
+        return acceptedConditions(changed.join("\n")).read === read;
+    });
+    return at < 0 ? undefined : at + 1;
+}
+/** The text a `### Dropped` item may add after its condition: a link to the replacing comment. */
+const REPLACEMENT_LINK = /^[\s(—–:-]*(?:(?:replaced|superseded|dropped)\s+(?:by|in)\s*:?\s*)?(?:\[[^\]]*\]\()?https?:\/\/[^\s)]+[).]*$/i;
+/**
+ * One plan-check problem for each accepted condition of the input that no whole plan item holds,
+ * or only one for an input the reader misses a line of. An item under `Dropped` may add a link to
+ * the replacing comment.
+ */
 function acceptedProblems(input, plan) {
-    const held = plan.split(/\r?\n/).map(conditionText);
-    return acceptedConditions(input)
-        .filter((condition) => !held.some((line) => line.includes(condition)))
+    const { conditions, read } = acceptedConditions(input);
+    const unread = unreadLine(input, read);
+    if (unread !== undefined)
+        return [
+            {
+                line: 1,
+                kind: "accepted",
+                message: `could not read the input: its line ${unread} looks like a Success Criteria heading or an owner decision, but Markdown does not read it as one — correct that line or the lines above it in the input`,
+            },
+        ];
+    const held = new Set();
+    const dropped = [];
+    let level = 0;
+    for (const block of markdownBlocks(lexer(plan))) {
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
+    return conditions
+        .filter((condition) => !held.has(condition) &&
+        !dropped.some((item) => item.startsWith(condition) && REPLACEMENT_LINK.test(item.slice(condition.length))))
         .map((condition) => ({
         line: 1,
         kind: "accepted",
@@ -3433,7 +3579,7 @@ export const testsCommand = {
                 {
                     name: "input",
                     type: "string",
-                    help: "the build input file: also refuse a converted plan that lost a line of its last Success Criteria section or a line starting `Decided (owner`, comparing without list markers, bold marks or extra spaces",
+                    help: "the build input file: also refuse a converted plan that lost or changed an item of its last Success Criteria section or a `Decided (owner` line, comparing whole items without list or emphasis marks, line wraps, link brackets, table padding or HTML comments; an item under Dropped may add its replacing link. An input is refused as unreadable, with the line number, when a `Success Criteria` line with a `#` or a `Decided (owner` line is not read as such",
                 },
                 {
                     name: "no-packing",
@@ -3445,7 +3591,7 @@ export const testsCommand = {
                 plan: "the plan file checked (as given)",
                 groups: "[{group, title, tasks, tests, kb}]: each group's tasks, planned TEST FIRST tests and size",
                 tasks: "[{task, group, tests, files}]: each task's planned tests and distinct test files",
-                problems: "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only) — each refuses the plan",
+                problems: "[{line, kind, message}]: format | stray | field | depends | cap | packing | inventory | matrix | supersession | markers | ledger (--ledger-rows only) | accepted (--input only: a lost condition, or an input line the check could not read) — each refuses the plan",
                 existence: "[{line, task, message}]: READ / UPDATE / DELETE files or symbols not found; refuses only with --existence=refuse",
                 existing: "[{line, task, test, name}]: planned tests of open tasks whose name a test in their file already carries, takeovers left out; reported only, never refuses",
                 takeovers: "[{task, from, test, name, line, sameGroup}]: planned tests a later task names that an earlier task (`from`, the nearest) also names; reported only, never refuses",
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 0a54b2590..355127042 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1250,3 +1250,5 @@
 {"schema":3,"ts":1798584159509,"firstTs":1798584159509,"updates":1,"kind":"decision","key":"1320-node-floor-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569","https://github.com/cbartens/bkit/issues/1320"],"summary":"The owner accepted the plan of #1320 with three corrections and six protected edits, `.nvmrc` at 24.24.0 and Node >=24.22.0 as the minimum.","description":"Both Cursor `environment.json` files put the pinned Node first on PATH before the install command, with one test. The two cloud Dockerfiles change only in a comment.","rationale":"answered by owner (2026-12-29, chat): Q8 A, Q13 A and Q14 A.","alternatives":"Keep the old minimum; or raise the minimum to 24.24.0 as well.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798584159510,"firstTs":1798584159510,"updates":1,"kind":"decision","key":"1367-repeat-install-without-ci-after-removing-own-node-modules","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1367#issuecomment-8189791859","https://github.com/cbartens/bkit/issues/1367"],"summary":"When pnpm asks to rebuild `node_modules` in a new worktree, bkit removes only that worktree's own real `node_modules` folders and repeats the install without `CI=true`.","description":"It replaces the first approved approach. `CI=true` let pnpm delete files outside the worktree in 4 of 5 risky cases tested with pnpm 10.34.9; the new approach kept them in all 5.","rationale":"answered by owner (2026-12-29, chat): Q1 A, replaced by Q10 A.","alternatives":"Repeat with `CI=true` behind a check of the folders pnpm would delete, which missed folders that pnpm picks by its own rules.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798599033840,"firstTs":1798599033840,"updates":1,"kind":"decision","key":"1316-interrupted-takeover-keeps-step-7-fallback","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"status":"ACTIVE","type":"workflow","category":"workflow","summary":"A takeover interrupted inside another group's tests resumes at Step 7 of the takeover group, and its rows do not record a return group.","rationale":"The owner accepted this with the plan of #1316 (Task 4) in managed run #1147 on 2026-12-30: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360","alternatives":"Record the calling step and group on the takeover rows, so that resume returns to them.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798619614177,"firstTs":1798619614177,"updates":1,"kind":"decision","key":"1316-plan-check-reads-markdown-with-marked","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884",".bkit/core/engine/commands/workflow/tests.ts","package.json"],"status":"ACTIVE","type":"technical","category":"workflow","summary":"`bkit tests plan-check` reads Markdown with the package `marked`, not with a reader of its own.","description":"`marked` is a runtime dependency with an exact version. A short reader over its tokens gives the headings and items that the plan check compares. One rule stays bkit's own: a `Success Criteria` heading after a code block without its own end is reported as `could not read the input`.","rationale":"The owner answered \"Q67 A\" in the manager's chat of managed run #1147 on 2026-12-30. Six checks of the hand-written reader found 1, 1, 1, 1, 2 and 7 gaps, each rarer than the last (`Decision order` steps 5 and 6).","alternatives":"Keep the hand-written reader and accept or repair its rare gaps.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798628860858,"firstTs":1798628860858,"updates":1,"kind":"decision","key":"1316-plan-check-reader-limits-accepted-missed-heading-needs-hash","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8218551392",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-10.md"],"status":"ACTIVE","type":"technical","category":"workflow","summary":"The reader of `bkit tests plan-check` keeps three known limits, and a missed heading counts only when its line has a `#`.","description":"Two forms refuse a good plan: a closed code block that quotes a `Success Criteria` heading with a comment on the same line, and one that quotes the heading and holds a line that only looks like the opening of another block. One form passes a lost condition: a criteria section indented as a whole by four spaces, which Markdown reads as code. A bold line such as `- **Success criteria:**` is no missed heading.","rationale":"accepted by owner: \"Q70 A\" in the manager's chat of managed run #1147 on 2026-12-30, for Task 8 of 1316-build-takeover-gaps, step 8, verify attempt 9 (`Decision order` step 6). None of 376 stored files has one of the three forms, and three rounds of fixes each turned up new rare forms.","alternatives":"Repair both refusals in one more round, or accept them without the `#` condition.","decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d4a3b6799..e0d90a976 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1057,3 +1057,13 @@
 {"schema":3,"ts":1798601644254,"firstTs":1798601644254,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1480-b1cf412f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1316-build-takeover-gaps"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A manager can answer `Fix now` on a planned test found wrong a second time, a question only the owner may answer, when its recommendation line mentions a protected or sensitive file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1480: A manager can answer `Fix now` on a planned test found wrong a second time, a question only the owner may answer, when its recommendation line mentions a protected or sensitive file. Done when: `whoMayAnswer` gives a `test-wrong` hard blocker to the owner in every wording in which it gives a `test-loosened` one to the owner","source":".bkit/core/engine/commands/workflow/open-decision.ts:1480","status":"OPEN"}
 {"schema":3,"ts":1798601644255,"firstTs":1798601644255,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1256-8f0e1aa1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1316-build-takeover-gaps"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Anyone who can comment on the issue can write a line in the owner's decision form, or a new Success Criteria section, and the plan check then refuses every plan without that line and stops checking the owner's own criteria","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:1256: Anyone who can comment on the issue can write a line in the owner's decision form, or a new Success Criteria section, and the plan check then refuses every plan without that line and stops checking the owner's own criteria. Done when: `tests plan-check --input` takes accepted conditions from the session prompt, the issue description and the existing plan, and never from an issue comment, also when a comment holds a line shaped like another part's heading. A comment can then neither add an accepted condition nor replace the description's Success Criteria. The flag's help, `.bkit/core/.bkit/trackers.md` and `.bkit/core/.bkit/workflows.md` say so, any convert prompt edit stays within the approved `prompts` word limit, and the existing `plan-check` tests still pass.. Tests: `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check takes no accepted condition from an issue comment` fails on a plan that keeps every condition of the description being refused for the comment's `Decided (owner` line; `.bkit/core/engine/commands/workflow/tests.test.ts` `a comment's Success Criteria do not replace the description's` fails on a plan that lost a criterion of the description being accepted","remediation":"`tests plan-check --input` takes accepted conditions from the session prompt, the issue description and the existing plan, and never from an issue comment, also when a comment holds a line shaped like another part's heading. A comment can then neither add an accepted condition nor replace the description's Success Criteria. The flag's help, `.bkit/core/.bkit/trackers.md` and `.bkit/core/.bkit/workflows.md` say so, any convert prompt edit stays within the approved `prompts` word limit, and the existing `plan-check` tests still pass.","source":".bkit/core/engine/commands/workflow/tests.ts:1256","status":"OPEN"}
 {"schema":3,"ts":1798602140642,"firstTs":1798602140642,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-takeover-under-test-exception-stays-pending","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1316-build-takeover-gaps"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A takeover group stays pending although a TEST EXCEPTION covers its test, or although a later answer replaced its Fix now","description":"LOW landing-review finding, two cases in `takeoverState` of .bkit/core/engine/commands/workflow/open-decision.ts:1194. A takeover test under `TEST EXCEPTION` stays pending, because no red is ever recorded for it. A `Fix now` that a later answer replaced still counts while its task is unticked; the build challenge recorded that case under the key 1316-build-takeover-gaps-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1194-0212acfd. Done when: neither case marks a takeover group as pending.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1194","status":"OPEN"}
+{"schema":3,"ts":1798617880827,"firstTs":1798617880827,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-wrapped-line-number-read-as-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A number that starts a wrapped line of a condition is read as a list number, so the plan check passes a changed number","description":"LOW landing-review finding at .bkit/core/engine/commands/workflow/tests.ts:1443. When a condition wraps so that a line starts with a number and a dot, such as `30. ` against `60. `, the number is removed as a list marker and the two conditions compare as equal. Done when: a changed number at the start of a wrapped line is refused.","source":".bkit/core/engine/commands/workflow/tests.ts:1443","status":"OPEN"}
+{"schema":3,"ts":1798617880830,"firstTs":1798617880830,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-kept-conditions-refused-over-form","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The plan check refuses some kept conditions over their form alone: bare lines turned into bullets, tables without outer pipes, and quote marks or `[check this first]` under `### Dropped`","description":"LOW landing-review finding at .bkit/core/engine/commands/workflow/tests.ts:1329, :1446 and :1476. Each case only refuses a good plan, and the message prints the text to copy. The convert prompt asks for a quoted condition under `### Dropped` and allows an inline `[check this first]`, and the check refuses both. Done when: the three forms are accepted, and the prompt and the check agree on the form under `### Dropped`.","source":".bkit/core/engine/commands/workflow/tests.ts:1476","status":"OPEN"}
+{"schema":3,"ts":1798617880831,"firstTs":1798617880831,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-xml-folder-crashes-changed-gate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"tooling","severity":"LOW","reason":"low-severity","summary":"A folder named `*.xml` inside the report folder crashes the changed-files gate, so a green gate turns red","description":"LOW landing-review finding in both copies of the gate script: .bkit/templates/scripts/ci/bkit-gate-changed.mjs:396 and scripts/gate/bkit-gate-changed.mjs:609. The search for failing reports reads every entry whose name ends in `.xml` as a file. Done when: a folder with such a name is skipped in both copies.","source":".bkit/templates/scripts/ci/bkit-gate-changed.mjs:396","status":"OPEN"}
+{"schema":3,"ts":1798617880832,"firstTs":1798617880832,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-many-unclosed-comments-slow-plan-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"performance","severity":"LOW","reason":"low-severity","summary":"An input with thousands of unclosed `<!--` lines makes the plan check slow","description":"LOW landing-review finding at .bkit/core/engine/commands/workflow/tests.ts:1277. 5,000 unclosed `<!--` lines take 3.1 seconds, because each one searches the rest of the input for its end. Done when: the time grows in line with the input's length.","source":".bkit/core/engine/commands/workflow/tests.ts:1277","status":"OPEN"}
+{"schema":3,"ts":1798620944456,"firstTs":1798617880827,"updates":2,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-wrapped-line-number-read-as-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A number that starts a wrapped line of a condition is read as a list number, so the plan check passes a changed number","description":"LOW landing-review finding at .bkit/core/engine/commands/workflow/tests.ts:1443. When a condition wraps so that a line starts with a number and a dot, such as `30. ` against `60. `, the number is removed as a list marker and the two conditions compare as equal. Done when: a changed number at the start of a wrapped line is refused.","source":".bkit/core/engine/commands/workflow/tests.ts","status":"CLOSED","remediation":"Fixed in #1316: `markdownBlocks` reads the text with the package `marked`, so a number at the start of a wrapped line stays text. Test: `tests.test.ts` `plan-check refuses a change inside rare Markdown forms`."}
+{"schema":3,"ts":1798620944459,"firstTs":1798617880832,"updates":2,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-many-unclosed-comments-slow-plan-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"performance","severity":"LOW","reason":"low-severity","summary":"An input with thousands of unclosed `<!--` lines makes the plan check slow","description":"LOW landing-review finding at .bkit/core/engine/commands/workflow/tests.ts:1277. 5,000 unclosed `<!--` lines take 3.1 seconds, because each one searches the rest of the input for its end. Done when: the time grows in line with the input's length.","source":".bkit/core/engine/commands/workflow/tests.ts","status":"CLOSED","remediation":"Fixed in #1316: `markdownBlocks` lexes the text after an unclosed comment once. `bkit tests plan-check --input` took 310 ms with 5,000 unclosed `<!--` lines, 343 ms with 20,000 and 408 ms with 80,000."}
+{"schema":3,"ts":1798620944460,"firstTs":1798617880831,"updates":2,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-xml-folder-crashes-changed-gate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"tooling","severity":"LOW","reason":"low-severity","summary":"A folder named `*.xml` inside the report folder crashes the changed-files gate, so a green gate turns red","description":"LOW landing-review finding in both copies of the gate script: .bkit/templates/scripts/ci/bkit-gate-changed.mjs:396 and scripts/gate/bkit-gate-changed.mjs:609. The search for failing reports reads every entry whose name ends in `.xml` as a file. Done when: a folder with such a name is skipped in both copies.","source":".bkit/templates/scripts/ci/bkit-gate-changed.mjs:396","status":"CLOSED","remediation":"Fixed in #1316: `failingReports` skips an entry that is not a file, in both copies. Test: `scripts/gate/bkit-gate-changed.test.mjs` `both gates stay green with a folder named like a report in the report folder`."}
+{"schema":3,"ts":1798620944461,"firstTs":1798617880830,"updates":2,"kind":"deferral","key":"1316-build-takeover-gaps-landing-low-kept-conditions-refused-over-form","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The plan check refuses some kept conditions over their form alone: bare lines turned into bullets, and quote marks or `[check this first]` under `### Dropped`","description":"LOW landing-review finding in `markdownBlocks` and `REPLACEMENT_LINK` of .bkit/core/engine/commands/workflow/tests.ts. Each case only refuses a good plan, and the message prints the text to copy. Bare lines below each other are one Markdown paragraph, so a plan that makes each line a bullet is refused; the plan of #1316 names this as a known limit of Task 8. The convert prompt asks for a quoted condition under `### Dropped` and allows an inline `[check this first]`, and the check refuses both. Done when: the prompt and the check agree on the form under `### Dropped`, and bare lines are accepted or the owner keeps the limit.","source":".bkit/core/engine/commands/workflow/tests.ts","status":"OPEN"}
+{"schema":3,"ts":1798622836432,"firstTs":1798622836432,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-deep-list-nesting-crashes-plan-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"About 1,000 nested list markers on one line crash `bkit tests plan-check --input`","description":"The reader of accepted conditions in .bkit/core/engine/commands/workflow/tests.ts walks nested lists by recursion, so about 1,000 list markers on one line end in a `RangeError`. The command exits 1, so nothing passes. Done when: such an input is reported as unreadable instead of crashing.","source":".bkit/core/engine/commands/workflow/tests.ts","status":"OPEN"}
+{"schema":3,"ts":1798628861578,"firstTs":1798628861578,"updates":1,"kind":"deferral","key":"1316-build-takeover-gaps-plan-check-reader-known-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1316-build-takeover-gaps","https://github.com/cbartens/bkit/issues/1316#issuecomment-8218551392"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit tests plan-check --input` misjudges three rare forms of a quoted or indented `Success Criteria` section","description":"Two forms refuse a good plan: a closed code block that quotes the heading with a comment on the same line, and one that quotes the heading and holds a line that only looks like the opening of another block. One form passes a lost condition: a criteria section indented as a whole by four spaces. The owner accepted them as known limits. Done when: the first two are accepted, and the third is read or reported.","source":".bkit/core/engine/commands/workflow/tests.ts","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 5779fd576..c36fbe381 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -525,3 +525,7 @@
 {"schema":3,"ts":1798597227808,"firstTs":1798550778807,"updates":2,"kind":"failure","key":"cross-group-test-dependency","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["docs/audits/202612/friction.md",".bkit/core/prompts/bkit-plan-review-1.md",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md"],"category":"correctness","severity":"MEDIUM","status":"CLOSED","summary":"A build has no route for a red test that only a later task group can clear","description":"The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears.","remediation":"Fixed in #1316: after a clean verify, a group gate red only on tests that later groups' open tasks name in TEST FIRST goes on to that group without a fix round."}
 {"schema":3,"ts":1798597227811,"firstTs":1797820025525,"updates":2,"kind":"failure","key":"later-group-takeover-invisible-to-gate-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1288","1288-opencode-v2-plugins","1300","https://github.com/cbartens/bkit/issues/1300","docs/plans/202612/logs/1288-opencode-v2-plugins/build-decision-1-4.md",".bkit/core/workflows/bkit-build.md"],"category":"tooling","severity":"MEDIUM","summary":"A takeover task for a planned test that keeps a group's gate red cannot fix that gate: the group cap forces it into a later group, and the gate rerun ignores later groups","description":"Group 1's gate failed only on a type error inside a planned Task 2 test (TS2339 at gateguard-opencode.test.ts:1180). The Step 9 fixer may not rewrite a planned test, so the fix needs a takeover task whose TEST FIRST names the same test. Group 1 already held the 5-task cap, so the takeover (Task 7) went into group 2. At decision pause 4 a Try again then routed with granted: false, gateRerun: true and pendingTakeovers: false: the rerun only looks for pending takeovers in the current group, so it would re-run group 1's gate with the error still in place and loop back to the same pause. Recording the answer also needed `--point=build.verify` on `decisions apply --by=headless --answer=Q1=A`; without it the command exited 2 ('--by=headless needs --point').","rootCause":"`pendingTakeovers` in `decisions route` is scoped to the current group, and the group cap (`bkit.workflows.tasks.maxPerGroup`) stops a takeover from joining a full current group. No route lets a later group's takeover run before an earlier group's gate rerun.","remediation":"Solved in #1316: a red gate whose every named failing test a later group's open task names goes on to that group, also on a gate re-run. Not solved: a red without a named failing test, such as a type error inside a planned test, still starts a fix round, and decisions route looks for pending takeovers in the current group only.","status":"OPEN"}
 {"schema":3,"ts":1798598606947,"firstTs":1798598606947,"updates":1,"kind":"failure","key":"plan-task-ledger-rows-refused-for-build-execute-agent","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316","docs/plans/202612/1316-build-takeover-gaps-plan.md",".bkit/jsonl.md"],"category":"workflow","severity":"MEDIUM","summary":"A plan task that adds a decision row or closes a deferral row cannot be finished by the build's execute agent, because the ledger writer check refuses it","description":"Task 4 of the #1316 plan asks for a docs/decisions.jsonl row and a closed docs/deferrals.jsonl row. bkit ledgers append refuses both for bkit-build-plan-tasks and accepts the failures rows of the same task.","remediation":"Route such rows to the build orchestrator or a ledger utility agent, or have the plan review refuse a task that asks the execute agent for them.","status":"OPEN"}
+{"schema":3,"ts":1798608047935,"firstTs":1798608047935,"updates":1,"kind":"failure","key":"plan-check-misses-a-fence-that-opens-after-a-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts"],"category":"correctness","severity":"MEDIUM","summary":"tests plan-check --input does not see a code fence that opens right after a list marker, so its closing fence hides every later Success Criteria heading","description":"markdownBlocks passes the line with its list marker to nextFence. For the input `- ```js` / `  x` / `  ``` ` the first line is read as text and the closing fence as an opening one, so a later Success Criteria section is not compared and a plan that lost a criterion passes. A fence in a quote also stays open after the quote ends.","remediation":"Pass the text inside the open containers (insideContainers) to nextFence, and end a fence when its list item or quote ends.","status":"OPEN"}
+{"schema":3,"ts":1798612529449,"firstTs":1798608047935,"updates":2,"kind":"failure","key":"plan-check-misses-a-fence-that-opens-after-a-list-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/logs/1316-build-takeover-gaps/build-plan-gaps-remediate-2-3-log.md"],"category":"correctness","severity":"MEDIUM","summary":"tests plan-check --input does not see a code fence that opens right after a list marker, so its closing fence hides every later Success Criteria heading","description":"markdownBlocks passes the line with its list marker to nextFence. For the input `- ```js` / `  x` / `  ``` ` the first line is read as text and the closing fence as an opening one, so a later Success Criteria section is not compared and a plan that lost a criterion passes. A fence in a quote also stays open after the quote ends.","remediation":"Fixed: markdownBlocks reads fences on the text inside the open containers and ends a fence with its list item or quote. Test: `plan-check ends a code fence with the quote or list item it opens in`.","status":"CLOSED"}
+{"schema":3,"ts":1798616426916,"firstTs":1798616426916,"updates":1,"kind":"failure","key":"second-used-up-verify-pause-refuses-its-own-gap-items","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316",".bkit/core/engine/commands/workflow/decisions.ts",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/workflows/bkit-build.md"],"category":"workflow","severity":"MEDIUM","summary":"At a second used-up verify pause, a decision file with one question per gap can never pass `decisions check`","description":"Decision Pause step 2 of bkit-build.md asks for one question per verify gap. When an earlier pause of the same loop and group had already met the limit, `decisions counts` (repeatStop in decisions.ts) always builds the loop question with the options Try again and Stop. `itemProblem` in open-decision.ts refuses that loop question as soon as the file holds an item, with the message that it was built for a different question count, and running `decisions counts` again gives the same result. Seen in the #1316 build at group 2, verify attempt 5.","remediation":"Let one of the two give way: accept gap items beside a Stop loop question, or have the workflow text and `decisions counts` say that a repeated used-up pause takes no items.","status":"OPEN"}
+{"schema":3,"ts":1798622507907,"firstTs":1798622507907,"updates":1,"kind":"failure","key":"gate-changed-test-file-ends-before-its-last-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316","scripts/gate/bkit-gate-changed.test.mjs","scripts/ci/bkit-test-limits.mjs"],"category":"testing","severity":"LOW","summary":"One run of scripts/gate/bkit-gate-changed.test.mjs ended without its last tests, so `bkit tests green` reported two passing tests as not run","description":"Seen once in the #1316 build on 2026-12-30 in a cloud container, in `bkit tests green` for group 2, attempt 7. The run ended after 114 seconds and its report held no entry for the last planned tests. The same file, unchanged, then passed 28 of 28 on its own (118 seconds) and passed in a second `bkit tests green`. The limit of 180 seconds was not reached. The cause is unknown; `--test-force-exit` is a candidate that nobody has checked.","remediation":"Find out why the runner ended early, for example by running the file repeatedly with and without `--test-force-exit`. Then make a cut-off run fail as such instead of reporting tests as not run.","status":"OPEN"}
diff --git a/docs/technology.md b/docs/technology.md
index 97abca631..c5b6f42e1 100644
--- a/docs/technology.md
+++ b/docs/technology.md
@@ -30,6 +30,7 @@ For tools supplied by a host, the version column identifies the file that declar
 | Project memory and reporting | JSON Lines and Markdown | `.bkit/core/.bkit/jsonl.md` declares the record schema. | Stores status, decisions, findings and measurements, then projects them into reports and the roadmap. |
 | Verification and cloud continuation | GitHub Actions | `.github/workflows/bkit-ci.yml` and `.github/workflows/bkit-cloud.yml` pin the actions. | Runs project checks and routes eligible cloud work. |
 | Process launching | cross-spawn | `package.json` | Launches commands from the sleep-prevention wrapper, including Windows command shims. |
+| Markdown reading in the plan check | marked | `package.json` | Reads the build input and the plan for `bkit tests plan-check --input`, which compares their accepted conditions. |
 | TypeScript execution | tsx | `package.json` | Runs engine source and fixture CLIs directly. |
 | Engine tests | Vitest and its V8 coverage provider | `package.json` | Runs unit and integration suites and measures coverage by tier. |
 | Test fixture parsing | yaml | `package.json` | Parses workflow and configuration fixtures in tests. |
diff --git a/package.json b/package.json
index 8a1faf725..2eb24263b 100644
--- a/package.json
+++ b/package.json
@@ -296,6 +296,7 @@
     }
   },
   "dependencies": {
-    "cross-spawn": "7.1.2"
+    "cross-spawn": "7.1.2",
+    "marked": "18.4.4"
   }
 }
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 4db7ca11f..80c0dba3a 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -20,6 +20,9 @@ importers:
       cross-spawn:
         specifier: 7.1.2
         version: 7.1.2
+      marked:
+        specifier: 18.4.4
+        version: 18.4.4
     devDependencies:
       '@types/node':
         specifier: 24.19.5
@@ -851,6 +854,11 @@ packages:
   magicast@0.5.5:
     resolution: {integrity: sha512-UicdXN8zQ3JHlxVq+28afMXPr1z7WNY6+7EJnzTdQWkTAlMLF5fNCCKxJHBQwGaNGR11581EiQmQzx73+MvszA==}
 
+  marked@18.4.4:
+    resolution: {integrity: sha512-ckL5Z3LCJOwBqkBvc8CyXeLTQEuudO3UPs7aqAt//ffRQX8vsX/T5aIHmyl4ppMXUwQbZCRzGCQVtlYRgPbGkA==}
+    engines: {node: '>= 20'}
+    hasBin: true
+
   merge2@1.4.1:
     resolution: {integrity: sha512-8q7VEgMJW4J8tcfVPy8g09NcQwZdbwFEqhe/WZkoIzjn/3TGDwtOCYtXGxA3O8tPzpczCCDgv+P2P5y00ZJOOg==}
     engines: {node: '>= 8'}
@@ -1601,6 +1609,8 @@ snapshots:
       '@babel/types': 7.29.8
       source-map-js: 1.2.2
 
+  marked@18.4.4: {}
+
   merge2@1.4.1: {}
 
   micromatch@4.0.8:
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 8d1406bfe..917cd8167 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -605,6 +605,43 @@ export function writeStaticJunit(reportDir, stage, xml) {
   return target;
 }
 
+/** The modification time of each JUnit report under `reportDir` that holds a failing case. */
+function failingReports(reportDir) {
+  const found = new Map();
+  if (!reportDir || !fs.existsSync(reportDir)) return found;
+  for (const name of fs.readdirSync(reportDir, { recursive: true })) {
+    if (!name.endsWith(".xml")) continue;
+    const file = path.join(reportDir, name);
+    const stat = fs.statSync(file, { bigint: true, throwIfNoEntry: false });
+    if (stat?.isFile() && /<(?:failure|error)\b/.test(fs.readFileSync(file, "utf-8")))
+      found.set(file, stat.mtimeNs);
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
@@ -702,9 +739,7 @@ function runCli() {
     reportDir && kind !== "vitest" ? path.join(reportDir, `${kind}-${process.pid}.xml`) : "";
 
   const failed = [];
-  const stage = (name, code) => {
-    if (code !== 0) failed.push(name);
-  };
+  const stage = stageRecorder(reportDir, failed);
 
   if (plan.fullVitestUnit) {
     stage(
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index ddb9b6c29..c427f5702 100644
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
@@ -763,3 +774,183 @@ test("both gate and template emit parseable JUnit XML for warning-only lint, sco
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
+
+test("both gates stay green with a folder named like a report in the report folder", (t) => {
+  const fx = mechanicalGateFixture(t);
+  const reports = reportDirectory(t);
+  mkdirSync(join(reports, "x.xml"));
+  const env = { BKIT_TEST_REPORT_DIR: reports };
+  for (const [label, res] of [
+    ["repo gate", fx.run(["docs/changed.md"], "", env)],
+    ["template gate", templateGateFixture(t)(env).res],
+  ])
+    assert.equal(res.status, 0, `${label}: ${res.stdout}${res.stderr}`);
+});
