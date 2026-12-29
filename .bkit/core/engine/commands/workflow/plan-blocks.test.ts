import * as fs from "node:fs";
import * as path from "node:path";

import { describe, expect, it } from "vitest";

import {
  codeSpan,
  derivedTestMatrix,
  extractSensitiveChanges,
  isBreakingChangesConfirmed,
  outOfScope,
  parsePlanBlocks,
  reuseInventory,
  spansOf,
  testTier,
} from "./plan-blocks";

const task = (n: number, body: string[] = [], tick = " ") => [
  `<!-- bkit:task ${n} start -->`,
  `- [${tick}] **TASK ${n}:** Task ${n} title.`,
  ...body,
  `<!-- bkit:task ${n} end -->`,
];
const group = (n: number, ...tasks: string[][]) => [
  `<!-- bkit:group ${n} start -->`,
  `### GROUP ${n}: Group ${n} title`,
  "",
  ...tasks.flatMap((t) => [...t, ""]),
  `<!-- bkit:group ${n} end -->`,
];
const lineOf = (lines: string[], text: string) => lines.indexOf(text) + 1;

describe("parsePlanBlocks", () => {
  it("DEPENDS ON reads bare task numbers, as the plan template writes them", () => {
    const body = (deps: string) => [
      `  - **DEPENDS ON:** ${deps}`,
      "  - **DONE WHEN:** done",
      "  - **TEST FIRST:** n/a — docs only",
    ];
    const lines = [
      ...group(1, task(1, body("none")), task(2, body("1")), task(3, body("1, 2"))),
      ...group(2, task(4, body("TASK 3 (its 2 fields)"))),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([]);
    expect(r.tasks.map((t) => t.dependsOn)).toEqual([[], [1], [1, 2], [3]]);
  });

  it("parses groups and tasks in order", () => {
    const lines = [
      "# Plan",
      "",
      ...group(
        1,
        task(1, [
          "  - **UPDATE:** `landPr` in `src/ship.ts`: stop with exit 7",
          "  - **READ:** `unresolvedThreads` in `src/gh.ts`",
          "  - **DONE WHEN:** ship exits 7",
          "  - **TEST FIRST:**",
          "    - `src/ship.test.ts` `blocks on threads` fails on the merge going ahead",
        ]),
        task(2, [
          "  - **CREATE:** `countThreads` in `src/gh.ts`: count open threads",
          "  - **DEPENDS ON:** TASK 1",
          "  - **DONE WHEN:** count printed",
          "  - **TEST FIRST:** n/a — docs only",
        ]),
      ),
      "",
      ...group(
        2,
        task(
          3,
          [
            "  - **DELETE:** `oldGate` in `src/ship.ts`: replaced",
            "  - **DONE WHEN:** gone",
            "  - **TEST FIRST:**",
            "    - `src/ship.test.ts` `no old gate` fails on the old gate running",
          ],
          "x",
        ),
      ),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([]);
    expect(r.groups.map((g) => [g.group, g.title, g.tasks.map((t) => t.task)])).toEqual([
      [1, "Group 1 title", [1, 2]],
      [2, "Group 2 title", [3]],
    ]);
    const [t1, t2, t3] = r.tasks;
    expect(t1).toMatchObject({
      task: 1,
      group: 1,
      title: "Task 1 title.",
      done: false,
      update: [{ symbol: "landPr", file: "src/ship.ts", what: "stop with exit 7" }],
      read: [{ symbol: "unresolvedThreads", file: "src/gh.ts", what: "" }],
      doneWhen: "ship exits 7",
      testFirst: {
        tests: [{ test: "src/ship.test.ts", name: "blocks on threads" }],
        malformed: [],
      },
    });
    expect(t2).toMatchObject({
      task: 2,
      create: [{ symbol: "countThreads", file: "src/gh.ts" }],
      dependsOn: [1],
      testFirst: { na: "docs only", tests: [] },
    });
    expect(t3).toMatchObject({ task: 3, group: 2, done: true, delete: [{ symbol: "oldGate" }] });
    expect(t1!.update[0]!.line).toBe(
      lineOf(
        lines,
        lines.find((l) => l.includes("UPDATE"))!,
      ),
    );
  });

  it("rejects a task outside a group", () => {
    const lines = ["# Plan", ...task(1, ["  - **DONE WHEN:** x"])];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([
      expect.objectContaining({ line: 2, kind: "format", message: expect.stringMatching(/group/) }),
    ]);
  });

  it("rejects mismatched start and end markers", () => {
    const lines = [
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: G",
      "<!-- bkit:task 3 start -->",
      "- [ ] **TASK 3:** T.",
      "  - **DONE WHEN:** x",
      "<!-- bkit:task 4 end -->",
      "<!-- bkit:group 1 end -->",
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toHaveLength(1);
    expect(r.errors[0]).toMatchObject({ line: 6, kind: "format" });
    expect(r.errors[0]!.message).toContain("line 3");
  });

  it("rejects a duplicate task number across groups", () => {
    const lines = [...group(1, task(4)), ...group(2, task(4))];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([
      expect.objectContaining({
        line: lines.lastIndexOf("<!-- bkit:task 4 start -->") + 1,
        message: expect.stringContaining("TASK 4"),
      }),
    ]);
  });

  it("flags task-like text outside a block", () => {
    const lines = [
      "# Plan",
      "- [ ] **Task 7:** Old style.",
      "**DONE WHEN:** loose",
      "Prose naming `**TEST FIRST:**` in code is fine.",
      ...group(1, task(1, ["  - **DONE WHEN:** x", "  - **TEST FIRST:** n/a — docs"])),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors.map((e) => [e.line, e.kind])).toEqual([
      [2, "stray"],
      [3, "stray"],
    ]);
  });

  it("a label inside a code span holding escaped backticks is prose, not a stray label", () => {
    const lines = [
      "# Plan",
      "Prose `a \\` **TASK 9:** b \\` **DONE WHEN:** c` and ``x ` **TASK 8:**`` end.",
      ...group(1, task(1, ["  - **DONE WHEN:** x", "  - **TEST FIRST:** n/a — docs"])),
    ];
    expect(parsePlanBlocks(lines.join("\n")).errors).toEqual([]);
  });

  it("ignores markers inside fenced code", () => {
    const lines = [
      "# Plan",
      "```markdown",
      ...group(9, task(9, ["  - **DONE WHEN:** example"])),
      "**Task 9:** example",
      "```",
      ...group(1, task(1, ["  - **DONE WHEN:** x"])),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([]);
    expect(r.tasks.map((t) => t.task)).toEqual([1]);
  });

  it("parses the file-only form", () => {
    const lines = group(1, task(1, ["  - **UPDATE:** `docs/x.md`: add a section"]));
    const [t] = parsePlanBlocks(lines.join("\n")).tasks;
    expect(t!.update).toEqual([{ file: "docs/x.md", what: "add a section", line: 6 }]);
  });

  it("splits TEST FIRST into one test per sub-bullet", () => {
    const lines = group(
      1,
      task(1, [
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `clamps low` fails on a low value; it passes through",
        "    - `a.test.ts` `clamps high` fails on a high value",
        "    - `b.test.ts` `stores` fails on no row",
      ]),
    );
    const [t] = parsePlanBlocks(lines.join("\n")).tasks;
    expect(t!.testFirst!.tests.map((x) => [x.test, x.name])).toEqual([
      ["a.test.ts", "clamps low"],
      ["a.test.ts", "clamps high"],
      ["b.test.ts", "stores"],
    ]);
  });

  it("a TEST FIRST name may hold escaped backticks: it reads whole, with real backticks", () => {
    const file = ".bkit/core/engine/install/modules/index.integration.test.ts";
    const lines = group(
      1,
      task(1, [
        "  - **TEST FIRST:**",
        `    - \`${file}\` \`ASK on \\\`git reset HEAD~1 --soft\\\` (a soft reset moves another agent's work) — all five hosts\` fails on the soft reset still being allowed`,
        `    - \`${file}\` \`ASK on \\\`git stash list\\\` (every stash form asks) — all five hosts\` fails on the stash being allowed`,
      ]),
    );
    const tf = parsePlanBlocks(lines.join("\n")).tasks[0]!.testFirst!;
    expect(tf.malformed).toEqual([]);
    expect(tf.tests.map((x) => [x.test, x.name])).toEqual([
      [
        file,
        "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts",
      ],
      [file, "ASK on `git stash list` (every stash form asks) — all five hosts"],
    ]);
  });

  it("a TEST FIRST name with one escaped backtick reads on past it to the closing one", () => {
    const lines = group(
      1,
      task(1, ["  - **TEST FIRST:**", "    - `a.test.ts` `splits on \\` then more` fails on x"]),
    );
    const [t] = parsePlanBlocks(lines.join("\n")).tasks;
    expect(t!.testFirst!.tests.map((x) => [x.test, x.name])).toEqual([
      ["a.test.ts", "splits on ` then more"],
    ]);
  });

  it("a backslash before no backtick stays in the name as written", () => {
    const lines = group(
      1,
      task(1, ["  - **TEST FIRST:**", "    - `a.test.ts` `reads a\\b path` fails on x"]),
    );
    const [t] = parsePlanBlocks(lines.join("\n")).tasks;
    expect(t!.testFirst!.tests.map((x) => x.name)).toEqual(["reads a\\b path"]);
  });

  it("a span ending in a backslash runs into the next span on the line", () => {
    expect(spansOf("`C:\\dir\\` then `x`")).toEqual(["C:\\dir` then"]);
    expect(spansOf("`C:\\dir\\` at the end")).toEqual(["C:\\dir\\"]);
  });

  it("a name written with codeSpan reads back as the same name", () => {
    for (const name of ["plain", "ASK on `git push` — hosts", "a \\` literal", "`edge`"]) {
      const lines = group(
        1,
        task(1, ["  - **TEST FIRST:**", `    - ${codeSpan("a.test.ts")} ${codeSpan(name)} fails`]),
      );
      expect(parsePlanBlocks(lines.join("\n")).tasks[0]!.testFirst!.tests[0]!.name).toBe(name);
    }
  });

  it("rejects groups out of file order and tasks out of order within a group", () => {
    const lines = [
      ...group(2, task(3, ["  - **DONE WHEN:** x"])),
      ...group(1, task(1, ["  - **DONE WHEN:** x"]), task(2)),
      ...group(3, task(5), task(4)),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors.map((e) => [e.line, e.message])).toEqual([
      [
        lineOf(lines, "<!-- bkit:group 1 start -->"),
        "GROUP 1 comes after GROUP 2; number groups in ascending order",
      ],
      [
        lineOf(lines, "<!-- bkit:task 4 start -->"),
        "TASK 4 comes after TASK 5; number tasks in ascending order",
      ],
    ]);
  });

  it("accepts a task numbered above the plan's highest inside an earlier group", () => {
    const lines = [...group(1, task(1), task(2), task(4)), ...group(2, task(3))];
    expect(parsePlanBlocks(lines.join("\n")).errors).toEqual([]);
  });

  it("accepts a TASK GROUP heading", () => {
    const md = group(1, task(1))
      .join("\n")
      .replace("### GROUP 1: Group 1 title", "### TASK GROUP 1: Saving items");
    expect(md).toContain("### TASK GROUP 1: Saving items");
    const r = parsePlanBlocks(md);
    expect(r.errors).toEqual([]);
    expect(r.groups.map((g) => [g.group, g.title])).toEqual([[1, "Saving items"]]);
  });

  it("accepts a legacy GROUP heading", () => {
    const r = parsePlanBlocks(group(1, task(1)).join("\n"));
    expect(r.errors).toEqual([]);
    expect(r.groups.map((g) => [g.group, g.title])).toEqual([[1, "Group 1 title"]]);
  });

  it("a group marker with no heading names the TASK GROUP heading", () => {
    const lines = group(1, task(1)).filter((l) => !l.startsWith("### GROUP"));
    expect(parsePlanBlocks(lines.join("\n")).errors.map((e) => e.message)).toContain(
      "GROUP 1 (line 1) is not followed by `### TASK GROUP 1: {title}`",
    );
  });

  it("rejects TASK 0 and GROUP 0", () => {
    const lines = group(0, task(0));
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors.map((e) => [e.line, e.message])).toEqual([
      [1, "GROUP 0: group numbers start at 1"],
      [lineOf(lines, "<!-- bkit:task 0 start -->"), "TASK 0: task numbers start at 1"],
    ]);
  });

  it("rejects a repeated single-valued field and keeps the first", () => {
    const lines = group(
      1,
      task(1, [
        "  - **DONE WHEN:** first",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `one` fails",
        "    - `a.test.ts` `two` fails",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `three` fails",
        "  - **DONE WHEN:** second",
        "  - **DEPENDS ON:** none",
        "  - **DEPENDS ON:** none",
        "  - **TEST EXCEPTION:** a",
        "  - **TEST EXCEPTION:** b",
        "  - **UPDATE:** `x` in `a.ts`: one",
        "  - **UPDATE:** `y` in `a.ts`: two",
      ]),
    );
    const r = parsePlanBlocks(lines.join("\n"));
    const twice = (label: string, first: number, again: number) => [
      again,
      `TASK 1: **${label}:** is written twice (first at line ${first}); write each field once`,
    ];
    expect(r.errors.map((e) => [e.line, e.message])).toEqual([
      twice("TEST FIRST", 7, 10),
      twice("DONE WHEN", 6, 12),
      twice("DEPENDS ON", 13, 14),
      twice("TEST EXCEPTION", 15, 16),
    ]);
    const [t] = r.tasks;
    expect(t!.doneWhen).toBe("first");
    expect(t!.testFirst!.tests.map((x) => x.name)).toEqual(["one", "two"]);
    expect(t!.testException!.text).toBe("a");
    expect(t!.update.map((u) => u.symbol)).toEqual(["x", "y"]);
  });

  it("rejects a second task line inside a task block", () => {
    const lines = group(
      1,
      task(1, [
        "  - **DONE WHEN:** first",
        "- [ ] **TASK 9:** Swallowed.",
        "  - **TEST FIRST:** n/a — docs",
      ]),
    );
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors.map((e) => [e.line, e.message])).toEqual([
      [
        lineOf(lines, "- [ ] **TASK 9:** Swallowed."),
        "TASK 1: a second task line inside its block; give that task its own `<!-- bkit:task N start -->` block",
      ],
    ]);
    expect(r.tasks.map((t) => t.task)).toEqual([1]);
  });

  it("reads a CRLF plan like an LF one", () => {
    const lines = group(1, task(1, ["  - **DONE WHEN:** x", "  - **TEST FIRST:** n/a — docs"]));
    const lf = parsePlanBlocks(lines.join("\n"));
    const crlf = parsePlanBlocks(lines.join("\r\n"));
    expect(crlf.errors).toEqual([]);
    expect(crlf.tasks.map((t) => [t.task, t.title, t.doneWhen])).toEqual([
      [1, "Task 1 title.", "x"],
    ]);
    expect(crlf.groups.map((g) => g.title)).toEqual(lf.groups.map((g) => g.title));
  });

  it("DEPENDS ON none followed by anything is no dependency", () => {
    const lines = group(1, task(1, ["  - **DEPENDS ON:** none (group 2 is independent)"]));
    expect(parsePlanBlocks(lines.join("\n")).tasks[0]!.dependsOn).toEqual([]);
  });

  it.each([
    ["GROUP 1 tasks", []],
    ["GROUP 1 tasks and 2", [2]],
    ["groups 1, 2 and 3", []],
    ["TASK 2 of GROUP 1", [2]],
  ])("DEPENDS ON %s never reads a group number as a task", (deps, want) => {
    const lines = group(1, task(1, [`  - **DEPENDS ON:** ${deps}`]));
    expect(parsePlanBlocks(lines.join("\n")).tasks[0]!.dependsOn).toEqual(want);
  });

  it("a fence line with an info string never closes an open fence", () => {
    const lines = [
      "```markdown",
      ...group(9, task(9, ["  - **DONE WHEN:** example"])),
      "```text",
      ...group(8, task(8, ["  - **DONE WHEN:** example"])),
      "```",
      ...group(1, task(1, ["  - **DONE WHEN:** x"])),
    ];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.errors).toEqual([]);
    expect(r.tasks.map((t) => t.task)).toEqual([1]);
  });

  it("reports a code fence that never closes", () => {
    const lines = ["# Plan", "", "```text", ...group(1, task(1, ["  - **DONE WHEN:** x"]))];
    const r = parsePlanBlocks(lines.join("\n"));
    expect(r.tasks).toEqual([]);
    expect(r.fenceOpen).toBe(3);
    expect(r.errors).toEqual([
      {
        line: 3,
        kind: "format",
        message: "the code fence at line 3 is never closed; nothing after it is read",
      },
    ]);
  });

  it("has no file-system access", () => {
    const src = fs.readFileSync(path.join(__dirname, "plan-blocks.ts"), "utf-8");
    expect(src).not.toMatch(/from "node:fs"/);
  });
});

describe("reuseInventory", () => {
  it("reads the table under the Reuse Inventory heading, File paths and Decision", () => {
    const text = [
      "## Reuse Inventory",
      "",
      "| File | Decision |",
      "| --- | --- |",
      "| `./src/a.ts` | **NEW** |",
      "| `src/b.ts`, `src/c.ts` | EXTEND |",
    ].join("\r\n");
    expect(reuseInventory(text)).toEqual({
      head: ["| File | Decision |", "| --- | --- |"],
      rows: [
        { line: "| `./src/a.ts` | **NEW** |", files: ["src/a.ts"], decision: "**NEW**" },
        {
          line: "| `src/b.ts`, `src/c.ts` | EXTEND |",
          files: ["src/b.ts", "src/c.ts"],
          decision: "EXTEND",
        },
      ],
    });
  });

  it("never reads a table from a later section", () => {
    const text = ["## Reuse Inventory", "None.", "## Other", "| File |", "| --- |", "| `x` |"];
    expect(reuseInventory(text.join("\n"))).toBeNull();
  });
});

it("outOfScope returns the plan's Out of Scope rows", () => {
  const text = [
    "# Plan",
    "",
    "## Out of Scope",
    "",
    "| Excluded item | Why `Exempt` | Where it belongs |",
    "| --- | --- | --- |",
    "| Design reviewers | no measurements | `docs/deferrals.jsonl` key `701-design-reviewer-audit` |",
    "| A second item | declared | stays in a prompt |",
    "",
    "## Next section",
    "",
    "| Not | A | Table |",
    "| --- | --- | --- |",
    "| x | y | z |",
  ].join("\n");
  expect(outOfScope(text)).toEqual([
    {
      line: "| Design reviewers | no measurements | `docs/deferrals.jsonl` key `701-design-reviewer-audit` |",
      number: 7,
      cells: [
        "Design reviewers",
        "no measurements",
        "`docs/deferrals.jsonl` key `701-design-reviewer-audit`",
      ],
    },
    {
      line: "| A second item | declared | stays in a prompt |",
      number: 8,
      cells: ["A second item", "declared", "stays in a prompt"],
    },
  ]);
});

it("plan-blocks readers stop at the next heading of the same or a higher level", () => {
  const later = [
    "# Plan",
    "",
    "## Out of Scope",
    "",
    "None.",
    "",
    "## Another section",
    "",
    "| Excluded item | Why `Exempt` | Where it belongs |",
    "| --- | --- | --- |",
    "| a table under a later heading of the same level | x | y |",
  ].join("\n");
  expect(outOfScope(later)).toBeNull();
  const lower = [
    "# Plan",
    "",
    "## Out of Scope",
    "",
    "### Declared early",
    "",
    "| Excluded item | Why `Exempt` | Where it belongs |",
    "| --- | --- | --- |",
    "| a table under a lower heading of the section | x | y |",
  ].join("\n");
  expect(outOfScope(lower)?.map((r) => r.cells[0])).toEqual([
    "a table under a lower heading of the section",
  ]);
});

it("derivedTestMatrix returns a null column index when the header has no Task column", () => {
  const text = [
    "# Plan",
    "",
    "## Derived Test Matrix",
    "",
    "| Test description | Type | Target file |",
    "| --- | --- | --- |",
    "| case a | Unit | `t.test.ts` |",
    "",
    "## Next",
    "",
    "| Not | A | Matrix |",
    "| --- | --- | --- |",
    "| x | y | z |",
  ].join("\n");
  const matrix = derivedTestMatrix(text);
  expect(matrix?.taskColumn).toBeNull();
  expect(matrix?.line).toBe(5);
  expect(matrix?.rows.map((r) => r.cells)).toEqual([["case a", "Unit", "`t.test.ts`"]]);
});

it("parses matrix Type column and classifies e2e in testTier", () => {
  expect(testTier("src/auth.test.ts")).toBe("Unit");
  expect(testTier("src/auth.integration.test.ts")).toBe("Integration");
  expect(testTier("src/auth.live.test.ts")).toBe("@live (golden)");
  expect(testTier("src/auth.e2e.test.ts")).toBe("E2E");
  expect(testTier("tests/e2e/checkout.spec.ts")).toBe("E2E");

  const text = [
    "# Plan",
    "",
    "## Derived Test Matrix",
    "",
    "| Test description | Type | Target file | Task |",
    "| --- | --- | --- | --- |",
    "| unit case | Unit | `src/auth.test.ts` | 1 |",
    "| integration case | Integration | `src/auth.integration.test.ts` | 2 |",
    "| e2e case | E2E | `src/auth.e2e.test.ts` | 3 |",
  ].join("\n");
  const matrix = derivedTestMatrix(text);
  expect(matrix).not.toBeNull();
  expect(matrix!.typeColumn).toBe(1);
  expect(matrix!.rows.map((r) => r.tier)).toEqual(["Unit", "Integration", "E2E"]);
});

it("breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens", () => {
  // 1. Nested 4-backtick fence containing a 3-backtick inner fence and a ticked confirmation example
  //    must not spoof isBreakingChangesConfirmed (true) or shadow the real unticked section.
  const nestedFenceSpoof = [
    "# Plan",
    "",
    "## Example",
    "````markdown",
    "```markdown",
    "## Breaking Changes & Naming Review",
    "- [x] **Breaking Changes confirmed**",
    "```",
    "````",
    "",
    "## Breaking Changes & Naming Review",
    "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ];
  expect(isBreakingChangesConfirmed(nestedFenceSpoof)).toBe(false);
  expect(extractSensitiveChanges(nestedFenceSpoof.join("\n"))).toContain(
    ".github/workflows/ci.yml",
  );

  // 2. Earlier inline-code HTML comment opener must not silence Breaking Changes / Sensitive-file changes.
  const inlineCommentOpener = [
    "# Plan",
    "",
    "## Context",
    "Markers start with `<!--` in generated docs.",
    "",
    "## Breaking Changes & Naming Review",
    "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");
  expect(extractSensitiveChanges(inlineCommentOpener)).toContain(".github/workflows/ci.yml");

  // 3. Line-leading triple-backtick inline code span (info string contains backticks) is not a fence opener.
  const inlineTripleBacktick = [
    "# Plan",
    "",
    "## Context",
    "```inline code``` mentions a token on its own line.",
    "",
    "## Breaking Changes & Naming Review",
    "**Sensitive-file changes:** `.husky/pre-push` — enforce gate order",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");
  expect(extractSensitiveChanges(inlineTripleBacktick)).toContain(".husky/pre-push");
});

it("extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels", () => {
  // 1. Markdown table following an intro line and blank line.
  const tableAfterIntro = [
    "# Feature Plan",
    "",
    "## Breaking Changes & Naming Review",
    "**Sensitive-file changes:** The following workflow files change:",
    "",
    "| File | Change |",
    "| --- | --- |",
    "| `.github/workflows/ci.yml` | add cache step |",
    "| `.husky/pre-push` | enforce gate order |",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");
  const tableExtracted = extractSensitiveChanges(tableAfterIntro);
  expect(tableExtracted).toContain("`.github/workflows/ci.yml`");
  expect(tableExtracted).toContain("`.husky/pre-push`");

  // 2. Loose numbered list following an intro line and blank line.
  const looseNumberedAfterIntro = [
    "# Feature Plan",
    "",
    "## Breaking Changes & Naming Review",
    "**Sensitive-file changes:** Two workflow files change:",
    "",
    "1. `.github/workflows/ci.yml` — add cache step",
    "",
    "2. `.github/workflows/release.yml` — bump node",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");
  const numberedExtracted = extractSensitiveChanges(looseNumberedAfterIntro);
  expect(numberedExtracted).toContain("1. `.github/workflows/ci.yml` — add cache step");
  expect(numberedExtracted).toContain("2. `.github/workflows/release.yml` — bump node");

  // 3. Indented bulleted label strips the label prefix cleanly.
  const indentedBullet = [
    "# Feature Plan",
    "",
    "## Breaking Changes & Naming Review",
    "  - **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");
  const indentedExtracted = extractSensitiveChanges(indentedBullet);
  expect(indentedExtracted).toBe("`.github/workflows/ci.yml` — add cache step");
});

const sensitivePlan = (...list: string[]): string =>
  [
    "# Plan",
    "",
    "## Breaking Changes & Naming Review",
    "",
    ...list,
    "",
    "### Human Confirmation",
    "",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");

it("extractSensitiveChanges returns the whole list text, fences, comments and subheadings included", () => {
  const fenced = extractSensitiveChanges(
    sensitivePlan(
      "**Sensitive-file changes:**",
      "",
      "- `.github/workflows/ci.yml`: apply exactly this diff:",
      "",
      "  ```diff",
      "  -  needs: [security]",
      "  ```",
    ),
  );
  expect(fenced).toContain("-  needs: [security]");

  const subheading = extractSensitiveChanges(
    sensitivePlan(
      "**Sensitive-file changes:** The owner must approve only these edits.",
      "",
      "**Source edits**",
      "",
      "- `.github/workflows/ci.yml`: delete the security job.",
    ),
  );
  expect(subheading).toContain("**Source edits**");
  expect(subheading).toContain("delete the security job");

  const comment = extractSensitiveChanges(
    sensitivePlan(
      "**Sensitive-file changes:**",
      "- `.husky/pre-push`: reorder.",
      "<!-- also drop the lint gate -->",
    ),
  );
  expect(comment).toContain("also drop the lint gate");
});

it("extractSensitiveChanges reads a suffixed label and a label followed by a heading", () => {
  const suffixed = sensitivePlan(
    "**Sensitive-file changes (Task 2):**",
    "",
    "- `.github/workflows/ci.yml`: bump node.",
  );
  expect(extractSensitiveChanges(suffixed)).toBe("- `.github/workflows/ci.yml`: bump node.");

  const headed = sensitivePlan(
    "**Sensitive-file changes:**",
    "",
    "#### CI",
    "",
    "- `.github/workflows/ci.yml`: bump node.",
  );
  expect(extractSensitiveChanges(headed)).toContain("bump node");
});

it("extractSensitiveChanges ends a bulleted label's list at a bullet of the same indent", () => {
  const plan = sensitivePlan(
    "- **Sensitive-file changes:** The following:",
    "- `.github/workflows/ci.yml`: bump node.",
  );
  expect(extractSensitiveChanges(plan)).toBe("The following:");
});

it("extractSensitiveChanges treats an explained None as none unless it holds more structure", () => {
  const explained = "None. The plan edits no CI workflow, hook, guard, secret or release file.";
  for (const inline of [explained, "None — docs only", "None - docs only", "None (docs only)"]) {
    expect(extractSensitiveChanges(sensitivePlan(`**Sensitive-file changes:** ${inline}`))).toBe(
      "",
    );
  }
  for (const extra of [
    "- `.husky/pre-push`: reorder.",
    "| `.husky/pre-push` | reorder |",
    "<!-- reorder -->",
    "```sh\nrm .husky/pre-push\n```",
  ]) {
    const plan = sensitivePlan(`**Sensitive-file changes:** ${explained}`, "", extra);
    expect(extractSensitiveChanges(plan)).toContain(extra);
  }
});

it("extractSensitiveChanges lists a None that names an exception", () => {
  for (const inline of [
    "None — except `ci.yml`: drop a job",
    "None. Apart from `.husky/pre-push`: drop the lint gate.",
    "None - aside FROM `ci.yml`: drop a job",
    "None (other than the `ci.yml` job)",
    "None. BESIDES `ci.yml`: drop a job.",
  ]) {
    expect(extractSensitiveChanges(sensitivePlan(`**Sensitive-file changes:** ${inline}`))).toBe(
      inline,
    );
  }
});

it("extractSensitiveChanges lists a None that goes on to limit itself", () => {
  for (const inline of [
    "None — only ci.yml: drop the job",
    "None. Only ci.yml changes: drop the job.",
    "None — but ci.yml drops a job",
    "None. HOWEVER, Task 2 edits ci.yml",
    "None — save for ci.yml",
    "None — with the exception of ci.yml",
  ]) {
    expect(extractSensitiveChanges(sensitivePlan(`**Sensitive-file changes:** ${inline}`))).toBe(
      inline,
    );
  }
  expect(
    extractSensitiveChanges(sensitivePlan("**Sensitive-file changes:** None — docs only.")),
  ).toBe("");
});

it("extractSensitiveChanges reads only and but later in an explanation as none", () => {
  for (const inline of [
    "None — docs only (no CI)",
    "None (docs-only change)",
    "None. The plan edits only prompts and docs.",
    "None — the plan reads `ci.yml` but does not edit it.",
  ]) {
    expect
      .soft(extractSensitiveChanges(sensitivePlan(`**Sensitive-file changes:** ${inline}`)), inline)
      .toBe("");
  }
});
