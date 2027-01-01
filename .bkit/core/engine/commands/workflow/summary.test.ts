import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { describe, expect, it } from "vitest";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";
import { decisionItems } from "./open-decision";
import { buildSummary, NEXT_STEP, refOf, type SummaryInput } from "./summary";
import { openRun } from "./workflows";

/** A `read` that serves these files and nothing else. */
/** Run 1's start row from before the engine marked it (no `decisionLayout`), so a folder's old decision files read as written. */
const PRE_MARKER_START = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
/** Reads `files`; a `status.jsonl` the test does not give holds `PRE_MARKER_START`. */
const reader =
  (files: Record<string, string>) =>
  (rel: string): string | null =>
    files[rel] ?? (rel.endsWith("status.jsonl") ? PRE_MARKER_START : null);

describe("refOf", () => {
  it("gives #N for a numeric issue segment", () => {
    expect(refOf("160-slug")).toBe("#160");
    expect(refOf("160-slug", "github")).toBe("#160");
  });

  it("gives the uppercase key for a prefixed issue segment", () => {
    expect(refOf("abc-123-slug")).toBe("ABC-123");
    expect(refOf("abc-123-slug", "linear")).toBe("ABC-123");
  });

  it("gives no ref for a FID with no issue segment, or under no tracker", () => {
    expect(refOf("my-branch-slug")).toBeUndefined();
    expect(refOf("upgrade-react-19", "github")).toBeUndefined();
    expect(refOf("160-slug", "none")).toBeUndefined();
  });
});

const decisionsSection = (md: string) =>
  md.split("## Decisions Taken Without You\n")[1]?.split("\n## ")[0] ?? "";

describe("buildSummary", () => {
  /** A plan whose one task is ticked. */
  const donePlan = [
    "<!-- bkit:group 1 start -->",
    "### GROUP 1: Do",
    "<!-- bkit:task 1 start -->",
    "- [x] **TASK 1:** Do.",
    "  - **DONE WHEN:** d.",
    "  - **TEST FIRST:**",
    "    - `a.test.ts` `t1`",
    "<!-- bkit:task 1 end -->",
    "<!-- bkit:group 1 end -->",
  ].join("\n");
  const input = (over: Partial<SummaryInput>): SummaryInput => ({
    workflow: "build",
    fid: "682-summary-verb",
    ref: "#682",
    rows: [],
    plans: [{ path: "docs/plans/p-plan.md", text: donePlan }],
    deferrals: [],
    deferralsAdded: 0,
    decisionFiles: [],
    read: () => null,
    ...over,
  });

  it("renders build Skills section with per-group given and deduplicated read SKILL.md paths", () => {
    const dir = "docs/plans/202612/logs/682-summary-verb";
    const skill = ".agents/skills/vitest/SKILL.md";
    const other = ".agents/skills/typescript-advanced-types/SKILL.md";
    const files = {
      [`${dir}/build-install-skills.md`]: `## Skills by Group\n\n- Group 1: \`${skill}\`\n- Group 2: \`${other}\`\n`,
      [`${dir}/build-plan-tests-1-log.md`]: `SKILL — read: \`${skill}\`\nSKILL — read: \`${skill}\`\n`,
      [`${dir}/build-plan-tasks-1-log.md`]: `SKILL — read: \`${skill}\`\n`,
      [`${dir}/holistic.md`]: `SKILL — read: \`${other}\`\n`,
    };
    const rows = [
      {
        type: "step-done",
        workflow: "build",
        step: "build-install-skills",
        artifacts: [`${dir}/build-install-skills.md`],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-tests",
        group: 1,
        artifacts: [`${dir}/build-plan-tests-1-log.md`],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        group: 1,
        artifacts: [`${dir}/build-plan-tasks-1-log.md`],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-gaps-remediate-holistic",
        artifacts: [`${dir}/holistic.md`],
      },
    ];
    const md = buildSummary(input({ rows, read: reader(files) })).markdown;
    expect(md).toContain("## Skills\n");
    const section = md.split("## Skills\n")[1]!.split("\n## ")[0]!;
    expect(section).toContain("1");
    expect(section).toContain("2");
    expect(section).toContain(skill);
    expect(section).toContain(other);
    expect(section).toMatch(/given/i);
    expect(section).toMatch(/read/i);
    expect(section.match(new RegExp(skill.replaceAll(".", "\\."), "g"))).toHaveLength(2);
    expect(buildSummary(input({})).markdown).not.toContain("## Skills\n");
    for (const workflow of ["design", "plan", "debug"] as const) {
      expect(buildSummary(input({ workflow, rows, read: reader(files) })).markdown).toBe(
        buildSummary(input({ workflow, rows, read: reader({}) })).markdown,
      );
    }
  });

  it("omits build Skills when ordinary build logs contain no skill evidence", () => {
    const dir = "docs/plans/202612/logs/682-summary-verb";
    const artifacts = ["tests", "tasks", "gaps-remediate"].map(
      (step) => `${dir}/build-plan-${step}-1-log.md`,
    );
    const rows = artifacts.map((artifact) => ({
      type: "step-done",
      workflow: "build",
      step: "build-plan-gaps-remediate",
      group: 1,
      artifacts: [artifact],
    }));
    const files = Object.fromEntries(
      artifacts.map((artifact) => [artifact, "DONE — TASK 1: Complete.\n"]),
    );
    expect(buildSummary(input({ rows, read: reader(files) })).markdown).not.toContain(
      "## Skills\n",
    );
  });

  it("renders ship Pruned Skills section from ship-prune-skills.md", () => {
    const artifact = "docs/plans/202612/logs/682-summary-verb/ship-prune-skills.md";
    const rows = [
      { type: "step-done", workflow: "ship", step: "ship-prune-skills", artifacts: [artifact] },
    ];
    const report =
      "## Pruned Skills\n\n| Skill | Status | Recommendation | Reason |\n| --- | --- | --- | --- |\n| vitest | pruned | recommend permanent | Read by this build |\n| unused | failed (still installed) | don't promote | Never read |\n";
    const md = buildSummary(
      input({ workflow: "ship", rows, read: reader({ [artifact]: report }) }),
    ).markdown;
    expect(md).toContain("## Pruned Skills\n");
    for (const text of [
      "vitest",
      "pruned",
      "recommend permanent",
      "Read by this build",
      "unused",
      "failed (still installed)",
      "don't promote",
      "Never read",
    ])
      expect(md).toContain(text);
    expect(buildSummary(input({ workflow: "ship" })).markdown).not.toContain("## Pruned Skills\n");
    const empty = buildSummary(
      input({
        workflow: "ship",
        rows,
        read: reader({ [artifact]: "## Pruned Skills\n\nNone.\n" }),
      }),
    ).markdown;
    expect(empty).toMatch(/## Pruned Skills\s+None\./);
  });

  it("puts a headingless skipped prune report under the Pruned Skills heading", () => {
    const artifact = "docs/plans/202612/logs/682-summary-verb/ship-prune-skills.md";
    const rows = [
      { type: "step-done", workflow: "ship", step: "ship-prune-skills", artifacts: [artifact] },
    ];
    const md = buildSummary(
      input({
        workflow: "ship",
        rows,
        read: reader({
          [artifact]: "Skipped: .agents/skills.md missing — skill prune skipped.\n",
        }),
      }),
    ).markdown;
    expect(md).toContain(
      "## Pruned Skills\n\nSkipped: .agents/skills.md missing — skill prune skipped.",
    );
  });

  it("writes the header every reader expects, and the next step with the ref", () => {
    const s = buildSummary(input({}));
    expect(s.markdown.split("\n").slice(0, 3)).toEqual([
      "Verdict: PASS",
      "Failures: 0",
      "<!-- verdict:end -->",
    ]);
    expect(s.nextStep).toBe("/bkit-ship #682");
    expect(s.markdown).toContain("## Recommended Next Step");
  });

  it("the summary lists tests that changed hands", () => {
    const entry = (task: number, name: string, state: string) => ({
      task,
      from: 1,
      test: "a.test.ts",
      testName: name,
      state,
      blob: null,
    });
    const red = {
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      group: 2,
      tests: [
        entry(2, "t1", "red"),
        entry(3, "t2", "taken-over"),
        entry(3, "t4", "updated"),
        entry(3, "t5", "vacuous"),
        { task: 3, test: "a.test.ts", testName: "t3", state: "red", blob: null },
      ],
    };
    const takeover = {
      type: "step-done",
      workflow: "build",
      step: "build-takeover",
      task: 4,
      from: 1,
      test: "a.test.ts",
      name: "t1",
      reason: "the ordering rule changed",
    };
    const md = buildSummary(input({ rows: [red, takeover] })).markdown;
    const section = md.split("## Tests that changed hands")[1]!.split("\n## ")[0]!;
    expect(md.indexOf("## Tests that changed hands")).toBeGreaterThan(md.indexOf("## Tests\n"));
    expect(md.indexOf("## Tests that changed hands")).toBeLessThan(
      md.indexOf("## Risks and Action Items"),
    );
    expect(section).toContain("- TASK 1 → TASK 2: `t1` recorded failing");
    expect(section).toContain("- TASK 1 → TASK 3: `t2` changed hands, not proven failing");
    expect(section).toContain(
      "- TASK 1 → TASK 3: `t4` existing test updated and passing; verify judged its diff",
    );
    expect(section).toContain("- TASK 1 → TASK 3: `t5` not recorded red (`vacuous`)");
    expect(section).not.toContain("`t3`");
    expect(section).toContain(
      "- TASK 4 added by the build: takes over `t1` in `a.test.ts` from TASK 1 — the ordering rule changed",
    );
    expect(buildSummary(input({})).markdown).not.toContain("## Tests that changed hands");
  });

  it("writes Publish: held when publish is false", () => {
    const s = buildSummary(input({ publish: false }));
    expect(s.markdown).toMatch(/^Publish: held$/m);
    expect(s.markdown).not.toMatch(/^Publish: pr$/m);
  });

  it("writes Publish: pr by default", () => {
    for (const publish of [undefined, true]) {
      const s = buildSummary(input({ publish }));
      expect(s.markdown).toMatch(/^Publish: pr$/m);
      expect(s.markdown).not.toContain("Publish: held");
    }
  });

  it("writes Docs: not synced on a held summary", () => {
    const held = buildSummary(input({ publish: false }));
    expect(held.markdown).toContain("Docs: not synced (ship syncs on landing)");
    expect(buildSummary(input({ publish: true })).markdown).not.toContain("Docs:");
    expect(buildSummary(input({})).markdown).not.toContain("Docs:");
  });

  it("keeps the verdict and next step unchanged by publish", () => {
    const held = buildSummary(input({ publish: false }));
    const pr = buildSummary(input({ publish: true }));
    expect(held.markdown).toContain("Publish: held");
    expect(pr.markdown).toContain("Publish: pr");
    expect(held.verdict).toBe(pr.verdict);
    expect(held.nextStep).toBe(pr.nextStep);
    expect(held.reasons).toEqual(pr.reasons);
    expect(held.markdown.split("\n").slice(0, 3)).toEqual(pr.markdown.split("\n").slice(0, 3));
  });

  it("a plan review resolved by its passing apply step leaves a passing summary and history", () => {
    const s = buildSummary(
      input({
        workflow: "plan",
        rows: [
          { type: "step-done", step: "plan-review", verdict: "FAIL", failures: 2, attempt: 1 },
          { type: "step-done", step: "plan-apply-review", verdict: "PASS", attempt: 1 },
        ],
      }),
    );
    expect(s.verdict).toBe("PASS");
    expect(s.nextStep).toBe("/bkit-build #682");
    expect(s.reasons).toEqual([]);
    expect(s.markdown).toContain("plan-review FAIL, resolved by plan-apply-review");
  });

  it("a group check whose fix moved to a new group is resolved by the later whole-run checks", () => {
    const verify = {
      type: "step-done",
      step: "build-plan-verify",
      group: 1,
      verdict: "FAIL",
      failures: 1,
      attempt: 8,
    };
    const gate = {
      type: "step-done",
      step: "build-group-gate",
      group: 1,
      verdict: "FAIL",
      attempt: 7,
    };
    const holistic = {
      type: "step-done",
      step: "build-plan-verify-holistic",
      verdict: "PASS",
      failures: 0,
      attempt: 7,
    };
    const tests = {
      type: "step-done",
      step: "build-run-tests",
      verdict: "PASS",
      failures: 0,
      attempt: 1,
    };
    const s = buildSummary(input({ rows: [gate, verify, holistic, tests] }));
    expect(s.verdict).toBe("PASS");
    expect(s.markdown).toContain(
      "build-plan-verify (group 1) FAIL, resolved by build-plan-verify-holistic",
    );
    expect(s.markdown).toContain("build-group-gate (group 1) FAIL, resolved by build-run-tests");

    const earlier = buildSummary(input({ rows: [holistic, tests, gate, verify] }));
    expect(earlier.reasons).toEqual(
      expect.arrayContaining([
        "build-plan-verify (group 1) FAIL",
        "build-group-gate (group 1) FAIL",
      ]),
    );
    const failingRun = buildSummary(
      input({ rows: [gate, verify, { ...holistic, verdict: "FAIL", failures: 1 }] }),
    );
    expect(failingRun.reasons).toEqual(
      expect.arrayContaining([
        "build-plan-verify (group 1) FAIL",
        "build-group-gate (group 1) FAIL",
      ]),
    );
  });

  it("a group check's CONCERNS is not cleared by the whole-run checks", () => {
    const s = buildSummary(
      input({
        rows: [
          {
            type: "step-done",
            step: "build-plan-verify",
            group: 1,
            verdict: "CONCERNS",
            attempt: 1,
          },
          {
            type: "step-done",
            step: "build-plan-verify-holistic",
            verdict: "PASS",
            failures: 0,
            attempt: 1,
          },
        ],
      }),
    );
    expect(s.reasons).toContain("build-plan-verify (group 1) CONCERNS");
  });

  it("a build challenge cannot be cleared by unrelated fix tasks or a decision", () => {
    const challenge = {
      type: "step-done",
      step: "build-challenge",
      verdict: "FAIL",
      failures: 1,
      attempt: 1,
    };
    for (const answer of ["build-plan-tasks", "build-decision"]) {
      const s = buildSummary(
        input({
          rows: [challenge, { type: "step-done", step: answer, verdict: "PASS", attempt: 2 }],
        }),
      );
      expect(s.verdict, answer).toBe("FAIL");
    }
    expect(buildSummary(input({ rows: [challenge] })).verdict).toBe("FAIL");
  });

  it.each(["design", "plan"] as const)(
    "%s clears only the review covered by a passing update",
    (workflow) => {
      const review = {
        type: "step-done",
        step: `${workflow}-review`,
        verdict: "CONCERNS",
        attempt: 1,
      };
      const apply = {
        type: "step-done",
        step: `${workflow}-apply-review`,
        verdict: "PASS",
        attempt: 1,
      };
      const s = buildSummary(input({ workflow, rows: [review, apply] }));
      expect(s.verdict).toBe("PASS");
      expect(s.markdown).toContain(
        `${workflow}-review CONCERNS, resolved by ${workflow}-apply-review`,
      );
      for (const rows of [
        [review],
        [apply, review],
        [review, { ...apply, step: `${workflow}-organise` }],
        [review, { ...apply, verdict: "CONCERNS" }],
        [review, { ...apply, verdict: undefined }],
        [review, { ...apply, attempt: 2 }],
      ])
        expect(buildSummary(input({ workflow, rows })).verdict).toBe("CONCERNS");
    },
  );

  it("does not inherit a previous summary verdict when recomputing resolved work", () => {
    const rows = [
      { type: "step-done", step: "plan-review", verdict: "CONCERNS", attempt: 1 },
      { type: "step-done", step: "plan-summary", verdict: "CONCERNS" },
      { type: "step-done", step: "plan-apply-review", verdict: "PASS", attempt: 1 },
    ];
    const original = structuredClone(rows);
    const s = buildSummary(input({ workflow: "plan", rows }));
    expect(s.verdict).toBe("PASS");
    expect(s.reasons).toEqual([]);
    expect(rows).toEqual(original);
    expect(s.markdown).toContain("plan-summary | CONCERNS");
  });

  it("retains unrelated concerns after resolving a review", () => {
    const s = buildSummary(
      input({
        workflow: "design",
        rows: [
          { type: "step-done", step: "design-review", verdict: "CONCERNS" },
          { type: "step-done", step: "design-spike", verdict: "CONCERNS" },
          { type: "step-done", step: "design-apply-review", verdict: "PASS" },
        ],
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons).toEqual(["design-spike CONCERNS"]);
  });

  it("an update that applies critical review findings leaves only its optional concerns", () => {
    const s = buildSummary(
      input({
        workflow: "plan",
        rows: [
          { type: "step-done", step: "plan-review", verdict: "FAIL", attempt: 1 },
          { type: "step-done", step: "plan-apply-review", verdict: "CONCERNS", attempt: 1 },
        ],
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons).toEqual(["plan-apply-review CONCERNS"]);
    expect(s.markdown).toContain("remaining findings assessed by plan-apply-review");
  });

  it("a spike's disproven claims can be addressed without hiding unsettled claims", () => {
    const rows = [
      { type: "step-done", step: "design-spike", verdict: "FAIL", artifacts: ["spike.md"] },
      { type: "step-done", step: "design-apply-review", verdict: "PASS" },
    ];
    const resolved = buildSummary(
      input({
        workflow: "design",
        rows,
        read: reader({
          "spike.md": "## Unsettled\n\nNone\n\n## Verdict Reasoning\nDisproven assumption.",
        }),
      }),
    );
    expect(resolved.verdict).toBe("PASS");
    const partial = buildSummary(
      input({
        workflow: "design",
        rows,
        read: reader({
          "spike.md":
            "## Unsettled\n\nCapacity is BLOCKED\n\n## Verdict Reasoning\nMixed findings.",
        }),
      }),
    );
    expect(partial.verdict).toBe("CONCERNS");
    expect(partial.reasons).toContain("design-spike: unsettled claims remain");
    expect(buildSummary(input({ workflow: "design", rows })).verdict).toBe("FAIL");
  });

  describe("a spike FAIL before a design update that is not a PASS", () => {
    const summarise = (update: Record<string, unknown>, spike: string) =>
      buildSummary(
        input({
          workflow: "design",
          rows: [
            { type: "step-done", step: "design-spike", verdict: "FAIL", artifacts: ["spike.md"] },
            { type: "step-done", step: "design-apply-review", ...update },
          ],
          read: reader({ "spike.md": spike }),
        }),
      );
    const unsettled = (text: string) =>
      `## Unsettled\n\n${text}\n\n## Verdict Reasoning\nDisproven assumption.`;

    it("a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns", () => {
      const s = summarise({ verdict: "CONCERNS" }, unsettled("Capacity is BLOCKED"));
      expect(s.verdict).toBe("CONCERNS");
      expect(s.failures).toBe(0);
      expect(s.reasons).toContain("design-spike: unsettled claims remain");
      expect(s.reasons).not.toContain("design-spike FAIL");
    });

    it("a CONCERNS update with no unsettled claims leaves only its own concern", () => {
      const s = summarise({ verdict: "CONCERNS" }, unsettled("None"));
      expect(s.verdict).toBe("CONCERNS");
      expect(s.failures).toBe(0);
      expect(s.reasons).toEqual(["design-apply-review CONCERNS"]);
      expect(s.markdown).toContain("design-spike FAIL, resolved by design-apply-review");
    });

    it("a FAIL update leaves the spike failure", () => {
      const s = summarise({ verdict: "FAIL", failures: 1 }, unsettled("None"));
      expect(s.verdict).toBe("FAIL");
      expect(s.reasons).toContain("design-spike FAIL");
    });

    it.each([
      ["missing", "## Verdict Reasoning\nDisproven assumption."],
      ["empty", unsettled("")],
    ])("a CONCERNS update leaves the spike failure when `Unsettled` is %s", (_label, spike) => {
      const s = summarise({ verdict: "CONCERNS" }, spike);
      expect(s.verdict).toBe("FAIL");
      expect(s.reasons).toContain("design-spike FAIL");
    });
  });

  it("retains remediation warnings and unrelated group failures after a verification PASS", () => {
    const s = buildSummary(
      input({
        rows: [
          { type: "step-done", step: "build-plan-gaps-remediate", verdict: "CONCERNS", group: 1 },
          { type: "step-done", step: "build-plan-tasks", verdict: "FAIL", group: 2 },
          { type: "step-done", step: "build-plan-verify", verdict: "PASS", group: 1 },
        ],
      }),
    );
    expect(s.reasons).toEqual([
      "build-plan-tasks (group 2) FAIL",
      "build-plan-gaps-remediate (group 1) CONCERNS",
    ]);
  });

  it("uses the latest verification and preserves earlier attempts in history", () => {
    const s = buildSummary(
      input({
        rows: [
          { type: "step-done", step: "build-plan-tasks", verdict: "FAIL", group: 1 },
          { type: "step-done", step: "build-plan-verify", verdict: "PASS", group: 1, attempt: 1 },
          { type: "step-done", step: "build-plan-verify", verdict: "FAIL", group: 1, attempt: 2 },
        ],
      }),
    );
    expect(s.verdict).toBe("FAIL");
    expect(s.reasons).toContain("build-plan-tasks (group 1) FAIL");
    expect(s.markdown).toContain("## Assessment History");
    expect(s.markdown).toContain("build-plan-verify (group 1) | PASS");
  });

  it("resolves two challenge findings at one line through their own verified tasks", () => {
    const titles = ["Retry never stops", "Result is discarded"];
    const tasks = titles.map((title, i) =>
      [
        `<!-- bkit:task ${i + 2} start -->`,
        `- [x] **TASK ${i + 2}:** ${title}`,
        "  **Severity:** MEDIUM · **Fixable:** true · **Location:** `a.ts:10` · **Round:** 1",
        "  - **DONE WHEN:** fixed.",
        `<!-- bkit:task ${i + 2} end -->`,
      ].join("\n"),
    );
    const plan = `<!-- bkit:group 2 start -->\n### TASK GROUP 2: Fixes\n${tasks.join("\n")}\n<!-- bkit:group 2 end -->`;
    const challenge = {
      type: "step-done",
      step: "build-challenge",
      verdict: "CONCERNS",
      round: 1,
      artifacts: ["challenge.md"],
      challengeFindings: titles.map((title) => ({
        severity: "MEDIUM",
        location: "a.ts:10",
        title,
      })),
    };
    const verify = {
      type: "step-done",
      step: "build-plan-verify",
      verdict: "PASS",
      group: 2,
      artifacts: ["verify.md"],
    };
    const params = {
      rows: [challenge, verify],
      plans: [{ path: "p.md", text: plan }],
      read: reader({ "verify.md": "Verdict: PASS\nTasks: 2, 3\n<!-- verdict:end -->" }),
    };
    const result = buildSummary(input(params));
    expect(result.verdict).toBe("PASS");
    expect(result.markdown).toContain("group 2, task 2");
    expect(result.markdown).toContain("group 2, task 3");
    const partial = buildSummary(
      input({
        ...params,
        read: reader({ "verify.md": "Verdict: PASS\nTasks: 2\n<!-- verdict:end -->" }),
      }),
    );
    expect(partial.verdict).toBe("CONCERNS");
    expect(partial.markdown).toContain("group 2, task 2");
    expect(partial.markdown).not.toContain("group 2, task 3");
    expect(
      buildSummary(
        input({
          ...params,
          plans: [{ path: "p.md", text: plan.replaceAll("**Round:** 1", "**Round:** 2") }],
        }),
      ).verdict,
    ).toBe("CONCERNS");
  });

  it("a closed LOW deferral resolves its finding under the title key or a location-only key", () => {
    const title = "Retry never stops";
    const legacy = "682-summary-verb-challenge-low-c-ts-30";
    const titleKey = `${legacy}-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`;
    const challenge = {
      type: "step-done",
      step: "build-challenge",
      verdict: "CONCERNS",
      round: 1,
      artifacts: ["challenge.md"],
      challengeFindings: [
        { severity: "LOW", location: "c.ts:30", title: "  Retry   never stops  " },
      ],
    };
    for (const key of [titleKey, legacy]) {
      const deferral = { key, source: "./c.ts:30", status: "CLOSED", severity: "LOW" };
      const result = buildSummary(input({ rows: [challenge], deferrals: [deferral] }));
      expect(result.verdict).toBe("PASS");
      expect(result.markdown).toContain("resolved by closed deferral");
      for (const over of [
        { source: "c.ts:31" },
        { status: "OPEN" },
        { key: `${titleKey}-other` },
      ]) {
        expect(
          buildSummary(input({ rows: [challenge], deferrals: [{ ...deferral, ...over }] })).verdict,
        ).toBe("CONCERNS");
      }
    }
  });

  it("resolves challenge findings only through their matching round's verified tasks", () => {
    const finding = (n: number, severity: string, location: string) =>
      [
        `<!-- bkit:task ${n} start -->`,
        `- [x] **TASK ${n}:** Fix ${location}.`,
        `  **Severity:** ${severity} · **Fixable:** true · **Location:** \`${location}\` · **Round:** 1`,
        "  - **DONE WHEN:** fixed.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `regression` fails on bug",
        `<!-- bkit:task ${n} end -->`,
      ].join("\n");
    const critical = finding(2, "CRITICAL", "a.ts:10");
    const high = finding(3, "HIGH", "b.ts:20");
    const plan = `<!-- bkit:group 2 start -->\n### TASK GROUP 2: Fixes\n${critical}\n${high}\n<!-- bkit:group 2 end -->`;
    const report = `Verdict: FAIL\nFailures: 1\n<!-- verdict:end -->\n## Findings Log\n${critical}\n${high}`;
    const challenge = {
      type: "step-done",
      step: "build-challenge",
      verdict: "FAIL",
      round: 1,
      artifacts: ["challenge.md"],
    };
    const verify = {
      type: "step-done",
      step: "build-plan-verify",
      verdict: "PASS",
      group: 2,
      artifacts: ["verify.md"],
    };
    const files = {
      "challenge.md": report,
      "verify.md": "Verdict: PASS\nTasks: 2, 3\n<!-- verdict:end -->",
    };
    const params = {
      rows: [challenge, verify],
      plans: [{ path: "p.md", text: plan }],
      read: reader(files),
    };
    const s = buildSummary(input(params));
    expect(s.verdict).toBe("PASS");
    expect(s.markdown).toContain("a.ts:10");
    expect(s.markdown).toContain("resolved by build-plan-verify");
    for (const over of [
      { rows: [challenge, { ...verify, group: 3 }] },
      { rows: [verify, challenge] },
      { plans: [{ path: "p.md", text: plan.replaceAll("**Round:** 1", "**Round:** 2") }] },
      { read: reader({ ...files, "verify.md": "Verdict: PASS\nTasks: 7\n<!-- verdict:end -->" }) },
      { read: reader({ "verify.md": files["verify.md"] }) },
    ])
      expect(buildSummary(input({ ...params, ...over })).verdict).toBe("FAIL");
    const partial = buildSummary(
      input({
        ...params,
        read: reader({ ...files, "verify.md": "Verdict: PASS\nTasks: 2\n<!-- verdict:end -->" }),
      }),
    );
    expect(partial.verdict).toBe("CONCERNS");
    expect(partial.reasons.join("\n")).toContain("b.ts:20");
    expect(partial.reasons.join("\n")).not.toContain("a.ts:10");
    const rereviewed = buildSummary(
      input({
        ...params,
        rows: [challenge, verify, { ...challenge, verdict: "PASS", round: 2 }],
        read: reader({
          ...files,
          "challenge.md": "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone",
        }),
      }),
    );
    expect.soft(rereviewed.verdict).toBe("PASS");
    expect(rereviewed.markdown).toContain("build-challenge | FAIL");
    const nextConcern = buildSummary(
      input({
        ...params,
        rows: [
          {
            ...challenge,
            challengeFindings: [
              { severity: "CRITICAL", location: "a.ts:10", title: "Fix a.ts:10." },
              { severity: "HIGH", location: "b.ts:20", title: "Fix b.ts:20." },
            ],
          },
          verify,
          {
            ...challenge,
            verdict: "CONCERNS",
            round: 2,
            challengeFindings: [{ severity: "HIGH", location: "new.ts:30", title: "New defect" }],
          },
        ],
        read: reader({ "verify.md": files["verify.md"] }),
      }),
    );
    expect.soft(nextConcern.verdict).toBe("CONCERNS");
    expect.soft(nextConcern.reasons.join("\n")).toContain("new.ts:30");
    expect.soft(nextConcern.reasons.join("\n")).not.toContain("a.ts:10");
    const accepted = buildSummary(
      input({
        ...params,
        rows: [challenge],
        decisionFiles: ["log/build-decision-1-1.md"],
        read: reader({
          ...files,
          "log/build-decision-1-1.md":
            "Status: DECIDED\n\n**Q1 — Gap:** a.ts:10\nDecision: Accept — known limitation",
        }),
      }),
    );
    expect.soft(accepted.verdict).toBe("CONCERNS");
    expect.soft(accepted.reasons.join("\n")).toContain("accepted");
    const lowReport = `Verdict: CONCERNS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\n${finding(4, "LOW", "c.ts:30")}`;
    const closedLow = buildSummary(
      input({
        ...params,
        rows: [{ ...challenge, verdict: "CONCERNS" }],
        read: reader({ "challenge.md": lowReport }),
        deferrals: [
          {
            key: "682-summary-verb-challenge-low-c-ts-30",
            source: "c.ts:30",
            status: "CLOSED",
            severity: "LOW",
          },
        ],
      }),
    );
    expect.soft(closedLow.verdict).toBe("PASS");
    expect.soft(closedLow.markdown).not.toContain("resolved by build-plan-verify");
    const unrelatedClosure = buildSummary(
      input({
        ...params,
        rows: [{ ...challenge, verdict: "CONCERNS" }],
        read: reader({ "challenge.md": lowReport }),
        deferrals: [{ key: "unrelated", source: "c.ts:30", status: "CLOSED", severity: "LOW" }],
      }),
    );
    expect.soft(unrelatedClosure.verdict).toBe("CONCERNS");
  });

  it("a later verification covering the complete plan resolves its currency findings", () => {
    const current = { type: "step-done", step: "build-plan-current", verdict: "CONCERNS" };
    const verify = {
      type: "step-done",
      step: "build-plan-verify",
      verdict: "PASS",
      group: 1,
      artifacts: ["verify.md"],
    };
    const read = reader({ "verify.md": "Verdict: PASS\nTasks: 1\n<!-- verdict:end -->" });
    expect(buildSummary(input({ rows: [current, verify], read })).verdict).toBe("PASS");
    expect(buildSummary(input({ rows: [current, { ...verify, group: 2 }], read })).verdict).toBe(
      "CONCERNS",
    );
  });

  it("a group's failed execution stays unresolved when verification still has concerns", () => {
    const row = (step: string, group: number, verdict: string, attempt = 1) => ({
      type: "step-done",
      step,
      group,
      verdict,
      attempt,
    });
    const execute = row("build-plan-tasks", 7, "FAIL");
    // Verify FAIL → Decision Pause accepts the gap → verify re-runs with CONCERNS.
    const s = buildSummary(
      input({
        rows: [
          execute,
          row("build-plan-verify", 7, "FAIL"),
          { type: "step-done", step: "build-decision", attempt: 1, route: "verify" },
          row("build-plan-verify", 7, "CONCERNS", 2),
        ],
      }),
    );
    expect(s.verdict).toBe("FAIL");
    expect(s.reasons).toContain("build-plan-tasks (group 7) FAIL");
    expect(s.reasons).toContain("build-plan-verify (group 7) CONCERNS");

    for (const rows of [
      [execute],
      [execute, row("build-plan-verify", 8, "PASS")],
      [row("build-plan-verify", 7, "PASS"), execute],
      [execute, { type: "step-done", step: "build-decision", attempt: 1 }],
    ])
      expect(buildSummary(input({ rows })).reasons).toContain("build-plan-tasks (group 7) FAIL");
  });

  it("a group's gaps fix FAIL resolved by that group's later PASS verify is historical", () => {
    const row = (step: string, group: number, verdict: string, attempt = 1) => ({
      type: "step-done",
      step,
      group,
      verdict,
      attempt,
    });
    const gaps = row("build-plan-gaps-remediate", 3, "FAIL");
    const answered = buildSummary(
      input({
        rows: [
          row("build-plan-verify", 3, "CONCERNS"),
          gaps,
          row("build-plan-verify", 3, "PASS", 2),
        ],
      }),
    );
    expect(answered.markdown).toContain(
      "build-plan-gaps-remediate (group 3) FAIL, resolved by build-plan-verify",
    );
    expect(answered.verdict).toBe("PASS");

    for (const rows of [
      [gaps],
      [gaps, row("build-plan-verify", 4, "PASS")],
      [gaps, row("build-plan-verify", 3, "FAIL", 2)],
    ])
      expect(buildSummary(input({ rows })).reasons).toContain(
        "build-plan-gaps-remediate (group 3) FAIL",
      );
  });

  it("a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical", () => {
    const row = (step: string, verdict: string, attempt = 1) => ({
      type: "step-done",
      step,
      verdict,
      attempt,
    });
    const gaps = row("build-plan-gaps-remediate-holistic", "FAIL");
    const answered = buildSummary(
      input({
        rows: [
          row("build-plan-verify-holistic", "FAIL"),
          gaps,
          row("build-plan-verify-holistic", "PASS", 2),
        ],
      }),
    );
    expect(answered.markdown).toContain(
      "build-plan-gaps-remediate-holistic FAIL, resolved by build-plan-verify-holistic",
    );
    expect(answered.verdict).toBe("PASS");
    expect(
      buildSummary(input({ rows: [gaps, row("build-plan-verify-holistic", "FAIL", 2)] })).reasons,
    ).toContain("build-plan-gaps-remediate-holistic FAIL");
  });

  describe("a red holistic gate", () => {
    const row = (step: string, verdict: string, attempt = 1) => ({
      type: "step-done",
      step,
      verdict,
      attempt,
    });

    it("a red holistic gate is resolved by a later passing Step 12 run", () => {
      const s = buildSummary(
        input({
          rows: [
            row("build-plan-verify-holistic", "PASS"),
            row("build-holistic-gate", "FAIL"),
            row("build-run-tests", "PASS"),
          ],
        }),
      );
      expect(s.reasons).not.toContain("build-holistic-gate FAIL");
      expect(s.markdown).toContain("build-holistic-gate FAIL, resolved by build-run-tests");
      expect(s.verdict).toBe("PASS");
    });

    it("a red holistic gate with no later passing Step 12 run stays a finding", () => {
      const s = buildSummary(
        input({
          rows: [
            row("build-plan-verify-holistic", "PASS"),
            row("build-run-tests", "PASS"),
            row("build-holistic-gate", "FAIL", 2),
          ],
        }),
      );
      expect(s.reasons).toContain("build-holistic-gate FAIL");
      expect(s.verdict).toBe("FAIL");
    });
  });

  describe("a fix round answered by the gate re-run", () => {
    const LOG = "docs/plans/202611/logs/1065-gate-rerun";
    const DEC = `${LOG}/build-decision-1-1.md`;
    const FIX_LOG = `${LOG}/build-plan-gaps-remediate-holistic-1-1-log.md`;
    let minute = 0;
    const at = () => `2026-11-19T04:${String(minute++).padStart(2, "0")}:00Z`;
    const step = (name: string, verdict: string | undefined, extra: object = {}) => ({
      type: "step-done",
      workflow: "build",
      step: name,
      status: "DONE",
      at: at(),
      ...(verdict === undefined ? {} : { verdict }),
      attempt: 1,
      ...extra,
    });
    /** `sourceChanged` null = a `decisions counts` call without `--source-changed`. */
    const decision = (from: string, group?: number, sourceChanged: boolean | null = false) => ({
      file: [
        "Question: VERIFY_GAPS",
        `From: ${from}`,
        ...(group === undefined ? [] : [`Group: ${group}`]),
        `Pause step: ${from === "holistic" ? 10 : 8}`,
        "Plan: docs/plans/202611/1065-gate-rerun-plan.md",
        "",
      ].join("\n"),
      rows: [
        step("build-decision", undefined, { artifacts: [DEC], route: from }),
        {
          type: "decision-counts",
          workflow: "build",
          at: at(),
          file: DEC,
          ...(sourceChanged === null ? {} : { sourceChanged }),
          gate: "FAIL",
          loop: {
            title: from === "holistic" ? "Holistic verify" : "Verify",
            question: "try the red gate again?",
            options: ["Try again", "Stop"],
            recommended: "Try again",
            reason: "the gate failed outside the change",
            attempt: "1",
            max: "2",
          },
        },
      ],
    });
    const answer = (by: string, why?: string) => ({
      type: "decision-answer",
      workflow: "build",
      at: at(),
      file: DEC,
      q: 1,
      answer: "Try again — the owner resumed the run, so the gate runs again first (2026-11-19)",
      by,
      ...(why === undefined ? {} : { why }),
    });
    const run = (rows: SummaryInput["rows"], decisionFile: string) => {
      const started = {
        type: "workflow-started",
        workflow: "build",
        at: "2026-11-19T03:00:00Z",
        decisionLayout: "rows",
      };
      const all = [started, ...rows];
      return buildSummary(
        input({
          rows: all,
          decisionFiles: [DEC],
          read: reader({
            [DEC]: decisionFile,
            [`${LOG}/status.jsonl`]: all.map((r) => JSON.stringify(r)).join("\n") + "\n",
            [FIX_LOG]: "BLOCKED: the gate failed on load from other builds\nFixed: 0\n",
          }),
        }),
      );
    };
    const resolvedOf = (s: ReturnType<typeof buildSummary>) =>
      s.markdown.split("## Resolved Findings")[1]?.split("## ")[0] ?? "";

    function retry(from: "verify" | "holistic", by: "owner" | "worker" | "manager") {
      const grouped = from === "verify";
      const group = grouped ? { group: 2 } : {};
      const gate = grouped ? "build-group-gate" : "build-holistic-gate";
      const fixer = grouped ? "build-plan-gaps-remediate" : "build-plan-gaps-remediate-holistic";
      const pause = decision(from, group.group);
      const file = pause.file + `${grouped ? "Verify" : "Holistic"} attempt: 3\n\n`;
      const rows = {
        red: step(gate, "FAIL", { ...group, attempt: 3 }),
        fixer: step(fixer, "FAIL", { ...group, attempt: 3 }),
        counts: { ...pause.rows[1]!, at: at() },
        answer: {
          ...answer(by),
          answer:
            by === "owner"
              ? "Try again — the owner's choice (owner, 2026-11-19)"
              : "Try again — recommended; applied without asking (GITHUB_ACTION)",
          ...(by === "worker" ? { assumed: false, runtime: "GITHUB_ACTION" } : {}),
        },
        recorded: step("build-decision", undefined, { artifacts: [DEC], route: "retry" }),
        green: step(gate, "PASS", { ...group, attempt: 3 }),
        tests: step("build-run-tests", "PASS", { failures: 0 }),
      };
      return { file, rows, gate, label: grouped ? `${fixer} (group 2)` : fixer };
    }

    const gateOnlyTryAgain = (
      by: "owner" | "worker" | "manager",
      pendingTakeovers: readonly string[],
    ) =>
      (["verify", "holistic"] as const).map((from) => {
        minute = 0;
        const { rows, file, label, gate } = retry(from, by);
        const { red, fixer, counts, answer, recorded, green, tests } = rows;
        const takeovers = pendingTakeovers.map((name) =>
          step(name, "PASS", { group: 4, at: recorded.at }),
        );
        const s = run([red, fixer, counts, answer, recorded, ...takeovers, green, tests], file);
        return {
          resolved: resolvedOf(s),
          expected: `${label} FAIL, resolved by ${gate} on the gate re-run (\`${DEC}\`)`,
          verdict: s.verdict,
        };
      });
    it("a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly", () => {
      const outcomes = gateOnlyTryAgain("owner", []);
      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
    });

    it("a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly", () => {
      const outcomes = gateOnlyTryAgain("worker", ["build-plan-tests", "build-tests-red"]);
      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
    });

    it("a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly", () => {
      const outcomes = gateOnlyTryAgain("manager", []);
      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
    });

    it("a gate re-run answered by owner with why rerun resolves the failed gate", () => {
      minute = 0;
      const pause = decision("holistic");
      const s = run(
        [
          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
          step("build-holistic-gate", "FAIL"),
          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
          ...pause.rows,
          answer("owner", "rerun"),
          step("build-holistic-gate", "PASS"),
          step("build-run-tests", "PASS", { failures: 0 }),
        ],
        pause.file,
      );
      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(resolvedOf(s)).toContain(
        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
      );
    });

    it("a gate re-run answered by manager with why rerun resolves the failed gate", () => {
      minute = 0;
      const pause = decision("holistic");
      const s = run(
        [
          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
          step("build-holistic-gate", "FAIL"),
          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
          ...pause.rows,
          answer("manager", "rerun"),
          step("build-holistic-gate", "PASS"),
          step("build-run-tests", "PASS", { failures: 0 }),
        ],
        pause.file,
      );
      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(resolvedOf(s)).toContain(
        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
      );
    });

    it("keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt", () => {
      minute = 0;
      const { rows, file, label } = retry("verify", "owner");
      type Row = SummaryInput["rows"][number];
      const stays = (
        description: string,
        changed: Partial<Record<keyof typeof rows, Row | null>>,
        {
          file: decisionFile = file,
          beforeDecision = [],
          beforeGate = [],
        }: {
          file?: string;
          beforeDecision?: Row[];
          beforeGate?: Row[];
        } = {},
      ) => {
        const { red, fixer, counts, answer, recorded, green, tests } = { ...rows, ...changed };
        const history = [
          red,
          fixer,
          counts,
          answer,
          ...beforeDecision,
          recorded,
          ...beforeGate,
          green,
          tests,
        ].filter((r): r is Row => r !== null);
        expect(run(history, decisionFile).reasons, description).toContain(`${label} FAIL`);
      };
      const gap = [
        "**Q2 — Task 2:** Accept this gap?",
        "A) Accept — leave it as it is",
        "B) Fix now — fix it now",
        "Recommended: A) Accept — the owner can defer this",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      ].join("\n");
      stays(
        "mixed when counted",
        {},
        {
          file: file + gap,
          beforeDecision: [{ ...rows.answer, q: 2, answer: "Accept — the owner's choice" }],
        },
      );
      for (const answer of ["Stop", "Accept"])
        stays(answer, { answer: { ...rows.answer, answer } });
      for (const sourceChanged of [true, undefined])
        stays("no unchanged-source evidence", { counts: { ...rows.counts, sourceChanged } });
      stays("different route", { recorded: { ...rows.recorded, route: "verify" } });
      stays("different artifact", {
        recorded: { ...rows.recorded, artifacts: ["other-decision.md"] },
      });
      stays("missing decision", { recorded: null });
      stays("no red gate", { red: null });
      stays("other red attempt", { red: { ...rows.red, attempt: 2 } });
      stays("other red group", { red: { ...rows.red, group: 1 } });
      stays("other pause group", {}, { file: file.replace("Group: 2", "Group: 1") });
      stays(
        "other pause attempt",
        {},
        { file: file.replace("Verify attempt: 3", "Verify attempt: 2") },
      );
      for (const attempt of [4, undefined])
        stays("no matching gate attempt", { green: { ...rows.green, attempt } });
      stays("other green group", { green: { ...rows.green, group: 1 } });
      stays(
        "intervening code step",
        {},
        { beforeGate: [step("build-plan-tasks", "PASS", { group: 2 })] },
      );
      stays(
        "red re-run followed by a later pass",
        {},
        { beforeGate: [{ ...rows.green, verdict: "FAIL" }] },
      );
    });

    it("a holistic fix round FAIL is answered by the holistic gate passing on the re-run", () => {
      minute = 0;
      const pause = decision("holistic");
      const s = run(
        [
          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
          step("build-holistic-gate", "FAIL"),
          step("build-plan-gaps-remediate-holistic", "FAIL", {
            artifacts: [FIX_LOG],
            strategy: "STANDARD",
          }),
          ...pause.rows,
          answer("owner", "rerun"),
          step("build-holistic-gate", "PASS"),
          step("build-run-tests", "PASS", { failures: 0 }),
        ],
        pause.file,
      );
      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(resolvedOf(s)).toContain(
        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
      );
      expect(s.verdict).not.toBe("FAIL");
    });

    it("a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run", () => {
      minute = 0;
      const pause = decision("verify", 1);
      const groupRows = () => [
        step("build-plan-verify", "PASS", { group: 1, failures: 0 }),
        step("build-group-gate", "FAIL", { group: 1 }),
        step("build-plan-gaps-remediate", "FAIL", { group: 1, strategy: "STANDARD" }),
        ...pause.rows,
        answer("owner", "rerun"),
        step("build-group-gate", "PASS", { group: 1 }),
      ];
      const s = run([...groupRows(), step("build-run-tests", "PASS", { failures: 0 })], pause.file);
      expect(s.reasons).not.toContain("build-plan-gaps-remediate (group 1) FAIL");
      expect(resolvedOf(s)).toContain(
        `build-plan-gaps-remediate (group 1) FAIL, resolved by build-group-gate on the gate re-run (\`${DEC}\`)`,
      );
      expect(s.verdict).not.toBe("FAIL");

      minute = 0;
      const withHolistic = run(
        [
          ...groupRows(),
          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
          step("build-run-tests", "PASS", { failures: 0 }),
        ],
        pause.file,
      );
      expect(resolvedOf(withHolistic)).toContain(
        "build-plan-gaps-remediate (group 1) FAIL, resolved by build-plan-verify-holistic",
      );
    });

    it("a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL", () => {
      for (const sourceChanged of [true, null]) {
        minute = 0;
        const pause = decision("holistic", undefined, sourceChanged);
        const s = run(
          [
            step("build-plan-verify-holistic", "PASS", { failures: 0 }),
            step("build-holistic-gate", "FAIL"),
            step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
            ...pause.rows,
            answer("owner", "rerun"),
            step("build-holistic-gate", "PASS"),
          ],
          pause.file,
        );
        expect(s.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
        expect(s.verdict).toBe("FAIL");
      }
    });

    it("a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL", () => {
      const fixRound = () => [
        step("build-plan-verify-holistic", "PASS", { failures: 0 }),
        step("build-holistic-gate", "FAIL"),
        step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
      ];
      const stays = (s: ReturnType<typeof buildSummary>) => {
        expect(s.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
        expect(s.verdict).toBe("FAIL");
      };

      minute = 0;
      const otherLoop = decision("verify", 1);
      stays(
        run(
          [
            ...fixRound(),
            ...otherLoop.rows,
            answer("owner", "rerun"),
            step("build-holistic-gate", "PASS"),
          ],
          otherLoop.file,
        ),
      );

      for (const last of [
        { verdict: "PASS", extra: { failures: 2 } },
        { verdict: "CONCERNS", extra: {} },
      ]) {
        minute = 0;
        const pause = decision("holistic");
        stays(
          run(
            [
              ...fixRound(),
              ...pause.rows,
              answer("owner", "rerun"),
              step("build-holistic-gate", last.verdict, last.extra),
            ],
            pause.file,
          ),
        );
      }

      minute = 0;
      const early = decision("holistic");
      stays(
        run(
          [
            step("build-plan-verify-holistic", "PASS", { failures: 0 }),
            step("build-holistic-gate", "FAIL"),
            ...early.rows,
            answer("owner", "rerun"),
            step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
            step("build-holistic-gate", "PASS"),
          ],
          early.file,
        ),
      );
    });

    it("a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL", () => {
      minute = 0;
      const pause = decision("holistic");
      const head = () => [
        step("build-plan-verify-holistic", "PASS", { failures: 0 }),
        step("build-holistic-gate", "FAIL"),
        step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
        ...pause.rows,
      ];
      const stillRed = run(
        [...head(), answer("owner", "rerun"), step("build-holistic-gate", "FAIL")],
        pause.file,
      );
      expect(stillRed.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(stillRed.verdict).toBe("FAIL");

      minute = 0;
      const noRerun = run(
        [...head(), answer("owner"), step("build-holistic-gate", "PASS")],
        pause.file,
      );
      expect(noRerun.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(noRerun.verdict).toBe("FAIL");
    });

    it("a group fix round FAIL followed by another group's passing gate stays FAIL", () => {
      minute = 0;
      const head = () => [
        step("build-group-gate", "FAIL", { group: 1 }),
        step("build-plan-gaps-remediate", "FAIL", { group: 1 }),
      ];
      const own = decision("verify", 1);
      const otherGate = run(
        [
          ...head(),
          ...own.rows,
          answer("owner", "rerun"),
          step("build-group-gate", "PASS", { group: 2 }),
        ],
        own.file,
      );
      expect(otherGate.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
      expect(otherGate.verdict).toBe("FAIL");

      minute = 0;
      const other = decision("verify", 2);
      const otherPause = run(
        [
          ...head(),
          ...other.rows,
          answer("owner", "rerun"),
          step("build-group-gate", "PASS", { group: 1 }),
        ],
        other.file,
      );
      expect(otherPause.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
      expect(otherPause.verdict).toBe("FAIL");
    });
  });

  describe("a holistic pause", () => {
    const DEC = "log/build-decision-1-1.md";
    const row = (step: string, verdict: string, extra: object = {}) => ({
      type: "step-done",
      step,
      verdict,
      attempt: 1,
      ...extra,
    });
    const decisionRow = {
      type: "step-done",
      step: "build-decision",
      attempt: 1,
      route: "continue",
      artifacts: [DEC],
    };
    const pause = (...answers: string[]) =>
      [
        "Status: DECIDED",
        "Question: VERIFY_GAPS",
        "From: holistic",
        "Pause step: 10",
        "Plan: docs/plans/p-plan.md",
        "",
        ...answers.flatMap((answer, i) => [
          `**Q${i + 1} — Gap ${i + 1}:** accept it?`,
          "Options: A) Accept / B) Fix now",
          "Recommended: A) Accept — minor",
          `Decision: ${answer}`,
          "",
        ]),
      ].join("\n");
    const run = (decision: string) =>
      buildSummary(
        input({
          rows: [
            row("build-plan-verify-holistic", "FAIL"),
            row("build-plan-gaps-remediate-holistic", "FAIL"),
            decisionRow,
          ],
          decisionFiles: [DEC],
          read: reader({ [DEC]: decision }),
        }),
      );

    const unchanged = (text: string) =>
      text.replace("Pause step: 10", "Pause step: 10\nSource changed: false");

    it("an all-Accept holistic pause settles the holistic FAIL before it", () => {
      const s = run(unchanged(pause("Accept — minor", "Accept (assumed) — headless")));
      expect(s.reasons).not.toContain("build-plan-verify-holistic FAIL");
      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
      const resolved = s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
      expect(resolved).toContain("build-plan-verify-holistic FAIL, resolved by the Decision Pause");
      expect(resolved).toContain(
        "build-plan-gaps-remediate-holistic FAIL, resolved by the Decision Pause",
      );
      expect(resolved).toContain("every item accepted");
      expect(s.verdict).not.toBe("FAIL");
    });

    it("an all-Accept holistic pause with a Decide loop question settles the holistic FAIL", () => {
      const loop = (answer: string) => [
        "## Progress",
        "",
        "Trend: flat",
        "",
        "**Q1 — Holistic verify:** the round limit is used up, go on?",
        "Options: A) Decide / B) Try again",
        "Recommended: A) Decide",
        `Decision: ${answer}`,
        "",
      ];
      const withLoop = (answer: string) => {
        const gaps = unchanged(pause("Accept — minor", "Accept (assumed) — headless")).replace(
          /\*\*Q(\d) —/g,
          (_m, n: string) => `**Q${Number(n) + 1} —`,
        );
        const at = gaps.indexOf("**Q2 —");
        return gaps.slice(0, at) + loop(answer).join("\n") + gaps.slice(at);
      };
      const settled = run(withLoop("Decide"));
      expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
      expect(settled.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(settled.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!).toContain(
        "build-plan-verify-holistic FAIL, resolved by the Decision Pause",
      );
      expect(settled.verdict).not.toBe("FAIL");

      const again = run(withLoop("Try again"));
      expect(again.reasons).toContain("build-plan-verify-holistic FAIL");
      expect(again.verdict).toBe("FAIL");
    });

    it("a holistic pause with a Fix now item settles nothing", () => {
      const s = run(pause("Accept — minor", "Fix now"));
      expect(s.reasons).toContain("build-plan-verify-holistic FAIL");
      expect(s.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(s.markdown).not.toContain("every item accepted");
      expect(s.verdict).toBe("FAIL");
    });

    it("buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items", () => {
      const accepted = () => pause("Accept — minor", "Accept (assumed) — headless");
      const withHeader = (line: string) =>
        accepted().replace("Pause step: 10", `Pause step: 10\n${line}`);
      // Control: the same pause with Source changed false is settled.
      const settled = run(withHeader("Source changed: false"));
      expect(settled.reasons).not.toContain("build-plan-verify-holistic FAIL");
      expect(settled.verdict).not.toBe("FAIL");

      const refused = {
        "no Source changed header": accepted(),
        "Gate: FAIL header": withHeader("Source changed: false\nGate: FAIL"),
        "a rejected item": withHeader("Source changed: false").replace(
          "Decision: Accept — minor\n",
          "Decision: Accept — minor\nRejected: the owner rejected the assumed accept at ship\n",
        ),
      };
      for (const [name, text] of Object.entries(refused)) {
        const s = run(text);
        expect(s.reasons, name).toContain("build-plan-verify-holistic FAIL");
        expect(s.reasons, name).toContain("build-plan-gaps-remediate-holistic FAIL");
        expect(s.markdown, name).not.toContain("resolved by the Decision Pause");
        expect(s.verdict, name).toBe("FAIL");
      }
    });

    it("a holistic pause settled by an accepted pause resolves the whole-run failed rows before it", () => {
      const withSource = (value: string) =>
        pause("Accept — minor", "Accept (assumed) — headless").replace(
          "Pause step: 10",
          `Pause step: 10\nSource changed: ${value}`,
        );
      const settled = run(withSource("false"));
      const resolved = settled.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
      for (const step of ["build-plan-verify-holistic", "build-plan-gaps-remediate-holistic"]) {
        expect(settled.reasons).not.toContain(`${step} FAIL`);
        expect(resolved).toContain(
          `${step} FAIL, resolved by the Decision Pause (\`${DEC}\`), every item accepted`,
        );
      }
      expect(settled.verdict).not.toBe("FAIL");
      // Source edited after the holistic verify the items were judged on: nothing is settled.
      const changed = run(withSource("true"));
      expect(changed.reasons).toContain("build-plan-verify-holistic FAIL");
      expect(changed.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
      expect(changed.markdown).not.toContain("resolved by the Decision Pause");
      expect(changed.verdict).toBe("FAIL");
    });
  });

  it("a later PASS whole-plan verify resolves a group's failed execution and gaps fix", () => {
    const execute = { type: "step-done", step: "build-plan-tasks", verdict: "FAIL", group: 2 };
    const gaps = {
      type: "step-done",
      step: "build-plan-gaps-remediate",
      verdict: "FAIL",
      group: 2,
    };
    const holistic = (verdict: string, failures: number) => ({
      type: "step-done",
      step: "build-plan-verify-holistic",
      verdict,
      failures,
    });
    const answered = buildSummary(input({ rows: [execute, gaps, holistic("PASS", 0)] }));
    expect(answered.markdown).toContain(
      "build-plan-tasks (group 2) FAIL, resolved by build-plan-verify-holistic",
    );
    expect(answered.markdown).toContain(
      "build-plan-gaps-remediate (group 2) FAIL, resolved by build-plan-verify-holistic",
    );
    expect(answered.verdict).toBe("PASS");

    for (const rows of [
      [execute, holistic("FAIL", 1)],
      [execute, holistic("PASS", 1)],
      [holistic("PASS", 0), execute],
    ])
      expect(buildSummary(input({ rows })).reasons).toContain("build-plan-tasks (group 2) FAIL");
  });

  it("a later passing test run resolves a failed test-failure fix", () => {
    const remediate = {
      type: "step-done",
      step: "build-failure-remediate",
      verdict: "FAIL",
      attempt: 1,
    };
    const tests = (verdict: string, failures: number) => ({
      type: "step-done",
      step: "build-run-tests",
      attempt: 1,
      verdict,
      failures,
      scope: "src/a.test.ts",
    });
    const answered = buildSummary(input({ rows: [tests("FAIL", 1), remediate, tests("PASS", 0)] }));
    expect(answered.markdown).toContain(
      "build-failure-remediate FAIL, resolved by build-run-tests",
    );
    expect(answered.verdict).toBe("PASS");

    for (const rows of [
      [tests("FAIL", 1), remediate],
      [tests("FAIL", 1), remediate, tests("FAIL", 1)],
      [tests("PASS", 0), remediate],
    ])
      expect(buildSummary(input({ rows })).reasons).toContain("build-failure-remediate FAIL");
  });

  const scopedRun = (
    step: string,
    attempt: number,
    verdict: string,
    failures: number,
    scope?: string,
  ) => ({ type: "step-done", step, attempt, verdict, failures, scope });

  it("a test-fix FAIL resolved by a later passing test run on the same scope is historical", () => {
    const tests = (attempt: number, verdict: string, failures: number, scope?: string) =>
      scopedRun("build-run-tests", attempt, verdict, failures, scope);
    const remediate = {
      type: "step-done",
      step: "build-failure-remediate",
      verdict: "FAIL",
      attempt: 1,
    };
    const scope = "src/a.test.ts";
    const answered = buildSummary(
      input({
        rows: [
          tests(1, "FAIL", 1, scope),
          remediate,
          { type: "test-run", attempt: 1, scope: "other", verdict: "FAIL" },
          tests(2, "PASS", 0, scope),
        ],
      }),
    );
    expect(answered.reasons).not.toContain("build-failure-remediate FAIL");
    const findings = answered.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
    expect(findings).toContain("build-failure-remediate FAIL, resolved by build-run-tests");
    const testsSection = answered.markdown.split("## Tests")[1]!;
    expect(testsSection).toContain(`Attempt 1: FAIL, failures 1, ran \`${scope}\``);
    expect(answered.verdict).toBe("PASS");

    for (const rows of [
      [tests(1, "FAIL", 1, scope), remediate, tests(2, "PASS", 0, "other/scope")],
      [tests(1, "FAIL", 1, scope), remediate, tests(2, "PASS", 0)],
      [tests(1, "FAIL", 1, scope), remediate],
      [tests(1, "FAIL", 1, scope), remediate, tests(2, "FAIL", 1, scope)],
    ])
      expect(buildSummary(input({ rows })).reasons).toContain("build-failure-remediate FAIL");
  });

  it("a debug fix FAIL resolved by a later passing debug test run is historical", () => {
    const tests = (attempt: number, verdict: string, failures: number, scope?: string) =>
      scopedRun("debug-run-tests", attempt, verdict, failures, scope);
    const remediate = {
      type: "step-done",
      step: "debug-failure-remediate",
      verdict: "FAIL",
      attempt: 1,
    };
    const scope = "src/a.test.ts";
    const answered = buildSummary(
      input({
        workflow: "debug",
        rows: [tests(1, "FAIL", 1, scope), remediate, tests(2, "PASS", 0, scope)],
      }),
    );
    expect(answered.reasons).not.toContain("debug-failure-remediate FAIL");
    expect(answered.markdown).toContain(
      "debug-failure-remediate FAIL, resolved by debug-run-tests",
    );

    for (const rows of [
      [tests(1, "FAIL", 1, scope), remediate],
      [tests(1, "FAIL", 1, scope), remediate, tests(2, "FAIL", 1, scope)],
      [tests(1, "FAIL", 1, scope), remediate, tests(2, "PASS", 0, "other/scope")],
    ])
      expect(buildSummary(input({ workflow: "debug", rows })).reasons).toContain(
        "debug-failure-remediate FAIL",
      );
  });

  const diagnoseCase = (workflow: "build" | "debug") => {
    const tests = (attempt: number, verdict: string, failures: number, scope?: string) =>
      scopedRun(`${workflow}-run-tests`, attempt, verdict, failures, scope);
    const diagnose = {
      type: "step-done",
      step: `${workflow}-failure-diagnose`,
      verdict: "FAIL",
      attempt: 1,
    };
    return { tests, diagnose, scope: "src/a.test.ts" };
  };

  it("a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical", () => {
    const { tests, diagnose, scope } = diagnoseCase("build");
    const answered = buildSummary(
      input({ rows: [tests(1, "FAIL", 1, scope), diagnose, tests(2, "PASS", 0, scope)] }),
    );
    expect(answered.reasons).not.toContain("build-failure-diagnose FAIL");
    expect(answered.reasons).toContain(
      "build-failure-diagnose FAIL, tests passed since (build-run-tests)",
    );
    expect(answered.markdown).not.toContain(
      "build-failure-diagnose FAIL, resolved by build-run-tests",
    );
    expect(answered.verdict).toBe("CONCERNS");
  });

  it("a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical", () => {
    const { tests, diagnose, scope } = diagnoseCase("debug");
    const answered = buildSummary(
      input({
        workflow: "debug",
        rows: [tests(1, "FAIL", 1, scope), diagnose, tests(2, "PASS", 0, scope)],
      }),
    );
    expect(answered.reasons).toContain("debug-failure-diagnose FAIL");
    expect(answered.reasons).not.toContain(
      "debug-failure-diagnose FAIL, tests passed since (debug-run-tests)",
    );
    expect(answered.markdown).not.toContain(
      "debug-failure-diagnose FAIL, resolved by debug-run-tests",
    );
    expect(answered.verdict).toBe("FAIL");
  });

  it("a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL", () => {
    const { tests, diagnose, scope } = diagnoseCase("debug");
    const summary = buildSummary(
      input({
        workflow: "debug",
        rows: [
          scopedRun("debug-run-tests", 1, "FAIL", 1, "src/a.test.ts"),
          diagnose,
          scopedRun("debug-run-tests", 2, "PASS", 0, "src/a.test.ts"),
        ],
      }),
    );
    expect(tests(2, "PASS", 0, scope).scope).toBe("src/a.test.ts");
    expect(summary.verdict).toBe("FAIL");
    expect(summary.reasons).toContain("debug-failure-diagnose FAIL");
  });

  it("a diagnose FAIL with no later passing same-scope test run is still a FAIL", () => {
    for (const workflow of ["build", "debug"] as const) {
      const { tests, diagnose, scope } = diagnoseCase(workflow);
      const summary = buildSummary(
        input({
          workflow,
          rows: [tests(1, "FAIL", 1, scope), diagnose, tests(2, "PASS", 0, "other/scope")],
        }),
      );
      expect(summary.verdict).toBe("FAIL");
      expect(summary.reasons).toContain(`${workflow}-failure-diagnose FAIL`);
      expect(summary.reasons).not.toContain(
        `${workflow}-failure-diagnose FAIL, tests passed since (${workflow}-run-tests)`,
      );
    }
  });

  it("a diagnose FAIL followed by a passing run on a different scope still counts", () => {
    for (const workflow of ["build", "debug"] as const) {
      const { tests, diagnose, scope } = diagnoseCase(workflow);
      const summary = buildSummary(
        input({
          workflow,
          rows: [tests(1, "FAIL", 1, scope), diagnose, tests(2, "PASS", 0, "other/scope")],
        }),
      );
      expect(summary.reasons).toContain(`${workflow}-failure-diagnose FAIL`);
    }
  });

  it("a diagnose FAIL followed by a passing run with no scope still counts", () => {
    for (const workflow of ["build", "debug"] as const) {
      const { tests, diagnose, scope } = diagnoseCase(workflow);
      const summary = buildSummary(
        input({
          workflow,
          rows: [tests(1, "FAIL", 1, scope), diagnose, tests(2, "PASS", 0)],
        }),
      );
      expect(summary.reasons).toContain(`${workflow}-failure-diagnose FAIL`);
    }
  });

  it("a debug-failure-soak FAIL followed by a passing same-scope run still counts", () => {
    const tests = (attempt: number, verdict: string, failures: number, scope?: string) =>
      scopedRun("debug-run-tests", attempt, verdict, failures, scope);
    const soak = { type: "step-done", step: "debug-failure-soak", verdict: "FAIL", attempt: 1 };
    const scope = "src/a.test.ts";
    const summary = buildSummary(
      input({
        workflow: "debug",
        rows: [tests(1, "FAIL", 1, scope), soak, tests(2, "PASS", 0, scope)],
      }),
    );
    expect(summary.reasons).toContain("debug-failure-soak FAIL");
  });

  it("a debug fix FAIL after a CI-sourced round is not resolved by a local pass", () => {
    const tests = (attempt: number, verdict: string, failures: number, scope: string) =>
      scopedRun("debug-run-tests", attempt, verdict, failures, scope);
    const remediate = {
      type: "step-done",
      step: "debug-failure-remediate",
      verdict: "FAIL",
      attempt: 1,
    };
    const control = buildSummary(
      input({
        workflow: "debug",
        rows: [
          tests(1, "FAIL", 1, "src/a.test.ts"),
          remediate,
          tests(2, "PASS", 0, "src/a.test.ts"),
        ],
      }),
    );
    expect(control.reasons).not.toContain("debug-failure-remediate FAIL");

    const ci = buildSummary(
      input({
        workflow: "debug",
        rows: [tests(1, "FAIL", 1, "ci:12345"), remediate, tests(2, "PASS", 0, "src/a.test.ts")],
      }),
    );
    expect(ci.reasons).toContain("debug-failure-remediate FAIL");
  });

  it("the Challenge section says when challenge-1 was skipped for a small change", () => {
    const gate = (linesChanged: number, filesChanged: number, size: string, skipped: boolean) => ({
      type: "challenge-gate",
      workflow: "build",
      linesChanged,
      filesChanged,
      size,
      skipped,
    });
    const small = buildSummary(
      input({ rows: [gate(900, 20, "large", false), gate(42, 3, "small", true)] }),
    );
    const section = small.markdown.split("## Challenge")[1]!.split("## ")[0]!;
    expect(section).toContain("- challenge-1 skipped: small change (42 lines, 3 files)");
    expect(section).not.toContain("None");
    const large = buildSummary(
      input({ rows: [gate(42, 3, "small", true), gate(900, 20, "large", false)] }),
    );
    expect(large.markdown).not.toContain("challenge-1 skipped");
  });

  it("the Challenge section lists out-of-goal deferrals apart from LOW ones", () => {
    const by = { workflow: "build", step: "build-challenge" };
    const s = buildSummary(
      input({
        deferrals: [
          {
            key: "682-summary-verb-challenge-low-src-c-ts-1",
            reason: "low-severity",
            severity: "LOW",
            status: "OPEN",
            description: "Minor naming slip",
            by,
          },
          {
            key: "682-summary-verb-challenge-out-of-goal-src-a-ts-10",
            reason: "out-of-goal",
            severity: "MEDIUM",
            status: "OPEN",
            description: "Odd retry path",
            by,
          },
          {
            key: "682-summary-verb-challenge-out-of-goal-src-b-ts-4",
            reason: "out-of-goal",
            severity: "HIGH",
            status: "CLOSED",
            description: "Unnamed attacker path",
            by,
          },
        ],
      }),
    );
    const section = s.markdown.split("## Challenge")[1]!.split("\n## ")[0]!;
    expect(section).toContain(
      "- LOW, deferred: 682-summary-verb-challenge-low-src-c-ts-1 — Minor naming slip",
    );
    expect(section).toContain(
      "- Out of goal, MEDIUM, deferred: 682-summary-verb-challenge-out-of-goal-src-a-ts-10 — Odd retry path",
    );
    expect(section).toContain(
      "- Out of goal, HIGH, closed: 682-summary-verb-challenge-out-of-goal-src-b-ts-4 — Unnamed attacker path",
    );
    expect(section).not.toContain("LOW, deferred: 682-summary-verb-challenge-out-of-goal");
    expect(section).not.toContain("LOW, closed: 682-summary-verb-challenge-out-of-goal");
  });

  it("debug with Reproduced: NO recommends a repro re-run, not FAIL", () => {
    const s = buildSummary(
      input({
        workflow: "debug",
        rows: [
          {
            type: "step-done",
            step: "debug-failure-reproduce",
            verdict: "FAIL",
            failures: 1,
            attempt: 1,
            artifacts: ["r.md"],
          },
        ],
        read: reader({ "r.md": "Verdict: FAIL\nReproduced: NO\n<!-- verdict:end -->\n" }),
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.nextStep).toBe("/bkit-debug #682 [repro]");
  });

  it("ship PASS says no further command; FAIL goes back to /bkit-ship", () => {
    expect(buildSummary(input({ workflow: "ship" })).nextStep).toBe(NEXT_STEP.ship.PASS.line);
    const failed = buildSummary(
      input({
        workflow: "ship",
        rows: [{ type: "step-done", step: "ship-merge-pr", verdict: "FAIL", failures: 1 }],
      }),
    );
    expect(failed.nextStep).toBe("/bkit-ship #682");
  });

  const ws = (n: number, name: string) => ({
    id: `WS-${n}`,
    n,
    name,
    requires: [],
    requiresText: "[]",
  });
  const plan = (n: number, name: string, covers: string[], requires: string[] = []) => ({
    id: `P-${n}`,
    n,
    name,
    covers,
    requires,
    requiresText: `[${requires.join(", ")}]`,
  });

  it("prints plans with covered workstreams", () => {
    const s = buildSummary(
      input({
        workflow: "design",
        workstreams: [ws(1, "Engine"), ws(2, "Help"), ws(3, "Docs")],
        suggestedPlans: [plan(1, "Command", ["WS-1", "WS-2", "WS-3"])],
      }),
    );
    expect(s.nextStep).toBe("/bkit-plan #682");
    const section = s.markdown.split("## Suggested Plans\n")[1]!.split("\n## ")[0]!;
    expect(section.trim()).toBe(
      [
        "### P-1: Command",
        "",
        "Covers: WS-1 (Engine), WS-2 (Help), WS-3 (Docs)",
        "Requires: []",
      ].join("\n"),
    );
    expect(s.markdown).not.toContain("### WS-");
    expect(s.markdown).not.toContain("one issue each");
  });

  it("a one-workstream design shows one plan and /bkit-plan on its own ref", () => {
    const s = buildSummary(
      input({
        workflow: "design",
        workstreams: [ws(1, "Engine")],
        suggestedPlans: [plan(1, "Engine", ["WS-1"])],
      }),
    );
    expect(s.nextStep).toBe("/bkit-plan #682");
    expect(s.markdown).toContain("### P-1: Engine\n\nCovers: WS-1 (Engine)\n");
  });

  it("two plans ask to file plan issues first", () => {
    const s = buildSummary(
      input({
        workflow: "design",
        workstreams: [ws(1, "Engine"), ws(2, "Help"), ws(3, "Docs")],
        suggestedPlans: [plan(1, "Command", ["WS-1", "WS-2"]), plan(2, "Docs", ["WS-3"], ["P-1"])],
      }),
    );
    expect(s.nextStep).toBe(
      "File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>",
    );
    expect(s.markdown).toContain("### P-1: Command");
    expect(s.markdown).toContain("### P-2: Docs\n\nCovers: WS-3 (Docs)\nRequires: [P-1]\n");
  });

  it("copies the organised design's Risks & Open Questions under ## Open Questions", () => {
    const organised = [
      "# Design",
      "",
      "## Trade-offs Accepted",
      "",
      "Speed over size.",
      "",
      "## Risks & Open Questions",
      "",
      "- Which store? Options: A, B. Recommended: A. Default if unanswered: A.",
      "",
      "## Suggested Workstreams",
      "",
    ].join("\n");
    const s = buildSummary(input({ workflow: "design", plans: [], organised }));
    const section = s.markdown.split("## Open Questions\n")[1]!.split("\n## ")[0]!;
    expect(section.trim()).toBe(
      "- Which store? Options: A, B. Recommended: A. Default if unanswered: A.",
    );
    expect(s.markdown).not.toContain("Speed over size.");
  });

  it("a design with no organised design says None under ## Open Questions", () => {
    const s = buildSummary(input({ workflow: "design", plans: [] }));
    expect(s.markdown).toContain("## Open Questions\n\nNone\n");
  });

  it("copies the plan's Acceptance Scenario and Open Questions word for word", () => {
    const plan = [
      "# Plan",
      "",
      "## 👤 ⚠️ Acceptance Scenario",
      "",
      "### Narrative",
      "",
      "A user exports a CSV.",
      "",
      "### Derived Test Matrix",
      "",
      "| row |",
      "",
      "### 👤 ✅ Human Confirmation",
      "",
      "- [ ] confirmed",
      "",
      "## 👤 ⚠️ Open Questions & Assumptions",
      "",
      "1. Which encoding? Recommended: UTF-8.",
      "",
      "## Out of Scope",
      "",
    ].join("\n");
    const s = buildSummary(
      input({ workflow: "plan", plans: [{ path: "docs/plans/p.md", text: plan }] }),
    );
    expect(s.markdown).toContain("### Narrative\n\nA user exports a CSV.");
    expect(s.markdown).toContain("1. Which encoding? Recommended: UTF-8.");
    expect(s.markdown).not.toContain("Derived Test Matrix");
    expect(s.markdown).not.toContain("- [ ] confirmed");
    expect(s.markdown).not.toContain("Out of Scope");
  });

  it("a build with no plan file fails, even when every step passed", () => {
    const s = buildSummary(
      input({
        plans: [],
        rows: [{ type: "step-done", step: "build-run-tests", verdict: "PASS", attempt: 1 }],
      }),
    );
    expect(s.verdict).toBe("FAIL");
    expect(s.failures).toBe(1);
    expect(s.reasons).toEqual(["No plan file"]);
    expect(s.markdown).toContain("Plan tasks: no plan file.");
  });

  it("a missing plan file fails only the build summary", () => {
    for (const workflow of ["plan", "design", "debug", "ship"] as const)
      expect(buildSummary(input({ workflow, plans: [] })).verdict, workflow).toBe("PASS");
  });

  it("a build's last unanswered verify FAIL fails it", () => {
    const s = buildSummary(
      input({
        rows: [
          {
            type: "step-done",
            step: "build-plan-verify",
            verdict: "FAIL",
            failures: 1,
            attempt: 1,
          },
          {
            type: "step-done",
            step: "build-decision",
            attempt: 1,
          },
        ],
      }),
    );
    expect(s.verdict).toBe("FAIL");
    expect(s.reasons).toContain("build-plan-verify FAIL");
    expect(s.reasons).toEqual(["build-plan-verify FAIL"]);
    expect(s.markdown).toContain("Plan tasks: 1 of 1 ticked in `docs/plans/p-plan.md`.");
  });

  it("lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields", () => {
    const plan = [
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Do",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Do.",
      "  - **DONE WHEN:** d.",
      "  - **TEST FIRST:**",
      "    - `a.test.ts` `t1`",
      "  - **TEST EXCEPTION:** `a.test.ts` `t1` — owner accepted",
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
    ].join("\n");
    const files: Record<string, string> = {
      "log/build-plan-tasks-1-log.md": "DONE — Task 1\nBLOCKED — Task 2: needs a key\n",
      "log/build-decision-1-1.md": "Status: DECIDED\n**Q1 — gap:** x\nDecision: Accept — fine\n",
      "log/build-decision-1-2.md": "Status: OPEN\n**Q1 — gap:** y\n",
    };
    const s = buildSummary(
      input({
        rows: [
          {
            type: "step-done",
            step: "build-plan-tasks",
            attempt: 1,
            artifacts: ["log/build-plan-tasks-1-log.md"],
          },
          {
            type: "step-done",
            step: "build-decision",
            attempt: 1,
            artifacts: ["log/build-decision-1-1.md"],
          },
        ],
        plans: [{ path: "docs/plans/p.md", text: plan }],
        decisionFiles: ["log/build-decision-1-1.md", "log/build-decision-1-2.md"],
        read: reader(files),
      }),
    );
    expect(s.markdown).toContain("BLOCKED — Task 2: needs a key");
    expect(s.markdown).toContain("Decision: Accept — fine");
    expect(s.markdown).toContain("log/build-decision-1-2.md");
    expect(s.markdown).toContain(
      "- TEST EXCEPTION, task 1: `a.test.ts` `t1` — owner accepted (`docs/plans/p.md`)",
    );
    expect(s.verdict).toBe("CONCERNS");
  });

  it.each(["Task", "Step", "Gap"])(
    "keeps a repaired %s blocker in history rather than current action items",
    (kind) => {
      const log = `BLOCKED — ${kind} 1: waiting\nBLOCKED — ${kind} 2: still waiting\nDONE — ${kind} 1: fixed\n`;
      const s = buildSummary(
        input({
          rows: [{ type: "step-done", step: "build-plan-tasks", artifacts: ["tasks-log.md"] }],
          read: reader({ "tasks-log.md": log }),
        }),
      );
      const risks = s.markdown.split("## Risks and Action Items")[1]!;
      expect(risks).not.toContain(`${kind} 1: waiting`);
      expect(risks).toContain(`${kind} 2: still waiting`);
    },
  );

  it("lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason", () => {
    const plan = [
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Do",
      "<!-- bkit:task 7 start -->",
      "- [x] **TASK 7:** Do.",
      "  - **DONE WHEN:** d.",
      "  - **TEST FIRST:**",
      "    - `a.test.ts` `t1`",
      "    - `b.test.ts` `t2`",
      "  - **TEST EXCEPTION:**",
      "    - `a.test.ts` `t1` fails on x — task 6 already built it",
      "      (owner, 2026-10-29)",
      "    - `b.test.ts` `t2` fails on y — edited first (owner, 2026-10-29)",
      "<!-- bkit:task 7 end -->",
      "<!-- bkit:group 1 end -->",
    ].join("\n");
    const s = buildSummary(input({ plans: [{ path: "docs/plans/p.md", text: plan }] }));
    const risks = s.markdown.split("## Risks and Action Items")[1]!.split("\n## ")[0]!;
    expect(risks.split("\n").filter((l) => l.startsWith("- "))).toEqual([
      "- TEST EXCEPTION, task 7: `a.test.ts` `t1` fails on x — task 6 already built it (owner, 2026-10-29) (`docs/plans/p.md`)",
      "- TEST EXCEPTION, task 7: `b.test.ts` `t2` fails on y — edited first (owner, 2026-10-29) (`docs/plans/p.md`)",
    ]);
  });

  it("renders unfilled project docs with path, state, and templates action line and omits section when empty", () => {
    const rows = [
      {
        type: "step-done",
        step: "build-plan-tasks",
        verdict: "PASS",
        artifacts: ["log/build-plan-tasks-1-log.md"],
      },
    ];
    // Agent-written JSONL warning blocks in step artifacts are no longer scraped.
    const logWithLegacyJsonl = [
      "Verdict: PASS",
      "",
      "## Documentation Warnings",
      "",
      "```jsonl",
      JSON.stringify({
        topic: "security",
        gap: "starter-only",
        recommendedPath: "docs/security.md",
        alternativeEvidence: "EVIDENCE-FROM-TASKS-AGENT",
        action: "LEGACY-ACTION",
      }),
      "```",
      "",
    ].join("\n");
    const read = reader({ "log/build-plan-tasks-1-log.md": logWithLegacyJsonl });

    const empty = buildSummary(input({ rows, read, unfilledDocs: [] }));
    const omitted = buildSummary(input({ rows, read }));
    expect(empty.markdown).not.toContain("## Documentation Warnings");
    expect(omitted.markdown).not.toContain("## Documentation Warnings");
    expect(empty.markdown).not.toContain("LEGACY-ACTION");

    const s = buildSummary(
      input({
        rows,
        read,
        unfilledDocs: [
          { path: "docs/areas.md", state: "empty" },
          { path: "docs/technology.md", state: "starter" },
          { path: "docs/security.md", state: "missing" },
        ],
      }),
    );

    // Verdict, failures, reasons and next step are untouched.
    expect(s.verdict).toBe(empty.verdict);
    expect(s.failures).toBe(empty.failures);
    expect(s.reasons).toEqual(empty.reasons);
    expect(s.nextStep).toBe(empty.nextStep);
    expect(s.markdown.split("\n").slice(0, 3)).toEqual([
      "Verdict: PASS",
      "Failures: 0",
      "<!-- verdict:end -->",
    ]);

    const section = s.markdown.split("## Documentation Warnings\n\n")[1]!.split("\n\n## ")[0]!;
    expect(section).toContain("- `docs/areas.md` — empty");
    expect(section).toContain("- `docs/technology.md` — starter");
    expect(section).toContain("- `docs/security.md` — missing");
    expect(section).toContain("`.bkit/templates.md` § Project docs — adoption order");
    expect(section).not.toContain("LEGACY-ACTION");
  });

  it("counts a lettered Accept decision as accepted at the Decision Pause", () => {
    const decision = [
      "Status: ASSUMED",
      "**Q1 — Gap:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: A) Accept — minor",
      "Decision: A) Accept — fine by me",
      "",
      "**Q2 — Other gap:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: A) Accept — minor",
      "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
      "",
    ].join("\n");
    const s = buildSummary(
      input({
        rows: [
          {
            type: "step-done",
            step: "build-decision",
            attempt: 1,
            artifacts: ["log/build-decision-1-1.md"],
          },
        ],
        decisionFiles: ["log/build-decision-1-1.md"],
        read: reader({ "log/build-decision-1-1.md": decision }),
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.markdown).toContain("1 item(s) accepted at the Decision Pause");
    expect(s.markdown).toContain("1 item(s) accepted without the owner");
    expect(s.markdown).toContain(
      "- Accepted: log/build-decision-1-1.md: Decision: Accept — fine by me",
    );
  });

  it.each([
    ["VERIFY_GAPS", "verify", 2, false],
    ["TESTS_LOOP", "tests", 2, false],
    ["CHALLENGE", "challenge", 1, true],
  ])(
    "an uncounted %s pause from %s in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q%s",
    (question, from, first, listed) => {
      const rel = "log/build-decision-1-1.md";
      const pause = [
        `Question: ${question}`,
        `From: ${from}`,
        "",
        `**Q${first} — Gap:** accept it?`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — minor",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n");
      const start = { type: "workflow-started", workflow: "build", at: "2026-11-19T00:00:00Z" };
      const s = buildSummary(
        input({
          decisionFiles: [rel],
          read: reader({
            [rel]: pause,
            "log/status.jsonl": `${JSON.stringify({ ...start, decisionLayout: "rows" })}\n`,
          }),
        }),
      );
      expect(s.markdown.includes(`\`${rel}\`: no decision recorded`)).toBe(listed);
    },
  );

  it("buildSummary reads a lettered decision in a per-line file as Accept", () => {
    const decision = [
      "Status: ASSUMED",
      "**Q1 — Gap:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — minor",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "Decision: A",
      "",
      "**Q2 — Other gap:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — minor",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
      "",
    ].join("\n");
    const s = buildSummary(
      input({
        rows: [
          {
            type: "step-done",
            step: "build-decision",
            attempt: 1,
            artifacts: ["log/build-decision-1-1.md"],
          },
        ],
        decisionFiles: ["log/build-decision-1-1.md"],
        read: reader({ "log/build-decision-1-1.md": decision }),
      }),
    );
    expect(s.markdown).toContain("1 item(s) accepted at the Decision Pause");
    expect(s.markdown).toContain("1 item(s) accepted without the owner");
    expect(s.markdown).toContain("- Accepted: log/build-decision-1-1.md: Decision: Accept");
  });

  describe("a verify pause's group", () => {
    const DEC = "log/build-decision-1-1.md";
    const VERIFY = "log/build-verify-1.md";
    const step = (name: string, group: number, verdict: string, extra: object = {}) => ({
      type: "step-done",
      step: name,
      group,
      verdict,
      attempt: 1,
      ...extra,
    });
    const tick = (ticked: boolean) => (ticked ? "x" : " ");
    const taskBlock = (n: number, ticked: boolean) =>
      [
        `<!-- bkit:task ${n} start -->`,
        `- [${tick(ticked)}] **TASK ${n}:** Do ${n}.`,
        "  - **DONE WHEN:** d.",
        "  - **TEST FIRST:**",
        `    - \`a.test.ts\` \`t${n}\``,
        `<!-- bkit:task ${n} end -->`,
      ].join("\n");
    /** A plan with task 41 in group 9 and each given task in its group. */
    const planOf = (...placed: Array<{ group: number; task: number; ticked?: boolean }>) => {
      const groups = [...new Set([9, ...placed.map((p) => p.group)])].sort((a, b) => a - b);
      return groups
        .map((g) =>
          [
            `<!-- bkit:group ${g} start -->`,
            `### GROUP ${g}: Work`,
            ...(g === 9 ? [taskBlock(41, true)] : []),
            ...placed.filter((p) => p.group === g).map((p) => taskBlock(p.task, p.ticked ?? true)),
            `<!-- bkit:group ${g} end -->`,
          ].join("\n"),
        )
        .join("\n");
    };
    const fixPlan = planOf({ group: 10, task: 42 });
    const failRows = () => [
      step("build-plan-tasks", 9, "FAIL"),
      step("build-plan-verify", 9, "FAIL"),
      step("build-plan-gaps-remediate", 9, "FAIL"),
    ];
    const decisionRow = (file = DEC) => ({
      type: "step-done",
      step: "build-decision",
      attempt: 1,
      route: "verify",
      artifacts: [file],
    });
    /** A fix group's execution and its passing verify; the VERIFY file names the task. */
    const verifiedRows = (group: number) => [
      step("build-plan-tasks", group, "PASS"),
      step("build-plan-verify", group, "PASS", { failures: 0, artifacts: [VERIFY] }),
    ];
    const verifyFile = (tasks: string) => `Verdict: PASS\nTasks: ${tasks}\n<!-- verdict:end -->`;
    /** A decision file in the layout the orchestrator writes; gap items are Q1.. or Q2.. after a loop item. */
    const pauseFile = (opts: {
      from?: string;
      group?: string;
      loop?: string | null;
      gaps: Array<{ decision: string | null; fixTask?: string | null }>;
    }) => {
      const loop = opts.loop === undefined ? "Decide — stop trying again" : opts.loop;
      const lines = [
        "Status: DECIDED",
        "Question: VERIFY_GAPS",
        `From: ${opts.from ?? "verify"}`,
        "Pause step: 8",
        "Plan: docs/plans/p-plan.md",
        `Group: ${opts.group ?? "9"}`,
        "Verify attempt: 2",
        "Source changed: false",
        "",
      ];
      let n = 1;
      if (loop !== null) {
        lines.push(
          "build verify: attempt 2 of 2",
          "",
          "## Progress",
          "",
          "Trend: flat",
          "",
          `**Q${n} — Verify:** decide the items below instead of another round?`,
          "Options: A) Try again / B) Decide",
          "Recommended: B) Decide — no round fixes it",
          ...(loop === "" ? [] : [`Decision: ${loop}`]),
          "",
        );
        n++;
      }
      for (const gap of opts.gaps) {
        lines.push(
          `**Q${n} — Gap ${n}:** accept it?`,
          "Options: A) Accept / B) Fix now",
          "Recommended: A) Accept — minor",
          ...(gap.decision === null ? [] : [`Decision: ${gap.decision}`]),
          ...(gap.fixTask == null ? [] : [`Fix task: ${gap.fixTask}`]),
          "",
        );
        n++;
      }
      return lines.join("\n");
    };
    const ACCEPT = { decision: "Accept — minor" };
    const FIX42 = { decision: "Fix now", fixTask: "42" };
    const files = (decision: string, tasks = "42") =>
      reader({ [DEC]: decision, [VERIFY]: verifyFile(tasks) });
    const FAIL_REASONS = [
      "build-plan-tasks (group 9) FAIL",
      "build-plan-verify (group 9) FAIL",
      "build-plan-gaps-remediate (group 9) FAIL",
    ];
    const rowsOf = (...extra: Array<Record<string, unknown>>) => [
      ...failRows(),
      decisionRow(),
      ...verifiedRows(10),
      ...extra,
    ];
    const summary = (
      rows: Array<Record<string, unknown>>,
      decision: string,
      over: Partial<SummaryInput> = {},
    ) =>
      buildSummary(
        input({
          rows,
          plans: [{ path: "docs/plans/p-plan.md", text: fixPlan }],
          read: files(decision),
          ...over,
        }),
      );
    const expectKept = (s: ReturnType<typeof buildSummary>) => {
      expect(s.verdict).toBe("FAIL");
      for (const reason of FAIL_REASONS) expect(s.reasons).toContain(reason);
    };

    it("a verify pause's Fix now group is resolved once each fix task is verified", () => {
      const decision = pauseFile({ gaps: [ACCEPT, FIX42] });
      const s = summary(rowsOf(), decision);
      for (const reason of FAIL_REASONS) expect(s.reasons).not.toContain(reason);
      expect(s.verdict).toBe("CONCERNS");
      expect(s.reasons.join("\n")).toContain("accepted at the Decision Pause");
      const findings = s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
      expect(findings).toContain(DEC);
      expect(findings).toContain("42");

      // A Fix now task inside the paused group resolves each group row once.
      const inside = summary(
        [
          ...failRows(),
          decisionRow(),
          step("build-plan-tasks", 9, "PASS"),
          step("build-plan-verify", 9, "PASS", { failures: 0, artifacts: [VERIFY] }),
        ],
        pauseFile({ gaps: [{ decision: "Fix now", fixTask: "41" }] }),
        { read: files(pauseFile({ gaps: [{ decision: "Fix now", fixTask: "41" }] }), "41") },
      );
      for (const reason of FAIL_REASONS) expect(inside.reasons).not.toContain(reason);
      const inFindings = inside.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
      expect(inFindings.match(/build-plan-tasks \(group 9\) FAIL, resolved by/g)).toHaveLength(1);
    });

    it("a verify pause before the round limit resolves its Fix now group the same way", () => {
      const decision = pauseFile({ loop: null, gaps: [FIX42, ACCEPT] });
      expect(decision).not.toContain("## Progress");
      const s = summary(rowsOf(), decision);
      for (const reason of FAIL_REASONS) expect(s.reasons).not.toContain(reason);
      expect(s.verdict).toBe("CONCERNS");
      expect(s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!).toContain(DEC);
    });

    it("a verify pause clears its group's FAIL only when every item is answered", () => {
      // The control answers every item and clears the group.
      const control = summary(rowsOf(), pauseFile({ gaps: [ACCEPT, FIX42] }));
      for (const reason of FAIL_REASONS) expect(control.reasons).not.toContain(reason);
      // An unanswered gap item, or an unanswered loop item, keeps it.
      expectKept(summary(rowsOf(), pauseFile({ gaps: [{ decision: null }, FIX42] })));
      expectKept(summary(rowsOf(), pauseFile({ loop: "", gaps: [ACCEPT, FIX42] })));
    });

    it("a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause", () => {
      const decision = pauseFile({ gaps: [ACCEPT, FIX42] });
      const control = summary(rowsOf(), decision);
      for (const reason of FAIL_REASONS) expect(control.reasons).not.toContain(reason);

      const fixed = verifiedRows(10);
      // Unticked task.
      expectKept(
        summary(rowsOf(), decision, {
          plans: [
            {
              path: "docs/plans/p-plan.md",
              text: planOf({ group: 10, task: 42, ticked: false }),
            },
          ],
        }),
      );
      // Verified before the pause, not after it.
      expectKept(summary([...failRows(), ...fixed, decisionRow()], decision));
      // Verify did not pass.
      expectKept(
        summary(
          [
            ...failRows(),
            decisionRow(),
            step("build-plan-tasks", 10, "PASS"),
            step("build-plan-verify", 10, "FAIL", { failures: 1, artifacts: [VERIFY] }),
          ],
          decision,
        ),
      );
      // The assessment does not name the task.
      expectKept(summary(rowsOf(), decision, { read: files(decision, "41") }));
      // Verified in another group than the task's own.
      expectKept(
        summary(
          [
            ...failRows(),
            decisionRow(),
            step("build-plan-tasks", 10, "PASS"),
            step("build-plan-verify", 11, "PASS", { failures: 0, artifacts: [VERIFY] }),
          ],
          decision,
        ),
      );
    });

    it("a verify pause clears only the group its Group header names", () => {
      const other = [
        step("build-plan-tasks", 7, "FAIL"),
        step("build-plan-verify", 7, "FAIL"),
        step("build-plan-gaps-remediate", 7, "FAIL"),
      ];
      const rows = [...other, ...failRows(), decisionRow(), ...verifiedRows(10)];
      const named = summary(rows, pauseFile({ gaps: [ACCEPT, FIX42] }));
      for (const reason of FAIL_REASONS) expect(named.reasons).not.toContain(reason);
      expect(named.reasons).toContain("build-plan-tasks (group 7) FAIL");
      expect(named.reasons).toContain("build-plan-verify (group 7) FAIL");
      // A header naming another group leaves group 9's rows.
      const elsewhere = summary(rows, pauseFile({ group: "7", gaps: [ACCEPT, FIX42] }));
      for (const reason of FAIL_REASONS) expect(elsewhere.reasons).toContain(reason);
    });

    it("a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL", () => {
      // The control names task 42, verified, and clears the group.
      const control = summary(rowsOf(), pauseFile({ gaps: [ACCEPT, FIX42] }));
      for (const reason of FAIL_REASONS) expect(control.reasons).not.toContain(reason);
      expectKept(summary(rowsOf(), pauseFile({ gaps: [ACCEPT, { decision: "Fix now" }] })));
      expectKept(
        summary(rowsOf(), pauseFile({ gaps: [ACCEPT, { decision: "Fix now", fixTask: "99" }] })),
      );
      expectKept(
        summary(rowsOf(), pauseFile({ gaps: [ACCEPT, { decision: "Fix now", fixTask: "x" }] })),
      );
    });

    it("a paused group's CONCERNS rows stay concerns after its Fix now task is verified", () => {
      const rows = [
        step("build-plan-tasks", 9, "FAIL"),
        step("build-plan-verify", 9, "CONCERNS"),
        step("build-plan-gaps-remediate", 9, "CONCERNS"),
        decisionRow(),
        ...verifiedRows(10),
      ];
      const s = summary(rows, pauseFile({ gaps: [ACCEPT, FIX42] }));
      expect(s.reasons).not.toContain("build-plan-tasks (group 9) FAIL");
      expect(s.reasons).toContain("build-plan-verify (group 9) CONCERNS");
      expect(s.reasons).toContain("build-plan-gaps-remediate (group 9) CONCERNS");
      expect(s.verdict).toBe("CONCERNS");
    });

    it("a holistic or challenge decision file clears no group rows", () => {
      // The control is a verify pause and clears the group.
      const control = summary(rowsOf(), pauseFile({ gaps: [ACCEPT, FIX42] }));
      for (const reason of FAIL_REASONS) expect(control.reasons).not.toContain(reason);
      for (const from of ["holistic", "challenge"])
        expectKept(summary(rowsOf(), pauseFile({ from, gaps: [ACCEPT, FIX42] })));
    });

    it("a group that paused more than once is settled by its latest qualifying decision", () => {
      const DEC2 = "log/build-decision-1-2.md";
      const first = pauseFile({ gaps: [ACCEPT, FIX42] });
      const second = pauseFile({ gaps: [ACCEPT, { decision: "Fix now", fixTask: "43" }] });
      const plan = planOf({ group: 10, task: 42 }, { group: 11, task: 43 });
      const read = reader({
        [DEC]: first,
        [DEC2]: second,
        [VERIFY]: verifyFile("42"),
        "log/build-verify-2.md": verifyFile("43"),
      });
      const afterFirst = [
        ...failRows().slice(0, 1),
        decisionRow(),
        ...verifiedRows(10),
        // Group 9 fails again after the first pause, and pauses a second time.
        step("build-plan-verify", 9, "FAIL", { attempt: 2 }),
        decisionRow(DEC2),
      ];
      const settled = buildSummary(
        input({
          rows: [
            ...afterFirst,
            step("build-plan-tasks", 11, "PASS"),
            step("build-plan-verify", 11, "PASS", {
              failures: 0,
              artifacts: ["log/build-verify-2.md"],
            }),
          ],
          plans: [{ path: "docs/plans/p-plan.md", text: plan }],
          read,
        }),
      );
      expect(settled.reasons).not.toContain("build-plan-verify (group 9) FAIL");
      expect(settled.reasons).not.toContain("build-plan-tasks (group 9) FAIL");
      // Without the later fix verified, the first pause cannot clear the row that came after it.
      const unsettled = buildSummary(
        input({
          rows: afterFirst,
          plans: [{ path: "docs/plans/p-plan.md", text: plan }],
          read,
        }),
      );
      expect(unsettled.reasons).toContain("build-plan-verify (group 9) FAIL");
    });

    it("an Accept-only verify pause resolves its group's FAIL rows before the pause", () => {
      const decision = pauseFile({ gaps: [ACCEPT, ACCEPT] });
      const rows = [...failRows(), decisionRow()];
      const s = summary(rows, decision);
      for (const reason of FAIL_REASONS) expect(s.reasons).not.toContain(reason);
      expect(s.verdict).toBe("CONCERNS");
      expect(s.reasons.join("\n")).toContain("2 item(s) accepted at the Decision Pause");
      expect(s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!).toContain(DEC);

      // A gap item left unanswered keeps the FAIL rows.
      expectKept(summary(rows, pauseFile({ gaps: [ACCEPT, { decision: null }] })));
      // A group 9 FAIL after the pause stays.
      const later = summary(
        [...rows, step("build-plan-verify", 9, "FAIL", { attempt: 2 })],
        decision,
      );
      expect(later.reasons).toContain("build-plan-verify (group 9) FAIL");
    });

    it("a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces", () => {
      const withSource = (value: string) =>
        pauseFile({ gaps: [ACCEPT, ACCEPT] }).replace(
          "Verify attempt: 2",
          `Verify attempt: 2\nSource changed: ${value}`,
        );
      const rows = [...failRows(), decisionRow()];
      const resolvedOf = (s: ReturnType<typeof buildSummary>) =>
        s.markdown.split("## Resolved Findings")[1]!.split("## ")[0]!;
      const settled = summary(rows, withSource("false"));
      for (const reason of FAIL_REASONS) expect(settled.reasons).not.toContain(reason);
      for (const name of ["build-plan-tasks", "build-plan-verify", "build-plan-gaps-remediate"])
        expect(resolvedOf(settled)).toContain(
          `${name} (group 9) FAIL, resolved by the Decision Pause (\`${DEC}\`), every item accepted`,
        );
      // Source edited after the verify the items were judged on: the pause settles nothing.
      const changed = summary(rows, withSource("true"));
      expectKept(changed);
      expect(changed.markdown).not.toContain("resolved by the Decision Pause");
      // A Fix now pause is settled by its verified task, whatever the header says.
      const fixed = summary(
        rowsOf(),
        pauseFile({ gaps: [ACCEPT, FIX42] }).replace(
          "Verify attempt: 2",
          "Verify attempt: 2\nSource changed: true",
        ),
      );
      for (const reason of FAIL_REASONS) expect(fixed.reasons).not.toContain(reason);
      expect(resolvedOf(fixed)).toContain("task 42 verified");
    });
  });

  it("renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist", () => {
    const empty = buildSummary(input({}));
    expect(empty.markdown).not.toContain("## Manager Unsticks");

    const rows = [
      {
        type: "directed-fix",
        by: "manager",
        words: 110,
        episode: "ep-1",
        step: "build-group-gate",
        attempt: 2,
        why: "fix stale barrel export",
        commit: "abc1234",
        files: ["src/a.ts", "src/b.ts"],
        fix: "re-exported helper",
        resume: "build-group-gate",
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/a.test.ts",
      },
      {
        type: "directed-fix",
        by: "manager",
        words: 95,
        episode: "ep-2",
        step: "build-plan-verify",
        attempt: 3,
        why: "tighten schema boundary check",
        commit: "def5678",
        files: ["src/c.ts"],
        fix: "added boundary guard",
        resume: "build-plan-verify",
        effortBefore: "high",
        effortAfter: "xhigh",
        modelBefore: "gpt-5.4",
        modelAfter: "gpt-5.4",
        redTest: "src/c.test.ts",
      },
    ];
    const s = buildSummary(input({ rows }));
    expect(s.verdict).toBe("PASS");
    expect(s.markdown).toContain("## Manager Unsticks");
    const section = s.markdown.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(section).toMatch(/\b2\b/);
    expect(section).toContain("build-group-gate");
    expect(section).toContain("medium");
    expect(section).toContain("high");
    expect(section).toContain("claude-opus-4-7");
    expect(section).toContain("abc1234");
    expect(section).toContain("src/a.ts");
    expect(section).toContain("src/b.ts");
    expect(section).toContain("fix stale barrel export");
    expect(section).toContain("build-plan-verify");
    expect(section).toContain("xhigh");
    expect(section).toContain("gpt-5.4");
    expect(section).toContain("def5678");
    expect(section).toContain("src/c.ts");
    expect(section).toContain("tighten schema boundary check");
  });

  it("groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks", () => {
    const ownerRow = {
      type: "directed-fix",
      by: "owner",
      via: "direct",
      words: 40,
      episode: "owner-ep-1",
      step: "build-plan-tasks",
      attempt: 1,
      why: "owner manual tweak",
      commit: "fff9999",
      files: ["src/owner.ts"],
      fix: "adjusted config",
      resume: "build-plan-verify",
    };

    const ownerOnly = buildSummary(input({ rows: [ownerRow] }));
    expect(ownerOnly.markdown).not.toContain("## Manager Unsticks");

    const rows = [
      {
        type: "directed-fix",
        by: "manager",
        words: 80,
        episode: "ep-multi",
        step: "build-group-gate",
        attempt: 2,
        why: "stabilize parser edge case",
        commit: "aaa1111",
        files: ["src/parser.ts"],
        fix: "handled empty input",
        resume: "build-group-gate",
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/parser.test.ts",
      },
      {
        type: "directed-fix",
        by: "manager",
        words: 60,
        episode: "ep-multi",
        step: "build-group-gate",
        attempt: 2,
        why: "stabilize parser edge case",
        commit: "bbb2222",
        files: ["src/parser.ts", "src/lexer.ts"],
        fix: "updated token guard",
        resume: "build-group-gate",
        effortBefore: "high",
        effortAfter: "xhigh",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/parser.test.ts",
      },
      ownerRow,
    ];
    const s = buildSummary(input({ rows }));
    expect(s.verdict).toBe("PASS");
    expect(s.markdown).toContain("## Manager Unsticks");
    const section = s.markdown.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    const tableDataRows = section
      .split("\n")
      .filter((line) => /^\| (?!---)/.test(line))
      .slice(1);
    expect(tableDataRows).toHaveLength(1);
    expect(tableDataRows[0]).toContain("medium");
    expect(tableDataRows[0]).toContain("xhigh");
    expect(tableDataRows[0]).toContain("aaa1111");
    expect(tableDataRows[0]).toContain("bbb2222");
    expect(tableDataRows[0]).toContain("src/parser.ts");
    expect(tableDataRows[0]).toContain("src/lexer.ts");
    expect(tableDataRows[0]).toContain("stabilize parser edge case");
    expect(section).not.toContain("owner-ep-1");
    expect(section).not.toContain("fff9999");
    expect(section).not.toContain("src/owner.ts");
    expect(section).not.toContain("owner manual tweak");
  });
});

describe("buildSummary", () => {
  const LOG = "docs/plans/202611/logs/412-export-csv";
  const DEC = `${LOG}/build-decision-1-1.md`;
  const GRILL = `${LOG}/design-grill-1.md`;
  const SECTION = "## Decisions Taken Without You";
  const donePlan = [
    "<!-- bkit:group 1 start -->",
    "### GROUP 1: Do",
    "<!-- bkit:task 1 start -->",
    "- [x] **TASK 1:** Do.",
    "  - **DONE WHEN:** d.",
    "  - **TEST FIRST:**",
    "    - `a.test.ts` `t1`",
    "<!-- bkit:task 1 end -->",
    "<!-- bkit:group 1 end -->",
  ].join("\n");
  const input = (over: Partial<SummaryInput>): SummaryInput => ({
    workflow: "build",
    fid: "412-export-csv",
    ref: "#412",
    rows: [],
    plans: [{ path: "docs/plans/p-plan.md", text: donePlan }],
    deferrals: [],
    deferralsAdded: 0,
    decisionFiles: [],
    read: () => null,
    ...over,
  });
  const sectionOf = (markdown: string) =>
    markdown.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";

  /** What `decisions record --from-grill` writes for one assumed grill answer. */
  const grillRow = (over: Record<string, unknown> = {}) => ({
    type: "decision-answer",
    workflow: "design",
    at: "2026-11-30T01:00:00Z",
    point: "design.grill",
    question: "Q2 Storage",
    chose: "keep one JSONL file per export",
    reason: "recommended answer; nobody was asked",
    why: "headless",
    runtime: "GITHUB_ACTION",
    artifact: GRILL,
    assumed: true,
    ...over,
  });
  /** What `decisions apply --by=worker --point=...` writes for one settled item. */
  const buildRow = (q: number, over: Record<string, unknown> = {}) => ({
    type: "decision-answer",
    workflow: "build",
    at: "2026-11-30T02:00:00Z",
    file: DEC,
    q,
    answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
    by: "worker",
    assumed: true,
    runtime: "GITHUB_ACTION",
    point: "build.challenge",
    why: "headless",
    question: "Task 3 [src/a.ts:10]",
    chose: "A) Accept",
    reason: "the caller already caps it",
    ...over,
  });
  const debugRow = () => ({
    type: "decision-answer",
    workflow: "debug",
    at: "2026-11-30T03:00:00Z",
    point: "debug.fix",
    question: "Loop Question",
    chose: "another fix attempt",
    reason: "progress is stuck",
    why: "ask:false",
    runtime: "LOCAL",
    artifact: `${LOG}/debug-loop-1.md`,
  });

  it("puts Decisions Taken Without You right after the Verdict block in every workflow", () => {
    for (const workflow of ["plan", "design", "build", "debug", "ship"] as const) {
      const md = buildSummary(input({ workflow })).markdown;
      const headings = [...md.matchAll(/^## .*/gm)].map((m) => m[0]);
      expect(headings.slice(0, 3), workflow).toEqual(["## Verdict", SECTION, "## Steps"]);
    }
  });

  it("reads None when the run took no choice without the owner", () => {
    for (const workflow of ["plan", "design", "build", "debug", "ship"] as const) {
      const md = buildSummary(input({ workflow })).markdown;
      expect(sectionOf(md), workflow).toBe("None");
    }
  });

  it("renders a build row with its point, choice, reason, why, runtime and file", () => {
    const md = buildSummary(input({ rows: [buildRow(1)] })).markdown;
    const section = sectionOf(md);
    expect(section).toContain("build.challenge");
    expect(section).toContain("Task 3 [src/a.ts:10]");
    expect(section).toContain("taken as A) Accept");
    expect(section).toContain("the caller already caps it");
    expect(section).toContain("(worker, headless, GITHUB_ACTION)");
    expect(section).toContain(`(\`${DEC}\`)`);
  });

  it("a choice line names who decided before how", () => {
    const section = sectionOf(
      buildSummary(
        input({ rows: [buildRow(1, { by: "worker", why: "ask:false", runtime: "LOCAL" })] }),
      ).markdown,
    );
    expect(section).toContain("(worker, ask:false, LOCAL)");
  });

  it("a manager answer in a managed run reaches the build summary", () => {
    const row = buildRow(2, {
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — the manager chose a fix (manager, 2026-12-25)",
      assumed: false,
      chose: "B) Fix now",
      reason: "a secret reaches the log",
    });
    const section = sectionOf(buildSummary(input({ rows: [row] })).markdown);
    expect(section).toContain("build.challenge");
    expect(section).toContain("(manager, managed-run, LOCAL)");
  });

  const readFrom =
    (disk: Record<string, string>) =>
    (rel: string): string | null =>
      disk[rel] ?? null;

  it("a manager-approved protected edit is listed and gives CONCERNS", () => {
    const words = "Q199 A";
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const row = buildRow(1, {
      point: "build.sensitive-file",
      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — carries out owner decision (manager, 2026-12-27)",
      assumed: false,
      chose: "B) Fix now",
      reason: "carries out owner decision",
      step: 2,
      words,
      evidence,
    });
    const decText = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      "**Q1 — scripts/gate/bkit-text-ceiling.mjs (Sensitive files):** Approve this sensitive-file change?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const statusText = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-27T00:00:00Z",
        decisionLayout: "rows",
      },
      { type: "decision-counts", workflow: "build", at: "2026-12-27T00:01:00Z", file: DEC },
      row,
    ]
      .map((r) => JSON.stringify(r))
      .join("\n");
    const statusRel = `${LOG}/status.jsonl`;
    const read = readFrom({ [DEC]: decText, [statusRel]: statusText });
    const summary = buildSummary(
      input({
        rows: [row],
        decisionFiles: [DEC],
        read,
      }),
    );
    expect(summary.verdict).toBe("CONCERNS");
    const section = sectionOf(summary.markdown);
    expect(section).toContain("scripts/gate/bkit-text-ceiling.mjs (Sensitive files)");
    expect(section).toContain("(manager, managed-run, LOCAL)");
    expect(section).toContain(words);
    expect(section).toContain(evidence);
  });

  /** A verify pause asking to fix `target`, and the status log holding it and the manager's `row`. */
  const managerFix = (target: string, row: object) => ({
    decText: [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      `**Q1 — ${target} (Sensitive files):** Approve this sensitive-file change?`,
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n"),
    statusText: [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-29T00:00:00Z",
        decisionLayout: "rows",
      },
      { type: "decision-counts", workflow: "build", at: "2026-12-29T00:01:00Z", file: DEC },
      row,
    ]
      .map((r) => JSON.stringify(r))
      .join("\n"),
  });
  const managerRow = (target: string, over: Record<string, unknown> = {}) =>
    buildRow(1, {
      point: "build.sensitive-file",
      question: `${target} (Sensitive files)`,
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — the gate misses a case (manager, 2026-12-29)",
      assumed: false,
      chose: "B) Fix now",
      reason: "the gate misses a case",
      step: 2,
      runnerUp: "Accept: the missed case would ship",
      overturns: "none",
      ...over,
    });

  /** Reads a file under `root`, or null when it is missing. */
  const readUnder = (root: string) => (rel: string) => {
    const file = path.join(root, rel);
    return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
  };

  it("a manager decision is listed with its runner-up and gives CONCERNS", () => {
    const target = "scripts/gate/bkit-text-ceiling.mjs";
    const row = managerRow(target);
    const { decText, statusText } = managerFix(target, row);
    const summary = buildSummary(
      input({
        rows: [row],
        decisionFiles: [DEC],
        read: readFrom({ [DEC]: decText, [`${LOG}/status.jsonl`]: statusText }),
      }),
    );
    expect(summary.verdict).toBe("CONCERNS");
    expect(summary.markdown).toContain("Fix now");
    expect(summary.markdown).toContain("the missed case would ship");
    expect(summary.markdown).toMatch(/\bstep\b[ :]*2\b/i);
  });

  it("a manager-approved guard fix that changed a must-block case gives FAIL", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-guard-"));
    const git = (...args: string[]) => {
      const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
        cwd: root,
        encoding: "utf-8",
      });
      expect(r.status, r.stderr).toBe(0);
    };
    const write = (rel: string, text: string) => {
      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
      fs.writeFileSync(path.join(root, rel), text);
    };
    const commit = (files: Record<string, string>) => {
      for (const [rel, text] of Object.entries(files)) {
        write(rel, text);
        git("add", "--", rel);
      }
      git("commit", "-q", "-m", "c");
    };
    const hardCases = (verdict: string) =>
      `${JSON.stringify(
        { matrix: [{ command: "sudo ls", expect: { "feature/clean/chat": verdict } }] },
        null,
        2,
      )}\n`;
    try {
      const guard = ".bkit/core/hooks/guardrails-tiers.js";
      const cases = "tests/fixtures/guard-tiers/hard.json";
      git("init", "-q", "-b", "dev");
      commit({ [guard]: "// guard\n", [cases]: hardCases("deny") });
      git("update-ref", "refs/remotes/origin/dev", "HEAD");
      git("switch", "-q", "-c", "feat/412-export-csv");
      commit({ [guard]: "// guard, fixed\n" });
      const row = managerRow(guard, { guardFiles: [guard] });
      const { decText, statusText } = managerFix(guard, row);
      write(DEC, decText);
      write(`${LOG}/status.jsonl`, statusText);
      const summarise = () =>
        buildSummary(
          input({
            root,
            rows: [row],
            decisionFiles: [DEC],
            read: readUnder(root),
          }),
        );
      expect(summarise().verdict, "the cases are untouched").toBe("CONCERNS");

      commit({ [cases]: hardCases("allow") });
      const weakened = summarise();
      expect(weakened.verdict).toBe("FAIL");
      expect(weakened.markdown).toContain("sudo ls");
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("a guard fix that names only a case file or the hook folder gives FAIL when a case went", () => {
    const hard = "tests/fixtures/guard-tiers/hard.json";
    const tiers = ".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts";
    const shell = ".bkit/core/engine/install/shell-permissions.test.ts";
    const hardCases = (commands: string[]) =>
      `${JSON.stringify(
        {
          matrix: commands.map((command) => ({
            command,
            expect: { "feature/clean/chat": "deny" },
          })),
        },
        null,
        2,
      )}\n`;
    const lines = (commands: string[]) =>
      `const REFUSED = [\n${commands.map((c) => `  "${c}",\n`).join("")}];\n`;
    const base = ["sudo ls", "git stash clear"];
    const more = [...base, "git stash drop"];
    const named: Array<[string, string, string]> = [
      [hard, hard, hardCases(["sudo ls"])],
      [".bkit/core/hooks/", hard, hardCases(["sudo ls"])],
      [tiers, tiers, lines(["sudo ls"])],
      [shell, shell, lines(["sudo ls"])],
    ];
    for (const [target, weakened, content] of named) {
      const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-cases-"));
      const git = (...args: string[]) => {
        const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
          cwd: root,
          encoding: "utf-8",
        });
        expect(r.status, r.stderr).toBe(0);
      };
      const write = (rel: string, text: string) => {
        fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
        fs.writeFileSync(path.join(root, rel), text);
      };
      const commit = (files: Record<string, string>) => {
        for (const [rel, text] of Object.entries(files)) {
          write(rel, text);
          git("add", "--", rel);
        }
        git("commit", "-q", "-m", "c");
      };
      try {
        git("init", "-q", "-b", "dev");
        commit({ [hard]: hardCases(base), [tiers]: lines(base), [shell]: lines(base) });
        git("update-ref", "refs/remotes/origin/dev", "HEAD");
        git("switch", "-q", "-c", "feat/412-export-csv");
        commit({ [hard]: hardCases(more), [tiers]: lines(more), [shell]: lines(more) });
        const row = managerRow(target, { guardFiles: [target] });
        const { decText, statusText } = managerFix(target, row);
        write(DEC, decText);
        write(`${LOG}/status.jsonl`, statusText);
        const summarise = () =>
          buildSummary(input({ root, rows: [row], decisionFiles: [DEC], read: readUnder(root) }));
        expect.soft(summarise().verdict, `${target}: cases only added`).toBe("CONCERNS");

        commit({ [weakened]: content });
        const after = summarise();
        expect.soft(after.verdict, `${target}: a case went`).toBe("FAIL");
        expect.soft(after.markdown, target).toContain("git stash clear");
      } finally {
        fs.rmSync(root, { recursive: true, force: true });
      }
    }
  });

  /**
   * A repo on `feat/412-export-csv`, cut from `dev` (also `origin/dev`) holding `base`; `commit`
   * commits more files on the branch and `write` leaves one uncommitted. `root` is the caller's to remove.
   */
  const guardRepo = (base: Record<string, string>) => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-repo-")));
    const git = (...args: string[]) => {
      const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
        cwd: root,
        encoding: "utf-8",
      });
      expect(r.status, r.stderr).toBe(0);
    };
    const write = (rel: string, text: string) => {
      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
      fs.writeFileSync(path.join(root, rel), text);
    };
    const commit = (files: Record<string, string>) => {
      for (const [rel, text] of Object.entries(files)) {
        write(rel, text);
        git("add", "--", rel);
      }
      git("commit", "-q", "-m", "c");
    };
    git("init", "-q", "-b", "dev");
    commit(base);
    git("update-ref", "refs/remotes/origin/dev", "HEAD");
    git("switch", "-q", "-c", "feat/412-export-csv");
    return { root, write, commit };
  };

  const HARD_CASES = "tests/fixtures/guard-tiers/hard.json";
  const denied = (commands: string[]) =>
    `${JSON.stringify(
      {
        matrix: commands.map((command) => ({
          command,
          expect: { "feature/clean/chat": "deny" },
        })),
      },
      null,
      2,
    )}\n`;

  /** The summary of the run holding the manager's approval to fix `target` in `repo`. */
  const summariseFix = (repo: ReturnType<typeof guardRepo>, target: string) => {
    const row = managerRow(target, { guardFiles: [target] });
    const { decText, statusText } = managerFix(target, row);
    repo.write(DEC, decText);
    repo.write(`${LOG}/status.jsonl`, statusText);
    return () =>
      buildSummary(
        input({ root: repo.root, rows: [row], decisionFiles: [DEC], read: readUnder(repo.root) }),
      );
  };

  it("a guard fix that names only a hook test no list knows gives FAIL when a line of it goes", () => {
    const hookTest = ".bkit/core/engine/audits/hooks/netguard-new-host.test.ts";
    const lines = (commands: string[]) =>
      `const REFUSED = [\n${commands.map((c) => `  "${c}",\n`).join("")}];\n`;
    const repo = guardRepo({ [hookTest]: lines(["sudo ls", "curl evil.example"]) });
    try {
      repo.commit({ [hookTest]: lines(["sudo ls", "curl evil.example", "git stash drop"]) });
      const summarise = summariseFix(repo, hookTest);
      expect(summarise().verdict, "lines only added").toBe("CONCERNS");

      repo.commit({ [hookTest]: lines(["sudo ls", "git stash drop"]) });
      const after = summarise();
      expect(after.verdict).toBe("FAIL");
      expect(after.markdown).toContain("curl evil.example");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("workflows summary keeps the guard FAIL after the build is started again", async () => {
    const guard = ".bkit/core/hooks/guardrails-tiers.js";
    const plan = "docs/plans/202611/412-export-csv-plan.md";
    const status = `${LOG}/status.jsonl`;
    const repo = guardRepo({
      [guard]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    try {
      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
      repo.write(plan, donePlan);
      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] });
      const { decText, statusText } = managerFix(guard, row);
      repo.write(DEC, decText);
      repo.write(status, `${statusText}\n`);

      const summarise = async () => {
        const out: string[] = [];
        const err: string[] = [];
        const code = await runCommand(
          [
            "workflows",
            "summary",
            "--workflow=build",
            `--file=${status}`,
            `--plan=${plan}`,
            "--json",
          ],
          COMMANDS,
          {
            cwd: repo.root,
            classicVerbs: new Set(),
            io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
          },
        );
        expect(code, err.join("")).toBe(0);
        const { verdict } = JSON.parse(out.join("")) as { verdict: string };
        const markdown = fs.readFileSync(path.join(repo.root, LOG, "build-summary.md"), "utf-8");
        return { verdict, markdown };
      };

      const first = await summarise();
      expect(first.verdict).toBe("FAIL");
      expect(first.markdown).toContain("git stash clear");

      fs.appendFileSync(
        path.join(repo.root, status),
        `${JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-30T00:00:00Z",
          decisionLayout: "rows",
        })}\n`,
      );
      const second = await summarise();
      expect(second.markdown).toContain("git stash clear");
      expect(second.verdict).toBe("FAIL");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  /** `workflows summary --workflow={workflow}` over the status file of `repo`, and the file it wrote. */
  const summaryOf = async (repo: ReturnType<typeof guardRepo>, workflow: "build" | "debug") => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(
      [
        "workflows",
        "summary",
        `--workflow=${workflow}`,
        `--file=${path.join(repo.root, LOG, "status.jsonl")}`,
        "--json",
      ],
      COMMANDS,
      {
        cwd: repo.root,
        classicVerbs: new Set(),
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      },
    );
    expect(code, err.join("")).toBe(0);
    const { verdict } = JSON.parse(out.join("")) as { verdict: string };
    const file = path.join(repo.root, LOG, `${workflow}-summary.md`);
    return { verdict, markdown: fs.readFileSync(file, "utf-8") };
  };

  it("workflows summary keeps the guard FAIL after debug is started again", async () => {
    const guard = ".bkit/core/hooks/guardrails-tiers.js";
    const repo = guardRepo({
      [guard]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    const started = (at: string) => ({ type: "workflow-started", workflow: "debug", at });
    try {
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
      repo.write(
        `${LOG}/status.jsonl`,
        [
          started("2026-12-29T00:00:00Z"),
          {
            type: "decision-answer",
            workflow: "debug",
            at: "2026-12-29T00:02:00Z",
            point: "debug.sensitive-file",
            by: "manager",
            question: `Q1 — Sensitive file: ${guard}`,
            chose: "A) Approve",
            reason: "the gate misses a case",
            guardFiles: [guard],
          },
          started("2026-12-30T00:00:00Z"),
        ]
          .map((r) => `${JSON.stringify(r)}\n`)
          .join(""),
      );
      repo.commit({ [guard]: "// guard, fixed\n" });
      expect((await summaryOf(repo, "debug")).verdict, "the cases are untouched").not.toBe("FAIL");

      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
      const after = await summaryOf(repo, "debug");
      expect(after.verdict).toBe("FAIL");
      expect(after.markdown).toContain("git stash clear");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("a newer owner answer to the same question ends the guard check of an earlier run", async () => {
    const guard = ".bkit/core/hooks/guardrails-tiers.js";
    const status = `${LOG}/status.jsonl`;
    const repo = guardRepo({
      [guard]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    const line = (r: object) => `${JSON.stringify(r)}\n`;
    try {
      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
      repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
      const { decText, statusText } = managerFix(
        guard,
        managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] }),
      );
      repo.write(DEC, decText);
      const restarted = {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-30T00:00:00Z",
        decisionLayout: "rows",
      };
      repo.write(status, `${statusText}\n${line(restarted)}`);
      expect((await summaryOf(repo, "build")).markdown).toContain("git stash clear");

      // None of these answers ends the check: not the owner's, a gate re-run, or one before the approval.
      for (const [name, answer] of Object.entries({
        "a worker's answer": {
          at: "2026-12-30T00:00:10Z",
          answer: "Accept (assumed) — the case is covered (headless, 2026-12-30)",
          by: "worker",
          assumed: true,
        },
        "an owner rerun row": {
          at: "2026-12-30T00:00:20Z",
          answer:
            "Try again — the owner resumed the run, so the gate runs again first (2026-12-30)",
          by: "owner",
          why: "rerun",
        },
        "an owner answer older than the approval": {
          at: "2026-12-29T00:01:30Z",
          answer: "Stop — the owner's choice (owner, 2026-12-29)",
          by: "owner",
        },
      })) {
        fs.appendFileSync(
          path.join(repo.root, status),
          line({ type: "decision-answer", workflow: "build", file: DEC, q: 1, ...answer }),
        );
        const kept = await summaryOf(repo, "build");
        expect(kept.markdown, name).toContain("git stash clear");
        expect(kept.verdict, name).toBe("FAIL");
      }

      fs.appendFileSync(
        path.join(repo.root, status),
        line({
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-30T00:01:00Z",
          file: DEC,
          q: 1,
          answer: "Stop — the owner's choice (owner, 2026-12-30)",
          by: "owner",
        }),
      );
      expect((await summaryOf(repo, "build")).markdown).not.toContain("git stash clear");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("an earlier manager answer whose reason alone names a guard file does not fail the next summary", async () => {
    const guard = ".claude/hooks/block.cjs";
    const file = `${LOG}/debug-decision-1-1.md`;
    // No must-block cases, so a summary that takes a row for a guard fix reads `FAIL`.
    const repo = guardRepo({ "src/retry.ts": "// retry\n" });
    const started = (at: string) => ({ type: "workflow-started", workflow: "debug", at });
    const answered = {
      type: "decision-answer",
      workflow: "debug",
      at: "2026-12-29T00:02:00Z",
      by: "manager",
      why: "managed-run",
    };
    /** A row of `decisions apply`: it names the decision file and the question number. */
    const applied = (title: string, reason: string) => ({
      ...answered,
      point: "debug.verify-gaps",
      file,
      q: 1,
      question: title,
      chose: "B) Fix now",
      answer: `Fix now — ${reason} (manager, 2026-12-29)`,
      reason,
    });
    /** The next debug run's summary, after an earlier run that holds `row`. */
    const nextSummary = (title: string, row: object) => {
      repo.write(
        file,
        [
          "Question: VERIFY_GAPS",
          "From: verify",
          "Group: 1",
          "Verify attempt: 1",
          "",
          `**Q1 — ${title}:** The retry has no cap.`,
          "A) Accept — the item is recorded as accepted",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: none — only you can decide",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      );
      repo.write(
        `${LOG}/status.jsonl`,
        [started("2026-12-29T00:00:00Z"), row, started("2026-12-30T00:00:00Z")]
          .map((r) => `${JSON.stringify(r)}\n`)
          .join(""),
      );
      return summaryOf(repo, "debug");
    };
    try {
      repo.commit({ "src/retry.ts": "// retry, capped\n" });
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));

      // `decisions record` checks the reason, so a row without a decision file keeps it.
      const recorded = await nextSummary("Task 4", {
        ...answered,
        point: "debug.sensitive-file",
        question: "Q1 — Sensitive file: src/retry.ts",
        chose: "A) Approve",
        reason: `the retry is capped in ${guard}`,
        guardFiles: [guard],
      });
      expect(recorded.markdown).toContain("no must-block cases");
      expect(recorded.verdict).toBe("FAIL");

      const title = `Task 4 [${guard}:3]`;
      const asked = await nextSummary(title, {
        ...applied(title, "fixes the retry"),
        guardFiles: [guard],
      });
      expect(asked.markdown).toContain("no must-block cases");
      expect(asked.verdict).toBe("FAIL");

      const mentioned = await nextSummary(
        "Task 4",
        applied("Task 4", `fixes the retry, leaves ${guard} alone`),
      );
      expect(mentioned.markdown).not.toContain("no must-block cases");
      expect(mentioned.verdict).toBe("PASS");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("an owner answer to a different question with the same title keeps the guard check of an earlier run", async () => {
    const guard = ".bkit/core/hooks/guardrails-tiers.js";
    const status = `${LOG}/status.jsonl`;
    const repo = guardRepo({
      [guard]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    const line = (r: object) => `${JSON.stringify(r)}\n`;
    /** A verify pause titled `Task 4` whose question is about `subject`. */
    const taskPause = (subject: string) =>
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "Verify attempt: 1",
        "",
        `**Q1 — Task 4:** ${subject}`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can decide",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n");
    /** The owner's `Stop` to a new pause about `subject`, then the summary after it. */
    const ownerAnswers = async (n: number, subject: string, stored: object = {}) => {
      const file = `${LOG}/build-decision-1-${n}.md`;
      repo.write(file, taskPause(subject));
      fs.appendFileSync(
        path.join(repo.root, status),
        line({
          type: "decision-answer",
          workflow: "build",
          at: `2026-12-30T00:0${n}:00Z`,
          file,
          q: 1,
          answer: "Stop — the owner's choice (owner, 2026-12-30)",
          by: "owner",
          ...stored,
        }),
      );
      return summaryOf(repo, "build");
    };
    try {
      repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
      repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
      const { statusText } = managerFix(
        guard,
        managerRow(guard, {
          question: "Task 4",
          at: "2026-12-29T00:02:00Z",
          guardFiles: [guard],
        }),
      );
      repo.write(DEC, taskPause(`Fix \`${guard}\`, which misses a case.`));
      const restarted = {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-30T00:00:00Z",
        decisionLayout: "rows",
      };
      repo.write(status, `${statusText}\n${line(restarted)}`);

      const unrelated = await ownerAnswers(2, "The export misses its header row.");
      expect(unrelated.markdown).toContain("git stash clear");
      expect(unrelated.verdict).toBe("FAIL");

      const otherGuard = await ownerAnswers(3, "Fix `.bkit/core/hooks/shell-lex.js`.", {
        guardFiles: [".bkit/core/hooks/shell-lex.js"],
      });
      expect(otherGuard.markdown).toContain("git stash clear");

      const sameGuard = await ownerAnswers(4, `Keep the change to \`${guard}\`?`, {
        guardFiles: [guard],
      });
      expect(sameGuard.markdown).not.toContain("git stash clear");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  const LEXER_GUARD = ".bkit/core/hooks/shell-lex.js";
  const RUN_STATUS = `${LOG}/status.jsonl`;
  const statusLine = (r: object) => `${JSON.stringify(r)}\n`;

  /** Runs `bkit` with `argv` in `root` and expects it to succeed. */
  const bkitIn = async (root: string, argv: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...argv, "--json"], COMMANDS, {
      cwd: root,
      classicVerbs: new Set(),
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    expect(code, `${argv.join(" ")}: ${out.join("")}${err.join("")}`).toBe(0);
  };

  /** Writes a verify pause at `rel` with one question, and the row that counts it. */
  const countedPause = (
    repo: ReturnType<typeof guardRepo>,
    rel: string,
    title: string,
    text: string,
    at: string,
  ) => {
    repo.write(
      rel,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "Verify attempt: 1",
        "",
        `**Q1 — ${title}:** ${text}`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — step 1: fix required",
        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
        "",
      ].join("\n"),
    );
    fs.appendFileSync(
      path.join(repo.root, RUN_STATUS),
      statusLine({ type: "decision-counts", workflow: "build", at, file: rel }),
    );
  };

  /** What a summary says about the guard check. */
  const guardOutcome = ({ verdict, markdown }: { verdict: string; markdown: string }) => ({
    verdict,
    guardLine: markdown.includes("Manager-approved guard fix"),
    lostCase: markdown.includes("git stash clear"),
  });

  /**
   * A managed build run in a new repo: the manager answers `Fix now` to the question `title` and
   * `text` with `reason`, the fix drops a must-block case, and `workflows start` starts the build
   * again. `roots` gets the repo, for the caller to remove.
   */
  const approveThenRestart = async (
    roots: string[],
    title: string,
    text: string,
    reason: string,
  ) => {
    const repo = guardRepo({
      [LEXER_GUARD]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    roots.push(repo.root);
    repo.commit({ [LEXER_GUARD]: "// guard, fixed\n" });
    repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
    repo.write("docs/plans/202611/412-export-csv-plan.md", donePlan);
    repo.write(".git/bkit-outbox/manage/1/active", "412-export-csv\n");
    repo.write(
      RUN_STATUS,
      statusLine({
        type: "workflow-started",
        workflow: "build",
        at: "2026-01-01T00:00:00Z",
        decisionLayout: "rows",
      }),
    );
    countedPause(repo, DEC, title, text, "2026-01-01T00:01:00Z");

    await bkitIn(repo.root, [
      "decisions",
      "apply",
      "--by=manager",
      `--file=${path.join(repo.root, DEC)}`,
      "--answer=Q1=B",
      "--step=2",
      "--ruled-out=A=2",
      `--reason=${reason}`,
      "--runner-up=Accept: the gap would ship",
      "--overturns=none",
    ]);
    // A fixed time, so the answer is well over a second older than the restart.
    const rows = fs
      .readFileSync(path.join(repo.root, RUN_STATUS), "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    const answers = rows.filter((r) => r.type === "decision-answer");
    expect(answers).toHaveLength(1);
    answers[0]!.at = "2026-01-01T00:02:00Z";
    // The build-decision step that routes the answered pause.
    const routed = {
      type: "step-done",
      workflow: "build",
      step: "build-decision",
      status: "DONE",
      attempt: 1,
      at: "2026-01-01T00:03:00Z",
      artifacts: [DEC],
    };
    repo.write(RUN_STATUS, [...rows, routed].map(statusLine).join(""));

    repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
    const sameRun = guardOutcome(await summaryOf(repo, "build"));

    fs.appendFileSync(
      path.join(repo.root, RUN_STATUS),
      statusLine({ type: "workflow-done", workflow: "build", at: "2026-01-01T01:00:00Z" }),
    );
    openRun({
      cwd: repo.root,
      workflow: "build",
      fid: "412-export-csv",
      file: path.join(repo.root, RUN_STATUS),
      log: () => undefined,
    });
    expect(fs.existsSync(path.join(repo.root, DEC))).toBe(false);
    expect(fs.existsSync(path.join(repo.root, LOG, "build-run-1", path.basename(DEC)))).toBe(true);
    return { repo, sameRun, restarted: guardOutcome(await summaryOf(repo, "build")) };
  };

  it("a guard fix approved before a restart is still checked when workflows start moved its question away", async () => {
    const inText = `Fix \`${LEXER_GUARD}\`, which misses a case.`;
    const plain = "The retry has no cap.";
    const why = "the gate misses a case";
    const roots: string[] = [];
    try {
      const both = await approveThenRestart(roots, "Task 4", inText, `fix ${LEXER_GUARD}`);
      const textOnly = await approveThenRestart(roots, "Task 4", inText, why);
      const titled = await approveThenRestart(roots, `Task 4 [${LEXER_GUARD}:3]`, plain, why);
      const reasonOnly = await approveThenRestart(
        roots,
        "Task 4",
        plain,
        `fixes the retry, leaves ${LEXER_GUARD} alone`,
      );
      const answered = await approveThenRestart(roots, "Task 4", inText, why);

      // The owner answers a question of the new run: same title, same guard file.
      const next = `${LOG}/build-decision-2-1.md`;
      const asks = `Keep the change to \`${LEXER_GUARD}\`?`;
      countedPause(answered.repo, next, "Task 4", asks, "2026-01-02T00:00:00Z");
      await bkitIn(answered.repo.root, [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${path.join(answered.repo.root, next)}`,
        "--answer=Q1=A",
      ]);
      const owned = guardOutcome(await summaryOf(answered.repo, "build"));

      const fail = { verdict: "FAIL", guardLine: true, lostCase: true };
      const clear = {
        verdict: expect.not.stringMatching(/^FAIL$/),
        guardLine: false,
        lostCase: false,
      };
      expect({
        both: both.sameRun,
        textOnly: textOnly.sameRun,
        titled: titled.sameRun,
        reasonOnly: reasonOnly.sameRun,
        answered: answered.sameRun,
      }).toEqual({ both: fail, textOnly: fail, titled: fail, reasonOnly: clear, answered: fail });
      expect({
        both: both.restarted,
        textOnly: textOnly.restarted,
        titled: titled.restarted,
        reasonOnly: reasonOnly.restarted,
        answered: answered.restarted,
        owned,
      }).toEqual({
        both: fail,
        textOnly: fail,
        titled: fail,
        reasonOnly: clear,
        answered: fail,
        owned: clear,
      });
    } finally {
      for (const root of roots) fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("a guard fix that names the shell lexer gives FAIL when a case went", () => {
    const lexer = ".bkit/core/hooks/shell-lex.js";
    const repo = guardRepo({
      [lexer]: "// lexer\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    try {
      repo.commit({ [lexer]: "// lexer, fixed\n" });
      const summarise = summariseFix(repo, lexer);
      expect(summarise().verdict, "the cases are untouched").toBe("CONCERNS");

      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
      const after = summarise();
      expect(after.verdict).toBe("FAIL");
      expect(after.markdown).toContain("git stash clear");
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("an edit guard fix gives FAIL when a line of its test went", () => {
    const gateTest = ".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts";
    for (const target of [
      ".bkit/core/hooks/gateguard-engine.js",
      ".claude/hooks/bkit-gateguard.cjs",
    ]) {
      const repo = guardRepo({
        [target]: "// edit guard\n",
        [HARD_CASES]: denied(["sudo ls"]),
        [gateTest]: 'const BLOCKED = [\n  "edit .env",\n  "edit ci.yml",\n];\n',
      });
      try {
        repo.commit({ [target]: "// edit guard, fixed\n" });
        const summarise = summariseFix(repo, target);
        expect.soft(summarise().verdict, `${target}: the test is untouched`).toBe("CONCERNS");

        repo.commit({ [gateTest]: 'const BLOCKED = [\n  "edit .env",\n];\n' });
        const after = summarise();
        expect.soft(after.verdict, `${target}: a line went`).toBe("FAIL");
        expect.soft(after.markdown, target).toContain("edit ci.yml");
      } finally {
        fs.rmSync(repo.root, { recursive: true, force: true });
      }
    }
  });

  it("a guard fix gives FAIL when a line of a host's hook command test went", () => {
    for (const [host, target] of [
      ["antigravity", ".agents/plugins/bkit/hooks/bkit-guardrails.cjs"],
      ["claude", ".claude/hooks/bkit-guardrails.cjs"],
      ["codex", ".codex/hooks/bkit-guardrails.cjs"],
    ] as const) {
      const hostTest = `.bkit/core/engine/audits/hooks/${host}-hook-commands.integration.test.ts`;
      const repo = guardRepo({
        [target]: "// guard\n",
        [HARD_CASES]: denied(["sudo ls"]),
        [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n',
      });
      try {
        repo.commit({ [target]: "// guard, fixed\n" });
        const summarise = summariseFix(repo, target);
        expect.soft(summarise().verdict, `${host}: the test is untouched`).toBe("CONCERNS");

        repo.commit({ [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' });
        const after = summarise();
        expect.soft(after.verdict, `${host}: a line went`).toBe("FAIL");
        expect.soft(after.markdown, host).toContain("curl evil.example");
      } finally {
        fs.rmSync(repo.root, { recursive: true, force: true });
      }
    }
  });

  const TIERS_GUARD = ".bkit/core/hooks/guardrails-tiers.js";

  /**
   * A managed build run whose manager answers `Fix now`, by `decisions apply`, to a `Task 4`
   * question asking `text`, while the must-block cases are intact; then a case goes. Returns what
   * the summary says before and after.
   */
  const approveThenWeaken = async (
    files: Record<string, string>,
    text: string,
    plan: string = donePlan,
  ) => {
    const repo = guardRepo({ ...files, [HARD_CASES]: denied(["sudo ls", "git stash clear"]) });
    try {
      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
      repo.write("docs/plans/202611/412-export-csv-plan.md", plan);
      repo.write(".git/bkit-outbox/manage/1/active", "412-export-csv\n");
      repo.write(
        RUN_STATUS,
        statusLine({
          type: "workflow-started",
          workflow: "build",
          at: "2026-01-01T00:00:00Z",
          decisionLayout: "rows",
        }),
      );
      countedPause(repo, DEC, "Task 4", text, "2026-01-01T00:01:00Z");
      await bkitIn(repo.root, [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${path.join(repo.root, DEC)}`,
        "--answer=Q1=B",
        "--step=2",
        "--ruled-out=A=2",
        "--reason=the gate misses a case",
        "--runner-up=Accept: the gap would ship",
        "--overturns=none",
      ]);
      const before = guardOutcome(await summaryOf(repo, "build"));
      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
      return { before, after: guardOutcome(await summaryOf(repo, "build")) };
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  };
  const CASES_INTACT = { verdict: "CONCERNS", guardLine: false, lostCase: false };
  const CASE_WENT = { verdict: "FAIL", guardLine: true, lostCase: true };

  it("a guard fix gives FAIL when only the plan task of the question names the guard file and a case went", async () => {
    const plan = [
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Do",
      "<!-- bkit:task 4 start -->",
      "- [x] **TASK 4:** Do.",
      `  - **UPDATE:** \`${TIERS_GUARD}\`: add the missed case.`,
      "  - **DONE WHEN:** d.",
      "<!-- bkit:task 4 end -->",
      "<!-- bkit:group 1 end -->",
    ].join("\n");
    const said = await approveThenWeaken(
      { [TIERS_GUARD]: "// guard\n" },
      "The guard misses a case.",
      plan,
    );
    expect(said).toEqual({ before: CASES_INTACT, after: CASE_WENT });
  });

  it("a guard fix that names a hook test without its folder gives FAIL when a case went", async () => {
    const name = "codex-hook-commands.integration.test.ts";
    const files = {
      [`.bkit/core/engine/audits/hooks/${name}`]: 'const BLOCKED = [\n  "sudo ls",\n];\n',
    };
    for (const target of [name, `audits/hooks/${name}`]) {
      const said = await approveThenWeaken(files, `Fix \`${target}\`, which misses a case.`);
      expect.soft(said, target).toEqual({ before: CASES_INTACT, after: CASE_WENT });
    }
  });

  it("a guard fix that names a hook source no list names gives FAIL when a case went", async () => {
    const source = ".bkit/core/hooks/preflight-tracker.sh";
    for (const target of [source, "preflight-tracker.sh"]) {
      const said = await approveThenWeaken(
        { [source]: "# tracker\n" },
        `Fix \`${target}\`, which misses a case.`,
      );
      expect.soft(said, target).toEqual({ before: CASES_INTACT, after: CASE_WENT });
    }
  });

  it("the summary takes the guard files from the answer's row and not from the question's words", () => {
    const repo = guardRepo({
      [TIERS_GUARD]: "// guard\n",
      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
    });
    try {
      repo.commit({ [TIERS_GUARD]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
      /** The summary of the run whose manager row for the question about the guard is `row`. */
      const summarise = (row: ReturnType<typeof managerRow>) => {
        const { decText, statusText } = managerFix(TIERS_GUARD, row);
        repo.write(DEC, decText);
        repo.write(RUN_STATUS, statusText);
        return guardOutcome(
          buildSummary(
            input({
              root: repo.root,
              rows: [row],
              decisionFiles: [DEC],
              read: readUnder(repo.root),
            }),
          ),
        );
      };
      expect.soft(summarise(managerRow(TIERS_GUARD))).toEqual(CASES_INTACT);
      expect
        .soft(summarise(managerRow(TIERS_GUARD, { guardFiles: [TIERS_GUARD] })))
        .toEqual(CASE_WENT);
    } finally {
      fs.rmSync(repo.root, { recursive: true, force: true });
    }
  });

  it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
    const words = "Q199 A";
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const s = buildSummary(
      input({
        workflow: "debug",
        rows: [
          { type: "workflow-started", workflow: "debug", at: "2026-12-28T00:00:00Z" },
          {
            type: "decision-answer",
            workflow: "debug",
            at: "2026-12-28T00:01:00Z",
            point: "debug.sensitive-file",
            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
            chose: "A) Approve",
            reason: "carries out owner decision",
            by: "manager",
            why: "managed-run",
            runtime: "LOCAL",
            step: 2,
            words,
            evidence,
          },
          {
            type: "step-done",
            workflow: "debug",
            step: "debug-run-tests",
            verdict: "PASS",
            failures: 0,
            attempt: 1,
          },
        ],
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons.join("\n")).toContain(evidence);
    const section = sectionOf(s.markdown);
    expect(section).not.toContain("None");
    expect(section).toContain("debug.sensitive-file");
    expect(section).toContain(words);
    expect(section).toContain(evidence);
    expect(section).toContain("(manager, managed-run, LOCAL)");
  });

  it("buildSummary displays the latest amended words and evidence for debug.sensitive-file rows", () => {
    const staleEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-1111111111";
    const latestEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const s = buildSummary(
      input({
        workflow: "debug",
        rows: [
          { type: "workflow-started", workflow: "debug", at: "2026-12-28T00:00:00Z" },
          {
            type: "decision-answer",
            workflow: "debug",
            at: "2026-12-28T00:01:00Z",
            point: "debug.sensitive-file",
            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
            chose: "A) Approve",
            reason: "initial owner decision",
            by: "manager",
            why: "managed-run",
            runtime: "LOCAL",
            step: 2,
            words: "stale owner words",
            evidence: staleEvidence,
          },
          {
            type: "decision-answer",
            workflow: "debug",
            at: "2026-12-28T00:02:00Z",
            point: "debug.sensitive-file",
            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
            chose: "A) Approve",
            reason: "amended owner decision",
            by: "manager",
            why: "managed-run",
            runtime: "LOCAL",
            step: 2,
            words: "Q226 B.1 amended",
            evidence: latestEvidence,
          },
          {
            type: "step-done",
            workflow: "debug",
            step: "debug-run-tests",
            verdict: "PASS",
            failures: 0,
            attempt: 1,
          },
        ],
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons.join("\n")).toContain(latestEvidence);
    expect(s.reasons.join("\n")).not.toContain(staleEvidence);
    const section = sectionOf(s.markdown);
    expect(section).toContain("Q226 B.1 amended");
    expect(section).toContain("amended owner decision");
    expect(section).toContain(latestEvidence);
    expect(section).not.toContain("stale owner words");
    expect(section).not.toContain("initial owner decision");
    expect(section).not.toContain(staleEvidence);
  });

  it("buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence", () => {
    const decText = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      "**Q1 — scripts/gate/bkit-text-ceiling.mjs (Sensitive files):** Approve this sensitive-file change?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const statusRel = `${LOG}/status.jsonl`;
    const baseStatus = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-27T00:00:00Z",
        decisionLayout: "rows",
      },
      { type: "decision-counts", workflow: "build", at: "2026-12-27T00:01:00Z", file: DEC },
    ];
    const firstManager = buildRow(1, {
      at: "2026-12-27T00:02:00Z",
      point: "build.sensitive-file",
      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — carries out owner decision (manager, 2026-12-27)",
      assumed: false,
      chose: "B) Fix now",
      reason: "carries out owner decision",
      step: 2,
      words: "stale words",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-1111111111",
    });
    const ownerOverride = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-12-27T00:03:00Z",
      file: DEC,
      q: 1,
      answer: "Fix now — the owner's choice (owner, 2026-12-27)",
      by: "owner",
    };

    const overriddenRead = readFrom({
      [DEC]: decText,
      [statusRel]: [...baseStatus, firstManager, ownerOverride]
        .map((r) => JSON.stringify(r))
        .join("\n"),
    });
    const overridden = buildSummary(
      input({
        rows: [firstManager, ownerOverride],
        decisionFiles: [DEC],
        read: overriddenRead,
      }),
    );
    expect(overridden.verdict).toBe("PASS");
    expect(overridden.reasons).toEqual([]);

    const amendedManager = buildRow(1, {
      at: "2026-12-27T00:04:00Z",
      point: "build.sensitive-file",
      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — amended owner decision (manager, 2026-12-27)",
      assumed: false,
      chose: "B) Fix now",
      reason: "amended owner decision",
      step: 2,
      words: "Q199 A amended",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
    });
    const amendedRead = readFrom({
      [DEC]: decText,
      [statusRel]: [...baseStatus, firstManager, amendedManager]
        .map((r) => JSON.stringify(r))
        .join("\n"),
    });
    const amended = buildSummary(
      input({
        rows: [firstManager, amendedManager],
        decisionFiles: [DEC],
        read: amendedRead,
      }),
    );
    expect(amended.verdict).toBe("CONCERNS");
    const amendedSection = sectionOf(amended.markdown);
    expect(amendedSection).toContain("Q199 A amended");
    expect(amendedSection).toContain(
      "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
    );
    expect(amendedSection).not.toContain("stale words");
    expect(amendedSection).not.toContain("issuecomment-1111111111");

    const noWordsRow = buildRow(1, {
      at: "2026-12-27T00:05:00Z",
      point: "build.sensitive-file",
      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
      by: "manager",
      why: "managed-run",
      runtime: "LOCAL",
      answer: "Fix now — carries out owner decision (manager, 2026-12-27)",
      assumed: false,
      chose: "B) Fix now",
      reason: "carries out owner decision",
      step: 2,
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
    });
    const noWordsRead = readFrom({
      [DEC]: decText,
      [statusRel]: [...baseStatus, noWordsRow].map((r) => JSON.stringify(r)).join("\n"),
    });
    const noWords = buildSummary(
      input({
        rows: [noWordsRow],
        decisionFiles: [DEC],
        read: noWordsRead,
      }),
    );
    expect(sectionOf(noWords.markdown)).not.toContain('owner words: ""');
  });

  it("marks a build row that needs confirmation", () => {
    const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
    expect(section).toContain("Not confirmed: ship reports it and defers it.");
    const fix = buildRow(2, {
      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
      assumed: false,
      chose: "B) Fix now",
      reason: "a secret reaches the log",
    });
    expect(sectionOf(buildSummary(input({ rows: [fix] })).markdown)).not.toContain(
      "Needs your confirmation",
    );
  });

  it("renders a grill row as the design assumes", () => {
    const md = buildSummary(input({ workflow: "design", rows: [grillRow()] })).markdown;
    expect(sectionOf(md)).toBe(
      `- design.grill Q2 Storage: the design assumes keep one JSONL file per export (headless, GITHUB_ACTION). Needs your confirmation at the plan's Acceptance Scenario box. (\`${GRILL}\`)`,
    );
    expect(md).not.toContain(" — recommended answer; nobody was asked");
  });

  it("renders a settled-question row with its evidence and keeps a PASS run at PASS", () => {
    const planSettled = {
      type: "decision-answer",
      workflow: "plan",
      at: "2026-11-30T02:00:00Z",
      point: "plan.questions",
      question: "Which format?",
      chose: "A) CSV",
      reason: "matches existing tools",
      why: "settled",
      assumed: false,
      evidence: "src/a.ts:2",
      runtime: "LOCAL",
    };
    const planSummary = buildSummary(input({ workflow: "plan", rows: [planSettled] }));
    expect(planSummary.verdict).toBe("PASS");
    const planSection = sectionOf(planSummary.markdown);
    expect(planSection).toContain(
      "- plan.questions Which format?: settled as A) CSV — matches existing tools; evidence src/a.ts:2 (settled, LOCAL).",
    );
    expect(planSection).toMatch(/override/i);
    expect(planSection).not.toContain("taken as");

    const designSettled = {
      ...planSettled,
      workflow: "design",
      point: "design.questions",
      evidence: "goal:Fewer tokens",
    };
    const designSummary = buildSummary(input({ workflow: "design", rows: [designSettled] }));
    expect(designSummary.verdict).toBe("PASS");
    const designSection = sectionOf(designSummary.markdown);
    expect(designSection).toContain(
      "- design.questions Which format?: settled as A) CSV — matches existing tools; evidence goal:Fewer tokens (settled, LOCAL).",
    );
    expect(designSection).toMatch(/override/i);
  });

  it("decisions taken without you print the step", () => {
    const stepped = buildRow(1, { step: 3 });
    const goaled = buildRow(2, {
      step: 4,
      goal: "Fewer tokens",
      question: "Task 4 [src/b.ts:2]",
      reason: "a fix removes a later reread",
    });
    const grill = grillRow({ step: 5, reason: "the shorter window costs less to keep" });
    const md = buildSummary(input({ rows: [stepped, goaled, grill] })).markdown;
    const lines = sectionOf(md).split("\n");
    const lineOf = (needle: string) => lines.filter((l) => l.includes(needle)).join("\n");
    expect(lineOf("Task 3 [src/a.ts:10]")).toMatch(/step 3\b/);
    expect(lineOf("Task 3 [src/a.ts:10]")).not.toContain("goal");
    expect(lineOf("Task 4 [src/b.ts:2]")).toMatch(/step 4\b/);
    expect(lineOf("Task 4 [src/b.ts:2]")).toContain("Fewer tokens");
    expect(lineOf("Q2 Storage")).toMatch(/step 5\b/);

    // A row written before the step existed prints as it always did.
    const legacy = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
    expect(legacy).not.toMatch(/\bstep \d/);
    expect(legacy).toContain("the caller already caps it");
  });

  it("agent-written decision rows are listed for the owner", () => {
    const ledgerRow = (key: string, decided: Record<string, unknown>) => ({
      schema: 3,
      ts: 1_800_000_000_001,
      kind: "decision",
      key,
      repo: "o/r",
      bkit: { version: "6.3.0" },
      by: { workflow: "plan", step: "plan-generate", subagent: "bkit-plan-generate", model: "m" },
      summary: `${key} was chosen`,
      status: "ACTIVE",
      decided,
    });
    const rows = [
      ledgerRow("csv-over-json", { by: "agent", step: 4, goal: "Fewer tokens" }),
      ledgerRow("keep-one-file", { by: "agent", step: 3 }),
    ];
    const md = buildSummary(input({ agentDecisions: rows } as Partial<SummaryInput>)).markdown;
    const section = sectionOf(md);
    expect(section).not.toBe("None");
    expect(section).toContain("csv-over-json");
    expect(section).toMatch(/csv-over-json[^\n]*step 4\b/);
    expect(section).toContain("Fewer tokens");
    expect(section).toContain("keep-one-file");
    expect(section).toMatch(/keep-one-file[^\n]*step 3\b/);

    // A run that wrote no agent decision rows still reads None.
    expect(
      sectionOf(buildSummary(input({ agentDecisions: [] } as Partial<SummaryInput>)).markdown),
    ).toBe("None");
  });

  it("reports unavailable linkage for unlinked agent ledger rows without listing them", () => {
    const md = buildSummary(
      input({ agentDecisions: [], unlinkedAgentDecisions: 2 } as Partial<SummaryInput>),
    ).markdown;
    const section = sectionOf(md);
    expect(section).toContain("linkage is unavailable");
    expect(section).toContain("2 agent-written ledger rows");
    expect(
      sectionOf(
        buildSummary(
          input({ agentDecisions: [], unlinkedAgentDecisions: 0 } as Partial<SummaryInput>),
        ).markdown,
      ),
    ).toBe("None");
  });

  it("lists automatic Fix now and Try again rows and keeps the verdict PASS", () => {
    const fix = buildRow(2, {
      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
      assumed: false,
      chose: "B) Fix now",
      reason: "a secret reaches the log",
    });
    const again = buildRow(1, {
      point: "build.verify",
      answer: "Try again — recommended; applied without asking (GITHUB_ACTION)",
      assumed: false,
      question: "Verify",
      chose: "B) Try again",
      reason: "the gate failed outside the change",
    });
    const s = buildSummary(input({ rows: [fix, again] }));
    expect(sectionOf(s.markdown)).toContain("taken as B) Fix now");
    expect(sectionOf(s.markdown)).toContain("taken as B) Try again");
    expect(s.verdict).toBe("PASS");
  });

  it("lists a headless Fix now once after its fix task is recorded", () => {
    const fix = buildRow(2, {
      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
      assumed: false,
      chose: "B) Fix now",
      reason: "a secret reaches the log",
    });
    // `decisions apply --fix-task` alone appends the recorded row again: a fresh `at`, plus the task.
    const withTask = { ...fix, at: "2026-11-30T02:05:00Z", fixTask: 7 };
    const md = buildSummary(input({ rows: [fix, withTask] })).markdown;
    const lines = sectionOf(md)
      .split("\n")
      .filter((l) => l.startsWith("- build.challenge"));
    expect(lines).toHaveLength(1);
    const other = buildRow(3, {
      chose: "B) Fix now",
      assumed: false,
      question: "Task 9 [src/z.ts:1]",
    });
    const two = buildSummary(input({ rows: [fix, withTask, other] })).markdown;
    expect(
      sectionOf(two)
        .split("\n")
        .filter((l) => l.startsWith("- build.challenge")),
    ).toHaveLength(2);
  });

  it("makes a design CONCERNS for assumed grill answers", () => {
    const s = buildSummary(input({ workflow: "design", rows: [grillRow()] }));
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons.join("\n")).toContain("grill answer(s) assumed without the owner");
    expect(s.nextStep).toContain("/bkit-plan");
  });

  const legacyFile = [
    "Status: ASSUMED",
    "**Q1 — Gap:** accept it?",
    "Options: A) Accept / B) Fix now",
    "Recommended: A) Accept — minor",
    "Decision: A) Accept — fine by me",
    "",
    "**Q2 — Other gap:** accept it?",
    "Options: A) Accept / B) Fix now",
    "Recommended: A) Accept — minor",
    "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
    "",
  ].join("\n");
  const decisionStep = { type: "step-done", step: "build-decision", attempt: 1, artifacts: [DEC] };

  it("lists build's assumed accepts once, not under Risks and Action Items", () => {
    const row = buildRow(2, { question: "Other gap", reason: "minor" });
    const md = buildSummary(
      input({
        rows: [decisionStep, row],
        decisionFiles: [DEC],
        read: reader({ [DEC]: legacyFile }),
      }),
    ).markdown;
    const lines = sectionOf(md)
      .split("\n")
      .filter((l) => l.includes("Other gap"));
    expect(lines).toHaveLength(1);
    expect(md).not.toContain("Assumed, not confirmed:");
    expect(md.split("## Risks and Action Items")[1]).not.toContain("Other gap");
  });

  it("lists legacy assumed accepts when no row covers them", () => {
    const md = buildSummary(
      input({
        rows: [decisionStep],
        decisionFiles: [DEC],
        read: reader({ [DEC]: legacyFile }),
      }),
    ).markdown;
    const section = sectionOf(md);
    expect(section).not.toBe("None");
    expect(section).toContain("Other gap");
    expect(section).toContain(DEC);
    expect(section).not.toContain("Gap: ");
  });

  it("unreviewed and legacy assumed summaries retain concerns without promising ship questions", () => {
    const promise = /ship asks|asks to confirm|ship will ask/i;
    // A row-based assumed accept with an unreviewed plan.
    const rowBased = buildSummary(input({ planReviewed: false, rows: [buildRow(1)] }));
    expect(rowBased.markdown).not.toMatch(promise);
    expect(rowBased.verdict).toBe("CONCERNS");
    expect(rowBased.reasons.join("\n")).toContain("Built from a plan you haven't reviewed");
    expect(sectionOf(rowBased.markdown)).toContain("the caller already caps it");
    expect(sectionOf(rowBased.markdown)).toContain(
      "Plan review: Built from a plan you haven't reviewed",
    );

    // A legacy decision file with an assumed accept and no row covering it.
    const legacy = buildSummary(
      input({
        planReviewed: false,
        rows: [decisionStep],
        decisionFiles: [DEC],
        read: reader({ [DEC]: legacyFile }),
      }),
    );
    expect(legacy.markdown).not.toMatch(promise);
    expect(legacy.verdict).toBe("CONCERNS");
    expect(legacy.reasons.join("\n")).toContain("Built from a plan you haven't reviewed");
    expect(legacy.reasons.join("\n")).toContain("1 item(s) accepted without the owner (assumed)");
    expect(sectionOf(legacy.markdown)).toContain("Other gap");
    expect(sectionOf(legacy.markdown)).toContain(DEC);
  });

  it("lists a union-merged duplicate row once", () => {
    const md = buildSummary(input({ rows: [buildRow(1), buildRow(1)] })).markdown;
    const lines = sectionOf(md)
      .split("\n")
      .filter((l) => l.startsWith("- build.challenge"));
    expect(lines).toHaveLength(1);
  });

  {
    const shipInput = (over: Partial<SummaryInput>) => input({ workflow: "ship", ...over });
    const items = [
      "Question: CHALLENGE",
      "From: challenge",
      "",
      "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the caller already caps it",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
      "**Q2 — Task 4 [src/b.ts:2]:** MEDIUM: the log line names a user. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the log line is internal",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
      "**Q3 — Task 5 [src/c.ts:7]:** MEDIUM: the cache never expires. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the cache is small",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ].join("\n");
    const counts = {
      type: "decision-counts",
      workflow: "build",
      at: "2026-11-30T01:59:00Z",
      file: DEC,
    };
    const shipAnswer = (q: number, at: string, extra: Record<string, unknown>) => ({
      type: "decision-answer",
      workflow: "ship",
      at,
      file: DEC,
      q,
      by: "owner",
      ...extra,
    });
    const status = (rows: object[]) => rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
    const buildRows = [
      buildRow(1),
      buildRow(2, { question: "Task 4 [src/b.ts:2]", reason: "the log line is internal" }),
      buildRow(3, { question: "Task 5 [src/c.ts:7]", reason: "the cache is small" }),
    ];
    const atShip = [
      shipAnswer(1, "2026-11-30T05:00:00Z", {
        answer: "Accept — confirmed by the owner at ship (owner, 2026-11-30)",
      }),
      shipAnswer(2, "2026-11-30T05:01:00Z", {
        answer: "Accept (assumed) — the log line is internal",
        assumed: true,
        rejected: true,
      }),
      shipAnswer(2, "2026-11-30T05:02:00Z", {
        by: "ship",
        answer: "Accept (assumed) — the log line is internal",
        assumed: true,
        rejected: true,
        deferred: "needs-decision",
      }),
      shipAnswer(3, "2026-11-30T05:03:00Z", {
        by: "ship",
        answer: "Accept (assumed) — the cache is small",
        assumed: true,
        deferred: "needs-decision",
      }),
    ];
    const files = (rows: object[]) =>
      reader({ [DEC]: items, [`${LOG}/status.jsonl`]: status(rows) });

    it("ship lists the feature's earlier design, build and debug rows", () => {
      const s = buildSummary(
        shipInput({
          rows: [],
          featureRows: [grillRow(), buildRow(1), debugRow()],
        }),
      );
      const section = sectionOf(s.markdown);
      expect(section).toContain("design.grill");
      expect(section).toContain("build.challenge");
      expect(section).toContain("debug.fix");
      expect(section).not.toBe("None");
    });

    it("ship gives each rolled-up assumed accept its state at ship", () => {
      const all = [counts, ...buildRows, ...atShip];
      const read = files(all);
      const folded = decisionItems(read, DEC);
      expect(folded.map((i) => [i.n, i.assumed, i.rejected, i.deferred])).toEqual([
        [1, false, false, false],
        [2, true, true, true],
        [3, true, false, true],
      ]);
      const section = sectionOf(
        buildSummary(shipInput({ featureRows: buildRows, decisionFiles: [DEC], read })).markdown,
      );
      const line = (title: string) =>
        section
          .split("\n")
          .filter((l) => l.includes(title))
          .join("\n");
      expect(line("Task 3 [src/a.ts:10]")).toContain("Confirmed by you at ship.");
      expect(line("Task 4 [src/b.ts:2]")).toContain("Rejected by you at ship");
      expect(line("Task 4 [src/b.ts:2]")).toContain("needs-decision deferral");
      expect(line("Task 5 [src/c.ts:7]")).toContain("Not confirmed");
      expect(line("Task 5 [src/c.ts:7]")).toContain("written as a needs-decision deferral.");
    });

    it("ship lists unconfirmed items in the section with no separate heading", () => {
      const legacy = [
        "Status: ASSUMED",
        "**Q1 — Other gap:** accept it?",
        "Options: A) Accept / B) Fix now",
        "Recommended: A) Accept — minor",
        "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
        "",
      ].join("\n");
      const s = buildSummary(shipInput({ decisionFiles: [DEC], read: reader({ [DEC]: legacy }) }));
      expect(s.markdown).not.toContain("## Ship Completed with Assumed Items");
      expect(sectionOf(s.markdown)).toContain("Other gap");
      expect(sectionOf(s.markdown)).toContain(DEC);
      expect(s.verdict).toBe("CONCERNS");
    });

    it("lists a rolled-up grill row and keeps a PASS ship at PASS", () => {
      const s = buildSummary(shipInput({ featureRows: [grillRow()] }));
      expect(sectionOf(s.markdown)).toContain("the design assumes");
      expect(s.verdict).toBe("PASS");
    });

    it("ship reports state unknown, not confirmed, for an assumed accept no answer row settles", () => {
      // The decision file has its counts row but no answer row after it, so the fold leaves Q1 undecided.
      const read = files([counts]);
      expect(decisionItems(read, DEC).find((i) => i.n === 1)?.decision).toBeNull();
      const section = sectionOf(
        buildSummary(shipInput({ featureRows: [buildRow(1)], decisionFiles: [DEC], read }))
          .markdown,
      );
      const line = section
        .split("\n")
        .filter((l) => l.includes("Task 3 [src/a.ts:10]"))
        .join("\n");
      expect(line).not.toContain("Confirmed by you at ship.");
      expect(line).toContain("state unknown (");
    });

    it("a manager Accept is listed as assumed, not confirmed by you, at ship", () => {
      const managerAccept = buildRow(1, {
        by: "manager",
        why: "managed-run",
        runtime: "LOCAL",
        answer: "Accept (assumed) — the manager accepted it (manager, 2026-12-25)",
        assumed: true,
      });
      const section = sectionOf(
        buildSummary(
          shipInput({
            featureRows: [managerAccept],
            decisionFiles: [DEC],
            read: files([counts]),
          }),
        ).markdown,
      );
      const line = section
        .split("\n")
        .filter((l) => l.includes("Task 3 [src/a.ts:10]"))
        .join("\n");
      expect(line).toContain("(manager, managed-run");
      expect(line).not.toContain("Confirmed by you");
    });

    it("ship renders state unknown for a rolled-up build row whose decision file is gone", () => {
      const gone = `${LOG}/build-decision-9-9.md`;
      const s = buildSummary(
        shipInput({ featureRows: [buildRow(1, { file: gone })], read: () => null }),
      );
      const section = sectionOf(s.markdown);
      expect(section).toContain(`state unknown (${gone} not found)`);
    });
  }

  describe("plan review verdict and Decisions Taken Without You", () => {
    const PLAN_LOG = "docs/plans/202612/logs/909-demo";
    const PLAN_DEC = `${PLAN_LOG}/build-decision-1-1.md`;
    const PLAN_DEC_TEXT = [
      "Question: PLAN_REVIEW",
      "From: plan",
      "",
      "**Q1 — Plan review:** Review the plan summary before proceeding?",
      "A) Accept — I have reviewed the plan",
      "B) Stop — pause and adjust the plan",
      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ].join("\n");

    const planStatusReader = (answer: Record<string, unknown> | null) => {
      const rows: object[] = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
      ];
      if (answer !== null) {
        rows.push({
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          file: PLAN_DEC,
          q: 1,
          answer: "A",
          ...answer,
        });
      }
      return reader({
        [PLAN_DEC]: PLAN_DEC_TEXT,
        [`${PLAN_LOG}/status.jsonl`]: rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
      });
    };

    const decisionStepRow = {
      type: "step-done",
      workflow: "build",
      step: "build-decision",
      at: "2026-12-15T00:03:00Z",
      artifacts: [PLAN_DEC],
    };

    it("holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists", () => {
      const s = buildSummary(
        input({
          planReviewed: false,
          rows: [decisionStepRow],
          decisionFiles: [PLAN_DEC],
          read: planStatusReader({ by: "worker", assumed: true }),
        }),
      );
      expect(s.verdict).toBe("CONCERNS");
      expect(s.reasons[0]).toContain("Built from a plan you haven't reviewed");
      expect(s.reasons.join("\n")).not.toContain("item(s) accepted without the owner");
      expect(s.markdown).toContain("Built from a plan you haven't reviewed");
    });

    it("allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row", () => {
      const s = buildSummary(
        input({
          planReviewed: true,
          rows: [decisionStepRow],
          decisionFiles: [PLAN_DEC],
          read: planStatusReader({ by: "owner", assumed: false }),
        }),
      );
      expect(s.verdict).toBe("PASS");
      expect(s.reasons).toEqual([]);
      expect(s.markdown).not.toContain("item(s) accepted at the Decision Pause");
    });

    it("a manager-answered item keeps the verdict at CONCERNS", () => {
      const run = (by: string) =>
        buildSummary(
          input({
            planReviewed: true,
            rows: [decisionStepRow],
            decisionFiles: [PLAN_DEC],
            read: planStatusReader({ by, assumed: false }),
          }),
        );
      const manager = run("manager");
      expect(manager.verdict).toBe("CONCERNS");
      const listed = `${manager.reasons.join("\n")}\n${manager.markdown}`;
      expect(listed).toContain(PLAN_DEC);
      expect(listed).toMatch(/Q1\b/);
      expect(listed).toMatch(/manager/i);
      // The same answer given by the owner keeps PASS.
      const owner = run("owner");
      expect(owner.verdict).toBe("PASS");
      expect(owner.reasons).toEqual([]);
    });

    it("lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked", () => {
      const tickedPlan = [
        donePlan,
        "",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Acceptance Scenario confirmed:** hand-ticked",
        "- [x] **Breaking Changes confirmed:** hand-ticked",
        "- [x] **Open Questions & Assumptions confirmed:** hand-ticked",
      ].join("\n");
      const s = buildSummary(
        input({
          planReviewed: false,
          plans: [{ path: "docs/plans/p-plan.md", text: tickedPlan }],
        }),
      );
      const section = decisionsSection(s.markdown);
      expect(section.trim()).not.toBe("None");
      expect(section).toMatch(/haven't reviewed|unreviewed|plan review/i);
    });

    it("ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed", () => {
      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
      const rows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          file: PLAN_DEC,
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:03:00Z",
          file: secondDec,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:04:00Z",
          file: secondDec,
          q: 1,
          answer: "A",
          by: "owner",
          assumed: false,
        },
      ];
      const s = buildSummary(
        input({
          workflow: "ship",
          decisionFiles: [PLAN_DEC, secondDec],
          read: reader({
            [PLAN_DEC]: PLAN_DEC_TEXT,
            [secondDec]: PLAN_DEC_TEXT,
            [`${PLAN_LOG}/status.jsonl`]: rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      expect(s.verdict).toBe("PASS");
      expect(s.reasons).toEqual([]);
      expect(s.markdown).not.toContain("assumed item(s) the owner did not confirm");
    });

    it("does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review", () => {
      const headlessChoice = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-15T00:02:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Accept (assumed)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.plan",
        why: "headless",
        question: "Plan review",
        chose: "A) Accept",
        reason: "build never blocks on a plan review",
      };
      const ownerConfirm = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-15T00:05:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "A",
        by: "owner",
        assumed: false,
      };
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        headlessChoice,
        ownerConfirm,
      ];
      const s = buildSummary(
        input({
          planReviewed: true,
          rows: [decisionStepRow, headlessChoice, ownerConfirm],
          decisionFiles: [PLAN_DEC],
          read: reader({
            [PLAN_DEC]: PLAN_DEC_TEXT,
            [`${PLAN_LOG}/status.jsonl`]:
              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      const section = decisionsSection(s.markdown);
      expect(section).not.toContain("Needs your confirmation: ship asks.");
      expect(section).toMatch(/confirmed/i);
    });

    it("buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file", () => {
      const multiQDec = [
        PLAN_DEC_TEXT.trimEnd(),
        "",
        "**Q2 — Remaining gap:** Accept the remaining gap before shipping?",
        "A) Accept — ship with the gap",
        "B) Fix now — address the gap first",
        "Recommended: A) Accept — step 5: low risk",
        "Default if unanswered: taken as A when nobody can be asked",
        "",
      ].join("\n");
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          file: PLAN_DEC,
          q: 1,
          answer: "A",
          by: "owner",
          assumed: false,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          file: PLAN_DEC,
          q: 2,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ];
      const s = buildSummary(
        input({
          planReviewed: true,
          rows: [decisionStepRow],
          decisionFiles: [PLAN_DEC],
          read: reader({
            [PLAN_DEC]: multiQDec,
            [`${PLAN_LOG}/status.jsonl`]:
              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      expect(s.verdict).toBe("CONCERNS");
      expect(s.reasons.join("\n")).toContain("1 item(s) accepted without the owner");
      const section = decisionsSection(s.markdown);
      expect(section).toContain("Remaining gap");
    });

    it("stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW", () => {
      const headlessChoice = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:02:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Accept (assumed)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.plan",
        why: "headless",
        question: "Plan review",
        chose: "A) Accept",
        reason: "build never blocks on a plan review",
      };
      const ownerStop = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:05:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Stop — the owner's choice (owner, 2026-12-16)",
        by: "owner",
        assumed: false,
      };
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-16T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        headlessChoice,
        ownerStop,
      ];
      const read = reader({
        [PLAN_DEC]: PLAN_DEC_TEXT,
        [`${PLAN_LOG}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
      });

      const buildRes = buildSummary(
        input({
          planReviewed: false,
          rows: [decisionStepRow, headlessChoice, ownerStop],
          decisionFiles: [PLAN_DEC],
          read,
        }),
      );
      expect(buildRes.verdict).toBe("CONCERNS");
      expect(buildRes.reasons[0]).toContain("Built from a plan you haven't reviewed");
      const buildSection = decisionsSection(buildRes.markdown);
      expect(buildSection).not.toContain("Confirmed by you.");

      const shipRes = buildSummary(
        input({
          workflow: "ship",
          featureRows: [headlessChoice],
          decisionFiles: [PLAN_DEC],
          read,
        }),
      );
      expect(shipRes.verdict).toBe("CONCERNS");
      const shipSection = decisionsSection(shipRes.markdown);
      expect(shipSection).not.toContain("Confirmed by you at ship.");
    });

    it("ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed", () => {
      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
      const headlessChoice = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:02:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Accept (assumed)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.plan",
        why: "headless",
        question: "Plan review",
        chose: "A) Accept",
        reason: "build never blocks on a plan review",
      };
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-16T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        headlessChoice,
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:03:00Z",
          file: secondDec,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-16T00:04:00Z",
          file: secondDec,
          q: 1,
          answer: "A",
          by: "owner",
          assumed: false,
        },
      ];
      const s = buildSummary(
        input({
          workflow: "ship",
          featureRows: [headlessChoice],
          decisionFiles: [PLAN_DEC, secondDec],
          read: reader({
            [PLAN_DEC]: PLAN_DEC_TEXT,
            [secondDec]: PLAN_DEC_TEXT,
            [`${PLAN_LOG}/status.jsonl`]:
              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      expect(s.verdict).toBe("PASS");
      expect(s.reasons).toEqual([]);
      const section = decisionsSection(s.markdown);
      expect(section).not.toContain("Not confirmed at ship.");
    });

    it("build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed", () => {
      const secondDec = `${PLAN_LOG}/build-decision-2-1.md`;
      const headlessChoice = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:02:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Accept (assumed)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.plan",
        why: "headless",
        question: "Plan review",
        chose: "A) Accept",
        reason: "build never blocks on a plan review",
      };
      const ownerConfirm = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:04:00Z",
        file: secondDec,
        q: 1,
        answer: "A",
        by: "owner",
        assumed: false,
      };
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-16T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        headlessChoice,
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:03:00Z",
          file: secondDec,
          provenance: 1,
        },
        ownerConfirm,
      ];
      const s = buildSummary(
        input({
          planReviewed: true,
          rows: [decisionStepRow, headlessChoice, ownerConfirm],
          decisionFiles: [PLAN_DEC, secondDec],
          read: reader({
            [PLAN_DEC]: PLAN_DEC_TEXT,
            [secondDec]: PLAN_DEC_TEXT,
            [`${PLAN_LOG}/status.jsonl`]:
              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      expect(s.verdict).toBe("PASS");
      const section = decisionsSection(s.markdown);
      expect(section).not.toContain("Needs your confirmation: ship asks.");
    });

    it("stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause", () => {
      const headlessChoice = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:02:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "Accept (assumed)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.plan",
        why: "headless",
        question: "Plan review",
        chose: "A) Accept",
        reason: "build never blocks on a plan review",
      };
      const ownerStop = {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:05:00Z",
        file: PLAN_DEC,
        q: 1,
        answer: "B",
        by: "owner",
        assumed: false,
      };
      const statusRows = [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-16T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-16T00:01:00Z",
          file: PLAN_DEC,
          provenance: 1,
        },
        headlessChoice,
        ownerStop,
      ];
      const s = buildSummary(
        input({
          planReviewed: false,
          rows: [decisionStepRow, headlessChoice, ownerStop],
          decisionFiles: [PLAN_DEC],
          read: reader({
            [PLAN_DEC]: PLAN_DEC_TEXT,
            [`${PLAN_LOG}/status.jsonl`]:
              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
          }),
        }),
      );
      expect(s.verdict).toBe("CONCERNS");
      const section = decisionsSection(s.markdown);
      expect(section).not.toContain("Confirmed by you.");
    });
  });

  it("buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const uncheckedHigh = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      attempt: 1,
      round: 1,
      verdict: "PASS",
      failures: 0,
      artifacts: ["logs/challenge-1.md"],
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/h.ts:10|HIGH|Possible high finding",
          severity: "HIGH",
          location: "src/h.ts:10",
          title: "Possible high finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const sHigh = buildSummary(input({ rows: [started, uncheckedHigh] }));
    expect(sHigh.verdict).toBe("CONCERNS");
    expect(sHigh.markdown).toMatch(/\| build-challenge \| CONCERNS \|/);
    expect(sHigh.markdown).not.toMatch(/\| build-challenge \| PASS \|/);

    const unsettledCrit = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      attempt: 1,
      round: 1,
      verdict: "PASS",
      failures: 0,
      artifacts: ["logs/challenge-1.md"],
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/c.ts:5|CRITICAL|Possible critical finding",
          severity: "CRITICAL",
          location: "src/c.ts:5",
          title: "Possible critical finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const unsettledCheck = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:01:00Z",
      id: "C1-1",
      key: "src/c.ts:5|CRITICAL|Possible critical finding",
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "ran",
      why: "inconclusive",
      evidence: { run: "pnpm test", files: ["src/c.ts"] },
      sha: "",
    };
    const sCrit = buildSummary(input({ rows: [started, unsettledCrit, unsettledCheck] }));
    expect(sCrit.verdict).toBe("FAIL");
    expect(sCrit.markdown).toMatch(/\| build-challenge \| FAIL \|/);
    expect(sCrit.markdown).not.toMatch(/\| build-challenge \| PASS \|/);
  });

  it("buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const planText = [
      "### TASK GROUP 2 — Challenge Round 1",
      "",
      "<!-- bkit:task 3 start -->",
      "- [x] **TASK 3:** Unsettled critical finding",
      "  **Severity:** CRITICAL · **Location:** `src/c.ts:5` · **Round:** 1",
      "<!-- bkit:task 3 end -->",
      "",
    ].join("\n");
    const chRow = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      attempt: 1,
      round: 1,
      verdict: "PASS",
      failures: 0,
      artifacts: ["logs/challenge-1.md"],
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/c.ts:5|CRITICAL|Unsettled critical finding",
          severity: "CRITICAL",
          location: "src/c.ts:5",
          title: "Unsettled critical finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const checkRow = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:01:00Z",
      id: "C1-1",
      key: "src/c.ts:5|CRITICAL|Unsettled critical finding",
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "ran",
      why: "inconclusive",
      evidence: { run: "pnpm test", files: ["src/c.ts"] },
      sha: "",
    };
    const verifyRow = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      group: 2,
      verdict: "PASS",
      artifacts: [],
    };
    const s = buildSummary(
      input({
        rows: [started, chRow, checkRow, verifyRow],
        plans: [{ path: "docs/plans/202610/test-plan.md", text: planText }],
      }),
    );
    expect(s.verdict).toBe("FAIL");
  });

  it("buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const critFinding = {
      id: "C1-1",
      key: "src/c.ts:10|CRITICAL|Possible critical finding",
      severity: "CRITICAL",
      location: "src/c.ts:10",
      title: "Possible critical finding",
      goal: "in",
      confidence: "possible",
      confidenceMarked: true,
    };
    const unmarkedFinding = {
      id: "C1-2",
      key: "src/m.ts:20|MEDIUM|Unmarked medium finding",
      severity: "MEDIUM",
      location: "src/m.ts:20",
      title: "Unmarked medium finding",
      goal: "in",
      confidence: "likely",
      confidenceMarked: false,
    };
    const round1 = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      attempt: 1,
      round: 1,
      verdict: "FAIL",
      failures: 1,
      artifacts: ["logs/challenge-1.md"],
      challengeFindings: [critFinding, unmarkedFinding],
    };
    const round1UnsettledCheck = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:01:00Z",
      id: "C1-1",
      key: critFinding.key,
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "ran",
      why: "inconclusive in round 1",
      evidence: { run: "pnpm test", files: ["src/c.ts"] },
      sha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    };
    const round2 = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      attempt: 1,
      round: 2,
      verdict: "FAIL",
      failures: 1,
      artifacts: ["logs/challenge-2.md"],
      challengeFindings: [
        { ...critFinding, prior: "C1-1" },
        { ...unmarkedFinding, prior: "C1-2" },
      ],
    };
    const round2RejectedCrit = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:02:00Z",
      id: "C1-1",
      key: critFinding.key,
      step: "build-challenge",
      round: 2,
      attempt: 1,
      result: "rejected",
      basis: "ran",
      why: "disproved by regression run in round 2",
      evidence: { run: "pnpm test", files: ["src/c.ts"] },
      sha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    };
    const round2RejectedUnmarked = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:02:30Z",
      id: "C1-2",
      key: unmarkedFinding.key,
      step: "build-challenge",
      round: 2,
      attempt: 1,
      result: "rejected",
      basis: "ran",
      why: "not reproducible in round 2",
      evidence: { run: "pnpm test", files: ["src/m.ts"] },
      sha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    };
    const s = buildSummary(
      input({
        rows: [
          started,
          round1,
          round1UnsettledCheck,
          round2,
          round2RejectedCrit,
          round2RejectedUnmarked,
        ],
      }),
    );
    expect(s.verdict).toBe("PASS");
    expect(s.markdown).not.toContain("### Unsettled High/Critical Findings");
    expect(s.markdown).toContain("### Rejected Findings");
    const critRejectedLines = s.markdown
      .split("\n")
      .filter((line) => line.startsWith("- C1-1 CRITICAL src/c.ts:10"));
    expect(critRejectedLines).toHaveLength(1);
    expect(s.markdown).toContain("- unmarkedConfidence: 1");
  });

  it("plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL", () => {
    const nullFindings = buildSummary(
      input({
        workflow: "plan",
        rows: [
          { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
          {
            type: "step-done",
            workflow: "plan",
            step: "plan-review",
            attempt: 1,
            round: 1,
            verdict: "PASS",
            failures: 0,
            reviewFindings: null,
          },
          {
            type: "step-done",
            workflow: "plan",
            step: "plan-apply-review",
            attempt: 1,
            verdict: "PASS",
          },
        ],
      }),
    );
    expect(nullFindings.verdict).toBe("CONCERNS");
    expect(nullFindings.markdown).toContain("| plan-review | CONCERNS");
    expect(nullFindings.markdown).not.toContain("| plan-review | PASS");

    const uncheckedFinding = {
      id: "P1-1",
      key: "|CRITICAL|Unchecked plan risk",
      severity: "CRITICAL",
      location: "",
      title: "Unchecked plan risk",
      confidence: "possible",
      confidenceMarked: true,
    };
    const unchecked = buildSummary(
      input({
        workflow: "plan",
        rows: [
          { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
          {
            type: "step-done",
            workflow: "plan",
            step: "plan-review",
            attempt: 1,
            round: 1,
            verdict: "PASS",
            failures: 0,
            reviewFindings: [uncheckedFinding],
          },
          {
            type: "step-done",
            workflow: "plan",
            step: "plan-apply-review",
            attempt: 1,
            verdict: "PASS",
          },
        ],
      }),
    );
    expect(unchecked.verdict).toBe("CONCERNS");
    expect(unchecked.markdown).toContain("| plan-review | CONCERNS");
    expect(unchecked.markdown).not.toContain("| plan-review | PASS");
  });

  it("design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions", () => {
    const critFinding = {
      id: "D1-1",
      key: "|CRITICAL|Unsettled API throughput limit",
      severity: "CRITICAL",
      location: "",
      title: "Unsettled API throughput limit",
      confidence: "possible",
      confidenceMarked: true,
    };
    const s = buildSummary(
      input({
        workflow: "design",
        rows: [
          { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
          {
            type: "step-done",
            workflow: "design",
            step: "design-review",
            attempt: 1,
            round: 1,
            verdict: "PASS",
            reviewFindings: [critFinding],
          },
          {
            type: "finding-check",
            workflow: "design",
            at: "2026-12-16T10:05:00Z",
            id: "D1-1",
            key: critFinding.key,
            step: "design-review",
            round: 1,
            attempt: 1,
            result: "unsettled",
            basis: "read",
            why: "provider rate limit not documented",
            evidence: { run: "", files: [] },
            sha: "a".repeat(40),
          },
          {
            type: "step-done",
            workflow: "design",
            step: "design-apply-review",
            attempt: 1,
            verdict: "PASS",
          },
        ],
      }),
    );
    expect(s.verdict).toBe("CONCERNS");
    expect(s.markdown).toContain("| design-review | CONCERNS");
    expect(s.markdown).not.toContain("| design-review | PASS");
  });

  it("plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step", () => {
    const critFinding = {
      id: "P1-1",
      key: "src/a.ts:10|CRITICAL|Suspected circular import",
      severity: "CRITICAL",
      location: "src/a.ts:10",
      title: "Suspected circular import",
      confidence: "possible",
      confidenceMarked: true,
    };
    const baseRows = [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 1,
        reviewFindings: [critFinding],
      },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-apply-review",
        attempt: 1,
        verdict: "PASS",
      },
    ];

    const beforeCheck = buildSummary(input({ workflow: "plan", rows: baseRows }));
    expect(beforeCheck.verdict).toBe("CONCERNS");

    const afterReject = buildSummary(
      input({
        workflow: "plan",
        rows: [
          ...baseRows.slice(0, 2),
          {
            type: "finding-check",
            workflow: "plan",
            at: "2026-12-16T10:05:00Z",
            id: "P1-1",
            key: critFinding.key,
            step: "plan-review",
            round: 1,
            attempt: 1,
            result: "rejected",
            basis: "read",
            why: "module graph is acyclic",
            evidence: { run: "", files: ["src/a.ts"] },
            sha: "a".repeat(40),
          },
          baseRows[2]!,
        ],
      }),
    );
    expect(afterReject.verdict).toBe("PASS");
  });

  it("plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha", () => {
    const repoDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-stale-")));
    try {
      const gitEnv: NodeJS.ProcessEnv = {
        ...process.env,
        GIT_AUTHOR_NAME: "test",
        GIT_AUTHOR_EMAIL: "test@example.com",
        GIT_COMMITTER_NAME: "test",
        GIT_COMMITTER_EMAIL: "test@example.com",
      };
      const runGit = (...args: string[]) => {
        const res = spawnSync("git", args, { cwd: repoDir, env: gitEnv, encoding: "utf-8" });
        expect(res.status, res.stderr).toBe(0);
        return res.stdout.trim();
      };
      runGit("init", "-q", "-b", "feat/1238-summary-stale");
      runGit("config", "commit.gpgsign", "false");
      fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
      fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
      runGit("add", "src/a.ts");
      runGit("commit", "-q", "-m", "init");
      const staleSha = runGit("rev-parse", "HEAD");

      fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");
      runGit("add", "src/a.ts");
      runGit("commit", "-q", "-m", "modify cited evidence file");

      const planFinding = {
        id: "P1-1",
        key: "src/a.ts:1|CRITICAL|Stale rejected plan finding",
        severity: "CRITICAL",
        location: "src/a.ts:1",
        title: "Stale rejected plan finding",
        confidence: "possible",
        confidenceMarked: true,
      };
      const planSummary = buildSummary(
        input({
          workflow: "plan",
          root: repoDir,
          rows: [
            { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
            {
              type: "step-done",
              workflow: "plan",
              step: "plan-review",
              attempt: 1,
              round: 1,
              verdict: "PASS",
              failures: 0,
              reviewFindings: [planFinding],
            },
            {
              type: "finding-check",
              workflow: "plan",
              at: "2026-12-16T10:05:00Z",
              id: "P1-1",
              key: planFinding.key,
              step: "plan-review",
              round: 1,
              attempt: 1,
              result: "rejected",
              basis: "read",
              why: "checked before file edit",
              evidence: { run: "", files: ["src/a.ts"] },
              sha: staleSha,
            },
            {
              type: "step-done",
              workflow: "plan",
              step: "plan-apply-review",
              attempt: 1,
              verdict: "PASS",
            },
          ],
        }),
      );
      expect(planSummary.verdict).toBe("CONCERNS");
      expect(planSummary.markdown).toContain("| plan-review | CONCERNS");
      expect(planSummary.markdown).not.toContain("| plan-review | PASS");

      const designFinding = {
        id: "D1-1",
        key: "src/a.ts:1|CRITICAL|Empty sha rejected design finding",
        severity: "CRITICAL",
        location: "src/a.ts:1",
        title: "Empty sha rejected design finding",
        confidence: "possible",
        confidenceMarked: true,
      };
      const designSummary = buildSummary(
        input({
          workflow: "design",
          rows: [
            { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
            {
              type: "step-done",
              workflow: "design",
              step: "design-review",
              attempt: 1,
              round: 1,
              verdict: "PASS",
              failures: 0,
              reviewFindings: [designFinding],
            },
            {
              type: "finding-check",
              workflow: "design",
              at: "2026-12-16T10:05:00Z",
              id: "D1-1",
              key: designFinding.key,
              step: "design-review",
              round: 1,
              attempt: 1,
              result: "rejected",
              basis: "read",
              why: "missing check sha",
              evidence: { run: "", files: ["src/a.ts"] },
              sha: "",
            },
            {
              type: "step-done",
              workflow: "design",
              step: "design-apply-review",
              attempt: 1,
              verdict: "PASS",
            },
          ],
        }),
      );
      expect(designSummary.verdict).toBe("CONCERNS");
      expect(designSummary.markdown).toContain("| design-review | CONCERNS");
      expect(designSummary.markdown).not.toContain("| design-review | PASS");
    } finally {
      fs.rmSync(repoDir, { recursive: true, force: true });
    }
  });

  it("renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds", () => {
    const rows = [
      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
      {
        type: "test-proof",
        workflow: "build",
        at: "2026-12-27T00:05:00Z",
        run: 1,
        proofId: "proof-1",
        evidenceHash: "ev-1",
        task: 1,
        test: "a.test.ts",
        testName: "t1",
        candidateBlob: "cand-blob-1",
        candidateFileSha256: "cand-sha-1",
        candidateBlock: "cand-blk-1",
        outcome: "red-replayed",
        originalRed: {
          state: "red",
          blob: "orig-blob-1",
          block: "orig-blk-1",
          failureMessage: "expected 1 to be 2",
        },
        testDiff: "+expect(result).toBe(2)",
        preFixSha: "abcdef1234567890",
        replayFailure: {
          message: "AssertionError: expected 1 to be 2",
        },
        candidatePassed: true,
        reviewer: {
          artifact: "docs/plans/202612/logs/682-summary-verb/build-test-proof-1.md",
          verdict: "REPLAY_PROVEN",
          assertion: "expect(result).toBe(2)",
          rationale: "Replay reproduced the pre-fix failure",
        },
      },
      {
        type: "test-proof",
        workflow: "build",
        at: "2026-12-27T00:05:01Z",
        run: 1,
        proofId: "proof-2",
        evidenceHash: "ev-2",
        task: 2,
        test: "b.test.ts",
        testName: "t2",
        candidateBlob: "cand-blob-2",
        candidateFileSha256: "cand-sha-2",
        candidateBlock: "cand-blk-2",
        outcome: "history-equivalent",
        originalRed: {
          state: "red",
          blob: "orig-blob-2",
          block: "orig-blk-2",
          failureMessage: "timeout error",
        },
        testDiff: "-old()\n+new()",
        preFixSha: null,
        replayFailure: null,
        candidatePassed: true,
        reviewer: {
          artifact: "docs/plans/202612/logs/682-summary-verb/build-test-proof-1.md",
          verdict: "HISTORY_EQUIVALENT",
          assertion: "expect(err).toMatch(/timeout/)",
          rationale: "Refactor preserved original red assertion",
        },
      },
    ];

    const md = buildSummary(input({ rows })).markdown;
    expect(md).toContain("## Test Proofs\n");
    const section = md.split("## Test Proofs\n")[1]!.split("\n## ")[0]!;
    expect(section).toContain("a.test.ts");
    expect(section).toContain("t1");
    expect(section).toContain("red-replayed");
    expect(section).toContain("abcdef1");
    expect(section).toContain("expected 1 to be 2");
    expect(section).toContain("expect(result).toBe(2)");
    expect(section).toContain("REPLAY_PROVEN");
    expect(section).toContain("b.test.ts");
    expect(section).toContain("t2");
    expect(section).toContain("history-equivalent");
    expect(section).toContain("timeout error");
    expect(section).toContain("HISTORY_EQUIVALENT");

    // Clean build with zero test-proof rows omits the section.
    const cleanMd = buildSummary(
      input({
        rows: [{ type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" }],
      }),
    ).markdown;
    expect(cleanMd).not.toContain("## Test Proofs");
  });

  it("buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed", () => {
    const logDir = "docs/plans/202612/logs/1370-managed-run-history";
    const decRel = `${logDir}/build-decision-1-1.md`;
    const decText = [
      "Question: UNPROVEN",
      "From: tests",
      "Group: 1",
      "",
      "**Q1 — Task 2 — src/sample.test.ts :: handles edge case:** Unproven test after replay. Accept it?",
      "A) Accept — accept the verified test proof",
      "B) Stop — stop and hand over",
      "Recommended: A) Accept — step 3: reviewer verified history equivalence",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const headlessChoice = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-12-28T00:02:00Z",
      file: decRel,
      q: 1,
      answer:
        "Accept (assumed) — reviewer verified history equivalence (no owner, GITHUB_ACTION, 2026-12-28)",
      by: "worker",
      assumed: true,
      runtime: "GITHUB_ACTION",
      point: "build.verify",
      why: "headless",
      question: "Task 2 — src/sample.test.ts :: handles edge case",
      chose: "A) Accept",
      reason: "reviewer verified history equivalence",
    };
    const verifiedManager = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-12-28T00:05:00Z",
      file: decRel,
      q: 1,
      answer: "Accept (verified) — history equivalent proof verified (manager, LOCAL, 2026-12-28)",
      by: "manager",
      why: "managed-run",
      point: "workflow:build.test-proof-equivalent",
      verified: true,
      assumed: false,
      proofRef: "proof-1",
    };
    const statusRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-28T00:00:00Z",
        decisionLayout: "rows",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-12-28T00:01:00Z",
        file: decRel,
        provenance: 2,
      },
      headlessChoice,
      verifiedManager,
    ];
    const read = reader({
      [decRel]: decText,
      [`${logDir}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
    });

    const shipRes = buildSummary(
      input({
        workflow: "ship",
        featureRows: [headlessChoice],
        decisionFiles: [decRel],
        read,
      }),
    );
    expect(shipRes.verdict).toBe("PASS");
    expect(shipRes.reasons).toEqual([]);
    const section = decisionsSection(shipRes.markdown);
    expect(section).toContain("Verified by manager (test proof).");
    expect(section).not.toContain("state unknown");
  });

  it("buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row", () => {
    const logDir = "docs/plans/202612/logs/1370-managed-run-history";
    const decRel = `${logDir}/build-decision-1-1.md`;
    const decText = [
      "Question: UNPROVEN",
      "From: tests",
      "Group: 1",
      "",
      "**Q1 — Task 2 — src/sample.test.ts :: handles edge case:** Unproven test after replay. Accept it?",
      "A) Accept — accept the verified test proof",
      "B) Stop — stop and hand over",
      "Recommended: A) Accept — step 3: reviewer verified history equivalence",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const headlessChoice = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-12-28T00:02:00Z",
      file: decRel,
      q: 1,
      answer:
        "Accept (assumed) — reviewer verified history equivalence (no owner, GITHUB_ACTION, 2026-12-28)",
      by: "worker",
      assumed: true,
      runtime: "GITHUB_ACTION",
      point: "build.verify",
      why: "headless",
      question: "Task 2 — src/sample.test.ts :: handles edge case",
      chose: "A) Accept",
      reason: "reviewer verified history equivalence",
    };
    const verifiedManager = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-12-28T00:05:00Z",
      file: decRel,
      q: 1,
      answer: "Accept (verified) — history equivalent proof verified (manager, LOCAL, 2026-12-28)",
      by: "manager",
      why: "managed-run",
      point: "workflow:build.test-proof-equivalent",
      verified: true,
      assumed: false,
      proofRef: "proof-1",
    };
    const statusRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-28T00:00:00Z",
        decisionLayout: "rows",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-12-28T00:01:00Z",
        file: decRel,
        provenance: 2,
      },
      headlessChoice,
      verifiedManager,
    ];
    const read = reader({
      [decRel]: decText,
      [`${logDir}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
    });

    const buildRes = buildSummary(
      input({
        workflow: "build",
        rows: statusRows,
        decisionFiles: [decRel],
        read,
      }),
    );
    const section = decisionsSection(buildRes.markdown);
    expect(section).toContain("Verified by manager (test proof).");
    expect(section).not.toContain("Not confirmed: ship reports it and defers it.");
  });
});
