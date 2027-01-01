// render/trackers.test.ts — inline tracker-block resolution unit tests (true/false model).
import { describe, expect, it } from "vitest";
import {
  WORKFLOW_HEADER_CHAR_CEILING,
  renderedWorkflowHeader,
  substituteWorkflow,
} from "./trackers";
import * as fs from "node:fs";
import * as path from "node:path";

const REPO_ROOT = path.resolve(__dirname, "..", "..", "..", "..");

function pair(gh: string, ln: string): string {
  return [
    `<!-- bkit:tracker github start -->\n${gh}\n<!-- bkit:tracker github end -->`,
    `<!-- bkit:tracker linear start -->\n${ln}\n<!-- bkit:tracker linear end -->`,
  ].join("\n");
}

function group(gh: string, ln: string, ji: string): string {
  return `${pair(gh, ln)}\n<!-- bkit:tracker jira start -->\n${ji}\n<!-- bkit:tracker jira end -->`;
}

// ---------------------------------------------------------------------------
// github/linear pairs
// ---------------------------------------------------------------------------

describe("substituteWorkflow — tracker groups", () => {
  it("removes spaces exposed by an empty inline group without stripping Markdown breaks", () => {
    const empty =
      group("", "", "") + "<!-- bkit:tracker false start --><!-- bkit:tracker false end -->";
    const source = `Keep this break.  \nRead titles only. ${empty}\nNext.\n`;
    for (const tracker of ["github", "linear", "jira", "none"] as const) {
      expect(substituteWorkflow(source, tracker).output).toBe(
        "Keep this break.  \nRead titles only.\nNext.\n",
      );
    }
  });

  it("removes orphan indentation before a kept block's blank first line", () => {
    const source =
      "Step.\n   <!-- bkit:tracker true start -->\n\n   Kept.\n   <!-- bkit:tracker true end -->\n";
    expect(substituteWorkflow(source, "github").output).toBe("Step.\n\n   Kept.\n");
  });

  it("preserves an inline Markdown hard break before an empty marker", () => {
    const source =
      "First.  <!-- bkit:tracker true start --><!-- bkit:tracker true end -->\nSecond.\n";
    expect(substituteWorkflow(source, "github").output).toBe("First.  \nSecond.\n");
  });

  it("preserves a hard break after text on a CR-only line", () => {
    const source =
      "Intro.\rFirst.  <!-- bkit:tracker true start --><!-- bkit:tracker true end -->\nSecond.\n";
    expect(substituteWorkflow(source, "github").output).toBe("Intro.\rFirst.  \nSecond.\n");
  });

  it("does not rescan the whole document for each hard-break check", () => {
    const filler = "Some filler text line.\n".repeat(9000);
    const marker = "x.  <!-- bkit:tracker true start --><!-- bkit:tracker true end -->\n";
    const source = filler + marker.repeat(400);
    const started = Date.now();
    substituteWorkflow(source, "github");
    expect(Date.now() - started).toBeLessThan(5000);
  });

  it("keeps the chosen tracker's block; none collapses to the generic skip message", () => {
    const wf = `Step.\n${pair("GH BODY", "LN BODY")}\nTail.\n`;

    const gh = substituteWorkflow(wf, "github");
    expect(gh.pairs).toBe(1);
    expect(gh.orphans).toEqual([]);
    expect(gh.output).toContain("GH BODY");
    expect(gh.output).not.toContain("LN BODY");
    expect(gh.output).not.toContain("bkit:tracker");

    expect(substituteWorkflow(wf, "linear").output).toContain("LN BODY");

    const no = substituteWorkflow(wf, "none");
    expect(no.output).toContain("_No tracker connected, skip step._");
    expect(no.output).not.toContain("GH BODY");
    expect(no.output).not.toContain("LN BODY");
  });

  it("preserves a list-number prefix on the resolved pair", () => {
    const wf = `3. ${pair("gh-call", "ln-call")}\n4. Next.\n`;
    expect(substituteWorkflow(wf, "github").output).toContain("3. gh-call");
    expect(substituteWorkflow(wf, "none").output).toContain(
      "3. _No tracker connected, skip step._",
    );
  });

  it("uses a pair's trailing false block under none instead of the generic stub", () => {
    const wf = `1. ${pair("gh", "ln")}
<!-- bkit:tracker false start -->
ISSUE_ID="" — derive FID from branch.
<!-- bkit:tracker false end -->
`;
    const no = substituteWorkflow(wf, "none");
    expect(no.output).toContain('ISSUE_ID="" — derive FID from branch.');
    expect(no.output).not.toContain("_No tracker connected, skip step._");
    // wired ignores the trailing false block
    expect(substituteWorkflow(wf, "github").output).toContain("1. gh");
    expect(substituteWorkflow(wf, "github").output).not.toContain("derive FID from branch");
  });

  it("resolves multiple pairs", () => {
    const wf = `${pair("g1", "l1")}\n\n${pair("g2", "l2")}\n`;
    const r = substituteWorkflow(wf, "github");
    expect(r.pairs).toBe(2);
    expect(r.output).toContain("g1");
    expect(r.output).toContain("g2");
  });

  it("does not jam content that follows a pair with no trailing false block", () => {
    // The optional trailing-false `\s*` sits inside the optional group, so the newline
    // after a pair survives (no `…COMMENTS.→ EXISTING map…`).
    const wf = `2. ${pair("read call", "read call ln")}\n   → trailing derived line.\n`;

    const gh = substituteWorkflow(wf, "github").output;
    expect(gh).toContain("read call\n   → trailing derived line.");
    expect(gh).not.toContain("read call→ trailing derived line.");

    const no = substituteWorkflow(wf, "none").output;
    expect(no).toContain("_No tracker connected, skip step._\n   → trailing derived line.");
  });

  it("keeps the jira block of a three-tracker group under jira", () => {
    const wf = `1. ${pair("gh", "ln")}
<!-- bkit:tracker jira start -->
jira call
<!-- bkit:tracker jira end -->
<!-- bkit:tracker false start -->
no tracker
<!-- bkit:tracker false end -->
2. Next.
`;
    const ji = substituteWorkflow(wf, "jira");
    expect(ji.pairs).toBe(1);
    expect(ji.orphans).toEqual([]);
    expect(ji.output).toBe("1. jira call\n2. Next.\n");
    expect(substituteWorkflow(wf, "github").output).toBe("1. gh\n2. Next.\n");
    expect(substituteWorkflow(wf, "linear").output).toBe("1. ln\n2. Next.\n");
    expect(substituteWorkflow(wf, "none").output).toBe("1. no tracker\n2. Next.\n");
  });

  it("leaves a group without a jira block whole under jira, so its markers are orphans", () => {
    const r = substituteWorkflow(`1. ${pair("gh", "ln")}\n`, "jira");
    expect(r.pairs).toBe(0);
    expect(r.orphans).toEqual(["github", "github", "linear", "linear"]);
  });

  it("flags a lone github block (no linear) as an orphan", () => {
    const wf = `<!-- bkit:tracker github start -->\nbody\n<!-- bkit:tracker github end -->\n`;
    const r = substituteWorkflow(wf, "github");
    expect(r.pairs).toBe(0);
    expect(r.orphans).toContain("github");
  });

  it("flags a lone jira block (no github, linear) as an orphan", () => {
    const wf = `<!-- bkit:tracker jira start -->\nbody\n<!-- bkit:tracker jira end -->\n`;
    const r = substituteWorkflow(wf, "jira");
    expect(r.pairs).toBe(0);
    expect(r.orphans).toContain("jira");
  });
});

// ---------------------------------------------------------------------------
// true / false conditional blocks
// ---------------------------------------------------------------------------

describe("substituteWorkflow — true/false conditionals", () => {
  it.each(["github", "linear", "jira"] as const)(
    "`true` keeps content when wired (%s), removes it entirely under none (no stub)",
    (tracker) => {
      const wf = `3. Step.
   <!-- bkit:tracker true start -->
   \`{BODY}\` = fenced block below:
   kept line
   <!-- bkit:tracker true end -->
4. Next.
`;
      const wired = substituteWorkflow(wf, tracker);
      expect(wired.conditionals).toBe(1);
      expect(wired.orphans).toEqual([]);
      expect(wired.output).toContain(
        "3. Step.\n   `{BODY}` = fenced block below:\n   kept line\n4. Next.",
      );

      const no = substituteWorkflow(wf, "none");
      // removed entirely — no stub, no blank gap
      expect(no.output).toContain("3. Step.\n4. Next.");
      expect(no.output).not.toContain("kept line");
      expect(no.output).not.toContain("bkit:tracker");
    },
  );

  it.each(["github", "linear", "jira"] as const)(
    "`false` keeps content only under none, removes it when wired (%s)",
    (tracker) => {
      const wf = `x
   <!-- bkit:tracker false start -->
   none-only note
   <!-- bkit:tracker false end -->
y
`;
      expect(substituteWorkflow(wf, "none").output).toContain("none-only note");
      const wired = substituteWorkflow(wf, tracker);
      expect(wired.output).not.toContain("none-only note");
      expect(wired.output).toContain("x\ny");
    },
  );

  it("resolves a pair nested inside a `true` block", () => {
    const wf = `   <!-- bkit:tracker true start -->
   ${pair("GH", "LN")}
   Set VAR. If empty -> Failure Path.
   <!-- bkit:tracker true end -->
`;
    const gh = substituteWorkflow(wf, "github");
    expect(gh.pairs).toBe(1);
    expect(gh.conditionals).toBe(1);
    expect(gh.orphans).toEqual([]);
    expect(gh.output).toContain("GH");
    expect(gh.output).toContain("Set VAR. If empty -> Failure Path.");
    expect(gh.output).not.toContain("bkit:tracker");

    const no = substituteWorkflow(wf, "none");
    expect(no.output).not.toContain("Failure Path");
    expect(no.output).not.toContain("GH");
    expect(no.output).not.toContain("bkit:tracker");
  });

  it("resolves a three-tracker group nested inside a `true` block under jira", () => {
    const wf = `   <!-- bkit:tracker true start -->
   ${group("GH", "LN", "JI")}
   Set VAR. If empty -> Failure Path.
   <!-- bkit:tracker true end -->
`;
    const ji = substituteWorkflow(wf, "jira");
    expect(ji.pairs).toBe(1);
    expect(ji.conditionals).toBe(1);
    expect(ji.orphans).toEqual([]);
    expect(ji.output).toContain("JI");
    expect(ji.output).not.toContain("GH");
    expect(ji.output).not.toContain("LN");
    expect(ji.output).toContain("Set VAR. If empty -> Failure Path.");
    expect(ji.output).not.toContain("bkit:tracker");
  });

  it("flags an unbalanced true marker as an orphan", () => {
    expect(substituteWorkflow("<!-- bkit:tracker true start -->\nb\n", "github").orphans).toContain(
      "true",
    );
  });
});

// ---------------------------------------------------------------------------
// Real workflow sources — resolve cleanly for every tracker
// ---------------------------------------------------------------------------

describe("real workflow sources", () => {
  const workflows = [
    "bkit-build",
    "bkit-ship",
    "bkit-debug",
    "bkit-design",
    "bkit-plan",
    "bkit-auto",
  ];

  for (const wf of workflows) {
    for (const tracker of ["github", "linear", "jira", "none"] as const) {
      it(`${wf} resolves cleanly for ${tracker}`, () => {
        const src = fs.readFileSync(
          path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`),
          "utf-8",
        );
        const r = substituteWorkflow(src, tracker);
        expect(r.orphans, `orphans in ${wf}/${tracker}`).toEqual([]);
        expect(r.output, `leftover markers in ${wf}/${tracker}`).not.toMatch(
          /<!--\s*bkit:tracker\b/,
        );
        expect(r.pairs, `${wf} should have github/linear pairs`).toBeGreaterThan(0);
      });
    }
  }

  it("every github block has a matching linear and jira block; no legacy none markers remain", () => {
    for (const wf of workflows) {
      const src = fs.readFileSync(
        path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`),
        "utf-8",
      );
      const count = (re: RegExp) => [...src.matchAll(re)].length;
      const gh = count(/<!--\s*bkit:tracker\s+github\s+start\s*-->/g);
      const ln = count(/<!--\s*bkit:tracker\s+linear\s+start\s*-->/g);
      const jr = count(/<!--\s*bkit:tracker\s+jira\s+start\s*-->/g);
      // No-tracker content uses `false`, never a `none` marker.
      const legacyNone = count(/<!--\s*bkit:tracker\s+none\s+(?:start|end)\s*-->/g);
      expect(gh, `${wf} unbalanced github/linear`).toBe(ln);
      expect(gh, `${wf} unbalanced github/jira`).toBe(jr);
      expect(legacyNone, `${wf} has retired bkit:tracker none markers`).toBe(0);
    }
  });

  // Tracker-only operations and their internal data placeholders NEVER survive into the
  // `none` render — they live only inside github/linear pairs (collapse to a stub under
  // none) or `true` blocks (removed under none). Excluded: ISSUE_ID, STATE,
  // LABELS, DESCRIPTION, COMMENTS — these legitimately appear in the none path
  // (FID derivation, and the `false` stub that sets them empty).
  const TRACKER_ONLY_TOKENS = [
    "mcp__github__", // any GitHub tracker tool call
    "mcp__linear__", // any Linear tracker tool call
    "mcp__jira__", // any Jira tracker tool call
    "TARGET_ISSUE_ID",
    "WORKSTREAM_ISSUE_ID",
    "SUB_ISSUE_NUMBER",
    "SUB_ISSUE_NODE_ID",
    "BLOCKED_BY_LIST",
    "CURRENT_BODY",
    "NEW_BODY",
    "ITEM_ID",
    "TRACKER_TEAM",
    "TRACKER_PROJECT",
    "TRACKER_SITE",
    "bkit.tracker.github.project", // Projects v2 board config
    "projects_write",
  ];

  for (const wf of workflows) {
    it(`${wf} leaks no tracker-only token into the none render (#202 guard)`, () => {
      const src = fs.readFileSync(
        path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`),
        "utf-8",
      );
      const out = substituteWorkflow(src, "none").output;
      const leaked = TRACKER_ONLY_TOKENS.filter((t) => out.includes(t));
      expect(leaked, `${wf} none render leaks tracker-only tokens: ${leaked.join(", ")}`).toEqual(
        [],
      );
    });
  }

  // A github/linear pair is for content whose CALL genuinely differs. If the two
  // bodies are byte-identical, the pair is redundant duplication — it must be a
  // single `bkit:tracker true` block (kept for any wired tracker, removed under
  // none) instead.
  const PAIR_RE =
    /<!--\s*bkit:tracker\s+github\s+start\s*-->([\s\S]*?)<!--\s*bkit:tracker\s+github\s+end\s*-->\s*<!--\s*bkit:tracker\s+linear\s+start\s*-->([\s\S]*?)<!--\s*bkit:tracker\s+linear\s+end\s*-->/g;
  for (const wf of workflows) {
    it(`${wf} has no identical github/linear pair (should be a true block)`, () => {
      const src = fs.readFileSync(
        path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`),
        "utf-8",
      );
      const identical = [...src.matchAll(PAIR_RE)]
        .filter((m) => m[1].trim() === m[2].trim())
        .map((m) => m[1].trim().slice(0, 60));
      expect(
        identical,
        `${wf} has byte-identical github/linear pair(s) — use \`true\`: ${identical.join(" | ")}`,
      ).toEqual([]);
    });
  }
});

// ---------------------------------------------------------------------------
// issue-less runs — the machinery lives in tracker blocks, so `none` never sees it
// ---------------------------------------------------------------------------

describe("issue-less runs render only under a wired tracker", () => {
  const phases = ["bkit-design", "bkit-plan", "bkit-build", "bkit-debug", "bkit-ship"];
  const source = (wf: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`), "utf-8");
  // Text that only a wired tracker run can need: the warning, the recovery, the skips.
  const WIRED_ONLY = ["**No issue:**", "Warning: no issue named", "**Skip if** `ISSUE_ID` empty"];
  // The wired-only flag of the Step 1 call: `--post` writes the tracker.
  const wiredStart = (wf: string) => `workflows start --workflow=${wf.replace("bkit-", "")} --post`;

  for (const wf of phases) {
    it(`${wf}: the none render carries none of the issue-less machinery`, () => {
      const out = substituteWorkflow(source(wf), "none").output;
      const found = [...WIRED_ONLY, wiredStart(wf)].filter((t) => out.includes(t));
      expect(found, `${wf} none render leaks: ${found.join(", ")}`).toEqual([]);
    });

    it.each(["github", "linear", "jira"] as const)(
      `${wf}: the %s render keeps the warning bullet once and the recovery in Step 1`,
      (tracker) => {
        const out = substituteWorkflow(source(wf), tracker).output;
        expect(out.split("- **No issue:**").length - 1).toBe(1);
        expect(out.split(wiredStart(wf)).length - 1).toBe(1);
        expect(out).toContain("**Skip if** `ISSUE_ID` empty");
      },
    );
  }
});

// ---------------------------------------------------------------------------
// none render — the issue-less machinery leaves the no-tracker workflows byte-identical
// ---------------------------------------------------------------------------

describe("none render baselines", () => {
  const BASELINES = path.join(__dirname, "__snapshots__");
  const source = (wf: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`), "utf-8");

  // The issue-less machinery (warning, recovery, skips, `--issue`) sits in tracker blocks, so
  // a none render differs from the render before issue-less runs only where the prose is
  // tracker-independent: the shared clauses of `.bkit/instructions.md` (FID mint, empty-FID
  // rule, gate item, Failure Path comment), the gate-log copy (build), the ship refusal / naming
  // warning / merge base assert (ship), and the debug-on-`dev` prose (debug). A change that
  // shows up here is a change to the none render: review it, then `vitest -u`.
  for (const wf of ["bkit-design", "bkit-plan", "bkit-build", "bkit-debug", "bkit-ship"]) {
    it(`${wf}: the none render matches its baseline byte for byte`, async () => {
      const out = substituteWorkflow(source(wf), "none").output;
      await expect(out).toMatchFileSnapshot(path.join(BASELINES, `${wf}.none.txt`));
    });
  }

  const sectionOf = (text: string, heading: RegExp) => {
    const start = text.search(heading);
    const rest = text.slice(start + 1);
    const next = rest.search(/^## /m);
    return start < 0 ? "" : text.slice(start, next < 0 ? undefined : start + 1 + next);
  };

  it("rendered debug, build, and ship snapshots reflect owner Stop abort-handover and split ship lock release", () => {
    const snap = (wf: string) => fs.readFileSync(path.join(BASELINES, `${wf}.none.txt`), "utf-8");

    const debugLoop = sectionOf(snap("bkit-debug"), /^## .*Loop Question$/m);
    expect(debugLoop).toContain("Invoke `@bkit-debug-abort-handover`");
    expect(debugLoop.indexOf("Invoke `@bkit-debug-abort-handover`")).toBeLessThan(
      debugLoop.indexOf("workflows handover --post"),
    );

    const buildPause = sectionOf(snap("bkit-build"), /^## .*Decision Pause$/m);
    expect(buildPause).toContain("Invoke `@bkit-debug-abort-handover`");
    expect(buildPause.indexOf("Invoke `@bkit-debug-abort-handover`")).toBeLessThan(
      buildPause.indexOf("workflows handover --post"),
    );

    const shipMerge = sectionOf(snap("bkit-ship"), /^## .*Merge Question$/m);
    expect(shipMerge).toContain("Invoke `@bkit-debug-abort-handover`");
    const blocks = [...shipMerge.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);
    const handoverBlock = blocks.find((b) => b.includes("workflows handover --post"));
    const lockBlock = blocks.find((b) => b.includes("locks release"));
    expect(handoverBlock).toBeDefined();
    expect(lockBlock).toBeDefined();
    expect(handoverBlock).not.toContain("locks release");
    expect(shipMerge).not.toContain("**Failure Path**");
  });
});

// ---------------------------------------------------------------------------
// real prompt sources — agents get the same resolution as workflows
// ---------------------------------------------------------------------------

describe("real prompt sources", () => {
  const PROMPTS_DIR = path.join(REPO_ROOT, ".bkit", "core", "prompts");
  const prompts = fs.readdirSync(PROMPTS_DIR).filter((f) => f.endsWith(".md"));

  /** The text between a file's first two `---` lines; "" when there is none. */
  const frontmatterOf = (file: string): string =>
    fs.readFileSync(file, "utf-8").split(/^---$/m)[1] ?? "";

  for (const tracker of ["github", "linear", "jira", "none"] as const) {
    it(`every prompt resolves cleanly for ${tracker}`, () => {
      for (const f of prompts) {
        const r = substituteWorkflow(fs.readFileSync(path.join(PROMPTS_DIR, f), "utf-8"), tracker);
        expect(r.orphans, `orphans in ${f}/${tracker}`).toEqual([]);
        expect(r.output, `leftover markers in ${f}/${tracker}`).not.toMatch(
          /<!--\s*bkit:tracker\b/,
        );
      }
    });
  }

  it("source frontmatter carries no bare HTML-comment line (invalid YAML)", () => {
    for (const f of prompts) {
      const fm = frontmatterOf(path.join(PROMPTS_DIR, f));
      expect(fm, `bare <!-- line in ${f} frontmatter`).not.toMatch(/^[ \t]*<!--/m);
    }
  });

  const promptTools = (
    prompt: string,
    tracker: "github" | "linear" | "jira" | "none",
  ): string[] => {
    const src = fs.readFileSync(path.join(PROMPTS_DIR, `${prompt}.md`), "utf-8");
    const fm = substituteWorkflow(src, tracker).output.split(/^---$/m)[1];
    const block = fm.match(/^tools:\n((?:.*\n)*?)(?=^\S)/m)?.[1] ?? "";
    for (const line of block.split("\n").filter(Boolean)) {
      expect(line, `non-list line in ${tracker} tools block`).toMatch(/^ {2}- [\w*]+$/);
    }
    return block
      .split("\n")
      .filter(Boolean)
      .map((l) => l.replace(/^ {2}- /, ""));
  };

  it("roadmap agent gets only the chosen tracker's read tools", () => {
    const base = ["Read", "Grep", "Glob", "mcp__serena__*", "Write", "Edit", "Bash"];
    const roadmapTools = (tracker: "github" | "linear" | "jira" | "none") =>
      promptTools("bkit-utility-update-roadmap", tracker);
    expect(roadmapTools("github")).toEqual([
      ...base,
      "mcp__github__list_issues",
      "mcp__github__issue_read",
    ]);
    expect(roadmapTools("linear")).toEqual([
      ...base,
      "mcp__linear__list_issues",
      "mcp__linear__get_issue",
    ]);
    expect(roadmapTools("jira")).toEqual([
      ...base,
      "mcp__jira__searchJiraIssuesUsingJql",
      "mcp__jira__getJiraIssue",
    ]);
    expect(roadmapTools("none")).toEqual(base);
  });

  it("tracker agent gets only the chosen tracker's read and field-write tools", () => {
    const base = ["Read", "Grep", "Glob", "mcp__serena__*", "Bash"];
    const trackerTools = (tracker: "github" | "linear" | "jira" | "none") =>
      promptTools("bkit-utility-update-tracker", tracker);
    expect(trackerTools("github")).toEqual([
      ...base,
      "mcp__github__list_issues",
      "mcp__github__issue_read",
      "mcp__github__issue_write",
      "mcp__github__sub_issue_write",
      "mcp__github__list_label",
      "mcp__github__projects_list",
      "mcp__github__projects_write",
    ]);
    expect(trackerTools("linear")).toEqual([
      ...base,
      "mcp__linear__list_issues",
      "mcp__linear__get_issue",
      "mcp__linear__save_issue",
      "mcp__linear__list_issue_labels",
      "mcp__linear__list_issue_statuses",
      "mcp__linear__list_milestones",
    ]);
    expect(trackerTools("jira")).toEqual([
      ...base,
      "mcp__jira__searchJiraIssuesUsingJql",
      "mcp__jira__getJiraIssue",
      "mcp__jira__editJiraIssue",
      "mcp__jira__transitionJiraIssue",
      "mcp__jira__executeRead",
      "mcp__jira__executeWrite",
    ]);
    expect(trackerTools("none")).toEqual(base);
  });

  it("audit agent gets only the chosen tracker's comment and search tools", () => {
    const auditTools = (tracker: "github" | "linear" | "jira" | "none") =>
      promptTools("bkit-audit-generate", tracker);
    const base = [
      "Read",
      "Grep",
      "Glob",
      "mcp__serena__*",
      "Write",
      "Edit",
      "Bash",
      "WebFetch",
      "WebSearch",
    ];
    expect(auditTools("github")).toEqual([
      ...base,
      "mcp__github__add_issue_comment",
      "mcp__github__search_issues",
    ]);
    expect(auditTools("linear")).toEqual([
      ...base,
      "mcp__linear__save_comment",
      "mcp__linear__list_issues",
    ]);
    expect(auditTools("jira")).toEqual([
      ...base,
      "mcp__jira__addOrEditJiraIssueComment",
      "mcp__jira__searchJiraIssuesUsingJql",
    ]);
    expect(auditTools("none")).toEqual(base);
  });

  it("audit agent searches for the template's audit parent only when a tracker is wired", () => {
    const src = fs.readFileSync(path.join(PROMPTS_DIR, "bkit-audit-generate.md"), "utf-8");
    const github = substituteWorkflow(src, "github").output;
    expect(github).toContain("mcp__github__search_issues({");
    expect(github).toContain("No such hit → `Parent` = `missing`");
    expect(github).toContain("→ `ISSUE_ID` = `{number}`, `Parent` = `#{number} found`");
    const linear = substituteWorkflow(src, "linear").output;
    expect(linear).toContain("mcp__linear__list_issues({");
    expect(linear).toContain("No such hit → `Parent` = `missing`");
    expect(linear).toContain("→ `ISSUE_ID` = `{identifier}`, `Parent` = `{identifier} found`");
    const jira = substituteWorkflow(src, "jira").output;
    expect(jira).toContain("mcp__jira__searchJiraIssuesUsingJql({");
    expect(jira).toContain("No such hit → `Parent` = `missing`");
    expect(jira).toContain("→ `ISSUE_ID` = `{key}`, `Parent` = `{key} found`");
    for (const out of [github, linear, jira]) {
      expect(out).toContain("audit-{slug}/parent-comment.md");
    }
    const none = substituteWorkflow(src, "none").output;
    expect(none).not.toContain("search_issues");
    expect(none).not.toContain("list_issues");
    expect(none).not.toContain("searchJiraIssuesUsingJql");
    expect(none).not.toContain("No such hit → `Parent` = `missing`");
    expect(none).not.toContain("audit-{slug}/parent-comment.md");
  });

  it("audit agent posts its summary only when a tracker is wired", () => {
    const src = fs.readFileSync(path.join(PROMPTS_DIR, "bkit-audit-generate.md"), "utf-8");
    const github = substituteWorkflow(src, "github").output;
    expect(github).toContain('issues comment --post --issue="{ISSUE_ID}" --kind=audit');
    expect(github).toContain("mcp__github__add_issue_comment({");
    expect(github).not.toContain("mcp__linear__");
    expect(github).not.toContain("mcp__jira__");
    const linear = substituteWorkflow(src, "linear").output;
    expect(linear).toContain("mcp__linear__save_comment({");
    expect(linear).not.toContain("mcp__github__");
    expect(linear).not.toContain("mcp__jira__");
    const jira = substituteWorkflow(src, "jira").output;
    expect(jira).toContain('issues comment --post --issue="{ISSUE_ID}" --kind=audit');
    expect(jira).toContain("mcp__jira__addOrEditJiraIssueComment({");
    expect(jira).not.toContain("mcp__github__");
    expect(jira).not.toContain("mcp__linear__");
    const none = substituteWorkflow(src, "none").output;
    expect(none).not.toContain("issues comment");
    expect(none).toMatch(/^15\. _No tracker connected, skip step\._$/m);
  });
});

// ---------------------------------------------------------------------------
// issue-scan call sites — bounded related-issue scan wired into
// design/plan/debug entry; advisory, capped, degrades to a no-op under none.
// ---------------------------------------------------------------------------

describe("issue-scan call sites (#135)", () => {
  const scanned = ["bkit-design", "bkit-plan", "bkit-debug"];
  const read = (wf: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `${wf}.md`), "utf-8");

  for (const wf of scanned) {
    // The search stays an MCP call (it ranks by meaning); each hit's body and comments are
    // read by `issues related`.
    const RELATED = '"{BKIT}" issues related --hits-file="{OUTBOX}/related-hits.json"';

    it(`${wf} wires a github scan whose hits the engine reads`, () => {
      const out = substituteWorkflow(read(wf), "github").output;
      expect(out).toContain("mcp__github__search_issues");
      expect(out).toContain(RELATED);
      expect(out).not.toContain(
        'gh api "repos/{OWNER}/{REPO}/issues/{number}/comments?per_page=100"',
      );
    });

    it(`${wf} wires a linear scan whose hits the engine reads`, () => {
      const out = substituteWorkflow(read(wf), "linear").output;
      expect(out).toContain("mcp__linear__list_issues");
      expect(out).toContain(RELATED);
    });

    it(`${wf} wires a jira scan whose hits the engine reads`, () => {
      const out = substituteWorkflow(read(wf), "jira").output;
      expect(out).toContain("mcp__jira__searchJiraIssuesUsingJql");
      expect(out).toContain(RELATED);
    });

    it(`${wf} omits the scan entirely under none (no tracker call)`, () => {
      const out = substituteWorkflow(read(wf), "none").output;
      expect(out).not.toContain("mcp__github__search_issues");
      expect(out).not.toContain("mcp__linear__list_issues");
      expect(out).not.toContain("mcp__jira__searchJiraIssuesUsingJql");
    });
  }
});

describe("renderedWorkflowHeader", () => {
  it("strips optional YAML frontmatter and slices before the first ## heading", () => {
    expect(WORKFLOW_HEADER_CHAR_CEILING).toBe(20_000);
    expect(
      renderedWorkflowHeader(
        "---\ndescription: test\n---\n# Title\n\n**Role:** Orchestrator.\n\n## Step 1\nBody.\n",
      ),
    ).toBe("# Title\n\n**Role:** Orchestrator.\n");
    expect(renderedWorkflowHeader("# No frontmatter\n\n## Step 1\nBody.\n")).toBe(
      "# No frontmatter\n",
    );
  });

  it("returns the full body when no ## heading is present", () => {
    expect(renderedWorkflowHeader("---\r\ndescription: crlf\r\n---\r\n# Header only\n")).toBe(
      "# Header only\n",
    );
    expect(renderedWorkflowHeader("# Plain body only\n")).toBe("# Plain body only\n");
  });
});
