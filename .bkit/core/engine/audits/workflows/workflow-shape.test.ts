// Workflow shapes the reviews pinned: each test reads the shipped `.bkit/core/workflows/*.md`
// and fails when the shape a command or route depends on is gone.

import { execFileSync, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { beforeAll, describe, expect, it } from "vitest";

import { callWords, stepSections } from "../../checks/status-holes";
import { COMMANDS } from "../../commands/registry";
import { parseFindings } from "../../commands/workflow/challenge";
import { BRIEF_SECTIONS } from "../../commands/workflow/context";
import { DECISION_ROUTES, WORKFLOW_STEPS } from "../../commands/workflow/step-table";
import { applyCodexSkill } from "../../install/modules/codex";
import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
import * as trackersMod from "../../render/trackers";

const { substituteWorkflow } = trackersMod;

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const PHASES = ["design", "plan", "build", "debug", "ship"] as const;
const ALL = ["auto", ...PHASES] as const;

it("bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:", () => {
  const prompt = (name: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
  const installer = prompt("bkit-build-install-skills");
  expect(installer).toContain("## Skills by Group");
  expect(installer).toMatch(/Newly Installed[\s\S]*\.agents\/skills\/\{skill\}\//);
  for (const name of [
    "bkit-build-plan-tests",
    "bkit-build-plan-tasks",
    "bkit-build-plan-gaps-remediate",
  ]) {
    const text = prompt(name);
    expect(text).toContain("Skills to read");
    expect(text).toContain("SKILL — read:");
    expect(text).not.toMatch(/not yet logged|already logged/);
    expect(text).toMatch(/each invocation|every invocation/i);
    expect(text).toMatch(/even when[^\n]*logged/i);
    expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
    expect(text).toContain("**External skills:");
    expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
  }
  const remediation = prompt("bkit-build-plan-gaps-remediate");
  expect(remediation).toContain("Holistic");
  expect(remediation).toContain("Skills by Group");
});

it("build writers re-read briefed skills in each fresh invocation", () => {
  const writers = [
    "bkit-build-plan-tests",
    "bkit-build-plan-tasks",
    "bkit-build-plan-gaps-remediate",
  ];
  const files = [
    ...writers.map((name) => `.bkit/core/prompts/${name}.md`),
    ...writers.flatMap((name) => [
      `.claude/agents/${name}.md`,
      `.cursor/agents/${name}.md`,
      `.opencode/agents/${name}.md`,
      `.codex/agents/${name}.toml`,
      `.agents/plugins/bkit/agents/${name}.md`,
    ]),
  ];
  const clause = fs
    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
    .split("### build-skill-reads")[1]!
    .split("\n### ")[0]!;
  const texts = [
    ...files.map((file) => [file, fs.readFileSync(path.join(REPO_ROOT, file), "utf-8")] as const),
    [".bkit/instructions.md build-skill-reads", clause] as const,
  ];
  for (const [file, scope] of texts) {
    // A skill path an earlier invocation logged is read again; no skip-if-logged wording.
    expect(scope, `${file} skips logged paths`).not.toMatch(/not yet logged|already logged/);
    expect(scope, `${file} each invocation`).toMatch(/each invocation|every invocation/i);
    expect(scope, `${file} even when logged`).toMatch(/even when[^\n]*logged/i);
    expect(scope, `${file} read before edit`).toContain("Skills to read");
  }
});

it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
  const source = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
    "utf-8",
  );
  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
  expect(gate).toMatch(/group/i);
  expect(gate).toContain("build-install-skills.md");
  const holistic = source.slice(
    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 9 —")),
  );
  const readLine = holistic
    .split("\n")
    .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
  expect(readLine).toBeDefined();
  expect(readLine).not.toContain("build-install-skills.md");
  expect(readLine).not.toContain("build-brief-*.md");
  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
});

const holisticReadLine = () => {
  const source = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
    "utf-8",
  );
  const holistic = source.slice(
    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 9 —")),
  );
  return holistic.split("\n").find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
};

it("holistic remediation reads only the newest brief of each gap group", () => {
  const readLine = holisticReadLine();
  expect(readLine).toBeDefined();
  expect(readLine).not.toMatch(/build-brief-\*/);
  expect(readLine).toMatch(
    /`docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\{group\}-\{n\}\.md`/,
  );
  expect(readLine).toMatch(/highest[^\n]*`?\{n\}`?/i);
  expect(readLine).toMatch(/(?:each|every) group[^\n]*gap|gap[^\n]*(?:each|every) group/i);
});

it("build writers open only the linked skill files their brief lists", () => {
  const clause = fs
    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
    .split("### build-skill-reads")[1]!
    .split("\n### ")[0]!;
  const prompts = [
    "bkit-build-plan-tests",
    "bkit-build-plan-tasks",
    "bkit-build-plan-gaps-remediate",
  ].map(
    (name) =>
      [
        name,
        fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8"),
      ] as const,
  );
  for (const [name, text] of [["build-skill-reads", clause] as const, ...prompts]) {
    const line = text.split("\n").find((l) => /linked `\.md`/.test(l))!;
    expect(line, name).toBeDefined();
    expect(line, name).toMatch(/at most one/);
    expect(line, name).toMatch(/brief lists/);
    expect(line, name).not.toMatch(/in that skill folder/);
  }
});

it("checks installation and group mapping separately at Gate 6", () => {
  const source = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
    "utf-8",
  );
  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
  const items = gate.split("\n").filter((line) => /^- \[ \]/.test(line));
  // No single item carries both the installation check and the group mapping check.
  for (const item of items)
    expect(item).not.toMatch(
      /(?:installed|installation)[\s\S]*group|group[\s\S]*(?:installed|installation)/i,
    );
  const installation = items.filter((item) => /installed|installation/i.test(item));
  const mapping = items.filter((item) => /group/i.test(item));
  expect(installation).toHaveLength(1);
  expect(mapping).toHaveLength(1);
  expect(mapping[0]).toContain("build-install-skills.md");
  expect(items.length).toBeGreaterThanOrEqual(4);
});

it("bkit-build-install-skills keeps the full third-party skill quality bar", () => {
  const installer = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-install-skills.md"),
    "utf-8",
  );
  const step = installer.split(/^\d+\. /m).find((item) => item.includes("npx skills find"))!;
  expect(step).toBeDefined();
  expect(step).toMatch(/only when/i);
  expect(step).toMatch(/official publisher/i);
  expect(step).toMatch(/at least 1000 installs/);
  expect(step).toMatch(/at least 100 stars/);
  expect(step).toContain("Never accept an unverified personal repo");
  // The old either-or wording accepted any "verified repo" regardless of installs.
  expect(step).not.toMatch(/or verified repos with at least/);
});

it("holistic remediation reads only engine-validated skill paths", () => {
  const remediation = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
    "utf-8",
  );
  const holistic = remediation
    .split("\n")
    .filter((line) => /^(?=.*Holistic)(?=.*[Ss]kill)/.test(line));
  expect(holistic.length).toBeGreaterThan(0);
  for (const line of holistic) {
    // No raw mapping read: the paths come from the group brief the engine validated.
    expect(line).not.toMatch(/build-install-skills\.md/);
    expect(line).not.toContain("Skills by Group");
    expect(line).toContain("Skills to read");
  }
  expect(remediation).not.toMatch(/use `build-install-skills\.md`/);
});

const workflow = (name: string) =>
  fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");

it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values", () => {
  const text = workflow("build");
  for (const number of [8, 9, 10, 12]) {
    const body = stepBody(text, new RegExp(`Step ${number} —`));
    expect(body).toMatch(/loops next/);
    expect(body).not.toMatch(
      /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
    );
    const routing = body.slice(body.lastIndexOf('"{BKIT}" loops next'));
    expect(routing).toContain("Route on `LOOP_NEXT`:");
    expect(routing).not.toMatch(
      /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
    );
    expect(body).toContain("Code failure: `NEXT_STEP` = `/bkit-debug {FID}`");
  }
  const verify = stepBody(text, /Step 8 —/);
  expect(verify).toMatch(/\*\*If\*\* `VERIFY_VERDICT` = PASS → list the plan's groups/);
  expect(verify).toContain("tests plan-check");
  expect(verify.indexOf("tests plan-check")).toBeLessThan(verify.indexOf("loops next"));
  expect(verify).toContain("printed `groups` hold a group numbered above `GROUP`");
  const fixes = stepBody(text, /Step 9 —/);
  expect(fixes).toContain("--step=build-plan-gaps-remediate ");
  expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
  expect(fixes).toContain("--number=9");
  expect(fixes).toContain('--who="{HELPER_WHO}"');
  expect(fixes.match(/steps finish[^\n]*--number=9/g)).toHaveLength(2);
  expect(fixes).toMatch(
    /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
  );
  const failureFix = stepBody(text, /Step 14 —/);
  expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
  expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
  expect(failureFix).toContain(
    "`Fix now` `Sensitive files` entry, each answered by `owner` or `manager`",
  );
  expect(failureFix).toContain("build-decision-*.md");
  expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
});

it("Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1", () => {
  for (const [number, occurrences, lines] of [
    [8, 26, 26],
    [9, 19, 14],
    [10, 27, 24],
  ]) {
    const body = stepBody(workflow("build"), new RegExp(`Step ${number} —`));
    expect([...body.matchAll(/\*\*(?:If|Else if|Else)\*\*/g)].length).toBeLessThan(occurrences!);
    expect(
      body.split("\n").filter((line) => /\*\*(?:If|Else if|Else)\*\*/.test(line)).length,
    ).toBeLessThan(lines!);
  }
});

it("Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides", () => {
  const text = workflow("build");
  const body = stepBody(text, /Step 10 —/);
  expect(body).not.toMatch(/^(?:8|9|10|11)\. /m);
  expect(body).not.toMatch(
    /HOLISTIC_ATTEMPT[^\n]*(?:unset|not held)|(?:unset|not held)[^\n]*HOLISTIC_ATTEMPT/,
  );
  expect(body).not.toMatch(/status route[^\n]*--require=gate|GATE_VERDICT[^\n]*(?:unset|not held)/);
  expect(text).not.toMatch(/VERIFY_VERDICT = PASS|HOLISTIC_VERDICT = PASS/);
});

describe("workflow queue handoffs", () => {
  it("close issues labels lines pass the lifecycle --next value", () => {
    for (const tracker of ["github", "linear", "jira"] as const) {
      const closes = Object.fromEntries(
        PHASES.map((phase) => [
          phase,
          stepBody(substituteWorkflow(workflow(phase), tracker).output, /Close Workflow/),
        ]),
      );
      expect(closes.plan).toMatch(
        /issues labels[^\n]*--next=build[^\n]*--board=review|issues labels[^\n]*--board=review[^\n]*--next=build/,
      );
      const buildCloses = reviewQueueLines(closes.build!);
      expect(buildCloses).toHaveLength(2);
      for (const line of buildCloses) expect(line).toContain("--next=ship");
      expect(closes.design).toMatch(/issues labels[^\n]*--next=/);
      expect(closes.design).toMatch(
        /(?:0[–-]1|0\s*(?:or|\/|–|-)\s*1|at most (?:one|1)|(?:zero|0).{0,30}(?:one|1))/i,
      );
      expect(closes.design).toMatch(/(?:2\+|two or more|(?:>=|≥)\s*2)/i);
      expect(closes.design).toMatch(/\bnone\b/);
      expect(closes.design).toMatch(/\bplan\b/);
      expect(closes.debug).toMatch(/issues labels[^\n]*--next=/);
      expect(closes.debug).toMatch(/PR_NUMBER|PR.mode/);
      expect(closes.debug).toMatch(/\bship\b/);
      expect(closes.debug).toMatch(/\bnone\b/);
      expect(closes.ship).toMatch(/issues labels[^\n]*--phase=merged/);
      for (const phase of PHASES) {
        const rendered = substituteWorkflow(workflow(phase), tracker).output;
        expect(rendered, `${phase}/${tracker}`).toMatch(/labels: \[\{LABELS\}\]/);
        expect(closes[phase]).toMatch(
          /printed.*labels.*trackerState|labels.*trackerState.*printed/,
        );
      }
      const linear = substituteWorkflow(workflow("plan"), "linear").output;
      expect(linear).toMatch(
        /save_issue_label[^\n]*save_issue\([^\n]*labels:[^\n]*save_issue\([^\n]*state:/,
      );
    }
  });

  it("build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP", () => {
    const source = workflow("build");
    const failure = stepBody(source, /Failure Path/);
    expect(failure).toMatch(/workflows fail[^\n]*--next-step=/);
    expect(failure).toMatch(/NEXT_STEP/);
    expect(failure).toMatch(/(?:drop|omit)[^\n]*--next-step[^\n]*(?:empty|unset|not held)/i);
    const sections = source.split(/(?=^#{2,3} .*Step \d+ —)/m);
    for (const number of [7, 8, 9, 10, 11, 12, 13, 14]) {
      const section = sections.find((text) => new RegExp(`^#{2,3} .*Step ${number} —`).test(text));
      expect(section, `Step ${number}`).toBeDefined();
      expect(section, `Step ${number}`).toMatch(
        /NEXT_STEP[^\n]*\/bkit-debug|\/bkit-debug[^\n]*NEXT_STEP/,
      );
    }
    for (const number of [1, 2, 3, 4, 5, 6]) {
      const section = sections.find((text) => new RegExp(`^#{2,3} .*Step ${number} —`).test(text));
      expect(section, `Step ${number}`).toBeDefined();
      expect(section, `Step ${number}`).not.toMatch(
        /NEXT_STEP[^\n]*\/bkit-debug|\/bkit-debug[^\n]*NEXT_STEP/,
      );
    }
    expect(source).toMatch(
      /(?:blocker|missing.plan|lock|auth|argument)[^\n]*(?:NEXT_STEP|next.step)/i,
    );
  });
});

describe("challenge round 1 workflow findings", () => {
  it("build Failure Path re-runs workflows fail without --next-step on exit 6", () => {
    const failure = stepBody(workflow("build"), /Failure Path/);
    expect(failure).toMatch(/exit 6[^\n]*--next-step/);
    expect(failure).toMatch(/exit 6[^\n]*clear `?NEXT_STEP`?/i);
  });

  it("close next-label writes carry a current label snapshot for the fallback", () => {
    for (const tracker of ["github", "linear", "jira"] as const) {
      for (const phase of ["design", "plan", "build", "debug"] as const) {
        const close = stepBody(
          substituteWorkflow(workflow(phase), tracker).output,
          /Close Workflow/,
        );
        const writes = close
          .replace(/\\\n\s*/g, " ")
          .split("\n")
          .filter((line) => line.includes("issues labels --write --next="));
        expect(writes.length, `${phase}/${tracker}`).toBeGreaterThan(0);
        for (const line of writes) expect(line, `${phase}/${tracker}`).toContain("{LABEL_FLAGS}");
      }
    }
  });

  it("close next-label snapshots single-quote each label name", () => {
    for (const tracker of ["github", "linear", "jira"] as const) {
      for (const phase of ["design", "plan", "build", "debug"] as const) {
        const close = stepBody(
          substituteWorkflow(workflow(phase), tracker).output,
          /Close Workflow/,
        );
        const lines = close.split("\n");
        const writeAt = lines
          .map((line, i) => ({ line, i }))
          .filter(({ line }) => line.includes("issues labels --write --next="))
          .map(({ i }) => i);
        expect(writeAt.length, `${phase}/${tracker}`).toBeGreaterThan(0);
        for (const at of writeAt) {
          const window = lines.slice(Math.max(0, at - 12), at + 1);
          const defLine = [...window].reverse().find((l) => l.includes("`{LABEL_FLAGS}` ="));
          expect(
            defLine,
            `${phase}/${tracker}: no {LABEL_FLAGS} definition before the write`,
          ).toBeDefined();
          const def = defLine!.slice(defLine!.indexOf("`{LABEL_FLAGS}` ="));
          expect(def, `${phase}/${tracker}`).toContain("--label='<name>'");
          expect(def, `${phase}/${tracker}`).toContain("'\\''");
        }
      }
    }
  });

  it("every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument", () => {
    let seen = 0;
    for (const name of ALL) {
      for (const tracker of ["github", "linear", "jira"] as const) {
        const rendered = substituteWorkflow(workflow(name), tracker).output;
        for (const line of rendered.split("\n")) {
          for (const tail of line.split("`{LABEL_FLAGS}` =").slice(1)) {
            seen += 1;
            const def = `\`{LABEL_FLAGS}\` =${tail}`;
            expect(def, `${name}/${tracker}`).toContain("--label='<name>'");
            expect(def, `${name}/${tracker}`).toContain("'\\''");
            expect(def, `${name}/${tracker}`).not.toContain("--label=<name>");
          }
        }
      }
    }
    expect(seen).toBeGreaterThan(15);
  });
});

function reviewQueueLines(text: string): string[] {
  return text
    .split("\n")
    .filter((line) => line.includes("issues labels") && line.includes("--board=review"));
}

describe("interrupted reviewers", () => {
  it("routes a different refused reviewer through its own continuation", () => {
    for (const phase of ["build", "design", "plan"]) {
      const source = workflow(phase);
      const routing = bulletBlock(source, "Finish") + bulletBlock(source, "Interrupted review");
      expect(routing, phase).toMatch(
        /(?:another|different|next|newly refused) (?:reviewer|agent|sibling|writer|`reask\.agent`).{0,90}(?:allowance|continuation|repair)/i,
      );
    }
  });

  it("indexes interrupted review between Finish and Resume with its three carriers", () => {
    const index = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
    const rows = index.split("\n").filter((line) => line.startsWith("| **"));
    const next = rows.findIndex((line) => line.startsWith("| **Finish**")) + 1;
    expect(rows[next]).toMatch(/^\| \*\*Interrupted review\*\* \| Contract \| /);
    expect(
      rows[next]!.split("|")[3]!
        .split(",")
        .map((phase) => phase.trim())
        .sort(),
    ).toEqual(["build", "design", "plan"]);
    expect(rows[next + 1]).toMatch(/^\| \*\*Resume\*\*/);
  });

  it("bounds interrupted reviewer recovery before completion", () => {
    for (const [name, heading, step] of [
      ["plan", /Review Plan/, "plan-review"],
      ["design", /Design Review/, "design-review"],
      ["build", /Build Challenge/, "build-challenge"],
    ] as const) {
      const source = workflow(name);
      const recovery = source
        .split(/\n## /)[0]!
        .split(/\n- \*\*/)
        .filter((block) => /interrupt|turn[ -](?:cap|limit)/i.test(block))
        .join(" ")
        .replace(/[*`\n]/g, " ")
        .replace(/\s+/g, " ");
      expect(recovery, name).toMatch(/(?:current|this).{0,80}(?:dispatch|invocation)/i);
      expect(recovery, name).toMatch(/(?:host|agent|subagent).{0,100}(?:success|complet)/i);
      expect(recovery, name).toMatch(/(?:one|once|1).{0,100}(?:continuation|resume|re.?ask)/i);
      expect(recovery, name).toMatch(
        /(?:shar|same).{0,100}(?:allowance|budget|continuation|re.?ask)|(?:allowance|budget).{0,100}(?:shar|same)/i,
      );
      expect(recovery, name).toMatch(/(?:same|existing|prior).{0,80}(?:report|output|artifact)/i);
      expect(recovery, name).toMatch(/(?:preserv|retain|keep).{0,100}findings/i);
      expect(recovery, name).toMatch(
        /(?:preserv|retain|keep|leave).{0,100}(?:sibling|completed agent)/i,
      );
      expect(recovery, name).toMatch(
        /(?:second|again|repeat|exhaust|already used).{0,160}Failure Path/i,
      );

      const body = stepBody(source, heading);
      const finish = commandLines(body, "steps finish").find((line) =>
        line.includes(`--step=${step}`),
      );
      expect(finish, name).toBeDefined();
      const finishAt = body.indexOf(finish!);
      expect(finishAt, name).toBeGreaterThan(0);
      expect(body.slice(0, finishAt), name).toMatch(
        /(?:recover|continuation|current[ -]dispatch|successful(?:ly)?[^\n]{0,80}(?:complet|return))/i,
      );
    }
  });
});

it("every workflow routes a helper the provider stopped", () => {
  const routes = ["build", "debug", "design", "plan"].map((phase) => {
    const source = workflow(phase);
    const route = bulletBlock(source, "Provider stop");
    const at = source.indexOf("\n- **Provider stop:**");
    expect(at, phase).toBeGreaterThan(source.indexOf("\n- **Friction:**"));
    expect(at, phase).toBeLessThan(source.indexOf("\n- **Finish:**"));
    return route;
  });
  expect(new Set(routes).size).toBe(1);

  const route = routes[0]!.replace(/[*`]/g, "");
  expect(route).toMatch(/provider stops a helper/i);
  expect(route).toMatch(/once more[^.]*fresh|fresh[^.]*once more/i);
  // Nothing of the stopped helper may still run when the next one starts.
  expect(route).toMatch(
    /check it has ended and none of its commands still run[^.]*\.[^.]*Start fresh once more/i,
  );
  expect(route).toMatch(/stop only its own by process ID/);
  expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
});

it("the check for leftover commands lists processes by name only", () => {
  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
  const places = [
    ...["build", "debug", "design", "plan"].map(
      (phase) =>
        [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
    ),
    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
  ];
  for (const [place, text] of places) {
    // A listing with full command lines can print a key passed as an argument.
    const listings = [...text.matchAll(/`(ps [^`]*)`/g)].map((match) => match[1]);
    expect(listings, place).toEqual(["ps -Ao pid,comm"]);
  }
});

it("the check for leftover commands ties a process to the helper's checkout", () => {
  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
  const bullets = ["build", "debug", "design", "plan"].map(
    (phase) =>
      [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
  );
  const sections = [
    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
  ];
  for (const [place, text] of [...bullets, ...sections]) {
    // A process number and a program name do not show whose command it is.
    expect(text, place).toContain('`lsof -d cwd | grep "{WORKTREE_PATH}"`');
    expect(text.replace(/[*`]/g, ""), place).toMatch(
      /stop only (?:its own|one that the helper started,?) by (?:its )?process ID/i,
    );
  }
  for (const [place, text] of sections) {
    expect(text.replace(/[*`]/g, ""), place).toMatch(
      /without lsof,[^.]*ps -Ao pid,comm[^.]*stop none that you cannot tie to the helper/i,
    );
  }
});

it("every manage prompt takes the helper budget from tests progress", () => {
  for (const rel of [
    ".claude/commands/manage.md",
    ".cursor/commands/manage.md",
    ".opencode/commands/manage.md",
    ".agents/plugins/bkit/skills/manage/SKILL.md",
    ".agents/skills/manage/SKILL.md",
  ]) {
    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
    expect(text, rel).not.toContain("20-minute timer");
    const budget = text.split("\n").find((line) => line.includes("20-minute budget"));
    expect(budget, `${rel}: missing the helper budget`).toBeDefined();
    expect(budget, rel).toContain("bkit tests progress");
    expect(budget, rel).toContain("--budget-ms=1200000");
    expect(budget, rel).toMatch(/at most `remainingMs` later/);
    expect(budget, rel).toMatch(/`\.bkit\/workflows\.md` § Helper fallback accounting/);
  }

  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
  const section = catalog.split("\n## Helper fallback accounting\n")[1]!.split("\n## ")[0]!;
  for (const flag of ["--who", "--checkout", "--invocation", "--budget-ms", "--snapshot"])
    expect(section, flag).toContain(flag);
  expect(section).toMatch(/before (?:the|a) restart/i);
  expect(section).toMatch(/no command it started still runs/i);
});

it("the plan-currency prompt reads each diff from files by path", () => {
  const name = "bkit-build-plan-current";
  for (const rel of [
    `.bkit/core/prompts/${name}.md`,
    `.claude/agents/${name}.md`,
    `.cursor/agents/${name}.md`,
    `.opencode/agents/${name}.md`,
    `.codex/agents/${name}.toml`,
    `.agents/plugins/bkit/agents/${name}.md`,
  ]) {
    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
    const steps = text.split(/\n(?=\d+\. )/);
    const run = steps.find((step) => step.includes("bkit tasks currency --plan="));
    expect(run, `${rel}: no currency step`).toBeDefined();
    expect(run, rel).toContain("`files`");
    const read = steps.find((step) => /^\d+\. For each matched task, read /.test(step));
    expect(read, `${rel}: no step reading the diffs`).toBeDefined();
    expect(read, rel).toContain("`files`");
    expect(read, rel).toMatch(/\bpaths?\b/);
    // No diff is looked for under a task.
    expect(text, rel).not.toMatch(/task's matched paths, needles and diff hunks/);
  }
});

describe("finish repair", () => {
  it("continues after a successful finish repair in every phase", () => {
    const failedRetry =
      /\b(?:if|when)\b[^.!?]*(?:\b(?:fail|fails|failed|unsuccessful)\b|non[- ]?zero)[^.!?]*\bFailure Path\b/i;
    const unlessSuccessful =
      /\bunless\b[^.!?]*(?:\b(?:succeeds?|successful)\b|\b(?:exit|returns?)\s+0\b)[^.!?]*\bFailure Path\b/i;
    for (const phase of PHASES) {
      const finish = bulletBlock(workflow(phase), "Finish").replace(/[*`]/g, "");
      const repair = finish.slice(finish.indexOf("Exit 5"), finish.indexOf("Exit 8"));
      expect(repair, phase).toContain("reask.agent");
      const retryAt = repair.search(/\b(?:retry|re-run)\b/i);
      expect(retryAt, phase).toBeGreaterThanOrEqual(0);
      const afterRetry = repair.slice(retryAt);
      expect(afterRetry, phase).toContain("Failure Path");
      expect(
        [failedRetry, unlessSuccessful].some((condition) => condition.test(afterRetry)),
        `${phase}: a successful repair must continue`,
      ).toBe(true);
    }
  });
});

/** The text of one `## ` section, found by a pattern on its heading line. */
function section(text: string, heading: RegExp): string {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.startsWith("## ") && heading.test(l));
  expect(start, `no section matching ${heading}`).toBeGreaterThanOrEqual(0);
  const end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

/** The text of one `## ` or `### ` step, found by a pattern on its heading line, its gate included. */
function stepBody(text: string, heading: RegExp): string {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => /^#{2,3} /.test(l) && heading.test(l));
  expect(start, `no step matching ${heading}`).toBeGreaterThanOrEqual(0);
  const end = lines.findIndex((l, i) => i > start && /^#{2,3} (?!🔒)/.test(l));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

/** One top-level `- **{label}:**` bullet with the indented lines under it, as one string. */
function bulletBlock(text: string, label: string): string {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.startsWith(`- **${label}:**`));
  expect(start, `no ${label} bullet`).toBeGreaterThanOrEqual(0);
  const end = lines.findIndex((l, i) => i > start && !l.startsWith(" "));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

/** Every line that runs a given `bkit` verb, continuation lines joined. */
const commandLines = (text: string, verb: string) =>
  text
    .replace(/\\\n\s*/g, " ")
    .split("\n")
    .filter((l) => l.includes(`"{BKIT}" ${verb}`));

/** Agents whose `Read:` line, within three lines of their `Invoke`, names `file`; sorted, deduped. */
function agentsReading(text: string, file: string): string[] {
  const lines = text.split("\n");
  const agents = lines.flatMap((l, i) => {
    const agent = /Invoke `@([a-z0-9-]+)`/.exec(l)?.[1];
    const read = lines.slice(i, i + 4).find((x) => x.trim().startsWith("Read:"));
    return agent && read?.includes(file) ? [agent] : [];
  });
  return [...new Set(agents)].sort();
}

/** The marker line of a tracker block still open at the end of `text`; undefined when none is. */
function unclosedTrackerMarker(text: string): string | undefined {
  const lastOpen = text.lastIndexOf("<!-- bkit:tracker");
  const tail = text.slice(lastOpen);
  const closes = /^<!-- bkit:tracker \S+ end -->/.test(tail);
  return lastOpen === -1 || closes ? undefined : tail.split("\n")[0];
}

/** Each `"{BKIT}" noun verb --flag` call in `text` whose verb or flag the CLI lacks. */
function unknownCalls(text: string): string[] {
  const specs = new Map(COMMANDS.map((c) => [c.noun, c]));
  const problems: string[] = [];
  const joined = text.replace(/\\\n\s*/g, " ");
  for (const call of joined.split('"{BKIT}" ').slice(1)) {
    const [noun, verb, ...rest] = callWords(call);
    const spec = noun === undefined ? undefined : specs.get(noun);
    if (!spec) continue; // a top-level command (`install`, `tips`) or prose
    const verbSpec = verb === undefined ? undefined : spec.verbs[verb];
    if (!verbSpec) {
      problems.push(`${noun} ${verb}: no such verb`);
      continue;
    }
    const known = new Set(verbSpec.flags.map((f) => f.name));
    for (const word of rest) {
      const flag = /^--([a-z][a-z0-9-]*)/.exec(word)?.[1];
      if (flag && flag !== "help" && !known.has(flag))
        problems.push(`${noun} ${verb}: no --${flag}`);
    }
  }
  return problems;
}

describe("engine calls", () => {
  it.each(ALL)("%s calls only verbs and flags the CLI has", (name) => {
    expect(unknownCalls(workflow(name)), name).toEqual([]);
  });

  it("the call check reports an unknown verb and an unknown flag", () => {
    expect(
      unknownCalls('"{BKIT}" steps nosuch --x\n"{BKIT}" steps finish --nosuch-flag=1'),
    ).toEqual(["steps nosuch: no such verb", "steps finish: no --nosuch-flag"]);
  });

  it("no workflow names a removed sub-plan flag", () => {
    for (const name of ALL)
      expect(workflow(name), name).not.toMatch(/--sub-plan|--plan-source|--brief=|--children/);
  });

  it("no prompt names a Result: launch line or a structured result file", () => {
    const dir = path.join(REPO_ROOT, ".bkit", "core", "prompts");
    const hits = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .filter((f) =>
        /structured result file|`Result:`/.test(fs.readFileSync(path.join(dir, f), "utf-8")),
      );
    expect(hits).toEqual([]);
  });

  it("no workflow names a Result: line, a -result.json file or a result-file render", () => {
    for (const name of ALL) {
      const text = workflow(name);
      expect(text, name).not.toMatch(/^\s*Result: /m);
      expect(text, name).not.toContain("-result.json");
      expect(text, name).not.toContain("--result-file");
      expect(text, name).not.toContain("steps stub --agent");
    }
  });

  it("no prompt or workflow names --result-file", () => {
    const dir = path.join(REPO_ROOT, ".bkit", "core", "prompts");
    const prompts = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .filter((f) => fs.readFileSync(path.join(dir, f), "utf-8").includes("--result-file"));
    const workflows = ALL.filter((name) => workflow(name).includes("--result-file"));
    expect({ prompts, workflows }).toEqual({ prompts: [], workflows: [] });
  });

  it("no workflow names decision-items.json or decisions compose", () => {
    const naming = ALL.filter((name) =>
      /decision-items\.json|decisions compose/.test(workflow(name)),
    );
    expect(naming).toEqual([]);
  });

  it("no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log", () => {
    const naming = ALL.filter((name) =>
      /\{OUTBOX_ROOT\}\/error\.md|\{OUTBOX\}\/stderr\.log/.test(workflow(name)),
    );
    expect(naming).toEqual([]);
  });

  it("every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr", () => {
    const passing = ALL.filter((name) => workflow(name).includes("--stderr-file"));
    expect(passing.length).toBeGreaterThan(0);
    const without = passing.filter(
      (name) =>
        !/last 20 lines of (?:the failed (?:shell )?command's )?stderr/.test(workflow(name)),
    );
    expect(without).toEqual([]);
  });

  it("no prompt or workflow writes a file with a shell heredoc", () => {
    const dir = path.join(REPO_ROOT, ".bkit", "core", "prompts");
    const heredoc = /<<-?\s*['"]?[A-Z_]{3,}['"]?/;
    const prompts = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .filter((f) => heredoc.test(fs.readFileSync(path.join(dir, f), "utf-8")));
    const workflows = ALL.filter((name) => heredoc.test(workflow(name)));
    expect({ prompts, workflows }).toEqual({ prompts: [], workflows: [] });
  });

  it("no bkit-build bash block puts the owner's words inside a double-quoted argument", () => {
    const text = workflow("build");
    const blocks = [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => String(m[1]));
    const quoted = blocks
      .flatMap((b) => b.split("\n"))
      .filter((l) => /"[^"\n]*\{owner's words\}[^"\n]*"/.test(l));
    expect(quoted).toEqual([]);
  });

  it("no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason", () => {
    const naming = ALL.filter((name) =>
      /-engine\.md|build-owner-reason-|decisions apply[^\n]*--reason="/.test(
        workflow(name).replace(/\\\n\s*/g, " "),
      ),
    );
    expect(naming).toEqual([]);
  });

  it("bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check", () => {
    const text = workflow("build");
    const step6 = /\n6\. Write the decisions[\s\S]*?\n7\. /.exec(
      section(text, /Decision Pause/),
    )?.[0];
    expect(step6, "Decision Pause step 6").toBeDefined();
    expect(step6).toContain("--answer=Q{n}={letter}");
    expect(step6).not.toContain('--q=1 --answer="{Try again|Decide|Stop}"');
    expect(step6).not.toContain("--reason-file");
    const start = text.indexOf("  - **Open decision:**");
    expect(start, "no Open decision bullet").toBeGreaterThanOrEqual(0);
    const open = text.slice(start, text.indexOf("  - **Gate rerun:**", start));
    expect(open).toMatch(/`questions` = 0/);
    expect(open).toContain("decisions check");
  });

  it("the steps finish re-ask passes the printed problem", () => {
    const asks = ALL.flatMap((name) =>
      workflow(name)
        .split("\n")
        .filter((l) => l.includes("Your prior output"))
        .map((l) => ({ name, l })),
    );
    expect(asks.length).toBeGreaterThan(0);
    const without = asks
      .filter(({ l }) => !l.includes("was refused: <problem>"))
      .map((a) => a.name);
    expect(without).toEqual([]);
  });
});

describe("bkit lookup", () => {
  it.each(ALL)("%s resolves the binary once, in Step 1, and holds it as BKIT", (name) => {
    const text = workflow(name);
    expect(text).not.toContain('BKIT="$(dirname');
    expect(text).not.toContain('"$BKIT"');
    const lookups = text
      .split("\n")
      .filter((l) => l.trimStart().startsWith('"$(dirname "$(git rev-parse'));
    expect(lookups, name).toHaveLength(1);
    expect(lookups[0]).toContain('node_modules/.bin/bkit" repo info');
    // The held name carries no braces; a clause-owned line may still brace it.
    expect(section(text, /Step 1 — Start Workflow/)).toMatch(/[Hh]old `bkit` as `\{?BKIT\}?`/);
  });
});

describe("gate logs", () => {
  it.each(ALL)(
    "%s writes every gate log to the outbox, outside the tree the gate's format check reads",
    (name) => {
      for (const line of commandLines(workflow(name), "tests run")) {
        expect(line, line).toMatch(/--log="\{OUTBOX\}\//);
      }
    },
  );

  // `tests run --artifact` copies the log beside the run's artifacts, resets the
  // step's clamp log and trims it in one call; no workflow does it by hand. `--file`
  // appends the run's test-run row to status.jsonl.
  const ARTIFACTS: Array<[string, string]> = [
    [
      "build",
      '--artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}',
    ],
    [
      "build",
      '--artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-run-tests --attempt={TEST_ATTEMPT}',
    ],
    [
      "debug",
      '--artifact="docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=debug --step=debug-run-tests --attempt={NORMAL_ATTEMPT}',
    ],
  ];

  it.each(ARTIFACTS)(
    "%s writes the trimmed gate log with `tests run --artifact`",
    (name, flags) => {
      const lines = commandLines(workflow(name), "tests run").filter((l) => l.includes(flags));
      expect(lines, flags).toHaveLength(1);
    },
  );

  it.each(["build", "debug"])("%s never copies or clamps a gate log by hand", (name) => {
    const text = workflow(name);
    expect(text).not.toMatch(/^\s*cp "\{OUTBOX\}\/[^"]*\.log"/m);
    for (const line of commandLines(text, "context clamp")) {
      expect(line, line).not.toContain("--profile=debug-evidence");
    }
  });

  it.each(["build", "debug"])(
    "%s routes the test failures on the engine's count, never a count from the log",
    (name) => {
      const text = workflow(name);
      expect(text).toContain("`failures` as `TEST_FAILURES`");
      expect(text).toContain(
        "`{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null",
      );
    },
  );
});

describe("debug Step 1 start decisions", () => {
  const step1 = () => section(workflow("debug"), /Step 1 — Start Workflow/);

  it("decides attempt, mode, repro and gates with one `status route --prompt-file`", () => {
    const [line, ...more] = commandLines(step1(), "status route");
    expect(more).toEqual([]);
    expect(line).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
    for (const held of [
      "`debugAttempt` as `DEBUG_ATTEMPT`",
      "`debugMode` as `DEBUG_MODE`",
      "`repro` as `REPRO`",
      "`gates` as `GATES`",
    ])
      expect(step1()).toContain(held);
  });

  it("reconstructs nothing in shell or prose", () => {
    const text = step1();
    expect(text).not.toContain("jq ");
    expect(text).not.toContain("SOAK_ROWS");
    expect(text).not.toContain("counters route");
  });

  it("Step 3 reads `[live=off]` from the gates, never from the input file", () => {
    const step3 = section(workflow("debug"), /Step 3 — Run Tests/);
    expect(step3).toContain('"{BKIT}" tests run {GATE_FLAGS} ');
    expect(step3).not.toContain("live=off");
  });
});

describe("Step 1 FID check", () => {
  it.each(PHASES)(
    "%s resolves the FID at Step 1 with `fids resolve`, outside every tracker block",
    (name) => {
      const step1 = section(workflow(name), /Step 1 — Start Workflow/);
      const at = step1.indexOf(`"{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"`);
      expect(at, `${name}: no fids resolve in Step 1`).toBeGreaterThanOrEqual(0);
      // Not inside a tracker block: the last block marker before it closes one (or there is none).
      expect(
        unclosedTrackerMarker(step1.slice(0, at)),
        `${name}: fids resolve sits inside a tracker block`,
      ).toBeUndefined();
      const [line] = commandLines(step1, "fids resolve");
      expect(line).toContain(`--workflow=${name}`);
      expect(step1).toContain("**If** exit 0 → hold `fid` as `FID`");
      expect(step1).toContain("**If** exit 4 → **Failure Path** listing `fids`");
      // The chain, the suffixing and the format check all live in the engine.
      for (const gone of ["fids find", "fids free", '"{BKIT}" fids check']) {
        expect(step1, `${name}: ${gone}`).not.toContain(gone);
      }
      // Gate 1 re-checks the FID shape and the lock mechanically.
      const gate = commandLines(step1, "steps gate");
      expect(gate, name).toHaveLength(1);
      expect(gate[0]).toContain("--fid={FID}");
      expect(gate[0]).toContain("--token={LOCK_TOKEN}");
    },
  );

  it.each(PHASES)(
    "%s writes the session prompt to a file and reads it with `fids parse`",
    (name) => {
      const step1 = section(workflow(name), /Step 1 — Start Workflow/);
      expect(step1).toContain("`sessionDir` as `SESSION_DIR`");
      expect(step1).toContain("Write the session prompt verbatim to `{SESSION_DIR}/prompt.md`");
      expect(step1).toContain('"{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"');
      expect(step1).toContain("Hold `fidNamed` as `FID_NAMED`");
      expect(step1).not.toContain("tr '[:upper:]' '[:lower:]'");
    },
  );
});

describe("resume facts", () => {
  it("build resumes an open decision from `openDecision`, not a file scan", () => {
    const text = workflow("build");
    expect(text).toContain(
      '**If** Step 2\'s `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null',
    );
    expect(text).not.toContain("holds `Status: OPEN` → resume");
    for (const field of [
      "decision",
      "question",
      "pauseStep",
      "group",
      "verifyAttempt",
      "testAttempt",
    ]) {
      expect(text).toContain(`\`${field}\` as`);
    }
  });

  it("build re-runs a red gate pause instead of asking it", () => {
    const text = workflow("build");
    const resume = bulletBlock(text, "Resume");
    expect(resume).toContain("`decisions route` block with `--rerun` added");
    expect(resume).not.toContain("decisions apply --by=rerun");
    expect(resume).toContain("`gateRerun` = true");
    expect(resume).toContain("steps finish");
    expect(resume.indexOf("`decisions route` block")).toBeLessThan(resume.indexOf("steps finish"));
    expect(resume).not.toContain("counters grant");
  });

  it("resume takes every pause returned by the engine, including a readable uncounted legacy pause", () => {
    const resume = bulletBlock(workflow("build"), "Resume");
    const open = resume.slice(resume.indexOf("  - **Open decision:**"), resume.indexOf("\n    1."));
    expect(open).not.toMatch(/uncounted|unwritten|Step `number`/);
    expect(resume).toMatch(/`openDecision` != null → the \*\*Open decision\*\*/);
    expect(resume.slice(0, resume.indexOf(open))).toContain("**Else** → Step `number`");
  });

  it.each([
    ["verify", "build-group-gate-{GROUP}", "build-group-gate", "{GROUP_BASE}"],
    ["holistic", "build-holistic-gate", "build-holistic-gate", "feature-base"],
  ])(
    "the %s gate retry preserves its selected files and finishes with only the current run's evidence",
    (_from, step, finishStep, base) => {
      const build = workflow("build");
      const run = build.split("\n").find((line) => line.includes(`--step=${step} --attempt=`))!;
      expect.soft(run).toContain(`--changed-since=${base} --since-pass-of=${step},${step}-fix`);
      expect(run).toContain("--log=");
      expect(run).toContain("--artifact=");
      const finish = [...build.matchAll(/```bash\n([\s\S]*?)```/g)]
        .map((match) => match[1]!)
        .find((block) => block.includes(`steps finish --workflow=build --step=${finishStep} `))!;
      const args = (artifact: string, scope: string) =>
        execFileSync(
          "sh",
          [
            "-ec",
            `capture() { printf '%s\\n' "$@"; }\n${finish.replaceAll("{BKIT}", "capture").replaceAll("{GATE_ARTIFACT}", artifact).replaceAll("{TEST_SCOPE}", scope)}`,
          ],
          { encoding: "utf8" },
        )
          .trimEnd()
          .split("\n");
      const emptyScope = "changed (0 changed files)";
      const empty = args("", emptyScope);
      expect.soft(empty).toContain(`--scope=${emptyScope}`);
      expect
        .soft(empty.filter((arg) => /^--(?:derived-artifact|clamp-log)=/.test(arg)))
        .toEqual([]);
      const newScope = "changed (1 changed file)";
      const fresh = args("fresh gate.md", newScope);
      expect(fresh).toEqual(
        expect.arrayContaining([
          `--scope=${newScope}`,
          "--derived-artifact=fresh gate.md",
          `--clamp-log=${step}:<attempt>`,
        ]),
      );
      expect(build.slice(build.indexOf(run), build.indexOf(finish))).toMatch(
        /`artifact` as `GATE_ARTIFACT` \(empty when null\)/,
      );
    },
  );

  it("the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route", () => {
    const pause = section(workflow("build"), /Decision Pause/);
    const step2 = pause.slice(pause.indexOf("\n2. "), pause.indexOf("\n3. "));
    const counts = step2.indexOf('"{BKIT}" decisions counts');
    const hold = step2.indexOf("`show` as `PAUSE_SHOW`");
    expect(counts).toBeGreaterThanOrEqual(0);
    expect(hold).toBeGreaterThan(counts);
    expect(step2.slice(counts, hold)).toContain("latest `decisions counts` (ordinary)");
    expect(step2).not.toContain("RERUN_FROM");
  });

  it("each ordinary pause replaces its display and route after its final successful check", () => {
    const pause = section(workflow("build"), /Decision Pause/);
    const step2 = pause.slice(pause.indexOf("\n2. "), pause.indexOf("\n3. "));
    const counts = step2.indexOf('"{BKIT}" decisions counts');
    const check = step2.indexOf('"{BKIT}" decisions check');
    const retry = step2.indexOf("retry both once");
    const hold = step2.indexOf("Hold the latest");
    expect(counts).toBeGreaterThanOrEqual(0);
    expect(check).toBeGreaterThan(counts);
    expect(retry).toBeGreaterThan(check);
    expect(hold).toBeGreaterThan(retry);
    expect(step2.slice(hold)).toContain(
      "`decisions counts` (ordinary) or `decisions check` (resume)",
    );
    expect(step2.slice(hold)).toMatch(
      /`show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null/,
    );
    const ask = pause.slice(pause.indexOf("\n4. Ask the owner"), pause.indexOf("\n5. "));
    expect(ask).toMatch(/word for word[^\n]*`PAUSE_SHOW`/);
    expect(ask).not.toMatch(/after repair|decisions counts/);
  });

  it("a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route", () => {
    const pause = section(workflow("build"), /Decision Pause/);
    const jump = pause.slice(
      pause.indexOf("Clear `PAUSE_LOOP` before following the printed route"),
      pause.indexOf("\n7. "),
    );
    const lines = jump.split("\n");
    const verify = lines.find((line) => /`rerunFrom` = `verify`/.test(line))!;
    const holistic = lines.find((line) => /`rerunFrom` = `holistic`/.test(line))!;
    expect(verify).toContain("Pending takeovers");
    expect(verify).toMatch(/`gateRerun` = true[^\n]*Step 8 sub-step 7/);
    expect(holistic).toContain("Pending takeovers");
    expect(holistic).toMatch(/`gateRerun` = true[^\n]*Step 10 sub-step 4/);
    expect(jump).toMatch(/\*\*Else\*\* → the printed step and sub-step/);
    const resume = bulletBlock(workflow("build"), "Resume");
    expect(resume).toContain("`--rerun` added");
    expect(resume).toMatch(/then its jump/);
  });

  it("a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing", () => {
    const resume = bulletBlock(workflow("build"), "Resume");
    const open = resume.slice(0, resume.indexOf("**Gate rerun:**"));
    expect(open).not.toContain("RERUN_FROM");
    expect(open.lastIndexOf("Decision Pause** step 3")).toBeGreaterThan(0);
    expect(open).toMatch(/`gateRerun` = true → the \*\*Gate rerun\*\* steps below/);
  });

  it("a repaired pause uses the successful check's route and word-for-word loop display", () => {
    const resume = bulletBlock(workflow("build"), "Resume");
    const repair = resume.slice(
      resume.indexOf("**If** `questions` = 0"),
      resume.indexOf("**If** `gateRerun` = true"),
    );
    const check = repair.indexOf("decisions check");
    expect(check).toBeGreaterThan(0);
    const failure = repair.indexOf("**Failure Path**");
    expect(failure).toBeGreaterThan(check);
    const route = repair.slice(failure);
    expect(route).toMatch(/On success → \*\*Decision Pause\*\* step 2's final hold, then step 3/);
    expect(route).not.toMatch(/decisions counts|workflows start|status resume|Gate rerun/);
    expect(repair.match(/^.*decisions counts.*$/gm)).toEqual([
      expect.stringContaining("**If** `counted` = false"),
      expect.stringContaining("Exit 6 of it or of `decisions counts`"),
    ]);
  });

  it("a valid counted resume refreshes its display and a readable legacy pause uses its own questions", () => {
    const resume = bulletBlock(workflow("build"), "Resume");
    const routes = resume.slice(
      resume.indexOf("**If** `gateRerun` = true"),
      resume.indexOf("**Gate rerun:**"),
    );
    expect(routes).toMatch(/`counted` = true[^\n]*`decisions check`[^\n]*final hold[^\n]*step 3/);
    expect(routes).toMatch(
      /\*\*Else\*\* → [^\n]*`PAUSE_SHOW`[^\n]*empty[^\n]*Decision Pause\*\* step 3/,
    );
    expect(routes).not.toContain("decisions counts");
  });

  it("Resume asks every other open pause at Decision Pause step 3", () => {
    const text = workflow("build");
    const resume = bulletBlock(text, "Resume");
    const route = resume.slice(resume.indexOf("**If** `gateRerun` = true"));
    expect(route).toContain("Decision Pause** step 3");
  });

  it("build leaves the red-gate re-run conditions to status resume", () => {
    const text = workflow("build");
    const resume = bulletBlock(text, "Resume");
    // `status resume` decides the re-run; the line restates none of its conditions.
    expect(resume).not.toMatch(/only undecided question/);
    expect(resume).not.toContain("OPEN_GATE");
  });

  it("bkit-build.md no longer mentions GATE_RERUN", () => {
    expect(workflow("build")).not.toContain("GATE_RERUN");
  });

  it("the Resume rule reads gateRerun and rerunFrom from status resume", () => {
    const line = bulletBlock(workflow("build"), "Resume");
    expect(line).toContain('"{BKIT}" status resume --workflow=build --file="{STATUS}"');
    expect(line).toContain("`gateRerun`");
    expect(line).toContain("`verificationRecovery`");
    // The Gate rerun steps ask the engine for the target and share the pause's jumps.
    expect(line).toContain("`decisions route` block with `--rerun` added");
    expect(line).not.toContain("RERUN_FROM");
  });
});

describe("pre-worktree commit", () => {
  it.each(["design", "plan", "build"])("%s passes the repo root explicitly", (name) => {
    const lines = commandLines(workflow(name), "ledgers commit").filter((l) =>
      l.includes("pre-worktree"),
    );
    expect(lines.length, name).toBe(1);
    expect(lines[0]).toContain('--root="{REPO_ROOT}"');
  });
});

describe("Failure Path", () => {
  it("every handover that pushes the record ends the final message with its localDev line", () => {
    const shows = /^(?=.*`localDev\.line`)(?=.*final message)/im;
    // The question stops of build and debug may take the Failure Path's route, checked here too.
    const showsOrDelegates = new RegExp(
      `${shows.source}|Route:? (?:as )?.*\\*\\*Failure Path\\*\\* step 5`,
      "im",
    );
    const sites: Array<[string, RegExp, RegExp]> = [
      ["design", /Failure Path/, shows],
      ["plan", /Failure Path/, shows],
      ["build", /Failure Path/, shows],
      ["build", /Decision Pause/, showsOrDelegates],
      ["debug", /Failure Path/, shows],
      ["debug", /Loop Question/, showsOrDelegates],
      ["ship", /Failure Path/, shows],
      ["ship", /Merge Question/, shows],
    ];
    const silent = sites.filter(([name, heading, accepted]) => {
      const lines = section(workflow(name), heading).split("\n");
      const push = lines.findIndex((l) =>
        /"\{BKIT\}" workflows handover --post\b.* --(?:push|flush)\b/.test(l),
      );
      expect(push, `${name} ${heading}: no pushing handover`).toBeGreaterThanOrEqual(0);
      return !accepted.test(lines.slice(push + 1).join("\n"));
    });
    expect(silent.map(([name, heading]) => `bkit-${name}.md ${heading.source}`)).toEqual([]);
  });

  it.each(PHASES)("%s records the failure through one `workflows fail` call", (name) => {
    const failure = section(workflow(name), /Failure Path/);
    const calls = commandLines(failure, "workflows fail");
    expect(calls, name).toHaveLength(1);
    expect(calls[0]).toContain(`--workflow=${name}`);
    expect(calls[0]).toMatch(new RegExp(`--error-file="[^"]*${name}-error\\.md"`));
    expect(failure).not.toContain("BKIT_ERROR");
    expect(failure).not.toContain("cat <<");
  });

  it("every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17", () => {
    for (const name of PHASES) {
      const failure = section(workflow(name), /Failure Path/);
      expect(failure, `${name}: missing exit 8 handoff`).toMatch(/\bexit 8\b/);
      expect(failure, `${name}: missing handoff manager`).toMatch(/handoff.*manager|manager/i);
      expect(failure, `${name}: missing handoff owner`).toMatch(/handoff.*owner|owner/i);
      expect(failure, `${name}: missing --escalate-declined`).toContain("--escalate-declined");
      expect(failure, `${name}: missing exit 17 loud stop`).toMatch(/\bexit 17\b/);
      expect(commandLines(failure, "workflows fail"), name).toHaveLength(1);
    }
    const shipFailure = section(workflow("ship"), /Failure Path/);
    const exit8At = shipFailure.search(/\bexit 8\b/);
    const exit17At = shipFailure.search(/\bexit 17\b/);
    const lockFailedAt = shipFailure.indexOf("Lock removal failed");
    expect(exit8At).toBeGreaterThanOrEqual(0);
    expect(exit17At).toBeGreaterThanOrEqual(0);
    expect(lockFailedAt).toBeGreaterThan(exit8At);
    expect(lockFailedAt).toBeGreaterThan(exit17At);
  });

  it("Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3", () => {
    for (const name of PHASES) {
      const failure = section(workflow(name), /Failure Path/);
      const lines = failure.split("\n");
      const replyIdx = lines.findIndex((line) => line.includes("After the owner replies"));
      expect(replyIdx, `${name}: missing After the owner replies line`).toBeGreaterThanOrEqual(0);
      const replyBlock = lines.slice(replyIdx, replyIdx + 3).join("\n");
      expect(replyBlock, `${name}: missing grantCommand`).toContain("grantCommand");
      expect(
        replyBlock,
        `${name}: owner reply allow branch must STOP after grantCommand`,
      ).toContain("**STOP**");
      expect(
        replyBlock,
        `${name}: owner reply allow branch must hand back to the manager after grantCommand`,
      ).toMatch(/\bmanager\b/i);
      expect(
        replyBlock,
        `${name}: owner reply stop branch must re-run with --escalate-declined`,
      ).toContain("--escalate-declined");
    }

    const workflowsCmd = COMMANDS.find((c) => c.noun === "workflows");
    const failExitCodes = workflowsCmd?.verbs.fail?.exitCodes;
    expect(failExitCodes?.[3], "workflows fail must declare EXIT_NO_STATUS (3)").toBeTruthy();

    const shipFailure = section(workflow("ship"), /Failure Path/);
    const exit3At = shipFailure.search(/\bexit 3\b/);
    const lockFailedAt = shipFailure.indexOf("Lock removal failed");
    expect(exit3At, "ship Failure Path must stop on exit 3").toBeGreaterThanOrEqual(0);
    expect(lockFailedAt).toBeGreaterThan(exit3At);
    const exit3Line = shipFailure.split("\n").find((line) => /\bexit 3\b/.test(line));
    expect(exit3Line, "ship exit 3 route must STOP").toContain("**STOP**");
  });

  it.each(["design", "plan", "build", "debug"])(
    "%s always keeps its record through one `workflows handover --push` in the run's worktree",
    (name) => {
      const failure = section(workflow(name), /Failure Path/);
      const calls = commandLines(failure, "workflows handover")
        .map((l) => l.trim())
        .filter((l) => l.includes("--push"));
      expect(calls, name).toEqual([
        `"{BKIT}" workflows handover --post --workflow=${name} --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"`,
      ]);
      expect(failure).toContain("**Skip if** `{WORKTREE_PATH}` is not set");
      expect(failure).not.toContain("branches push --mode=abort");
      expect(failure).not.toMatch(/HANDOVER_NEEDED` = true → step 4\. \*\*Else\*\* → step 6/);
    },
  );

  // Debug's Loop Question points at its Failure Path's route instead of repeating it.
  it.each([
    ["design", 1],
    ["plan", 1],
    ["build", 1],
    ["debug", 1],
    ["ship", 1],
  ] as const)(
    "%s follows the handover's printed `route` and `message`, never its exit code",
    (name, count) => {
      const text = workflow(name);
      const ROUTE =
        "add `message` to the final message when it is not empty → follow `route`: `stop`";
      const sites = text.split("\n").filter((l) => l.includes(ROUTE));
      expect(sites.length, name).toBe(count);
      // A handover that prints nothing (exit 80 past its own route, an engine error) has a route too.
      expect(sites[0], name).toContain("none printed → ");
      expect(text).not.toContain("`Record not pushed:");
      expect(text).not.toMatch(/handover exits non-zero/);
      expect(text).not.toMatch(/exit 9, 10 \*\*or\*\* 11/);
    },
  );

  it("bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    expect(loop).toContain(
      "Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.",
    );
    const failure = section(workflow("debug"), /Failure Path/);
    expect(failure).toContain(
      "**If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with",
    );
  });

  it("bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch", () => {
    const build = workflow("build");
    for (const part of [section(build, /Failure Path/), section(build, /Decision Pause/)]) {
      const calls = commandLines(part, "workflows handover")
        .map((l) => l.trim())
        .filter((l) => !l.includes("--no-comment"));
      const pushing = calls.filter((l) => l.includes("--push"));
      const local = calls.filter((l) => !l.includes("--push"));
      expect(pushing).toHaveLength(1);
      expect(local).toHaveLength(1);
      const at = part.indexOf(pushing[0]!);
      const before = part.slice(0, at);
      expect(before).toMatch(/`PUBLISH` = false[^\n]*NEVER pass `--push`/);
      expect(part.indexOf(local[0]!)).toBeLessThan(at);
    }
  });

  it("bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch", () => {
    const failure = section(workflow("build"), /Failure Path/);
    const calls = commandLines(failure, "workflows handover").map((l) => l.trim());
    const pushing = calls.filter((l) => l.includes("--push"));
    expect(pushing).toHaveLength(1);
    const before = failure.slice(0, failure.indexOf(pushing[0]!));
    const guard = before
      .trimEnd()
      .split("\n")
      .filter((l) => l.includes("**Else**"))
      .pop()!;
    expect(guard).toMatch(/^\s*- \*\*Else\*\* →/);
    expect(before).toMatch(
      /`PUBLISH` = false \*\*or\*\* `PUBLISH` is not held yet[^\n]*NEVER pass `--push`/,
    );
  });

  it.each(["design", "plan", "build", "debug"])(
    "%s removes only files the run created by mistake, never other agents' changes",
    (name) => {
      const failure = section(workflow(name), /Failure Path/);
      expect(failure).toContain(
        "on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes;",
      );
    },
  );

  it("ship flushes through `workflows handover --flush`", () => {
    const failure = section(workflow("ship"), /Failure Path/);
    expect(failure).toContain('"{BKIT}" workflows handover --post --workflow=ship');
    expect(failure).toContain("--flush");
    expect(failure).not.toContain("ledgers union");
  });

  it("build routes exit 5 (lock left in place) on, like exit 0", () => {
    const failure = section(workflow("build"), /Failure Path/);
    expect(failure).toContain("**If** exit 0 **or** 5 →");
  });
});

/** The build step table's numbers carried by more than one step, each list sorted. */
function sharedStepNumbers(): string[][] {
  const byNumber = new Map<number, string[]>();
  for (const row of WORKFLOW_STEPS.build.filter((s) => s.step !== undefined)) {
    const steps = byNumber.get(row.number) ?? [];
    steps.push(row.step!);
    byNumber.set(row.number, steps);
  }
  return [...byNumber.values()]
    .filter((steps) => steps.length > 1)
    .map((steps) => steps.sort())
    .sort((a, b) => a[0]!.localeCompare(b[0]!));
}

/** Finish lines in `text` posting a number or title the build step table's row does not carry. */
function commentNumberProblems(text: string): string[] {
  const rows = WORKFLOW_STEPS.build.filter((s) => s.step !== undefined);
  const byStep = new Map(rows.map((s) => [s.step!, s]));
  const byNumber = new Map<number, string[]>();
  for (const row of rows)
    byNumber.set(row.number, [...(byNumber.get(row.number) ?? []), row.step!]);
  return commandLines(text, "steps finish").flatMap((line) => {
    const step = /--step=([a-z0-9-]+)/.exec(line)?.[1];
    // The Decision Pause writes its own row under the paused step's number.
    if (step === undefined || step === "build-decision") return [];
    const row = byStep.get(step);
    if (row === undefined) return [`${step}: no row in the build step table`];
    if (!line.includes(`--number=${row.number}`))
      return [`${step}: posts a number other than ${row.number}`];
    // A number two steps share lets each post under its own title.
    if (byNumber.get(row.number)!.length > 1) return [];
    const title = row.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`--title="?${title}"?(?=\\s)`).test(line)
      ? []
      : [`${step}: posts a title other than "${row.title}"`];
  });
}

/** The `steps finish` lines in `text` running `step`. */
function stepFinishLines(text: string, step: string): string[] {
  return commandLines(text, "steps finish").filter((l) => l.includes(`--step=${step}`));
}

/** `lines` without the ones naming an agent. */
function withNoAgent(lines: string[]): string[] {
  return lines.filter((l) => !l.includes("--agent"));
}

/** A live doc naming a build step by number, and the build table row its sentence means. */
const LIVE_DOC_CLAIMS: ReadonlyArray<{ file: string; pattern: RegExp; step: string }> = [
  {
    file: "docs/deployments.md",
    pattern: /Gate sites \(2\):\*\* build Step (\d+)/,
    step: "build-close-workflow",
  },
  {
    file: "docs/deployments.md",
    pattern: /Open-PR pre-flight \(build Step (\d+)\)/,
    step: "build-close-workflow",
  },
  {
    file: ".bkit/cloud.md",
    pattern: /`bkit-build` Step (\d+) close-workflow/,
    step: "build-close-workflow",
  },
  {
    file: ".bkit/core/.bkit/cloud.md",
    pattern: /`bkit-build` Step (\d+) close-workflow/,
    step: "build-close-workflow",
  },
];

/** Each live-doc build-step number that disagrees with the number its table row carries. */
function staleStepRefs(
  claims: ReadonlyArray<{ file: string; pattern: RegExp; step: string }>,
): string[] {
  const numbers = new Map(
    WORKFLOW_STEPS.build.map((s): [string, number] => [s.step ?? "", s.number]),
  );
  return claims.flatMap(({ file, pattern, step }) => {
    const expected = numbers.get(step);
    const named = pattern.exec(fs.readFileSync(path.join(REPO_ROOT, file), "utf-8"))?.[1];
    if (expected === undefined) return [`${file}: the build table carries no ${step} row`];
    if (named === undefined) return [`${file}: no ${step} step number named`];
    return Number(named) === expected
      ? []
      : [`${file}: ${step} at Step ${named}, the table carries ${expected}`];
  });
}

describe("build", () => {
  const build = workflow("build");

  it("Step 13's diagnose agent reads the committed log, not the outbox copy", () => {
    const step13 = section(build, /Step 13 — Failure Diagnose/);
    const read = step13.split("\n").find((l) => l.trim().startsWith("Read:"));
    expect(read).toContain("`docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`");
    expect(read).not.toContain("{OUTBOX}");
  });

  it("writes the challenge attempt on every row, counted from the challenge's own rows", () => {
    const line = commandLines(build, "steps finish").find((l) =>
      l.includes("--step=build-challenge "),
    );
    expect(line).toContain("--attempt=next");
    expect(build).not.toContain("ATTEMPT_FLAG");
  });

  it("Step 11 merges the findings into the plan and routes on the merge", () => {
    const step11 = section(build, /Step 11 — Build Challenge/);
    const merge = commandLines(step11, "challenge merge");
    expect(merge).toHaveLength(1);
    for (const flag of [
      '--report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md"',
      '--report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md"',
      '--plan="docs/plans/{YYYYMM}/{FID}-plan.md"',
      '--log="docs/plans/{YYYYMM}/logs/{FID}"',
      "--round={CHALLENGE_ROUND}",
    ])
      expect(merge[0], flag).toContain(flag);
    for (const route of [
      "`MERGE_ROUTE` = `none` → Step 12",
      "`MERGE_ROUTE` = `pause`",
      "`MERGE_ROUTE` = `fix`",
      "exit 22",
    ])
      expect(step11, route).toContain(route);
    expect(step11).toContain(
      "`PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE`",
    );
    expect(step11).toContain("hold `route` as `MERGE_ROUTE`");
    expect(step11, "the merge route reads the held name, never the bare field").not.toMatch(
      /\*\*If\*\* `route` =/,
    );
    expect(step11).toContain(
      "**If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.",
    );
  });

  it("Step 11 records its round on the challenge row and reads it back from status.jsonl", () => {
    const step11 = section(build, /Step 11 — Build Challenge/);
    const finish = commandLines(step11, "steps finish");
    expect(finish).toHaveLength(1);
    expect(finish[0]).toContain("--field=round={CHALLENGE_ROUND}");
    expect(commandLines(step11, "status resume")).toHaveLength(1);
    expect(step11).toContain("`CHALLENGE_ROUND` = `challengeRound`");
    expect(build, "the round is never searched for in plan files").not.toMatch(
      /grep -l '[^']*Round:/,
    );
  });

  it("a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file", () => {
    const resumeLine = bulletBlock(build, "Resume");
    expect(resumeLine).toContain("Step 11 sub-steps 2 and 5");
    expect(resumeLine).toContain("`fixTasks` as `CHALLENGE_TASKS`");
    expect(resumeLine).toMatch(/^ {2}- \*\*Open decision:\*\* /m);
  });

  it("the decision row records its route, which `status resume` maps", () => {
    const pause = section(build, /Decision Pause/);
    const finish = commandLines(pause, "steps finish");
    expect(finish).toHaveLength(1);
    expect(finish[0]).toContain("--field=route={DECISION_ROUTE}");
    // The engine prints the route to record; the workflow holds it and records it once.
    expect(pause).toContain("Hold `record` as `DECISION_ROUTE`");
    expect(pause.indexOf("decisions route --file=")).toBeLessThan(pause.indexOf("--field=route="));
  });

  it("the last allowed challenge round never runs another", () => {
    const pause = section(build, /Decision Pause/);
    expect(pause).toContain("`challengeRound` as `CHALLENGE_ROUND`");
    expect(pause).toContain("`challengeDone` as `CHALLENGE_DONE`");
    expect(section(build, /Step 11 — Build Challenge/)).toContain(
      '"{BKIT}" counters max --point=build.challenge',
    );
    const step11 = section(build, /Step 11 — Build Challenge/);
    const first = step11.slice(step11.indexOf("\n1. "), step11.indexOf("\n2. "));
    expect(first).toContain("`CHALLENGE_DONE` = true → Step 12");
    expect(first).toContain("`challengeDone`");
    const resumeLine = bulletBlock(build, "Resume");
    expect(resumeLine).toContain("`challengeDone` as `CHALLENGE_DONE`");
  });

  it("challenge merge exit 23 gets the same one retry as exit 22", () => {
    const step11 = section(build, /Step 11 — Build Challenge/);
    expect(step11).toMatch(/exit 22 \*\*or\*\* 23/);
    expect(step11).toContain("`problems`");
  });

  it("an execute cap stop is a handover, never a FAIL attempt", () => {
    const step7 = stepBody(build, /Step 7 — Plan Execute/);
    expect(step7).toContain("Hold `handover` as `TASKS_HANDOVER`");
    expect(step7).toContain("`TASKS_HANDOVER` = true");
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-tasks.md"),
      "utf-8",
    );
    expect(prompt).toMatch(/^Verdict: PASS \| HANDOVER \| FAIL/m);
    expect(prompt).toMatch(/^ {3}- \*\*Rerun:\*\* /m);
    expect(prompt).toContain("`HANDOVER` =");
  });

  it("Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER", () => {
    const step7 = stepBody(build, /Step 7 — Plan Execute/);
    const sub9 = step7.slice(step7.indexOf("\n9. "));
    expect(sub9).toContain("tasks open");
    expect(sub9).toContain("Hold `handover` as `TASKS_HANDOVER`");
    expect(sub9).toMatch(
      /\*\*If\*\* `TASKS_RESUMED` is not held for `GROUP` \*\*and\*\* `TASKS_HANDOVER` = true →/,
    );
    expect(sub9).not.toContain("`TASKS_VERDICT` = HANDOVER");
  });

  it("build challenge runs the size gate first", () => {
    const step11 = section(build, /Step 11 — Build Challenge/);
    const gate = commandLines(step11, "challenge gate");
    expect(gate.map((l) => l.trim())).toEqual(['"{BKIT}" challenge gate --file="{STATUS}"']);
    expect(step11.indexOf("challenge gate")).toBeLessThan(
      step11.indexOf("Invoke `@bkit-build-challenge-1`"),
    );
    expect(step11).toContain("hold `size` as `CHALLENGE_SIZE`");
    const small = step11.split("\n").filter((l) => l.includes("`CHALLENGE_SIZE` = small"));
    expect(small.join("\n")).toContain("`@bkit-build-challenge-2` only");
    expect(small.join("\n")).toContain("--agent=bkit-build-challenge-1");
    expect(small.join("\n")).toContain("--report");
    expect(commandLines(step11, "steps finish")).toHaveLength(1);
    expect(commandLines(step11, "challenge merge")).toHaveLength(1);
  });

  it("build challenge holds the merge's trend and overflow locations for the Decision Pause", () => {
    const step11 = section(build, /Step 11 — Build Challenge/);
    const route = step11.split("\n").find((l) => l.includes("hold `route` as `MERGE_ROUTE`"));
    expect(route, "the exit 0 route line").toBeDefined();
    for (const [field, name] of [
      ["trend", "CHALLENGE_TREND"],
      ["inGoalCounts", "CHALLENGE_IN_GOAL_COUNTS"],
      ["overflowLocations", "CHALLENGE_OVERFLOW_LOCATIONS"],
    ] as const)
      expect(step11, `${field} held as ${name}`).toMatch(
        new RegExp(`\`${field}\`[^\\n]*\`${name}\``),
      );
    expect(step11).toContain("out-of-goal");
    // The resume path re-runs sub-steps 2 and 5, so it holds the same three values.
    const resume = bulletBlock(build, "Resume");
    for (const name of [
      "CHALLENGE_TASKS",
      "CHALLENGE_TREND",
      "CHALLENGE_IN_GOAL_COUNTS",
      "CHALLENGE_OVERFLOW_LOCATIONS",
    ])
      expect(resume, `resume path holds ${name}`).toContain(`\`${name}\``);
    expect(resume.indexOf("`CHALLENGE_TREND`")).toBeLessThan(resume.indexOf("`questions` = 0"));
  });

  it("the challenge Decision Pause asks about each task on a stuck or worse trend", () => {
    const pause = section(build, /Decision Pause/);
    const start = pause.indexOf("- **If** `PAUSE_QUESTION` = `CHALLENGE`");
    const end = pause.indexOf("- **If** `PAUSE_QUESTION` = `TESTS_LOOP`");
    expect(start, "the CHALLENGE items block").toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const items = pause.slice(start, end);
    expect(items, "overflow items come from the held locations").toContain(
      "`CHALLENGE_OVERFLOW_LOCATIONS`",
    );
    const trendRule =
      /`CHALLENGE_TREND`[^\n]*`stuck`[^\n]*`worse`|`CHALLENGE_TREND`[^\n]*`worse`[^\n]*`stuck`/.exec(
        items,
      );
    expect(trendRule, "a rule keyed on a stuck or worse CHALLENGE_TREND").not.toBeNull();
    const rule = items.slice(trendRule!.index);
    expect(rule).toContain("`CHALLENGE_TASKS`");
    expect(rule).toContain("`CHALLENGE_IN_GOAL_COUNTS`");
    expect(rule).toMatch(/one item per task/);
  });

  it("Branch Sync merges docs and finishes as its own step", () => {
    const step3 = section(build, /Step 3 — Branch Sync/);
    expect(step3).toContain('"{BKIT}" branches sync --merge-docs');
    expect(step3).not.toContain("tests plan-check");
    expect(step3).not.toContain("Invoke `@bkit-build-plan-convert`");
    const finish = commandLines(step3, "steps finish");
    expect(finish).toHaveLength(1);
    expect(finish[0]).toContain("--step=build-branch-sync");
    expect(finish[0]).toContain("--number=3");
    expect(finish[0]).toContain('--post --title="Branch Sync"');
    // Its gate names the docs merge alone; the plan check gates Plan Convert.
    expect(stepBody(build, /Gate 3 — Branch Sync/)).not.toContain("plan-check");
  });

  it("Plan Convert checks the plan, converts one with no task markers, and re-checks", () => {
    const step4 = section(build, /Step 4 — Plan Convert/);
    const checks = commandLines(step4, "tests plan-check");
    expect(checks.length).toBeGreaterThanOrEqual(1);
    for (const line of checks) expect(line).toContain('--plan="docs/plans/{YYYYMM}/{FID}-plan.md"');
    const convert = step4.indexOf("Invoke `@bkit-build-plan-convert`");
    expect(convert, "no convert dispatch").toBeGreaterThan(-1);
    expect(step4.indexOf('"{BKIT}" tests plan-check')).toBeLessThan(convert);
    // The converted plan goes back through the same check before the step finishes.
    expect(step4.slice(convert)).toMatch(/re-run sub-step 1/);
    expect(step4).toContain("`markers`");
  });

  it("Plan Convert leaves a valid plan with no newer comments alone", () => {
    const step4 = section(build, /Step 4 — Plan Convert/);
    const skip =
      "**If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.";
    expect(step4).toContain(skip);
    // That route skips the dispatch and writes the no-agent skip row (sub-step 4).
    expect(step4.indexOf(skip)).toBeLessThan(step4.indexOf("Invoke `@bkit-build-plan-convert`"));
    expect(commandLines(step4, "steps finish")).toHaveLength(2);
    expect(step4.indexOf("--attempt-of=build-plan-convert:next")).toBeGreaterThan(
      step4.indexOf("Invoke `@bkit-build-plan-convert`"),
    );
  });

  it("build's comment numbers match the step table", () => {
    // One number per step; only the pairs sharing a step heading share one.
    expect(sharedStepNumbers()).toEqual([
      ["build-close-workflow", "build-create-pr"],
      ["build-group-gate", "build-plan-verify"],
      ["build-group-start", "build-plan-tasks", "build-plan-tests"],
      ["build-holistic-gate", "build-plan-verify-holistic"],
      ["build-plan-gaps-remediate", "build-plan-gaps-remediate-holistic"],
      ["build-summary", "build-test-proof"],
    ]);
    // Each finish line posts the number and title of its own table row.
    expect(commentNumberProblems(build)).toEqual([]);
  });

  it("the convert step posts under Plan Convert's number and title", () => {
    const finish = commandLines(section(build, /Step 4 — Plan Convert/), "steps finish").filter(
      (l) => l.includes("--step=build-plan-convert"),
    );
    expect(finish).toHaveLength(2);
    for (const line of finish) {
      expect(line).toContain("--number=4");
      expect(line).toContain('--post --title="Plan Convert"');
    }
    expect(section(build, /Step 3 — Branch Sync/)).not.toContain("--step=build-plan-convert");
  });

  it("Plan Convert's finish carries the plan-check log as an optional artifact", () => {
    // A plan-less run routes to the convert before the check writes its log, so the log
    // can be absent when the finish runs; a required artifact would exit 7 there and the
    // Plan Convert comment would never post. Optional records it whenever it exists.
    const finish = commandLines(section(build, /Step 4 — Plan Convert/), "steps finish")
      .filter((l) => l.includes("--step=build-plan-convert"))
      .filter((l) => l.includes("--attempt-of="));
    expect(finish).toHaveLength(1);
    expect(finish[0]).toContain(
      "--optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md",
    );
    expect(finish[0]).not.toContain(
      "--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md",
    );
    // The plan itself stays a required artifact: the finish only runs once it exists.
    expect(finish[0]).toContain("--artifact=docs/plans/{YYYYMM}/{FID}-plan.md");
  });

  it("Plan Current posts a comment whether it runs or skips", () => {
    const finish = stepFinishLines(section(build, /Step 5 — Plan Current/), "build-plan-current");
    expect(finish).toHaveLength(2);
    for (const line of finish) expect(line).toContain("--number=5");
    for (const line of finish) expect(line).toContain('--post --title="Plan Current"');
  });

  it("Plan Current's skipped comment says no plan anchor", () => {
    const step5 = section(build, /Step 5 — Plan Current/);
    const skip = withNoAgent(stepFinishLines(step5, "build-plan-current"));
    expect(skip).toHaveLength(1);
    expect(skip[0]).not.toContain("--artifact");
    expect(skip[0]).toContain('--comment-field="Status=skipped (no plan anchor)"');
    // The skip finishes at once: after the anchor read, before any dispatch.
    const anchor = step5.indexOf('"{BKIT}" branches anchor-read');
    const field = step5.indexOf('--comment-field="Status=skipped (no plan anchor)"');
    expect(anchor).toBeGreaterThan(-1);
    expect(anchor).toBeLessThan(field);
    expect(field).toBeLessThan(step5.indexOf("Invoke `@bkit-build-plan-current`"));
  });

  it("issue comments newer than a valid plan send the build through convert once", () => {
    // `workflows input` counts the comments posted after the plan's last commit; convert
    // writes them into the plan before any code, so every later agent works from it.
    expect(section(build, /Step 2 — Worktree Setup/)).toContain(
      "Hold `newerThanPlan` as `NEWER_COMMENTS`.",
    );
    const step4 = section(build, /Step 4 — Plan Convert/);
    expect(step4).toContain(
      "**If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.",
    );
    expect(step4).toContain("**If** exit 0 **and** `CONVERTED` is held → sub-step 5.");
    expect(step4).toMatch(
      /`CONVERTED` is not held \*\*and\*\* \(exit 0 with `NEWER_COMMENTS` > 0,/,
    );
  });

  it("only convert reads the build-input file, and nothing reads a sub-plan", () => {
    // The input file holds the session prompt, the issue and the plan as it arrived — the
    // whole plan again. Every other agent works from the plan or its group's brief (#663);
    // the session prompt's run instructions reach the brief through --note-file.
    const readers = agentsReading(build, "`docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md`");
    expect(readers).toEqual(["bkit-build-plan-convert"]);
    expect(build).not.toMatch(/sub-plan|SUB_PLAN|SUB_COUNT|NEW_SUB_PLAN/i);
  });

  it("Step 7 takes the next group's brief and hands execute its path", () => {
    const step7 = stepBody(build, /Step 7 — Plan Execute/);
    const brief = commandLines(step7, "context brief");
    expect(brief).toHaveLength(2);
    expect(brief[0]).toContain("--next");
    for (const line of brief) {
      expect(line).toContain('--plan="docs/plans/{YYYYMM}/{FID}-plan.md"');
      expect(line).toContain('--note-file="{SESSION_DIR}/brief-note.md"');
    }
    expect(step7).toContain("drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist");
    expect(step7).toContain("`{BRIEF}`");
    expect(step7.indexOf("context brief")).toBeLessThan(
      step7.indexOf("Invoke `@bkit-build-plan-tasks`"),
    );
    const finish = commandLines(step7, "steps finish");
    expect(finish).toHaveLength(2);
    for (const line of finish) expect(line).toContain("--group={GROUP}");
  });

  it("Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute", () => {
    const step7 = stepBody(build, /Step 7 — Plan Execute/);
    const [, testsBrief] = commandLines(step7, "context brief");
    expect(testsBrief).toContain("--tests-only");
    expect(testsBrief).toContain("--group={GROUP}");
    expect(testsBrief).toContain('--file="{STATUS}"');
    const tests = step7.indexOf("Invoke `@bkit-build-plan-tests`");
    const red = step7.indexOf('"{BKIT}" tests red');
    const execute = step7.indexOf("Invoke `@bkit-build-plan-tasks`");
    expect(tests).toBeGreaterThan(0);
    expect(red).toBeGreaterThan(tests);
    expect(execute).toBeGreaterThan(red);
    const [testsFinish, executeFinish] = commandLines(step7, "steps finish");
    expect(testsFinish).toContain("--step=build-plan-tests");
    expect(testsFinish).toContain('--plan="docs/plans/{YYYYMM}/{FID}-plan.md"');
    expect(executeFinish).toContain("--step=build-plan-tasks");
    expect(step7).toContain("**If** exit 15");
    expect(step7).toContain("**If** exit 11");
    expect(commandLines(step7, "tests red")[0]).toContain(
      '--log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md"',
    );
    expect(step7).not.toContain("--task=");
  });

  it("a re-run gate that is still red reaches the Decision Pause through the round count", () => {
    const step8 = stepBody(build, /Step 8 — Plan Verify/);
    const step12 = section(build, /Step 12 — Run Tests/);
    // A re-run follows the same routes as any gate run: a used-up limit reaches the pause.
    for (const [name, text] of [
      ["Step 8", step8],
      ["Step 12", step12],
    ] as const) {
      expect(text, name).toMatch(/`LOOP_NEXT` = pause → \*\*Decision Pause\*\*/);
      expect(text.lastIndexOf("**Decision Pause**"), name).toBeGreaterThan(
        text.indexOf("loops next"),
      );
    }
  });

  it("Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation", () => {
    const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
    expect(step9).toContain(
      "Keep `LOOP` unless a `step` printed: then holistic for `build-plan-gaps-remediate-holistic`, else verify.",
    );
    expect(step9).not.toContain("Restore unheld `LOOP`");
  });

  it("a green re-run gate continues without asking", () => {
    const step8 = stepBody(build, /Step 8 — Plan Verify/);
    expect(step8).toContain("**If** `LOOP_NEXT` = continue → Step 7 without asking.");
    expect(section(build, /Step 12 — Run Tests/)).toContain(
      "**If** `LOOP_NEXT` = continue → Step 15.",
    );
  });

  it("Step 8 verifies a diff cut from the group's start commit", () => {
    const step8 = stepBody(build, /Step 8 — Plan Verify/);
    const diff = commandLines(step8, "context diff");
    expect(diff).toHaveLength(1);
    expect(diff[0]).toContain("--base={GROUP_BASE}");
    expect(step8).toMatch(/status route --step=build-group-start --group=\{GROUP\}/);
    expect(step8.indexOf("context diff")).toBeLessThan(
      step8.indexOf("Invoke `@bkit-build-plan-verify`"),
    );
    const green = commandLines(step8, "tests green");
    expect(green).toHaveLength(1);
    expect(green[0]).toContain("--group={GROUP}");
  });

  it("the Decision Pause checks a red gate against the base commit before counting", () => {
    const pause = section(build, /Decision Pause/);
    const base = commandLines(pause, "tests base");
    expect(base).toHaveLength(1);
    expect(base[0]).toContain("tests base --log=");
    const counts = commandLines(pause, "decisions counts");
    expect(counts).toHaveLength(1);
    expect(counts[0]).toContain("{COUNT_FLAGS}");
    expect(pause.indexOf("tests base --log=")).toBeLessThan(pause.indexOf("decisions counts"));
    expect(pause).toContain("GATE_LOG");
    expect(pause).toContain("--base-check");
    // The check runs only for a red-gate or TESTS_LOOP pause, and a failed check is a Failure Path.
    expect(pause).toMatch(
      /`GATE_VERDICT` = FAIL[^\n]*`TESTS_LOOP`|`TESTS_LOOP`[^\n]*`GATE_VERDICT` = FAIL/,
    );
    expect(pause).toMatch(/tests base[\s\S]{0,900}non-zero → \*\*Failure Path\*\*/);
    // The Decision Pause gate checklist names the base check.
    const gate = stepBody(build, /Gate — Decision Pause/);
    expect(gate).toMatch(/base/i);
  });

  it("a red holistic gate routes to the holistic fix round with a Holistic gate Context line", () => {
    const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    // Step 11 is reached only on the engine's `continue`, which a red holistic gate never gets.
    const toStep11 = step10.split("\n").filter((l) => l.includes("→ Step 11"));
    expect(toStep11.length).toBeGreaterThan(0);
    for (const l of toStep11) expect(l, l).toContain("`LOOP_NEXT` = continue");
    // A red gate goes to the fix round, however the verify came out.
    expect(step10).toContain("**If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.");
    const step9 = stepBody(workflow("build"), /Step 9 — Plan Gaps Remediate/);
    expect(step9).toContain(
      "With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic.",
    );
    expect(step9.indexOf("`Holistic gate`")).toBeGreaterThan(step9.indexOf("loops next"));
  });

  it("a holistic pause with a red gate asks the loop question and never routes continue", () => {
    const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    // A used-up limit or a no-progress round pauses with the loop the engine names.
    expect(step10).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
    expect(workflow("build")).toContain("`pauseLoop` as `PAUSE_LOOP`");
    const route = step10.slice(step10.lastIndexOf("loops next"));
    expect(route).toContain("`LOOP_NEXT` = pause");
    // Step 10 sets no route of its own; the pause's continue route is the engine's.
    expect(step10).not.toContain("`DECISION_ROUTE`");
    const pause = section(build, /Decision Pause/);
    expect(pause).toMatch(/--base-check="\{OUTBOX\}\/base-check\.json"` when the base check ran/);
    expect(pause).toMatch(/decisions route --file=[\s\S]*`DECISION_ROUTE`/);
  });

  it("the Decision Pause reads a red holistic gate's log for the base check", () => {
    const log = "{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log";
    const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    const gate = commandLines(step10, "tests run").filter((l) =>
      l.includes("--step=build-holistic-gate "),
    );
    expect(gate).toHaveLength(1);
    expect(gate[0]).toContain(`--log="${log}"`);
    const pause = section(build, /Decision Pause/);
    const gateLog = pause.split("\n").find((l) => l.includes("`GATE_LOG` ="));
    expect(gateLog, "no GATE_LOG line").toBeDefined();
    expect(gateLog).toContain(`\`${log}\` when \`PAUSE_STEP\` = 10`);
  });

  it("Step 10 reads no cleanBase and holds no HOLISTIC_BASE", () => {
    const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    expect(step10).not.toContain("cleanBase");
    expect(build).not.toContain("HOLISTIC_BASE");
    expect(
      commandLines(step10, "status route").filter(
        (l) => !/--require=|--step=build-plan-gaps-remediate-holistic/.test(l),
      ),
    ).toEqual([]);
  });

  it("a no-progress round after a red gate pauses with the loop question", () => {
    const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
    const route = step9.slice(step9.indexOf("5. Route the completed fix"));
    expect(route).toContain('loops next --file="{STATUS}" --workflow=build --loop={LOOP}');
    expect(route).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
    expect(route.indexOf("per § Loop output")).toBeLessThan(route.indexOf("**Decision Pause**"));
    expect(workflow("build")).toContain("`pauseLoop` as `PAUSE_LOOP`");
  });

  it("a failing gate or suite test is never a pause item", () => {
    const pause = section(build, /Decision Pause/);
    expect(pause).toMatch(/group.gate[^\n]*never an item/i);
    expect(pause).toMatch(/TESTS_LOOP[^\n]*(no items|never an item)/);
    const step4 = pause.slice(
      pause.indexOf("4. Ask the owner in this session"),
      pause.indexOf("5. Apply each decision"),
    );
    expect(step4).toMatch(/only (the )?(file's|decision file's) options/i);
  });

  it("group-mode verify logs no gap for a test the group gate runs", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-verify.md"),
      "utf-8",
    );
    const start = prompt.indexOf("6. **If** `Mode` = `Group`");
    const end = prompt.indexOf("7. **If** `Mode` = `Holistic`");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const groupStep = prompt.slice(start, end);
    expect(groupStep).toMatch(/not a gap/);
    expect(groupStep).toMatch(/group gate/i);
    expect(groupStep).toMatch(/Step 12|final run|holistic/i);
    // Holistic mode keeps logging each failing test as a gap.
    const holistic = prompt.slice(end, end + 1500);
    expect(holistic).not.toMatch(/not a gap/);
  });

  it("the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-tasks.md"),
      "utf-8",
    );
    expect(prompt).toMatch(/^DONE\s*[—–-]+\s*TASK\s+\{N\}/m);
    expect(prompt).not.toMatch(/\*\*Task \{?N\}?:\*\*|DONE — Task/);
    expect(prompt).toContain("build-brief-");
  });

  it("a Fix now edit is checked with plan-check before the loop goes on", () => {
    const pause = section(build, /Decision Pause/);
    const fix = pause.slice(pause.indexOf("**Fix now**"));
    expect(fix).toContain('"{BKIT}" tests plan-check');
    expect(fix).toContain("**TEST FIRST:**");
    expect(pause).toContain("**TEST EXCEPTION:**");
  });

  it("a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task", () => {
    const pause = section(build, /Decision Pause/);
    const fix = pause.slice(
      pause.indexOf("- **Fix now**:"),
      pause.indexOf("6. Write the decisions"),
    );
    const newGroup = fix
      .split("\n")
      .find((line) => line.includes("new group right after `{GROUP}`"));
    expect(newGroup, "new-group placement line").toBeDefined();
    expect(newGroup).toMatch(/tick[^\n]*gapped task[^\n]*`\[x\]`[^\n]*gaps carried by TASK \{N\}/i);
  });

  it("a Fix now challenge task is rewritten to the owner's direction in place", () => {
    const pause = section(build, /Decision Pause/);
    const fixNow = pause.slice(pause.indexOf("- **Fix now**:"));
    const start = fixNow.indexOf("**If** the item is a challenge task");
    expect(start).toBeGreaterThanOrEqual(0);
    const branch = fixNow.slice(start, fixNow.indexOf("**Else** → write a new task block"));
    expect(branch).toContain("**DONE WHEN:**");
    expect(branch).toContain("**TEST FIRST:**");
    expect(branch).toContain("`Derived Test Matrix`");
    expect(branch).toContain("meta line");
    expect(branch).toContain("**Fixable:** false");
  });

  it("a hard blocker answered Fix now with no direction is asked again", () => {
    const pause = section(build, /Decision Pause/);
    const from = pause.indexOf("Route — first match wins");
    const route = pause.slice(from, pause.indexOf("5. Apply each decision"));
    const missing = route.slice(route.indexOf("still lacks a decision"));
    expect(missing).toMatch(/hard blocker/);
    expect(missing).toContain("`Fix now`");
    expect(missing).toMatch(/no direction/);
    expect(missing).toContain("- **Wait:** ");
  });

  it("each Fix now item records its Fix task line before the decision row is finished", () => {
    const pause = section(build, /Decision Pause/);
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    expect(step5).toContain("--fix-task=Q{n}={N}");
    expect(step5).toMatch(/already lists the item with a `fixTask`/);
    expect(step5).toMatch(/reuse/i);
    expect(pause.indexOf("--fix-task")).toBeLessThan(
      pause.indexOf("--step=build-decision", pause.indexOf("6. Write the decisions")),
    );
  });

  it("Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now", () => {
    const pause = section(build, /Decision Pause/);
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    const apply = step5.indexOf('decisions apply {ANSWER_FLAGS} --file="');
    expect(apply).toBeGreaterThanOrEqual(0);
    const pre = step5.slice(step5.lastIndexOf("- Before `tests plan-check`", apply), apply);
    expect(pre).toContain("decisions answers");
    expect(pre).toContain("`Fix now`");
    expect(pre).toMatch(/already lists/);
    expect(pre).toMatch(/\*\*If\*\*/);
    expect(pre).toMatch(/\*\*Else\*\*/);
    expect(pre).toContain("--by=owner --answer=Q{n}={letter}");
    expect(pre).not.toMatch(/^\s*Otherwise:\s*$/m);
  });

  it("Decision Pause step 5 asks the owner about an item decisions answers flags", () => {
    const pause = section(build, /Decision Pause/);
    const step4 = pause.slice(
      pause.indexOf("4. Ask the owner in this session"),
      pause.indexOf("5. Apply each decision"),
    );
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    expect(step4).toContain("`flag`");
    const at = step5.indexOf("`flag`");
    expect(at).toBeGreaterThanOrEqual(0);
    const rule = step5.slice(Math.max(0, at - 400), at + 600);
    expect(rule).toMatch(/unanswered/);
    expect(rule).toContain("--by=owner");
    expect(rule).toMatch(/manager/);
  });

  it("Decision Pause step 7 quotes the handover show, never PAUSE_SHOW", () => {
    const pause = section(build, /Decision Pause/);
    const at = pause.indexOf("\n7. ");
    expect(at).toBeGreaterThanOrEqual(0);
    const step7 = String(pause.slice(at + 1).split(/\n\d+\. /)[0]);
    const context = String(step7.split("\n").find((l) => l.includes("Owner Stop:")));
    expect(context).toContain("Owner Stop:");
    expect(context).toContain("PAUSE_HANDOVER_SHOW");
    expect(context).not.toMatch(/PAUSE_SHOW/);
    expect(build).toMatch(/`handoverShow`[^\n]*`PAUSE_HANDOVER_SHOW`/);
  });

  it("Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check", () => {
    const pause = section(build, /Decision Pause/);
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    expect(step5).toContain("--fix-task=Q{n}={N}");
    expect(step5).toContain("tests plan-check");
    expect(step5.indexOf("--fix-task")).toBeLessThan(step5.lastIndexOf("tests plan-check"));
  });

  it("mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing", () => {
    const pause = section(build, /Decision Pause/);
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    const fixChecks = commandLines(step5, "tests plan-check");
    expect(fixChecks).toHaveLength(1);
    expect(fixChecks[0]).toContain("--no-packing");

    const step8 = stepBody(build, /Step 8 — Plan Verify/);
    const sub6 = step8.slice(step8.indexOf("6. Route:"), step8.indexOf("7. Test group files"));
    const step8Checks = commandLines(sub6, "tests plan-check");
    expect(step8Checks).toHaveLength(1);
    expect(step8Checks[0]).toContain("--no-packing");

    const step4Checks = commandLines(section(build, /Step 4 — Plan Convert/), "tests plan-check");
    expect(step4Checks.length).toBeGreaterThanOrEqual(2);
    for (const line of step4Checks) expect(line).not.toContain("--no-packing");

    const planChecks = commandLines(workflow("plan"), "tests plan-check");
    expect(planChecks.length).toBeGreaterThanOrEqual(3);
    for (const line of planChecks) expect(line).not.toContain("--no-packing");
  });

  it("the owner decisions contract names the task block as the Fix now carrier", () => {
    const bullet = build.split("\n").find((l) => l.startsWith("- **Owner decisions:**"));
    expect(bullet).toBeDefined();
    expect(bullet).toContain("task block");
    expect(bullet).toContain("`Fix now`");
    const gate = build.slice(build.indexOf("### 🔒 Gate — Decision Pause"));
    expect(gate.slice(0, gate.indexOf("---"))).toContain("--fix-task");
  });

  it("Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause", () => {
    const pause = section(build, /Decision Pause/);
    const step5 = pause.slice(
      pause.indexOf("5. Apply each decision"),
      pause.indexOf("6. Write the decisions"),
    );
    expect(step5).toMatch(/reopened `DECIDED` \/ `ASSUMED`/);
    expect(step5).toContain("`decisions answers`");
    expect(step5).toMatch(/no second `docs\/decisions\.jsonl` row/);
    expect(step5).toMatch(/no second title suffix/);
  });

  it("an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date", () => {
    const pause = section(build, /Decision Pause/);
    const accept = pause.slice(pause.indexOf("**Accept**"), pause.indexOf("**Fix now**"));
    expect(accept).toContain("`exception-refused`");
    expect(accept).toContain("`— {human's reason} (owner, {YYYY-MM-DD})`");
    expect(accept).toContain(
      "replaces the task's existing `TEST EXCEPTION` field; NEVER add a second",
    );
  });

  it("build writes one input file with every input in Step 2, before any plan check", () => {
    const step2 = section(build, /Step 2 — Worktree Setup/);
    const input = commandLines(step2, "workflows input").find((l) =>
      l.includes("--workflow=build"),
    );
    expect(input).toBeDefined();
    for (const flag of ["--prompt-file=", "--description-file=", "--comments-file=", "--plan="])
      expect(input, flag).toContain(flag);
    expect(section(build, /Step 4 — Plan Convert/)).not.toContain("workflows input");
  });

  describe("convert and plan-generate prompts", () => {
    const prompt = (name: string) =>
      fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
    const convert = prompt("bkit-build-plan-convert");

    it("convert copies an input's TEST EXCEPTION and never writes its own", () => {
      const step5 = convert.split("\n").find((l) => l.startsWith("5. "))!;
      const rule =
        "NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.";
      expect(step5).toContain(rule);
      expect(prompt("bkit-plan-generate")).toContain(rule);
    });

    it("convert names no plan format but the task-block one", () => {
      // Convert takes whatever input arrives and writes the current shape; naming an
      // older field form invites the agent to keep it.
      expect(convert).not.toMatch(
        /`Done when`|`Test first`|Test-order exception|converting from the issue/,
      );
    });

    it("convert reads the whole input file; the newer text wins where it and the plan disagree", () => {
      expect(convert).toContain(
        "**Same scope:** Every task traces to the input file or the existing plan. Add no work that they do not ask for, and drop no work that they do ask for.\n",
      );
    });
  });

  it("records the PR URL in artifacts, not a prUrl field", () => {
    expect(build).not.toContain("prUrl");
    const line = commandLines(build, "steps done").find((l) =>
      l.includes("--step=build-create-pr"),
    );
    expect(line).toContain("--artifact={PR_URL}");
  });
});

describe("live docs", () => {
  it("live docs name no build step the table does not carry", () => {
    expect(staleStepRefs(LIVE_DOC_CLAIMS)).toEqual([]);
  });
});

describe("resume", () => {
  it.each(PHASES)("%s: the Resume line calls `status resume`", (name) => {
    const line = workflow(name)
      .split("\n")
      .find((l) => l.startsWith("- **Resume:**"));
    expect(line, name).toContain(`"{BKIT}" status resume --workflow=${name} --file="{STATUS}"`);
  });

  it.each(PHASES)(
    "%s: the step table matches the step headings and their --step= calls",
    (name) => {
      const sections = stepSections(workflow(name));
      const table = WORKFLOW_STEPS[name];
      const steps = [...new Map(table.map((s) => [s.number, s.title])).entries()];
      expect(steps).toEqual(sections.map((s) => [s.number, s.title]));
      const bodies = new Map(sections.map((s) => [s.number, s.body]));
      for (const entry of table.filter((s) => s.step !== undefined)) {
        expect(String(bodies.get(entry.number)), `${name} Step ${entry.number}`).toMatch(
          new RegExp(`--step=${entry.step}(?=[\\s"]|$)`, "m"),
        );
      }
    },
  );
});

describe("plan convert skip row", () => {
  it("writes a build-plan-convert row on the no-conversion route", () => {
    const step4 = stepSections(workflow("build")).find((s) => s.number === 4)!;
    const skip = commandLines(step4.body, "steps finish").filter((l) =>
      l.includes("--step=build-plan-convert"),
    );
    expect(skip).toHaveLength(2);
    const skipRow = skip.find((l) => l.includes("--attempt=1"))!;
    expect(skipRow).toContain("--number=4");
    expect(skipRow).toContain("skipped");
    expect(skipRow).not.toContain("--attempt-of=");
    expect(skip.filter((l) => l.includes("--attempt-of=build-plan-convert:next"))).toHaveLength(1);
    // The pass route with nothing to convert reaches the skip row, not Step 5.
    expect(step4.body).toMatch(
      /exit 0 \*\*and\*\* `CONVERTED` is not held \*\*and\*\* `NEWER_COMMENTS` = 0 → sub-step 4/,
    );
    expect(step4.body).toMatch(/exit 0 \*\*and\*\* `CONVERTED` is held → sub-step 5/);
  });
});

describe("promoted parsers", () => {
  it("holds the workflows to the step table", () => {
    const own = fs.readFileSync(__filename, "utf-8");
    expect(own).not.toMatch(/^\s*function (stepSections|callWords)\(/m);
    for (const name of PHASES)
      expect(
        stepSections(workflow(name)).map((s) => s.number),
        name,
      ).toEqual([...new Set(WORKFLOW_STEPS[name].map((s) => s.number))]);
  });
});

describe("debug", () => {
  it("records the PR URL in artifacts, not a prUrl field", () => {
    const debug = workflow("debug");
    expect(debug).not.toContain("prUrl");
    expect(debug).toContain("`--step=debug-create-pr --artifact={PR_URL}");
  });
});

describe("verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6)", () => {
  it.each(PHASES)("%s: the Finish header line routes exit 5 or 6 to a re-ask", (name) => {
    const finish = workflow(name)
      .split("\n")
      .find((l) => l.startsWith("- **Finish:**"));
    expect(finish, name).toBeDefined();
    expect(finish).toContain("Exit 5 **or** 6 → invoke `reask.agent` again");
  });

  it.each(PHASES)("%s never reads a verdict outside `steps finish`", (name) => {
    expect(commandLines(workflow(name), "steps verdict"), name).toHaveLength(0);
  });
});

/**
 * Each fix-loop `status route` site of a workflow: the hold line under its
 * code fence, and the first agent Context line after it that names `Repeat tests`.
 */
const repeatRouteSites = (name: string): Array<{ name: string; hold: string; context: string }> => {
  const lines = workflow(name).split("\n");
  const isRepeatContext = (l: string) =>
    l.trimStart().startsWith("Context:") && l.includes("`Repeat tests`");
  return lines
    .map((l, i) => ({ l, i }))
    .filter(
      ({ l }) =>
        l.includes("status route") &&
        /--step=(build-plan-gaps-remediate(?:-holistic)?|build-failure-diagnose|debug-failure-diagnose)\b/.test(
          l,
        ),
    )
    .map(({ i }) => ({
      name,
      hold: lines[i + 2] ?? "",
      context: lines.slice(i + 1).find(isRepeatContext) ?? "",
    }));
};

describe("status route repeatTests", () => {
  it("status route is used at all four fix-loop repeatTests sites without --require=strategy", () => {
    const build = workflow("build");
    expect(
      commandLines(build, "status route").filter((l) => /--step=build-(plan-gaps|failure)/.test(l)),
    ).toEqual([]);
    // Build's three fix-loop sites read the round through `loops next`, with no strategy label.
    const loopReads = commandLines(build, "loops next").filter((l) =>
      /--loop=(\{LOOP\}|tests)/.test(l),
    );
    expect(loopReads.length).toBeGreaterThanOrEqual(3);
    for (const l of loopReads) expect(l).not.toContain("--require=strategy");
    const sites = ["build", "debug", "ship"].flatMap((name) =>
      commandLines(workflow(name), "status route")
        .filter((l) =>
          /--step=(build-plan-gaps-remediate(?:-holistic)?|build-failure-diagnose|debug-failure-diagnose)\b/.test(
            l,
          ),
        )
        .map((l) => {
          expect(l).not.toContain("--require=strategy");
          return /--step=([a-z0-9-]+)/.exec(l)?.[1];
        }),
    );
    expect(sites.sort()).toEqual(["debug-failure-diagnose"]);
  });

  it("every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context", () => {
    const sites = ["debug"].flatMap(repeatRouteSites);
    expect(sites).toHaveLength(1);
    for (const { name, hold, context } of sites) {
      expect(hold, name).toContain("Hold `repeatTests` as `REPEAT_TESTS`.");
      expect(context, name).toContain(
        "**If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`.",
      );
    }
    // Build holds the engine's `repeatLine` (`Repeat tests: a, b`) and passes it on to its agents.
    const build = workflow("build");
    expect(build).toContain("`repeatLine` as `REPEAT_LINE`");
    for (const heading of [/Step 9 — Plan Gaps Remediate/, /Step 13 — Failure Diagnose/]) {
      expect(stepBody(build, heading), String(heading)).toContain(
        "Include nonempty `{REPEAT_LINE}`",
      );
    }
  });

  it("gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests", () => {
    const prompt = (name: string) =>
      fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
    const gaps = prompt("bkit-build-plan-gaps-remediate");
    expect(gaps).toContain("`Repeat tests`");
    expect(gaps).toContain("BLOCKED —");
    const diagnose = prompt("bkit-debug-failure-diagnose");
    expect(diagnose).toContain("`Repeat tests`");
    expect(diagnose).toContain("BLOCKED —");
    expect(diagnose).toContain("[On a retry: the tests `Repeat tests` names");
  });
});

describe("auto", () => {
  const auto = workflow("auto");

  it("resolves phase, mode and the CI context with one `runs context` call", () => {
    const step1 = section(auto, /Step 1 — Start Workflow/);
    expect(step1).toContain('"{BKIT}" runs context --phase="{PHASE}" --arg="{ARG}"');
    expect(step1).toContain("`runId` as `RUN_ID`");
    expect(step1).not.toContain("gh run list");
    expect(step1).not.toContain("case ");
  });

  it("workflows impose no blanket runtime deadline on workflows or subagents", () => {
    for (const name of ALL) {
      expect(workflow(name), name).not.toMatch(/workflow or subagent run > \d+ seconds/);
    }
  });
});

describe("diff per reader", () => {
  // Every agent that reads the run's diff gets a fresh `tmp/bkit-diff-{FID}.md`,
  // written by `context diff` in the same sub-step, just before the agent.
  // Debug runs on dev, so its diff names the base the run started from.
  const BASE_FLAG: Record<string, string> = {
    build: "",
    debug: " {BASE_FLAG}",
    ship: " --base=origin/dev",
  };
  const READERS: Array<[string, RegExp, string, string[]]> = [
    ["build", /Failure Path/, "abort-handover", ["bkit-debug-abort-handover"]],
    ["build", /Step 10 — /, "build-plan-verify-holistic", ["bkit-build-plan-verify"]],
    [
      "build",
      /Step 11 — Build Challenge/,
      "build-challenge",
      ["bkit-build-challenge-1", "bkit-build-challenge-2"],
    ],
    ["debug", /Failure Path/, "abort-handover", ["bkit-debug-abort-handover"]],
    ["ship", /Failure Path/, "abort-handover", ["bkit-debug-abort-handover"]],
    ["ship", /Step 5 — /, "ship-deferred-sweep", ["bkit-ship-deferred-sweep"]],
  ];

  it.each(READERS)(
    "%s %s writes the diff right before its agents",
    (name, heading, step, agents) => {
      const text = section(workflow(name), heading);
      const [line, ...more] = commandLines(text, "context diff");
      expect(more, `${step}: one diff call`).toEqual([]);
      expect(line).toContain(
        `context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md"${BASE_FLAG[name]} --fid={FID} --step=${step}`,
      );
      for (const agent of agents) {
        const invoke = text.indexOf(`**Subagent:** Invoke \`@${agent}\``);
        expect(invoke, agent).toBeGreaterThan(text.indexOf(line!));
        const read = text
          .slice(invoke)
          .split("\n")
          .find((l) => l.trim().startsWith("Read:"));
        expect(read, agent).toContain("`tmp/bkit-diff-{FID}.md` (the run's diff");
      }
    },
  );

  it("build group verify cuts its own diff from the group's start, right before the agent", () => {
    const text = stepBody(workflow("build"), /Step 8 — /);
    const [line, ...more] = commandLines(text, "context diff");
    expect(more).toEqual([]);
    expect(line).toContain(
      '"{BKIT}" context diff --reset-log --base={GROUP_BASE} --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --step=build-plan-verify',
    );
    const invoke = text.indexOf("**Subagent:** Invoke `@bkit-build-plan-verify`");
    expect(invoke).toBeGreaterThan(text.indexOf(line!));
    const read = text
      .slice(invoke)
      .split("\n")
      .find((l) => l.trim().startsWith("Read:"));
    expect(read).toContain(
      "`docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`",
    );
  });

  it.each(["build", "debug", "ship"])("%s hands no agent a raw `git diff`", (name) => {
    const text = workflow(name);
    for (const read of text.split("\n").filter((l) => l.trim().startsWith("Read:")))
      expect(read).not.toMatch(/`git diff [^`]*\.\.\.HEAD`/);
  });
});

describe("ship", () => {
  const ship = workflow("ship");

  it("ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11", () => {
    expect(ship).not.toContain("Failure Diagnose");
    expect(ship).not.toContain("Failure Remediate");
    expect(ship).not.toContain("ship-failure");
    const numbers = ship
      .split("\n")
      .filter((l) => /^## \S+ Step \d+ — /.test(l))
      .map((l) => Number(/Step (\d+) —/.exec(l)![1]));
    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    expect(section(ship, /Step 11 — /)).toContain("Close Workflow");
  });

  it("post-merge check reads the capstone job alone, at the squash commit", () => {
    const close = section(ship, /Step 11 — Close Workflow/);
    expect(close).toContain(
      '"{BKIT}" runs gate --squash-of="{PR_NUMBER}" --repo="{OWNER_REPO}" --capstone-only --record="{STATUS}" --wait',
    );
  });

  it("the post-merge gate does its own wait: one command, no separate probe or wait", () => {
    const close = section(ship, /Step 11 — Close Workflow/);
    expect(close.match(/"\{BKIT\}" runs gate /g)).toHaveLength(1);
    expect(close).not.toContain("runs wait");
    expect(close).not.toContain("prs probe");
  });

  it("the close removes the worktree and deletes the branch through the command, then leaves it", () => {
    const close = section(ship, /Step 11 — Close Workflow/);
    expect(close).toContain('--branch="{SHIP_BRANCH}"');
    expect(close).toContain('cd "{REPO_ROOT}"; exit $rc');
    expect(ship).not.toContain('"{BKIT}" worktrees remove');
    expect(ship).not.toContain("git worktree remove");
    expect(ship).not.toContain("git branch -D");
    expect(ship).not.toContain("push origin --delete");
  });

  it("brings local dev level through the close, never a checkout", () => {
    const close = section(ship, /Step 11 — Close Workflow/);
    expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
    expect(ship).not.toContain("branches sync-dev");
    expect(ship).not.toMatch(/git (?:checkout|switch) dev\b/);
  });

  it("skill prune warns and carries on rather than stopping the ship", () => {
    const prune = section(ship, /Step 7 — Prune Skills/);
    expect(prune).toContain(
      "**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.",
    );
  });

  it("re-validates through `runs revalidate` and merges through `prs merge --match-head`", () => {
    expect(section(ship, /Step 9 — Re-validate/)).toContain(
      '"{BKIT}" runs revalidate --pr="{PR_NUMBER}"',
    );
    const merge = section(ship, /Step 10 — Merge Gate/);
    expect(merge).toContain('--snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"');
    expect(merge).toContain('"{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}"');
    expect(merge).toContain("--expect-merged");
    expect(ship).not.toContain("gh pr merge");
  });

  it("closes through `workflows close --flush`", () => {
    const close = section(ship, /Step 11 — Close Workflow/);
    expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
    expect(close).toContain('--flush --token="{LOCK_TOKEN}"');
    expect(close).not.toContain("gh pr create");
  });
});

describe("plan caps", () => {
  // A number written next to tasks, tests, test files or TEST FIRST: the caps are
  // `bkit.workflows.plan.tasks` settings, so prose names the held value instead.
  const LITERAL_CAP =
    /(?<!Step )\b\d+(?:-\d+)?\s+(?:tasks\b|test files\b|tests\b|`TEST FIRST`|\*\*TEST FIRST\*\*)/;
  const PROMPTS = path.join(REPO_ROOT, ".bkit", "core", "prompts");

  it("no prompt or workflow states a literal group cap", () => {
    const files = [
      ...ALL.map((n) => [`bkit-${n}.md`, workflow(n)] as const),
      ...fs
        .readdirSync(PROMPTS)
        .filter((f) => f.endsWith(".md"))
        .map((f) => [f, fs.readFileSync(path.join(PROMPTS, f), "utf-8")] as const),
    ];
    const hits = files.flatMap(([name, text]) =>
      text
        .split("\n")
        .map((l, i) => [i + 1, l.match(LITERAL_CAP)?.[0]] as const)
        .filter(([, m]) => m !== undefined)
        .map(([n, m]) => `${name}:${n} ${m}`),
    );
    expect(hits).toEqual([]);
    expect("groups of <= 3 tasks and 1-10 `TEST FIRST` across <= 3 test files").toMatch(
      LITERAL_CAP,
    );
  });

  it("plan and build hold the caps `repo info` prints", () => {
    for (const name of ["plan", "build"]) {
      const step1 = section(workflow(name), /Step 1 — Start Workflow/);
      for (const key of [
        "maxPerGroup",
        "maxTestsPerGroup",
        "maxTestsPerTask",
        "maxTestFilesPerTask",
      ])
        expect(step1).toContain(`\`tasks.${key}\``);
    }
  });
});

describe("plan", () => {
  const plan = workflow("plan");
  const LOG = "docs/plans/{YYYYMM}/logs/{FID}";

  it("plan runs one review round", () => {
    const step5 = section(plan, /Step 5 — Review Plan/);
    const finish5 = commandLines(step5, "steps finish");
    expect(finish5).toHaveLength(1);
    const agents = finish5[0]!.match(/--agent=\S+/g);
    const artifacts = finish5[0]!.match(/--artifact=\S+/g);
    expect(agents).toEqual([
      "--agent=bkit-plan-review-1",
      "--agent=bkit-plan-review-2",
      "--agent=bkit-plan-scope-check",
    ]);
    expect(artifacts).toEqual([
      `--artifact=${LOG}/plan-review-1.md`,
      `--artifact=${LOG}/plan-review-2.md`,
      `--artifact=${LOG}/plan-scope-check.md`,
    ]);
    expect(finish5[0]).toContain("--step=plan-review ");

    const step6 = section(plan, /Step 6 — Apply Review/);
    expect(step6).toContain(`Create: \`${LOG}/plan-v2-reviewed.md\``);
    for (const report of ["plan-review-1.md", "plan-review-2.md", "plan-scope-check.md"])
      expect(step6, report).toContain(`${LOG}/${report}`);

    const finishes = commandLines(plan, "steps finish");
    const oldScopeStep = new RegExp(`--step=plan-scope-${"check"}(?=[\\s"]|$)`);
    expect(finishes.filter((l) => oldScopeStep.test(l))).toEqual([]);
    expect(finishes.filter((l) => l.includes(`--step=plan-apply-${"scope"}`))).toEqual([]);
    expect(plan).not.toContain(`plan-v3-${"checked"}`);

    const numbers = [...plan.matchAll(/--number=(\d+)/g)].map((m) => Number(m[1]));
    expect([...new Set(numbers)].sort((a, b) => a - b)).toEqual([2, 3, 4, 5, 6, 7, 8]);
    expect(Math.max(...numbers)).toBe(8);
  });

  it("bkit-plan runs plan-check after every plan-writing step", () => {
    const writers = plan
      .split(/\n(?=## )/)
      .filter((s) => /Invoke `@bkit-plan-(generate|update)`/.test(s));
    expect(writers.length).toBe(4);
    for (const step of writers) {
      const heading = step.split("\n")[0];
      const lines = step.split("\n");
      const invoke = lines.findIndex((l) => /Invoke `@bkit-plan-(generate|update)`/.test(l));
      // The close step edits the canonical plan in place (Update); the run's steps write a new version (Create).
      const written = /(?:Create|Update): `([^`]+)`/.exec(lines.slice(invoke).join("\n"))?.[1];
      const check =
        invoke +
        1 +
        lines.slice(invoke + 1).findIndex((l) => l.includes('"{BKIT}" tests plan-check'));
      expect(check, heading).toBeGreaterThan(invoke);
      expect(lines[check], heading).toContain(`--plan=${written}`);
      expect(lines[check], heading).toContain("--existence=refuse");
    }
    // After close the run has landed: a failed check is reported to the owner, never routed to the Failure Path.
    const isClose = (s: string) => /Close Workflow/.test(s.split("\n")[0]!);
    const closeSteps = writers.filter(isClose);
    expect(closeSteps).toHaveLength(1);
    expect(closeSteps[0]).toMatch(/second exit 1 → tell the user/);
    expect(closeSteps[0]).toContain("- **No commit:** ");
    for (const step of writers.filter((s) => !isClose(s)))
      expect(step, step.split("\n")[0]).toMatch(/second exit 1 → \*\*Failure Path\*\*/);
    expect(section(plan, /Step 4 — Fetch Context/)).not.toContain("tests plan-check");
    expect(plan).not.toContain("--children");
    expect(plan).not.toContain("--brief");
  });

  it("Fetch Context passes related-issues.md as a derived artifact", () => {
    const finish4 = commandLines(section(plan, /Step 4 — Fetch Context/), "steps finish");
    expect(finish4).toHaveLength(1);
    expect(finish4[0]).toContain(`--derived-artifact=${LOG}/plan-related-issues.md`);
    expect(finish4[0]).not.toContain(`--optional-artifact=${LOG}/plan-related-issues.md`);
    expect(finish4[0]).not.toContain(`--artifact=${LOG}/plan-related-issues.md`);
  });

  it("carries draft formatting findings through review and update, with a strict final check", () => {
    const generate = section(plan, /Step 3 — Generate Plan/);
    const review = section(plan, /Step 5 — Review Plan/);
    const update = section(plan, /Step 6 — Apply Review/);
    const close = section(plan, /Step 8 — Close Workflow/);
    const formatRoute = generate.split("\n").find((line) => line.includes("every `kind`"));
    expect(formatRoute).toContain("**If** exit 1");
    expect(formatRoute).toContain("`problems` is nonempty");
    expect(formatRoute).toContain("every `kind` is `format|stray`");
    expect(formatRoute).toContain("`existence` is empty");
    expect(formatRoute).toContain("→ sub-step 3");
    expect(generate.indexOf(formatRoute!)).toBeLessThan(generate.indexOf("second exit 1"));
    expect(review).toContain("`REVIEW_CHECK` = `plan-generate-check.md`");
    expect(review).toContain("`REVIEW_CHECK` = `plan-update-check.md`");
    const scopeCall = review.split("Invoke `@bkit-plan-scope-check`")[1];
    expect(scopeCall).toContain("/{REVIEW_CHECK}`");
    const scopePrompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-plan-scope-check.md"),
      "utf8",
    );
    const updatePrompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-plan-update.md"),
      "utf8",
    );
    expect(scopePrompt).toContain("`CRITICAL` plan-edit finding");
    expect(updatePrompt).toContain(
      "Apply the supplied plan-check findings with the review critiques",
    );
    expect(update).toContain(
      "plan-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md`",
    );
    expect(updatePrompt).toContain(
      "Preserve every task, requirement, dependency, acceptance criterion and planned test",
    );
    for (const step of [update, close]) {
      expect(step).toContain("--existence=refuse");
      expect(step).toContain("second exit 1");
      expect(step).not.toContain("every `kind`");
    }
    expect(update).toContain("**If** exit 0 → sub-step 6.");
    expect(close).toContain("**If** exit 0 → the next bullet.");
  });
});

describe("design and plan close", () => {
  it("uses phase-owned related issue paths for every tracker", () => {
    const log = "docs/plans/{YYYYMM}/logs/{FID}";
    const phases = [
      { phase: "design", file: "related-issues.md", readers: 1 },
      { phase: "plan", file: "plan-related-issues.md", readers: 3 },
    ];
    for (const tracker of ["github", "linear", "jira"] as const) {
      for (const { phase, file, readers } of phases) {
        const expected = `${log}/${file}`;
        const text = substituteWorkflow(workflow(phase), tracker).output;
        const calls = commandLines(text, "issues related");
        expect(calls, `${phase}/${tracker}`).toHaveLength(1);
        expect(calls[0], `${phase}/${tracker}`).toContain(`--out="${expected}"`);
        const unavailable = text.split("\n").filter((line) => line.includes("Search unavailable."));
        expect(unavailable, `${phase}/${tracker}`).toHaveLength(1);
        expect(unavailable[0], `${phase}/${tracker}`).toContain(expected);
        const reads = text.split("\n").filter((line) => /^\s*Read:.*related-issues\.md/.test(line));
        expect(reads, `${phase}/${tracker}`).toHaveLength(readers);
        for (const line of reads) expect(line, `${phase}/${tracker}`).toContain(expected);
      }
    }
    for (const { phase, file, readers } of phases) {
      const text = substituteWorkflow(workflow(phase), "none").output;
      expect(commandLines(text, "issues related"), phase).toEqual([]);
      const reads = text.split("\n").filter((line) => /^\s*Read:.*related-issues\.md/.test(line));
      expect(reads, phase).toHaveLength(readers);
      for (const line of reads) expect(line, phase).toContain(`${log}/${file}`);
    }
    for (const tracker of ["github", "linear", "jira", "none"] as const) {
      const text = substituteWorkflow(workflow("plan"), tracker).output;
      expect(text, tracker).not.toContain(`${log}/related-issues.md`);
      const finishes = commandLines(text, "steps finish").filter((line) =>
        line.includes("--step=plan-fetch-context"),
      );
      expect(finishes).toHaveLength(1);
      expect(finishes[0]).toContain(`--derived-artifact=${log}/plan-related-issues.md`);
    }
  });

  it("replaces each phase fallback with one complete fenced result", () => {
    for (const tracker of ["github", "linear", "jira"] as const) {
      for (const [phase, file, heading] of [
        ["design", "related-issues.md", /Step 4 — Brainstorm/],
        ["plan", "plan-related-issues.md", /Step 4 — Fetch Context/],
      ] as const) {
        const text = substituteWorkflow(workflow(phase), tracker).output;
        const body = section(text, heading);
        const fallback = body.split("\n").filter((line) => line.includes("**If** exit 80"));
        expect(fallback, `${phase}/${tracker}`).toHaveLength(1);
        expect(fallback[0], `${phase}/${tracker}`).toMatch(/replace|overwrite/i);
        expect(fallback[0], `${phase}/${tracker}`).toMatch(/complete|whole|all|once/i);
        expect(fallback[0], `${phase}/${tracker}`).toMatch(/fenc/i);
        expect(fallback[0], `${phase}/${tracker}`).toMatch(/shared|context|Untrusted Content/i);
        expect(fallback[0], `${phase}/${tracker}`).not.toMatch(/→ append/);
        expect(fallback[0], `${phase}/${tracker}`).toContain(file);
      }
    }
  });

  it.each(["design", "plan"])("%s lands on dev through `branches land`", (name) => {
    const close = section(workflow(name), /Close Workflow/);
    expect(close).toContain(`"{BKIT}" workflows promote --workflow=${name}`);
    expect(close).toContain(`"{BKIT}" branches land --workflow=${name}`);
    expect(close).toContain(`"{BKIT}" workflows links --workflow=${name}`);
    expect(close).not.toContain("git merge --squash");
    expect(close).not.toContain("git ls-tree");
    expect(close).not.toContain('git branch -D "feat/{FID}"');
    expect(close).not.toContain('git push origin --delete "feat/{FID}"');
  });

  it.each(["design", "plan", "debug"])(
    "%s reads its related issues through one `issues related` call",
    (name) => {
      const text = workflow(name);
      const calls = commandLines(text, "issues related");
      expect(calls, name).toHaveLength(1);
      expect(calls[0]).toContain('--hits-file="{OUTBOX}/related-hits.json"');
      expect(calls[0]).toContain("--out=");
    },
  );

  it.each(["design", "plan"])("%s close names the file that holds the open questions", (name) => {
    const lines = section(workflow(name), /Close Workflow/).split("\n");
    const file = `\`## Open Questions\` in \`docs/plans/{YYYYMM}/logs/{FID}/${name}-summary.md\``;
    const offer = lines.filter((l) => l.includes("open questions one by one"));
    expect(offer, name).toHaveLength(2);
    for (const l of offer) expect(l, name).toContain(file);
  });

  it("shows the landing's localDev line after FINAL_RETURN", () => {
    for (const name of ["design", "plan"]) {
      const close = section(workflow(name), /Close Workflow/);
      const landing = close.slice(close.indexOf(`"{BKIT}" branches land --workflow=${name}`));
      expect(landing, `bkit-${name}.md holds the landing's line`).toMatch(
        /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
      );
      const final = close.split("\n").find((l) => l.includes("Final return:"));
      expect(final, `bkit-${name}.md final return`).toMatch(
        /display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/,
      );
    }
  });
});

describe("PR fallback", () => {
  it.each(ALL)("%s: every create_pull_request step passes the printed bodyFile", (name) => {
    const lines = workflow(name)
      .split("\n")
      .filter((l) => l.includes("`create_pull_request`"))
      .filter((l) => l.includes("printed"));
    for (const l of lines) {
      expect(l, name).toContain("the content of the printed `bodyFile` as `body`");
      expect(l, name).not.toMatch(/printed `title`(?: \/|,) `body`/);
    }
  });
});

describe("highest-version lookups", () => {
  it.each(["design", "plan"])("%s never lists versions with an `ls` glob", (name) => {
    expect(workflow(name)).not.toMatch(/\$\(ls /);
  });
});

describe("summary step", () => {
  it.each(PHASES)("%s writes its summary with `workflows summary`, no summary subagent", (name) => {
    const text = workflow(name);
    expect(text).not.toMatch(/@bkit-(plan|design|build|debug|ship)-summary/);
    const runs = commandLines(text, "workflows summary");
    expect(runs, name).toHaveLength({ design: 1, plan: 1, build: 1, debug: 1, ship: 2 }[name]);
    expect(runs[0]).toContain(`--workflow=${name}`);
    const finish = commandLines(text, "steps finish").filter((l) =>
      l.includes(`--step=${name}-summary`),
    );
    expect(finish, name).toHaveLength(1);
    expect(finish[0]).toContain("--verdict={SUMMARY_VERDICT}");
    expect(finish[0]).toContain("--failures={SUMMARY_FAILURES}");
    expect(finish[0]).not.toContain("--agent=");
  });
});

describe("locks", () => {
  it.each(PHASES)("%s's Locks header no longer waits on the lock file's age", (name) => {
    const locks = workflow(name)
      .split("\n")
      .find((l) => l.startsWith("- **Locks:**"));
    expect(locks, name).toBeDefined();
    expect(locks).not.toMatch(/30 minutes old|>=30min old|lock file is at least/);
  });
});

const FINAL_RETURN_CLOSES = { design: 1, plan: 1, build: 2, debug: 1, ship: 1 } as const;

describe("final return at the close", () => {
  it.each(PHASES)(
    "%s builds its final message in `workflows close` and displays it verbatim",
    (name) => {
      const text = workflow(name);
      const lines = text.split("\n");
      const close = commandLines(text, "workflows close").filter((l) =>
        l.includes("--final-return"),
      );
      // Build closes two ways: the publish close and the held close.
      expect(close, name).toHaveLength(FINAL_RETURN_CLOSES[name]);
      for (const line of close) expect(line).toContain('--session-dir="{SESSION_DIR}"');
      // Setup tips are appended by the engine, never collected by the workflow.
      expect(commandLines(text, "tips"), name).toEqual([]);
      expect(text).not.toContain("{BKIT_TIPS}");
      const finalIdx = lines.findIndex((l) => /^\d+\. Final return:/.test(l));
      expect(finalIdx, name).toBeGreaterThanOrEqual(0);
      expect(lines[finalIdx]).toContain("display `{FINAL_RETURN}` verbatim");
    },
  );

  it.each(PHASES.filter((p) => p !== "ship"))("%s passes its summary file", (name) => {
    const close = commandLines(workflow(name), "workflows close").filter((l) =>
      l.includes("--final-return"),
    );
    expect(close[0]).toContain("--summary-file=");
  });

  // Ship's summary may be absent (PR merged on entry): the engine supplies the missing line.
  it("ship passes its summary path plus the missing-summary line", () => {
    const close = commandLines(workflow("ship"), "workflows close").filter((l) =>
      l.includes("--final-return"),
    );
    expect(close[0]).toContain(
      '--summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing=',
    );
  });
});

// ---------------------------------------------------------------------------
// Issue-less runs: a missing issue warns and the run continues; no issue-tied
// tracker call runs without an issue.
// ---------------------------------------------------------------------------

const SKIP_NO_ISSUE = "**Skip if** `ISSUE_ID` empty";
/** A guard line: `Skip if ISSUE_ID empty`, or an `If ISSUE_ID empty` branch whose Else holds the call. */
const isIssueGuard = (l: string) =>
  l.includes(SKIP_NO_ISSUE) || l.includes("**If** `ISSUE_ID` empty →");
const FINAL_FIRST_LINE =
  "Line 1 of the final message = the no-issue warning, when one was emitted.";

interface TrackerBlock {
  kind: string;
  start: number;
  end: number;
}

/** Every tracker block (nested and inline ones too) as a line range, markers included. */
function trackerBlocks(lines: string[]): TrackerBlock[] {
  const stack: { kind: string; start: number }[] = [];
  const out: TrackerBlock[] = [];
  lines.forEach((line, i) => {
    for (const m of line.matchAll(
      /<!-- bkit:tracker (github|linear|jira|true|false) (start|end) -->/g,
    )) {
      if (m[2] === "start") stack.push({ kind: m[1]!, start: i });
      else {
        const open = stack.pop();
        if (open) out.push({ ...open, end: i });
      }
    }
  });
  return out;
}

/** The smallest block that holds line `i`. */
const innermostBlock = (blocks: TrackerBlock[], i: number) =>
  blocks
    .filter((b) => b.start <= i && i <= b.end)
    .sort((a, b) => a.end - a.start - (b.end - b.start))[0];

/** A line tied to the run's issue: a tracker call naming it, a board call, or an issue write. */
const ISSUE_TIED = [
  /mcp__\w+__\w+\(.*(?:issue_number: \{ISSUE_ID\}|(?:issueId|issueIdOrKey|id): "\{ISSUE_ID\}")/,
  /mcp__github__projects_write\(\{BOARD\}/,
  /"\{BKIT\}" issues (?:labels|comment)\b/,
  /"\{BKIT\}" issues text --description-file="\{OUTBOX\}\/issue-description\.md"/,
  /"\{BKIT\}" plans comment\b/,
  /\*\*Tracker\*\* status change/,
];

/** The body of a workflow: everything from the Failure Path on (the header only defines the tracker). */
const bodyStart = (lines: string[]) => lines.findIndex((l) => l.startsWith("## 🤖 Failure Path"));

/** One numbered item: its first line to the line before the next top-level number. */
function itemRange(lines: string[], at: number): [number, number] {
  const next = lines.findIndex((l, i) => i > at && /^\d+\. /.test(l));
  return [at, next === -1 ? lines.length : next];
}

/**
 * Issue-tied call lines from `from` on that no `Skip if ISSUE_ID empty` line guards. The line sits
 * in a tracker block: the guard is in that block. A `false` block renders only with no tracker
 * wired, so it holds no issue-tied call. The line sits in no block (a call that also runs under
 * `none`): the guard is in its numbered item.
 */
function unguardedIssueCalls(lines: string[], from: number): string[] {
  const blocks = trackerBlocks(lines);
  return lines.flatMap((line, i) => {
    if (i < from || !ISSUE_TIED.some((re) => re.test(line))) return [];
    const block = innermostBlock(blocks, i);
    if (block?.kind === "false") return [];
    const guardFrom =
      block?.start ??
      lines
        .map((l, n) => (n <= i && /^\d+\. /.test(l) ? n : -1))
        .reduce((a, b) => Math.max(a, b), -1);
    const guarded = guardFrom >= 0 && lines.slice(guardFrom, i + 1).some(isIssueGuard);
    return guarded ? [] : [`${i + 1}: ${line.trim().slice(0, 100)}`];
  });
}

/** Line indexes of the `issues labels --board=` fences. */
const boardFences = (lines: string[]): number[] =>
  lines.flatMap((l, i) =>
    l.includes('"{BKIT}" issues labels') && l.includes("--board=") ? [i] : [],
  );

/** Line indexes that post a Failure Path `comment`. */
const commentPosts = (lines: string[]): number[] =>
  lines.flatMap((l, i) => (/[Pp]ost `comment`/.test(l) ? [i] : []));

/**
 * A Failure Path comment post is guarded on its own line, by a Skip line in its tracker block, or
 * is the `tracker.done` = false fallback: with no issue the engine prints `skipped`, never `done`.
 */
function guardedPost(lines: string[], blocks: TrackerBlock[], i: number): boolean {
  const block = innermostBlock(blocks, i);
  return (
    /`ISSUE_ID` (?:non-)?empty/.test(lines[i]!) ||
    lines[i]!.includes("`tracker.done` = false → post `comment`") ||
    (block !== undefined && lines.slice(block.start, i + 1).some((l) => l.includes(SKIP_NO_ISSUE)))
  );
}

/** Tracker blocks lying wholly inside the line range. */
const blocksWithin = (lines: string[], from: number, to: number): TrackerBlock[] =>
  trackerBlocks(lines).filter((b) => b.start >= from && b.end <= to);

/** The wired-tracker blocks of Step 1 that read blockers. */
const blockerBlocks = (step1: string[]): TrackerBlock[] =>
  trackerBlocks(step1).filter(
    (b) =>
      ["github", "linear", "jira", "true"].includes(b.kind) &&
      /blocked|blockers/.test(step1.slice(b.start, b.end + 1).join("\n")),
  );

/** Line indexes of `branches push` fences. */
const pushFences = (lines: string[]): number[] =>
  lines.flatMap((l, i) =>
    /^\s*(?:BKIT_PR_CONFLICT_CHECK=false )?"\{BKIT\}" branches push\b/.test(l) ? [i] : [],
  );

describe("issue-less runs", () => {
  it.each(PHASES)(
    "%s: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty",
    (name) => {
      const lines = workflow(name).split("\n");
      const from = bodyStart(lines);
      expect(from, name).toBeGreaterThan(0);
      const unguarded = unguardedIssueCalls(lines, from);
      expect(unguarded, `${name}: issue-tied calls with no Skip if ISSUE_ID empty`).toEqual([]);
    },
  );

  it.each(PHASES)(
    "%s: every issues labels --board fence has a Skip if ISSUE_ID empty line",
    (name) => {
      const lines = workflow(name).split("\n");
      const blocks = trackerBlocks(lines);
      const fences = boardFences(lines);
      expect(fences.length, `${name}: no issues labels --board fence found`).toBeGreaterThanOrEqual(
        2,
      );
      for (const i of fences) {
        const block = innermostBlock(blocks, i);
        expect(block?.kind, `${name}:${i + 1} fence sits in a true block`).toBe("true");
        expect(
          lines.slice(block!.start, i).some((l) => l.includes(SKIP_NO_ISSUE)),
          `${name}:${i + 1} fence has no Skip if ISSUE_ID empty line`,
        ).toBe(true);
      }
    },
  );

  it.each(PHASES)("%s: no wired-tracker block STOPs on a missing issue", (name) => {
    const step1 = section(workflow(name), /Step 1 — Start Workflow/).split("\n");
    const wired = trackerBlocks(step1).filter((b) =>
      ["github", "linear", "jira", "true"].includes(b.kind),
    );
    expect(wired.length, name).toBeGreaterThan(0);
    for (const b of wired) {
      const block = step1.slice(b.start, b.end + 1);
      // A STOP here answers an engine exit (a bad branch name, a ship of dev), never a missing issue.
      for (const stop of block.filter((l) => l.includes("STOP"))) {
        expect(stop, `${name}: ${b.kind} block at Step 1 line ${b.start + 1}`).toMatch(
          /\*\*If\*\* exit \d+\b[^\n]*\*\*STOP\*\*/,
        );
        expect(stop).not.toContain("`ISSUE_ID` empty");
      }
    }
  });

  it.each(PHASES)("%s: fids resolve and steps gate carry --issue in every workflow", (name) => {
    // The flag sits in a tracker block (a `none` run has no issue), so read the wired render.
    const text = substituteWorkflow(workflow(name), "github").output;
    const step1 = section(text, /Step 1 — Start Workflow/);
    expect(commandLines(step1, "fids resolve"), name).toEqual([
      expect.stringContaining('--issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"'),
    ]);
    const gate = commandLines(step1, "steps gate");
    expect(gate, name).toHaveLength(1);
    expect(gate[0]).toContain('--issue="{ISSUE_ID}"');
    expect(text).not.toMatch(/--placeholder[ =]ISSUE_ID/);
    // An empty ISSUE_ID must reach the engine as an empty value, never a bare flag.
    for (const verb of ["prs open", "branches land"]) {
      for (const line of commandLines(text, verb).filter((l) => l.includes("--issue"))) {
        expect(line, `${name}: ${verb}`).toContain('--issue="{ISSUE_ID}"');
      }
    }
  });

  it.each(PHASES)("%s: the No issue bullet sits in a tracker true block", (name) => {
    const text = workflow(name);
    const bullets = text.split("\n").filter((l) => l.startsWith("- **No issue:**"));
    expect(bullets, name).toHaveLength(1);
    const before = text.slice(0, text.indexOf(bullets[0]!));
    expect(unclosedTrackerMarker(before), `${name}: bullet is not inside a block`).toContain(
      "bkit:tracker true start",
    );
    expect(text.indexOf(bullets[0]!), name).toBeLessThan(text.indexOf("## 🤖 Failure Path"));
  });

  it.each(PHASES)("%s: final messages start with the no-issue warning clause", (name) => {
    const text = workflow(name);
    const lines = text.split("\n");
    const finalAt = lines.findIndex((l) => /^\d+\. Final return:/.test(l));
    expect(finalAt, name).toBeGreaterThanOrEqual(0);
    const final = lines
      .slice(finalAt)
      .join("\n")
      .split(/\n(?=\S)/)[0];
    // The close passes the warning to the engine, which puts it first in `{FINAL_RETURN}`.
    expect(final, `${name}: Final return`).toContain("`{FINAL_RETURN}` verbatim");
    expect(text, `${name}: close --warning`).toContain(
      '**If** the no-issue warning was emitted → add `--warning="<that warning>"`.',
    );
    expect(section(text, /Failure Path/), `${name}: Failure Path STOP`).toContain(FINAL_FIRST_LINE);
    // A failing summary is the final message at the Failure Path STOP, after the warning line.
    const failDisplay = lines.filter((l) =>
      /`SUMMARY_VERDICT` = FAIL → (?:display|the final message is)/.test(l),
    );
    expect(failDisplay.length, `${name}: summary-FAIL display`).toBe(1);
    expect(failDisplay[0], `${name}: summary-FAIL display`).toContain(FINAL_FIRST_LINE);
  });

  it.each(PHASES)("%s: no wired-tracker block extracts the issue from the prompt", (name) => {
    const step1 = section(workflow(name), /Step 1 — Start Workflow/).split("\n");
    const extract = trackerBlocks(step1)
      .filter((b) => ["github", "linear", "jira"].includes(b.kind))
      .map((b) => step1.slice(b.start, b.end + 1).join("\n"))
      .filter((t) => t.includes("Extract from session prompt"));
    expect(extract, name).toEqual([]);
  });

  it.each(PHASES)(
    "%s: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit",
    (name) => {
      const step1 = section(workflow(name), /Step 1 — Start Workflow/).split("\n");
      const recover = trackerBlocks(step1)
        .filter((b) => b.kind === "true")
        .map((b) => step1.slice(b.start, b.end + 1).join("\n"))
        .filter((t) => t.includes("fids parse --branch"));
      expect(recover, name).toHaveLength(1);
      const t = recover[0]!;
      expect(t).toContain('"{BKIT}" fids parse --branch="feat/{FID}"');
      expect(t).toContain("**If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`");
      expect(t).toContain('**If** exit 0 and `issueId` null → set `ISSUE_ID=""`');
      expect(t).toContain("→ as exit 0 with `issueId` null");
      expect(t).toContain("- **Issue-less:** ");
      expect(t.indexOf("fids parse")).toBeLessThan(t.indexOf("no-issue warning"));
      // A branch suffix that is not a slug asks the owner to rename it before anything starts.
      const stop = t.split("\n").find((l) => l.includes("**If** exit 3"));
      expect(stop, name).toContain("**Action needed — Branch name:**");
      expect(stop).toContain("rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue");
      // The route ends in a Failure Path for any other exit.
      expect(t).toContain("**Else** → **Failure Path**");
    },
  );

  it("ship checks the plan with `fids plans`; build checks it with `tests plan-check`", () => {
    expect(workflow("build")).not.toContain("fids plans");
    expect(workflow("ship")).toContain('"{BKIT}" fids plans --fid="{FID}" --month="{YYYYMM}"');
    expect(workflow("ship")).toContain('if [ "{PLAN_SOURCE}" = none ]; then');
    for (const name of ["build", "ship"]) {
      expect(workflow(name), name).not.toMatch(/find [^\n]*-name '\{FID\}-plan/);
    }
  });

  it("plan reads the parent design and audit reports from `fids design`", () => {
    const plan = workflow("plan");
    const step1 = section(plan, /Step 1 — Start Workflow/);
    const step2 = section(plan, /Step 2 — Worktree Setup/);
    expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
    expect(step1).toContain('--description-file="{SESSION_DIR}/issue-description.md"');
    expect(step1).toContain("Hold `auditPaths` as `AUDIT_PATHS`");
    expect(step1).toContain(
      "hold `parentFid` as `PARENT_FID`, `parentMonth` as `PARENT_YYYYMM`, `parentPath` as `PARENT_PATH`, `parentPromoted` as `PARENT_PROMOTED`",
    );
    expect(step1).toContain("blob/dev/{PARENT_PATH}");
    expect(step1).toContain("(unpromoted draft)");
    expect(step2).toContain('--design="{PARENT_PATH}"');
  });

  it.each(["design", "plan"])(
    "%s: the merge MCP fallback asserts base.ref = dev before merging",
    (name) => {
      const line = workflow(name)
        .split("\n")
        .find((l) => l.includes("**If** exit 80 at `stage` = merge"));
      expect(line, name).toBeDefined();
      expect(line!.indexOf("assert `base.ref` = `dev`")).toBeGreaterThan(0);
      expect(line!.indexOf("assert `base.ref` = `dev`")).toBeLessThan(
        line!.indexOf("merge_pull_request"),
      );
    },
  );

  it("ship's merge MCP fallback proves the scoped dev base through the engine before merging", () => {
    const ship = workflow("ship");
    const baseProof = ship.indexOf("The engine must establish `base.ref` = `dev`");
    const mergeProof = ship.indexOf("run that engine gate again before mutation");
    const mutation = ship.indexOf("Only exit 0 authorizes `merge_pull_request`");
    expect(baseProof).toBeGreaterThan(-1);
    expect(mergeProof).toBeGreaterThan(baseProof);
    expect(mutation).toBeGreaterThan(mergeProof);
    expect(ship.slice(baseProof, mergeProof)).toContain(
      '--facts-file="{OUTBOX}/ship-gate-facts.json"',
    );
  });

  it.each(PHASES)("%s: Placeholders rule lets ISSUE_ID be empty in every workflow", (name) => {
    const rule = workflow(name)
      .split("\n")
      .find((l) => l.startsWith("- **Placeholders:**"));
    expect(rule, name).toBeDefined();
    expect(rule).toContain("`{ISSUE_ID}` may be empty");
  });

  it.each(["design", "plan", "debug"])(
    "%s: the Jira related-issues query drops key != when ISSUE_ID is empty",
    (name) => {
      const lines = workflow(name)
        .split("\n")
        .filter((l) => l.includes("key != {ISSUE_ID}"));
      expect(lines, name).toHaveLength(1);
      expect(lines[0]).toContain("drop `AND key != {ISSUE_ID}` when `ISSUE_ID` empty");
    },
  );

  it.each(PHASES)("%s: tracker gate items name the attempt, never its skip rule", (name) => {
    const items = workflow(name)
      .split("\n")
      .filter((l) =>
        /^- \[ \] (?:Issue update attempted|Artifact link list|Blocker check attempted|Labels re-read after the push|Auto-label presence|Marker `bkit \[auto route\]`)/.test(
          l,
        ),
      );
    expect(items.length, name).toBeGreaterThan(0);
    const resolved = workflow(name)
      .split("\n")
      .filter((l) => l.startsWith("- [ ] Issue resolved"));
    expect(resolved, name).toHaveLength(1);
  });

  it.each(PHASES)("%s: every Failure Path comment post sits behind the ISSUE_ID guard", (name) => {
    const failure = section(workflow(name), /Failure Path/).split("\n");
    const blocks = trackerBlocks(failure);
    const posts = commentPosts(failure);
    expect(posts.length, name).toBeGreaterThan(0);
    for (const i of posts) {
      expect(
        guardedPost(failure, blocks, i),
        `${name}: Failure Path line ${i + 1}: ${failure[i]!.trim()}`,
      ).toBe(true);
    }
  });

  it.each(PHASES)("%s: the no-issue warning flag sits outside every issue-only span", (name) => {
    const lines = workflow(name).split("\n");
    const blocks = trackerBlocks(lines);
    const at = lines
      .map((l, i) => [l, i] as const)
      .filter(([l]) => l.includes("the no-issue warning was emitted → add `--warning="))
      .map(([, i]) => i);
    expect(at.length, name).toBeGreaterThan(0);
    for (const i of at) {
      const block = innermostBlock(blocks, i);
      expect(block, `${name}:${i + 1}`).toBeDefined();
      expect(
        lines.slice(block!.start, i).some((l) => l.includes(SKIP_NO_ISSUE)),
        `${name}:${i + 1}: the warning flag follows a Skip if ISSUE_ID empty line`,
      ).toBe(false);
    }
  });

  it("build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty", () => {
    for (const [name, step] of [
      ["build", /Step 16 — Close Workflow/],
      ["debug", /Step 11 — Close Workflow/],
    ] as const) {
      const lines = section(workflow(name), step).split("\n");
      const at = lines.findIndex((l) =>
        /^9\. .*re-read the issue's labels after the push/i.test(l),
      );
      expect(at, `${name}: post-push label re-read sub-step 9`).toBeGreaterThanOrEqual(0);
      const [from, to] = itemRange(lines, at);
      const blocks = blocksWithin(lines, from, to);
      expect(blocks.length, name).toBeGreaterThan(0);
      for (const b of blocks) {
        expect(
          lines.slice(b.start, b.end + 1).some((l) => l.includes(SKIP_NO_ISSUE)),
          `${name} sub-step 9: ${b.kind} block at line ${b.start + 1} has no Skip if ISSUE_ID empty`,
        ).toBe(true);
      }
    }
  });

  it("build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing", () => {
    for (const [name, step] of [
      ["build", /Step 16 — Close Workflow/],
      ["debug", /Step 11 — Close Workflow/],
    ] as const) {
      const lines = section(workflow(name), step).split("\n");
      const at = lines.findIndex((l) => /^9\. /.test(l));
      const [from, to] = itemRange(lines, at);
      const item = lines.slice(from, to).join("\n");
      expect(item, name).not.toMatch(/terminate|kill switch active/i);
      expect(item, name).toContain(
        "**If** `bkit:auto` not in `LABELS` → the run ends as it would anyway, because its push is done → add the line `Label bkit:auto removed during this run: the cloud gate starts no new run on this issue until it is added back` after `{FINAL_RETURN}` in the final message.",
      );
    }
  });

  it("build Step 1 blocker check skips when ISSUE_ID is empty", () => {
    const step1 = section(workflow("build"), /Step 1 — Start Workflow/).split("\n");
    const blockers = blockerBlocks(step1);
    expect(blockers).toHaveLength(1);
    expect(step1.join("\n")).toContain('"{BKIT}" issues blocked-by --issue="{ISSUE_ID}"');
    for (const b of blockers) {
      expect(step1.slice(b.start, b.end + 1).join("\n")).toContain(SKIP_NO_ISSUE);
    }
  });

  it("design Step 11 requires an issue", () => {
    const step11 = section(workflow("design"), /Step 11 — Suggest Plans/);
    const trueBlock = step11.slice(step11.indexOf("bkit:tracker true start"));
    expect(trueBlock.indexOf(SKIP_NO_ISSUE), "no Skip if line in the true block").toBeGreaterThan(
      -1,
    );
    expect(trueBlock.indexOf(SKIP_NO_ISSUE)).toBeLessThan(trueBlock.indexOf("plans parse"));
    expect(trueBlock).toMatch(/Skip if\*\* `ISSUE_ID` empty → Step 12/);
  });

  it("design Step 11 posts plans", () => {
    const step11 = section(workflow("design"), /Step 11 — Suggest Plans/);
    expect(step11).toContain('"{BKIT}" plans comment --artifact=');
    expect(step11).not.toMatch(/workstreams (?:parse|comment)/);
    expect(step11).not.toMatch(/issue per workstream/i);
    expect(step11).toMatch(/^2\. \*\*Own issue:\*\* /m);
  });

  it("debug Step 1 never probes for a PR on dev or main", () => {
    const step1 = section(workflow("debug"), /Step 1 — Start Workflow/).split("\n");
    const at = step1.findIndex((l) => l.includes('"{BKIT}" prs probe'));
    expect(at, "no prs probe fence in Step 1").toBeGreaterThan(0);
    const intro = step1.slice(Math.max(0, at - 3), at).join("\n");
    expect(intro).toContain("`BRANCH` = `dev` **or** `main`");
    expect(intro).toContain("`PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR");
  });
});

const AGENTS_MD = fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "AGENTS.md"), "utf-8");
const ROUTER_MD = fs.readFileSync(
  path.join(REPO_ROOT, ".bkit", "core", ".bkit", "router.md"),
  "utf-8",
);
const ROUTED = ["design", "plan", "build", "debug", "ship", "auto"];

describe("workflow routing", () => {
  it("AGENTS.md sends only a bkit-{command} prompt to router.md", () => {
    const gate = AGENTS_MD.split("\n").find((l) => l.startsWith("- **Workflows:**"));
    expect(gate, "no workflow gate in AGENTS.md").toBeDefined();
    expect(gate).toContain("read `.bkit/router.md`");
    for (const name of ROUTED) expect(gate).toContain(`\`bkit-${name}\``);
    expect(AGENTS_MD).not.toContain("STOP");
  });

  it("router.md hands back a prompt that only mentions a workflow", () => {
    expect(ROUTER_MD).toContain(
      "no workflow requested; routing ends → handle the request as asked under `.agents/rules.md`",
    );
  });

  it("router.md reads the issue through bkit verbs, never a tracker MCP tool", () => {
    expect(ROUTER_MD).toContain('fids parse --prompt-file="{SESSION_DIR}/prompt.md"');
    expect(ROUTER_MD).toContain('issues fetch --issue="{ISSUE_ID}"');
    expect(ROUTER_MD).not.toContain("mcp__");
  });

  it("router.md names an existing command file for every host and command", () => {
    const rows = ROUTER_MD.split("\n")
      .map((l) => /^\| [^|]+ \| `([^`]*bkit-\{command\}[^`]*)` \|$/.exec(l)?.[1])
      .filter((p): p is string => p !== undefined);
    expect(rows).toHaveLength(5);
    for (const row of rows)
      for (const name of ROUTED) {
        const file = row.replace("{command}", name);
        expect(fs.existsSync(path.join(REPO_ROOT, file)), `${file} missing`).toBe(true);
      }
  });

  it("phase workflows read the issue themselves, never from AGENTS.md", () => {
    for (const name of ["design", "plan", "build", "debug", "ship"])
      expect(workflow(name), `bkit-${name}`).not.toContain("AGENTS.md");
  });
});

// ---------------------------------------------------------------------------
// Debug on dev: works in place, own paths, own commits, waits for the dev CI run.
// ---------------------------------------------------------------------------

describe("debug on dev", () => {
  const debug = workflow("debug");

  it("debug passes --base only when it runs in place on dev, outside the no-leak scan", () => {
    expect(debug).not.toContain("origin/dev..HEAD");
    expect(debug).not.toContain("DIFF_BASE");
    for (const line of commandLines(debug, "context diff")) expect(line).toContain("{BASE_FLAG}");
    for (const line of commandLines(debug, "branches scan-diff").filter(
      (l) => !l.includes('--marker="[DEBUG-OBSERVE]"'),
    ))
      expect(line).toContain("{BASE_FLAG}");
    const step2 = section(debug, /Step 2 — Worktree Setup/);
    expect(step2).toContain("`{BASE_FLAG}` = `--base={startSha}` when `startSha` is present");
    expect(step2).not.toContain("`origin/dev` when null");
  });

  it("build migration scan and debug off-dev no-leak scan pass --base=origin/dev", () => {
    const migration = commandLines(workflow("build"), "branches scan-diff").filter((l) =>
      /--paths=.*migrations/.test(l),
    );
    expect(migration.length).toBeGreaterThan(0);
    for (const line of migration) expect(line).toContain("--base=origin/dev");
    const noLeak = commandLines(debug, "branches scan-diff").filter((l) =>
      l.includes('--marker="[DEBUG-OBSERVE]"'),
    );
    expect(noLeak.length).toBeGreaterThan(0);
    for (const line of noLeak) expect(line).not.toContain("{BASE_FLAG}");
    expect(debug).toContain("--base=origin/dev");
    expect(debug).toContain("--base={startSha}");
  });

  it("debug Steps 9 and 10 push nothing on dev", () => {
    for (const heading of [/Step 9 — Push Remediation/, /Step 10 — Summary/]) {
      const lines = section(debug, heading).split("\n");
      const pushes = pushFences(lines);
      expect(pushes.length, `${heading}: no branches push fence`).toBeGreaterThan(0);
      for (const i of pushes) {
        // Opening fence at i - 1; the line above it carries the dev skip.
        expect(lines[i - 2], `${heading}: push at line ${i + 1}`).toContain(
          "**Skip if** `BRANCH` = `dev`",
        );
      }
    }
  });

  it("the TRIGGER_PR commit is unreachable on dev", () => {
    const commits = debug
      .split("\n")
      .filter((l) => /"\{BKIT\}" branches push\b.*--commit=/.test(l));
    expect(commits).toHaveLength(1);
    expect(debug).not.toContain("git add -A");
    const step11 = section(debug, /Step 11 — Close Workflow/);
    expect(step11).toMatch(
      /`BRANCH` = `dev` \*\*or\*\* `main` → push to trigger branch \(CI fires\) → `TRIGGER_PR` = 0/,
    );
    expect(
      step11.indexOf("**If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head"),
    ).toBeGreaterThan(-1);
    expect(debug).not.toContain("git push origin");
  });

  it("debug stops and asks on a foreign path", () => {
    const line = bulletBlock(debug, "Foreign path");
    expect(line).toContain("**STOP**");
    expect(line).toContain("**Action needed — Foreign path:**");
    expect(line).not.toMatch(/→ \*\*Failure Path\*\*/);
  });

  it("shows the last dev-pushing verb's localDev line after the close's", () => {
    const close = section(debug, /Step 11 — Close Workflow/);
    const push = close.indexOf('"{BKIT}" branches push --mode=dev');
    const dispatch = close.indexOf('"{BKIT}" runs dispatch --sha="{DEV_SHA}"');
    const wait = close.indexOf('"{BKIT}" runs wait --head="{DEV_SHA}" --branch=dev --until');
    expect(push).toBeGreaterThanOrEqual(0);
    expect(dispatch).toBeGreaterThan(push);
    expect(wait).toBeGreaterThan(dispatch);
    expect(close.slice(push, dispatch), "the push holds its line").toMatch(
      /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
    );
    const afterDispatch = close.slice(dispatch, wait);
    expect(afterDispatch, "the dispatch replaces the line").toContain("`LOCAL_DEV_LINE`");
    // A resumed dispatch can print null, which must not erase a held line.
    expect(afterDispatch).toMatch(
      /(?:non-null|not null)[^\n]*`localDev\.line`|`localDev\.line`[^\n]*(?:non-null|not null)/,
    );
    const final = close.split("\n").find((l) => l.includes("Final return:"));
    expect(final, "final return").toMatch(/display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/);
  });
});

describe("ship deferred sweep base", () => {
  it("ship sweep and Failure Path context diff lines pass --base=origin/dev", () => {
    const ship = workflow("ship");
    const lines = commandLines(ship, "context diff");
    for (const step of ["ship-deferred-sweep", "abort-handover"]) {
      const hit = lines.filter((l) => l.includes(`--step=${step}`));
      expect(hit.length, step).toBeGreaterThan(0);
      for (const line of hit) expect(line, step).toContain("--base=origin/dev");
    }
  });
});

describe("input files", () => {
  const INPUT_DATES =
    "- **Input dates:** Where two sections of the `*-input-*.md` file disagree, the newer one wins; older text still counts wherever nothing newer contradicts it.";

  it("every agent that reads a `*-input-*.md` file carries the newer-wins bullet", () => {
    // `workflows input` dates each section; the bullet is what tells the agent to use the dates.
    const readers = [...new Set(PHASES.flatMap((p) => agentsReading(workflow(p), "-input-")))];
    expect(readers.length).toBeGreaterThanOrEqual(10);
    for (const agent of readers) {
      const text = fs.readFileSync(
        path.join(REPO_ROOT, ".bkit", "core", "prompts", `${agent}.md`),
        "utf-8",
      );
      expect(text, agent).toContain(INPUT_DATES);
    }
  });

  it("a re-run reads its previous design or plan as superseded context, never as a constraint", () => {
    expect(workflow("design")).toContain(
      "`docs/plans/{YYYYMM}/{FID}-design.md` (if present — superseded design, context only, not a constraint)",
    );
    expect(workflow("plan")).toContain(
      "`docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint)",
    );
  });
});

describe("fix loops ask only when the last round made no progress", () => {
  it("build takes a further test round without asking unless the trend is stuck or worse", () => {
    const step12 = section(workflow("build"), /Step 12 — Run Tests/);
    // The engine reads the trend and pauses a stuck or worse round; Step 12 follows its route.
    expect(commandLines(step12, "loops next").map((l) => l.trim())).toEqual([
      '"{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests',
    ]);
    expect(commandLines(step12, "counters progress")).toEqual([]);
    expect(step12).toContain("**If** `LOOP_NEXT` = fix → Step 13.");
    expect(step12).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
  });

  it("debug takes a further fix or soak attempt without asking unless the engine says askNow", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    expect(commandLines(loop, "decisions counts").map((l) => l.trim())).toEqual([
      '"{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}',
    ]);
    expect(loop).toContain("**If** `LOOP_ASK_NOW` = false → `LOOP_ROUTINE` = true → step 2.");
    const step3 = section(workflow("debug"), /Step 3 — Run Tests/);
    expect(step3).toContain("`LOOP_POINT` = `fix` → **Loop Question**");
    expect(step3).toContain("`LOOP_POINT` = `soak` → **Loop Question**");
  });

  it("debug Loop Question shows the engine's lines word for word, never a fixed claim", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    expect(loop).toContain("`show` as `LOOP_SHOW`");
    expect(loop).toMatch(/`LOOP_SHOW` word for word/);
    expect(loop).toMatch(/taken without asking \([^\n]*\{LOOP_TREND\}/);
  });

  it("debug Loop Question grants soak one more allowance on Try again at the used-up limit", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    expect(loop).toMatch(/`Try again` \*\*and\*\* `LOOP_LIMIT` = true/);
    expect(loop).toContain("counters grant --name=SOAK_ATTEMPT");
  });

  it("ship asks the Merge Question only when the merge attempts are used up", () => {
    const question = section(workflow("ship"), /Merge Question/);
    expect(question).toContain("when `ship.merge.maxAttempts` is used up");
    expect(question).not.toContain("diagnosis");
    expect(question).not.toContain("Step 11");
    expect(question).not.toMatch(/`Try again`\s+\*\*and\*\*\s+`LIMIT_NEXT`/);
    expect(question).toContain("counters grant");
  });
});

// ---------------------------------------------------------------------------
// Build's ending: `publish` resolved once in Step 2, the held close in Step 16.
// ---------------------------------------------------------------------------

describe("build publish ending", () => {
  const build = workflow("build");
  const step2 = () => section(build, /Step 2 — Worktree Setup/);
  const step15 = () => section(build, /Step 15 — Summary/);
  const step16 = () => section(build, /Step 16 — Close Workflow/);
  /** The held fence and the publish path of Step 16, split at the two path labels. */
  const paths = () => {
    const text = step16();
    expect(text).toMatch(
      /\*\*If\*\* `PUBLISH` = false → \*\*Held close\*\*\.\n\*\*Else\*\* → \*\*Publish close\*\*\./,
    );
    const held = text.indexOf("**Held close:**");
    const pub = text.indexOf("**Publish close:**");
    expect(held, "no **Held close** label").toBeGreaterThanOrEqual(0);
    expect(pub, "no **Publish close** label").toBeGreaterThan(held);
    return {
      held: text.slice(held, pub),
      publish: text.slice(pub, text.indexOf("### 🔒 Gate 16")),
      gate: text.slice(text.indexOf("### 🔒 Gate 16")),
    };
  };

  it("resolves publish through status route", () => {
    const text = step2();
    const route = commandLines(text, "status route");
    expect(route).toHaveLength(1);
    expect(route[0]).toContain("--workflow=build");
    expect(route[0]).toContain('--file="{STATUS}"');
    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
    expect(text).toContain("`publish` as `PUBLISH`");
    expect(text).toContain("`publishSource` as `PUBLISH_SOURCE`");
    const assert = commandLines(text, "runtime assert");
    expect(assert).toHaveLength(1);
    expect(assert[0]).not.toContain("/dev/null");
  });

  it("re-derives publish on resume", () => {
    // Steps 1-2 run again on every resume, so `PUBLISH` is set in Step 2, after `runtime row`,
    // or by § After a compaction, and nothing reads it before Step 2 except the Failure Path
    // and Decision Pause, which handle a value that is not held.
    const reads = build
      .replace(section(build, /Failure Path/), "")
      .replace(section(build, /Decision Pause/), "");
    const first = reads.search(/`\{?PUBLISH\}?`|=\{PUBLISH\}/);
    expect(first).toBeGreaterThan(reads.indexOf("## 🤖 Step 2 — Worktree Setup"));
    const text = step2();
    expect(text.indexOf("status route --workflow=build")).toBeGreaterThan(
      text.indexOf("runtime row"),
    );
    expect(build).toMatch(/Steps 1-2 run again on every resume/);
  });

  /** The section a compacted chat follows in place of Steps 1-2, with its command lines joined. */
  const compacted = () => {
    const text = section(build, /After a compaction/);
    const next = build
      .slice(build.indexOf(text) + text.length)
      .split("\n")
      .find((l) => l.startsWith("## "));
    expect(next, "not directly above Pending takeovers").toBe("## Pending takeovers");
    return text.replace(/\\\n\s*/g, " ");
  };

  /** Where `text` first sends a chat that does not hold `PUBLISH` to the compaction section. */
  const publishPointer = (text: string) => {
    const line = text
      .split("\n")
      .find(
        (l) =>
          l.includes("After a compaction") && l.includes("PUBLISH") && /not hold|not held/.test(l),
      );
    expect(line, "no line for a chat that does not hold `PUBLISH`").toBeDefined();
    return text.indexOf(line!);
  };

  it("a compacted build chat gets publish back without Steps 1-2", () => {
    const text = compacted();
    const route = commandLines(text, "status route");
    expect(route).toHaveLength(1);
    expect(route[0]).toContain("--workflow=build");
    expect(route[0]).toContain('--file="{STATUS}"');
    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
    const routeAt = text.indexOf(route[0]!);
    const notHeldAt = text.search(/`PUBLISH`[^\n]{0,20}not held|not hold(?:ing)? `PUBLISH`/);
    expect(notHeldAt, "no not-held condition").toBeGreaterThanOrEqual(0);
    expect(notHeldAt).toBeLessThan(routeAt);
    expect(text).toMatch(/NEVER[^\n]*new[^\n]*prompt/i);
    // Unknown after the command: a missing `SESSION_DIR`, saved file or result stays local.
    expect(text.slice(routeAt + route[0]!.length)).toMatch(/`PUBLISH` = false/);
    expect(text).toContain("SESSION_DIR");
    expect(commandLines(text, "locks acquire")).toEqual([]);
    expect(commandLines(text, "repo info")).toEqual([]);
  });

  it("a compacted build chat reaches the open decision without Steps 1-2", () => {
    const text = compacted();
    const start = commandLines(text, "workflows start");
    expect(start).toHaveLength(1);
    expect(start[0]).toContain("--workflow=build");
    expect(start[0]).toContain("--lock-held");
    const after = text.slice(text.indexOf(start[0]!) + start[0]!.length);
    expect(after).toContain("openDecision");
    expect(after).toContain("**Open decision**");
    expect(commandLines(text, "locks acquire")).toEqual([]);
    expect(commandLines(text, "repo info")).toEqual([]);
  });

  it("bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push", () => {
    const summary = step15();
    const first = publishPointer(summary);
    expect(first, "before sub-step 2").toBeGreaterThan(summary.indexOf("\n2. "));
    for (const use of ['"{BKIT}" workflows summary', "`PUBLISH` = false →", "branches push"])
      expect(first, use).toBeLessThan(summary.indexOf(use));
    const close = step16();
    const choice = close.indexOf("**If** `PUBLISH` = false → **Held close**.");
    expect(choice).toBeGreaterThanOrEqual(0);
    expect(publishPointer(close)).toBeLessThan(choice);
  });

  it("bkit-build.md: a Decision Pause with no held publish value never pushes the record", () => {
    const pause = section(build, /Decision Pause/);
    const from = pause.search(/^7\. /m);
    const to = pause.search(/^8\. /m);
    expect(from).toBeGreaterThanOrEqual(0);
    expect(to).toBeGreaterThan(from);
    const record = pause.slice(from, to);
    const first = publishPointer(record);
    for (const use of ["`PUBLISH` = false", '"{BKIT}" workflows handover']) {
      expect(record, use).toContain(use);
      expect(first, use).toBeLessThan(record.indexOf(use));
    }
  });

  it("a compacted build chat asks status resume before workflows start and never reopens a closed run", () => {
    const text = compacted();
    const resume = commandLines(text, "status resume");
    expect(resume).toHaveLength(1);
    expect(resume[0]).toContain("--workflow=build");
    expect(resume[0]).toContain('--file="{STATUS}"');
    const start = commandLines(text, "workflows start");
    expect(start).toHaveLength(1);
    expect(start[0]).toContain('--file="{STATUS}"');

    const resumeAt = text.indexOf(resume[0]!);
    const startAt = text.indexOf(start[0]!);
    expect(resumeAt).toBeLessThan(startAt);
    const routes = ["`active` = false", "`verificationRecovery` != null", "`questions` != null"];
    const at = routes.map((route) => text.indexOf(route, resumeAt));
    for (const [i, route] of routes.entries()) {
      expect(at[i], `no ${route} route after status resume`).toBeGreaterThan(resumeAt);
      expect(at[i], `${route} before workflows start`).toBeLessThan(startAt);
    }
    expect(at, "routes out of order, first match wins").toEqual([...at].sort((a, b) => a - b));

    const closed = text.slice(at[0], at[1]);
    expect(closed).toMatch(/never[^\n]*workflows start/i);
    expect(closed).toMatch(/never[^\n]*Failure Path/i);
    expect(text.slice(startAt + start[0]!.length)).toMatch(/[Ee]xit 6[^\n]*STOP/);
  });

  it("a compacted build chat holds an unknown publish value back on a local run only", () => {
    const text = compacted();
    const assert = commandLines(text, "runtime assert");
    expect(assert).toHaveLength(1);
    expect(assert[0]).toContain("--workflow=build");
    expect(assert[0]).toContain('--file="{STATUS}"');
    const assertAt = text.indexOf(assert[0]!);
    expect(assertAt).toBeGreaterThan(text.indexOf('"{BKIT}" status route'));

    expect(text).toMatch(
      /`PUBLISH` = false[^\n]*`runtime` = LOCAL|`runtime` = LOCAL[^\n]*`PUBLISH` = false/,
    );
    expect(text.slice(assertAt + assert[0]!.length)).toMatch(
      /(?:otherwise|\*\*Else\*\*)[^\n]*\btrue\b/i,
    );
    // Every line that sets the value to false names the local run; none does so on its own.
    const unconditional = text
      .split("\n")
      .filter((l) => l.includes("`PUBLISH` = false"))
      .filter((l) => !l.includes("**If** `PUBLISH` = false"))
      .filter((l) => !l.includes("LOCAL"));
    expect(unconditional).toEqual([]);
  });

  it("the compaction section keeps its guard lines", () => {
    const text = compacted();
    expect(text).toMatch(/\*\*Run only if\*\*[^\n]*compacted/);
    const routeAt = text.indexOf('"{BKIT}" status route');
    expect(routeAt).toBeGreaterThanOrEqual(0);
    expect(text.indexOf("Hold `publish` as `PUBLISH`")).toBeGreaterThan(routeAt);
    expect(text.indexOf("still not held")).toBeGreaterThan(routeAt);

    const pause = section(build, /Decision Pause/);
    const record = pause.slice(pause.search(/^7\. /m), pause.search(/^8\. /m));
    for (const [place, body] of [
      ["Decision Pause step 7", record],
      ["Step 15 sub-step 2", step15()],
      ["Step 16", step16()],
    ] as const) {
      const line = body.slice(publishPointer(body)).split("\n")[0]!;
      expect(line, place).toMatch(/After a compaction[^\n]*sub-steps 1-2/);
    }
  });

  it("a compacted build chat takes the publish value of an ended run from its workflow-done row", () => {
    const text = compacted();
    const routeAt = text.indexOf('"{BKIT}" status route');
    expect(routeAt).toBeGreaterThanOrEqual(0);
    const before = text.slice(0, routeAt);
    expect(before, "no `workflow-done` row ahead of `status route`").toContain("`workflow-done`");
    expect(before).toContain("`ending`");
    // `closeWorkflow` writes `ending` as `done` or `held` on the row.
    expect(before).toMatch(/`done`[^\n`]{0,20}?(?<!not )\b(?:published|true)\b/);
    expect(before).toMatch(/`held`[^\n`]{0,20}?\b(?:not published|false)\b/);
    // Only this build run's last row counts: design, plan and earlier runs write the same type.
    expect(before).toMatch(/\bended\b/i);
    expect(before).toMatch(/\blast\b[^\n]*`workflow-done`/);
    expect(before).toMatch(/\bbuild\b/);
    expect(before).toMatch(/\b(?:own|this run)\b/i);
  });

  it("bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt", () => {
    const failure = section(build, /Failure Path/).replace(/\\\n\s*/g, " ");
    const fail = commandLines(failure, "workflows fail");
    expect(fail).toHaveLength(1);
    expect(fail[0]).toContain('--session-dir="{SESSION_DIR}"');
    const failAt = failure.indexOf(fail[0]!);
    const route = commandLines(failure, "status route");
    expect(route, "no `status route` in the Failure Path").toHaveLength(1);
    expect(route[0]).toContain("--workflow=build");
    expect(route[0]).toContain('--file="{STATUS}"');
    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
    // A failed read goes on with the Failure Path, so the command never exits the shell.
    expect(route[0]).not.toMatch(/\|\|\s*exit/);
    const routeAt = failure.indexOf(route[0]!);
    expect(routeAt, "the saved prompt is deleted by then").toBeLessThan(failAt);
    const notHeldAt = failure.search(/`PUBLISH`[^\n]{0,20}not held|not hold(?:ing)? `PUBLISH`/);
    expect(notHeldAt, "no not-held condition").toBeGreaterThanOrEqual(0);
    expect(notHeldAt).toBeLessThan(routeAt);

    const after = failure.slice(routeAt + route[0]!.length, failAt);
    expect(after).toContain("`publish` as `PUBLISH`");
    expect(after).toMatch(/\bfail(?:s|ed)?\b[^\n]*(?:not held|unknown)/i);
    // `runtime assert` is ruled out here, and the no-push line stays as it was.
    expect(commandLines(failure, "runtime assert")).toEqual([]);
    expect(failure).toContain(
      "- **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `status route` resolves `publish`:",
    );
  });

  it("warns when a non-LOCAL run resolves publish false", () => {
    const text = step2();
    expect(text).toContain("`PUBLISH_SOURCE` = coerced");
    expect(text).toMatch(/Warning: publish=false[^\n]*publishes/);
  });

  it("skips push, PR and CI on a held close", () => {
    const { held } = paths();
    for (const verb of [
      "branches push",
      "prs probe",
      "prs open",
      "runs dispatch",
      "branches scan-diff",
      "branches force-build",
    ])
      expect(commandLines(held, verb), verb).toEqual([]);
    const close = commandLines(held, "workflows close");
    expect(close).toHaveLength(1);
    expect(close[0]).toContain("--ending=held --publish=false --record-step");
    expect(commandLines(held, "locks release")).toHaveLength(1);
    expect(commandLines(held, "issues labels")[0]).toContain("--board=review");
  });

  it("keeps the publish=true close path", () => {
    const { publish } = paths();
    for (const verb of ["prs probe", "branches scan-diff", "prs open", "runs dispatch"])
      expect(commandLines(publish, verb).length, verb).toBeGreaterThan(0);
    expect(commandLines(publish, "branches push").join("\n")).toContain("--require-ci");
    expect(publish).toContain("Final return: display `{FINAL_RETURN}` verbatim");
  });

  it("appends the held roadmap row without roadmap mirror", () => {
    const { held, publish } = paths();
    const row = commandLines(held, "roadmap feature");
    expect(row).toHaveLength(1);
    expect(row[0]).toContain('--root="{WORKTREE_PATH}" --workflow=build --fid={FID}');
    expect(held).not.toContain("roadmap mirror");
    expect(commandLines(publish, "roadmap mirror")).toHaveLength(1);
  });

  it("makes Gate 15 conditional on the held path", () => {
    const text = step15();
    expect(commandLines(text, "workflows summary")[0]).toContain("--publish={PUBLISH}");
    const gate = text.slice(text.indexOf("### 🔒 Gate 15"));
    expect(gate).toMatch(/- \[ \] Open-PR probe ran before any push/);
    expect(gate).toMatch(/- \[ \] Summary commit pushed, or kept local on a held run/);
    const body = text.slice(0, text.indexOf("### 🔒 Gate 15"));
    expect(body).toMatch(/\*\*If\*\* `PUBLISH` = false → sub-step 5\.\n[\s\S]*prs probe/);
  });

  it("runs only the close gate on the held path", () => {
    const { gate } = paths();
    const closeAt = gate.indexOf("--step=build-close-workflow");
    const prAt = gate.indexOf("--step=build-create-pr");
    expect(closeAt).toBeGreaterThanOrEqual(0);
    expect(prAt).toBeGreaterThan(closeAt);
    expect(gate.slice(closeAt, prAt)).toMatch(/\*\*If\*\* `PUBLISH` = true → also run:/);
    expect(gate).toMatch(
      /\*\*If\*\* `PUBLISH` = false → tick only[^\n]*\n\*\*Else\*\* → tick every item\./,
    );
  });
});

describe("build Decision Pause continue route", () => {
  const pause = () => section(workflow("build"), /Decision Pause/);

  it("the Decision Pause takes the continue route only through decisions route", () => {
    const text = pause();
    const route = commandLines(text, "decisions route");
    expect(route).toHaveLength(1);
    expect(route[0]).toContain(
      'decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"',
    );
    expect(text).not.toContain("decisions skip");
    // The conditions live in the engine, not in the prose.
    expect(text).not.toMatch(/no `Gate: FAIL` header/);
    expect(text).not.toMatch(/holds `Source changed: false` \(read from the file/);
  });

  it("the engine ticks the accepted tasks before the build-decision row is recorded", () => {
    const lines = pause().split("\n");
    const route = lines.findIndex((l) => l.includes('"{BKIT}" decisions route'));
    const record = lines.findIndex((l) =>
      l.includes("steps finish --workflow=build --step=build-decision"),
    );
    expect(route, "no decisions route line").toBeGreaterThanOrEqual(0);
    expect(record, "no build-decision steps finish line").toBeGreaterThanOrEqual(0);
    expect(route).toBeLessThan(record);
    expect(lines.slice(route, route + 8).join("\n")).toMatch(/Exit 6[^\n]*\*\*Failure Path\*\*/);
  });

  it("both VERIFY_GAPS lists title an item Task {N} for the decision tick", () => {
    const text = pause();
    expect(text).toMatch(
      /For either `VERIFY_GAPS` list:\n\s+- Title each item `Task \{N\}` from its `TASK \{N\}` gap line/,
    );
  });

  it("a verify or holistic decision file leaves Source changed to the engine", () => {
    const build = workflow("build");
    expect(build).not.toContain("SOURCE_CHANGED");
    expect(build).not.toContain("--source-changed");
  });
});

describe("questions never re-run a check without a change", () => {
  it("debug and ship questions offer no answer that re-runs a check without a change", () => {
    const allowed = new Set(["Stop", "Try again", "Confirm", "Reject", "Approve"]);
    // Debug's loop options come from `decisions counts --loop`, so its text lists none.
    const minOffered = new Map([
      ["debug", 0],
      ["ship", 1],
    ]);
    for (const [name, min] of minOffered) {
      // Each option of a mid-run question sits on its own line: `{L}) {name} — {effect}`.
      const offered = [...workflow(name).matchAll(/^[ \t]*[A-Z]\) ([^\n]+?) — /gm)].map((m) =>
        String(m[1]).trim(),
      );
      expect(offered.length, `${name} has no option lines`).toBeGreaterThanOrEqual(min);
      expect(
        offered.filter((o) => !allowed.has(o)),
        `${name} offers an unexpected answer`,
      ).toEqual([]);
    }
  });
});

describe("rendered build planned-test lock", () => {
  let renders: readonly Readonly<{ label: string; body: string }>[] = [];

  beforeAll(() => {
    const source = workflow("build");
    renders = Object.freeze(
      (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
        const resolved = substituteWorkflow(source, tracker);
        expect(resolved.orphans, tracker).toEqual([]);
        return [
          { host: "claude", body: resolved.output },
          { host: "cursor", body: applyT2(applyT1(resolved.output)) },
          { host: "codex", body: applyCodexSkill(source, "bkit-build", tracker) },
          { host: "antigravity", body: applyAntigravitySkill(resolved.output, "bkit-build") },
          { host: "opencode", body: applyOpencodeCommand(resolved.output) },
        ].map(({ host, body }) => Object.freeze({ label: `${tracker}/${host}`, body }));
      }),
    );
  });

  it("build exit 11 re-asks pass the engine problem without the planned-test escape", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const reasks = body.split("\n").filter((line) => /\*\*If\*\* exit 11 →/.test(line));
      // Tests, execution and the shared group and holistic remediation each handle the refusal.
      expect(reasks, label).toHaveLength(3);
      for (const [index, line] of reasks.entries()) {
        const context = `${label}: exit 11 route ${index + 1}`;
        expect(line, context).toMatch(/invoke/i);
        expect(line, context).toMatch(/"<problem>"/);
        expect(line, context).toMatch(/re-run the block/);
        expect(line, context).toContain("Failure Path");
        expect(line, context).not.toMatch(/BLOCKED|DONE —|keep (?:it|the edit)|Put each test/i);
      }
    }
  });

  it("the build summary asks about unproven tests without creating a changed-test question", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const summary = stepBody(body, /Step 15 — Summary/);
      const skip = summary.split("\n").find((line) => line.includes("**Skip if**"));
      expect(skip, label).toContain("`Question: UNPROVEN`");
      expect(commandLines(summary, "tests green"), label).toHaveLength(2);
      expect(summary, label).toMatch(/Hold `unproven` as `UNPROVEN_TESTS`/);
      expect(summary, label).toMatch(/`PAUSE_QUESTION` = `UNPROVEN` → \*\*Decision Pause\*\*/);
      expect(summary, label).not.toMatch(/CHANGED_TESTS|Hold `changed`/);
      const pause = section(body, /Decision Pause/);
      expect(pause, label).not.toMatch(/`PAUSE_QUESTION` = `CHANGED_TESTS`/);
      expect(pause, label).toMatch(/`PAUSE_QUESTION` = `UNPROVEN`/);
      expect(pause, label).toContain("TEST EXCEPTION");
    }
  });

  it("Pending takeovers loops until every pending takeover group is recorded", () => {
    const loopConstruct =
      /\*\*While\*\*\s+`?pending`?\s*!=\s*`?null`?|\buntil\s+`?pending`?\s*(?:=|==|is)\s*`?null`?/i;
    const loopBack =
      /(?:re-run|repeat|re-check|loop(?: back)?(?: to)?|go back to|return to|→)\s*(?:from\s+)?(?:sub-steps? 1\b|step 1\b|item 1\b|1\b|`?"{BKIT}" tasks takeover|`?tasks takeover)/i;
    const installed = [
      ".bkit/core/workflows/bkit-build.md",
      ".claude/commands/bkit-build.md",
      ".cursor/commands/bkit-build.md",
      ".opencode/commands/bkit-build.md",
      ".agents/skills/bkit-build/SKILL.md",
      ".agents/plugins/bkit/skills/bkit-build/SKILL.md",
    ].map((rel) => ({
      label: rel,
      body: fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8"),
    }));
    for (const { label, body } of [...installed, ...renders]) {
      const pending = section(body, /Pending takeovers/);
      expect(pending, label).toContain("tasks takeover --pending");
      const recordAt = pending.indexOf("Step 7 sub-steps 3-6");
      expect(recordAt, label).toBeGreaterThan(-1);
      const afterRecord = pending.slice(recordAt);
      expect(afterRecord, label).toContain("TAKEOVER_RETURN");
      expect(
        [loopConstruct.test(pending), loopBack.test(afterRecord)].some(Boolean),
        `${label}: Pending takeovers must loop back to tasks takeover --pending until pending is null`,
      ).toBe(true);
    }
  });
});

describe("recorded planned-test instructions", () => {
  const prompt = (name: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");

  it("code agents follow the engine refusal and preserve source changes", () => {
    for (const name of ["bkit-build-plan-tasks", "bkit-build-plan-gaps-remediate"]) {
      const text = prompt(name);
      expect(text).toMatch(/^ +- \*\*Refusal:\*\* /m);
      expect(text).not.toContain("Under a `BLOCKED` line");
    }
  });

  it("summary creates only the unproven test question", () => {
    const summary = stepBody(workflow("build"), /Step 15 — Summary/);
    expect(summary).toContain("`PAUSE_QUESTION` = `UNPROVEN`");
    expect(summary).not.toContain("CHANGED_TESTS");
    expect(section(workflow("build"), /Decision Pause/)).not.toContain("CHANGED_TESTS");
  });

  it("verify reviews updates made before a recorded baseline for loosened expectations", () => {
    const text = prompt("bkit-build-plan-verify");
    expect(text).not.toContain("`Changed by a code step` section");
    const updated = text.slice(text.indexOf("`Updated tests` section"));
    expect(updated).toContain("test-loosened");
    expect(updated).toContain("`Loosened` line");
    expect(updated).toContain("Fixable: false");
  });
});

describe("build planned-test takeovers", () => {
  const build = workflow("build");
  /** The lines of the build that start a given route, continuation lines not joined. */
  const routes = (start: string) => build.split("\n").filter((l) => l.includes(start));

  it("the build routes a tests-step exit 11 once, and leaves the takeover write to the engine", () => {
    // A tests step that edits an earlier task's planned test is re-asked once, then fails.
    const testsStep = routes("**If** exit 11 →").filter((l) =>
      l.includes("@bkit-build-plan-tests"),
    );
    expect(testsStep).toHaveLength(1);
    expect(testsStep[0]).toContain("<problem>");
    expect(testsStep[0]).toMatch(/\*\*Failure Path\*\*/);
    // Step 9's restore routes its exits the same way, by pointing at Step 7 sub-step 5.
    expect(stepBody(build, /Step 9 — Plan Gaps Remediate/)).toContain(
      "Route exit 15 and exit 11 as Step 7 sub-step 5 routes them",
    );
    // `steps finish` adds the takeover task itself: no step routes on `contradicts` or
    // writes a takeover, and the only `tasks takeover` call reads the pending group.
    expect(build).not.toContain("`contradicts`");
    expect(commandLines(build, "tasks takeover")).toEqual([
      expect.stringContaining("tasks takeover --pending"),
    ]);
  });

  it("Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7", () => {
    const pending = section(build, /Pending takeovers/);
    expect(pending).toContain('"{BKIT}" tasks takeover --pending');
    expect(pending).toMatch(/Step 7 sub-steps 3-6/);
    const step8 = stepBody(build, /Step 8 — Plan Verify/);
    const first = step8.split("\n").findIndex((l) => /^1\. /.test(l));
    expect(step8.split("\n").slice(0, first).join("\n")).toContain("§ Pending takeovers");
    // Step 7 runs a takeover group the holistic fix added: its code, verify and tick.
    const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    expect(step10).not.toContain("§ Pending takeovers");
    expect(step10).not.toContain("re-run Step 10");
    // The engine routes a holistic pause to Step 7 while a takeover task is unticked.
    expect(section(build, /Decision Pause/)).toContain(
      "a printed Step 7 runs a takeover group's code first",
    );
    // A gate re-run records the pending takeover's tests before the gate runs.
    const jump = section(build, /Decision Pause/)
      .split("\n")
      .filter((l) => /`rerunFrom` = /.test(l));
    expect(jump).toHaveLength(2);
    for (const line of jump) expect(line).toContain("run § Pending takeovers");
  });
});

describe("build gaps-fix source checks", () => {
  const build = workflow("build");

  it("bkit-build gaps-fix source checks measure from the previous step, never HEAD~1", () => {
    expect(build).not.toContain("--base=HEAD~1");
    // The engine's post-fix check measures from the step before the repair.
    expect(
      commandLines(build, "branches scan-diff").filter((l) => l.includes("--since-step")),
    ).toEqual([]);
    const [step9, step10] = [
      stepBody(build, /Step 9 — /),
      stepBody(build, /Step 10 — Plan Verify Holistic/),
    ];
    const in9 = commandLines(step9, "loops next");
    expect(in9).toHaveLength(2);
    for (const line of in9) expect(line).toContain("--loop={LOOP}");
    expect(step9.indexOf("5. Route the completed fix")).toBeGreaterThan(
      step9.indexOf("--step=build-plan-gaps-remediate-holistic"),
    );
    const in10 = commandLines(step10, "loops next");
    expect(in10).toHaveLength(1);
    expect(in10[0]).toContain("--loop=holistic");
    expect(step10.indexOf("loops next")).toBeGreaterThan(
      step10.indexOf("--step=build-holistic-gate"),
    );
    const router = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "engine", "commands", "workflow", "loops.ts"),
      "utf-8",
    );
    expect(router).toContain("stepBase({ cwd: root, file, step: loop.fix })");
    expect(router).not.toContain("HEAD~1");
  });

  it("Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff", () => {
    const cases = [
      {
        label: "Step 8",
        body: stepBody(build, /Step 8 — Plan Verify/),
        finishStep: "build-plan-verify",
        nextBoundary: /\n\d+\. Route:/,
      },
      {
        label: "Step 10",
        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
        finishStep: "build-plan-verify-holistic",
        nextBoundary: /tests run --gate=/,
      },
    ];
    for (const { label, body, finishStep, nextBoundary } of cases) {
      expect(
        verifyTickCommittedAtBoundary(body, finishStep, nextBoundary),
        `${label}: tasks tick must be folded into or committed at ${finishStep} before the fix round plan scan-diff`,
      ).toBe(true);
    }
  });

  it("build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0", () => {
    const fakeBkit = [
      "fake_bkit() {",
      '  printf "%s\\n" "$*" >&2',
      '  return "$LOOPS_RC"',
      "}",
    ].join("\n");

    const cases = [
      { label: "Step 9", body: stepBody(build, /Step 9 — /), loop: "--loop={LOOP}" },
      {
        label: "Step 10",
        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
        loop: "--loop=holistic",
      },
    ];

    for (const { label, body, loop } of cases) {
      const fences = [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
        .map((m) => m[1]!)
        .filter((b) => ["loops next", loop].every((text) => b.includes(text)));
      const fence = fences.at(-1);
      expect(fence, `${label}: missing loops next bash fence`).toBeDefined();
      expect(fence, `${label}: no exit or cd in the routing block`).not.toMatch(/\bexit\b|\bcd\b/);
      const rendered = fence!
        .replaceAll("{BKIT}", "fake_bkit")
        .replaceAll("{STATUS}", "status.jsonl")
        .replaceAll("{OUTBOX}", os.tmpdir())
        .replaceAll("{GROUP_FLAG}", "--group=1")
        .replaceAll("{LOOP}", "verify")
        .replaceAll("{GROUP}", "1");

      const wrapperScript = [
        fakeBkit,
        rendered,
        "BLOCK_STATUS=$?",
        'printf "AFTER:%s:%s\\n" "$BLOCK_STATUS" "$(pwd)"',
      ].join("\n");
      const ran = spawnSync("sh", ["-c", wrapperScript], {
        encoding: "utf8",
        env: { ...process.env, LOOPS_RC: "0" },
      });
      expect(ran.status, `${label}: wrapper status`).toBe(0);
      expect(ran.stdout, `${label}: wrapper must continue after exit 0`).toMatch(/^AFTER:0:.+/m);
      expect(ran.stderr, `${label}: one routing call`).toContain("loops next");

      const strict = spawnSync("sh", ["-ec", `${fakeBkit}\n${rendered}`], {
        encoding: "utf8",
        env: { ...process.env, LOOPS_RC: "2" },
      });
      expect(strict.status, `${label}: sh -e keeps a router failure`).toBe(2);
    }
  });

  it("build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0", () => {
    const cases = [
      { label: "Step 9", body: stepBody(build, /Step 9 — /), fixedVar: "VERIFY_FIXED" },
      {
        label: "Step 10",
        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
        fixedVar: "HOLISTIC_FIXED",
      },
    ];

    for (const { label, body, fixedVar } of cases) {
      // The engine reads `Fixed` itself, so the prose holds no Fixed route to order against.
      expect(body, `${label}: Fixed is the engine's`).not.toContain(fixedVar);
      const route = body.slice(body.lastIndexOf("loops next"));
      expect(route, `${label}: missing first-match route`).toContain("Route on `LOOP_NEXT`:");
      const bullets = route.split("\n").filter((l) => /^\s*- \*\*(?:If|Else)\*\*/.test(l));
      expect(bullets.at(-1), `${label}: last route is Failure Path`).toMatch(
        /^\s*- \*\*Else\*\* → \*\*Failure Path\*\*\.$/,
      );
      expect(bullets.length, `${label}: continue and pause routes precede it`).toBeGreaterThan(2);
    }
  });
});

function verifyTickCommittedAtBoundary(
  body: string,
  finishStep: string,
  nextBoundary: RegExp,
): boolean {
  const finishLine = commandLines(body, "steps finish").find((l) =>
    l.includes(`--step=${finishStep} `),
  );
  const finishAt = body.indexOf(`--step=${finishStep} `);
  if (!finishLine || finishAt < 0) return false;
  const beforeFinish = body.slice(0, finishAt);
  const afterFinish = body.slice(finishAt);
  const ticksAfter = commandLines(afterFinish, "tasks tick");
  if (ticksAfter.length === 0) {
    return (
      commandLines(beforeFinish, "tasks tick").length > 0 ||
      finishLine.includes("--plan=") ||
      /--tick\b/.test(finishLine)
    );
  }
  const boundaryMatch = nextBoundary.exec(afterFinish);
  if (!boundaryMatch) return false;
  const betweenFinishAndFix = afterFinish.slice(0, boundaryMatch.index);
  return (
    ticksAfter.every((l) => l.includes("--commit")) || /\bgit commit\b/.test(betweenFinishAndFix)
  );
}

describe("Owner Answers comment posts", () => {
  const statusFlag = '--file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"';

  it("plan and design post the Owner Answers comment with the run's status file before the round's commit", () => {
    for (const [name, heading, answers] of [
      ["plan", /Step 8 — Close Workflow/, "plan-answers.md"],
      ["design", /Step 12 — Close Workflow/, "design-answers.md"],
    ] as const) {
      const lines = stepBody(workflow(name), heading).split("\n");
      const post = lines.findIndex((l) =>
        new RegExp(`issues comment --post.*--body-file="\\{OUTBOX\\}/${answers}"`).test(l),
      );
      expect(post, `${name}: no Owner Answers post`).toBeGreaterThanOrEqual(0);
      expect(lines[post]).toContain(statusFlag);
      expect(lines[post]).not.toContain("--session-dir");
      const commit = lines.findIndex((l) => l.startsWith("   - Commit `docs/plans/"));
      expect(commit, `${name}: no round commit bullet`).toBeGreaterThanOrEqual(0);
      expect(post).toBeLessThan(commit);
    }
    const route = stepBody(workflow("plan"), /Step 8 — Close Workflow/);
    expect(route).toContain("**If** exit 0 → the next bullet.");
  });
});

function callRenderedWorkflowHeader(rendered: string): string {
  const fn: unknown = Reflect.get(trackersMod, "renderedWorkflowHeader");
  if (typeof fn !== "function") throw new Error("renderedWorkflowHeader is not exported");
  return String(Reflect.apply(fn, undefined, [rendered]));
}

describe("rendered workflow header ceiling", () => {
  it("keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header", () => {
    expect(typeof Reflect.get(trackersMod, "renderedWorkflowHeader")).toBe("function");
    for (const name of ALL) {
      for (const tracker of ["github", "linear", "jira", "none"] as const) {
        const rendered = substituteWorkflow(workflow(name), tracker).output;
        const header = callRenderedWorkflowHeader(rendered);
        expect(header.length, `${name} (${tracker})`).toBeGreaterThan(0);
        expect(header.length, `${name} (${tracker})`).toBeLessThan(20_000);
      }
    }
    const oversized = `---\nname: synthetic\n---\n${"x".repeat(20_001)}\n## Step 1\nbody\n`;
    expect(callRenderedWorkflowHeader(oversized).length).toBeGreaterThanOrEqual(20_001);
  });
});

describe("challenge reviewer prompts", () => {
  const prompt = (name: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");

  /** The Output format task block with each placeholder filled the way a reviewer would. */
  const filledBlock = (text: string, file: string): string => {
    const format = text.slice(text.indexOf("**Output format:**"));
    const block = /<!-- bkit:task \{N\} start -->[\s\S]*?<!-- bkit:task \{N\} end -->/.exec(
      format,
    )![0];
    return block
      .replace(/`\{file\}:\{line\}`/g, `\`${file}:1\``)
      .replace(/\{([^{}|]+(?:\|[^{}|]+)+)\}/g, (_m, options: string) => options.split("|").pop()!)
      .replace(/\{N\}/g, "1")
      .replace(/\{[^{}]+\}/g, "fixed text");
  };

  it("each challenge prompt's Output format task block parses with a Goal mark", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "challenge-goal-"));
    try {
      fs.writeFileSync(path.join(dir, "target.ts"), "export const x = 1;\n");
      for (const [name, lastGoal] of [
        ["bkit-build-challenge-1", "out"],
        ["bkit-build-challenge-2", "unnamed-attacker"],
      ] as const) {
        const text = prompt(name);
        expect(text, `${name} lists the Goal options`).toMatch(/\*\*Goal:\*\* \{[^{}]*\}/);
        const report = [
          "Verdict: CONCERNS",
          "Failures: 0",
          "",
          "<!-- verdict:end -->",
          "",
          "# Build Challenge",
          "",
          "## Findings Log",
          "",
          filledBlock(text, "target.ts"),
          "",
        ].join("\n");
        const findings = parseFindings(report, name, dir);
        expect(findings, name).toHaveLength(1);
        expect(findings[0]!.severity).toBe("LOW");
        expect(findings[0]!.goal, `${name} goal`).toBe(lastGoal);
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("the security challenge prompt still checks the rest of the OWASP Top 10", () => {
    const text = prompt("bkit-build-challenge-2");
    const start = text.search(/^6\. Explore each security vector/m);
    expect(start, "Process step 6 exists").toBeGreaterThanOrEqual(0);
    const step6 = /^6\. Explore each security vector[\s\S]*?(?=^7\. )/m.exec(text)?.[0];
    expect(step6).toMatch(/^ {3}- OWASP: /m);
  });

  it("the security challenge prompt still has an Input validation line", () => {
    const text = prompt("bkit-build-challenge-2");
    const step6 = /^6\. Explore each security vector[\s\S]*?(?=^7\. )/m.exec(text)?.[0];
    expect(step6, "Process step 6 exists").toBeDefined();
    const line = step6!.split("\n").find((l) => l.includes("Input validation:"));
    expect(line, "step 6 has an Input validation line").toBeDefined();
  });

  it("neither challenge prompt describes the review as an attack", () => {
    for (const name of ["bkit-build-challenge-1", "bkit-build-challenge-2"]) {
      const text = prompt(name);
      expect(text, name).not.toMatch(/as an attacker|exploit scenario|security researcher/i);
      for (const line of [/^description: (.*)$/m, /^\*\*Role:\*\* (.*)$/m]) {
        expect(line.exec(text)?.[1], `${name} ${line}`).toMatch(
          /checking the project's own diffs .* before they ship\.$/,
        );
      }
    }
  });

  it("Step 11 launches every required reviewer and fails the run on a launched reviewer's refusal", () => {
    const step = stepBody(workflow("build"), /Step 11 — Build Challenge/);
    const launch = step.indexOf("Launch these subagents in parallel");
    const start = step.indexOf("Launch every required reviewer, even one you expect to refuse.");
    const refusal = /\*\*If\*\* a launched reviewer refuses → .*$/m.exec(step);
    expect(launch).toBeGreaterThanOrEqual(0);
    expect(start).toBeGreaterThan(launch);
    expect(refusal?.[0]).toContain("clear `NEXT_STEP`");
    expect(refusal?.[0]).toContain("**Failure Path**");
    expect(refusal?.[0]).toContain("word for word");
    expect(refusal!.index).toBeLessThan(step.indexOf("Apply **Interrupted review** recovery"));
  });
});

describe("challenge trend pause recommendation", () => {
  it("a challenge trend pause recommends Fix now for every CRITICAL or HIGH task", () => {
    const text = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "workflows", "bkit-build.md"),
      "utf-8",
    );
    const start = text.indexOf("`PAUSE_QUESTION` = `CHALLENGE`");
    expect(start, "the CHALLENGE items block exists").toBeGreaterThanOrEqual(0);
    const end = text.indexOf("`PAUSE_QUESTION` = `TESTS_LOOP`", start);
    const block = text.slice(start, end);
    expect(block).toMatch(/`CRITICAL`/);
    expect(block).toMatch(/`HIGH`/);
    expect(block).toMatch(/Recommended: B\) Fix now/);
  });
});

describe("plan conversion goal sections", () => {
  it("plan conversion creates every goal section the challenge reviewers judge against", () => {
    expect(BRIEF_SECTIONS).toEqual(["Context", "Narrative", "Success Criteria", "Out of Scope"]);
    const text = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-convert.md"),
      "utf-8",
    );
    const start = text.indexOf("3. Set up the plan file:");
    const end = text.indexOf("\n4. ", start);
    expect(start, "Process step 3").toBeGreaterThanOrEqual(0);
    const step3 = text.slice(start, end);
    for (const name of BRIEF_SECTIONS)
      expect(step3, `step 3 names ## ${name}`).toContain(`## ${name}`);
  });
});

describe("Decision Pause routing and Debug loop questions live in the engine", () => {
  const ROUTE_ARGS =
    'decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"';
  /** The index's `#### Decision Pause` section: its heading to the next `#### ` or `### ` heading. */
  const indexSection = (index: string) => {
    const lines = index.split("\n");
    const start = lines.findIndex((l) => l === "#### Decision Pause");
    const end = lines.findIndex((l, i) => i > start && /^#{3,4} /.test(l));
    return lines.slice(start, end).join("\n");
  };
  const conditionLines = (text: string) =>
    text.split("\n").filter((l) => /\*\*(?:If|Else)\*\*/.test(l)).length;

  it("bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed", () => {
    const build = workflow("build");
    const pause = section(build, /Decision Pause/);
    expect(pause).toContain(ROUTE_ARGS);
    expect(pause).not.toContain("decisions skip");
    expect(pause).not.toContain("tasks tick");
    expect(pause).not.toContain("counters grant");
    expect(build).not.toContain("--source-changed");
    // The route the engine prints is held, and the gate re-run jumps keep their PASS holds.
    expect(pause).toMatch(/`DECISION_ROUTE`/);
    expect(pause).toMatch(/`gateRerun` = true[^\n]*`rerunFrom` = `verify`[^\n]*Step 8 sub-step 7/);
    expect(pause).toMatch(
      /`gateRerun` = true[^\n]*`rerunFrom` = `holistic`[^\n]*Step 10 sub-step 4/,
    );
    expect(stepBody(build, /Step 8 — Plan Verify/)).toContain("as `VERIFY_VERDICT`");
    expect(stepBody(build, /Step 10 — Plan Verify Holistic/)).toContain("as `HOLISTIC_VERDICT`");
    // No prose route table: no line picks a step from the route and `From:`.
    const table = pause
      .split("\n")
      .filter((l) =>
        /`DECISION_ROUTE` = `(?:retry|continue|verify|holistic|summary)`.*Step \d+/.test(l),
      );
    expect(table).toEqual([]);
    // Resume's Gate rerun asks the engine for the route too.
    expect(bulletBlock(build, "Resume")).toContain("decisions route");
    expect(bulletBlock(build, "Resume")).not.toMatch(/with no `counters grant`/);
  });

  it("bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table", () => {
    const pause = section(workflow("build"), /Decision Pause/);
    expect(conditionLines(pause)).toBeLessThan(72);
    expect(conditionLines(pause)).toBeLessThan(76);
    // The engine's table holds every route the prose used to list.
    expect(Object.keys(DECISION_ROUTES.build!.routes).sort()).toEqual([
      "challenge",
      "continue",
      "fix",
      "holistic",
      "plan",
      "retry",
      "summary",
      "tests",
      "verify",
    ]);
    // The workflow index no longer lists the routes: it names the command and the table.
    const index = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", ".bkit", "workflows.md"),
      "utf-8",
    );
    const decisionSection = indexSection(index);
    expect(decisionSection).toContain("decisions route");
    expect(decisionSection).toContain("DECISION_ROUTES");
    expect(decisionSection).not.toContain("--source-changed");
    expect(decisionSection).not.toMatch(/`continue`[^\n]*Step 11|Step 15[^\n]*`summary`/);
  });

  it("bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options", () => {
    const debug = workflow("debug");
    const loop = section(debug, /Loop Question/);
    expect(loop).toContain(
      'decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}',
    );
    expect(loop).not.toContain("counters progress");
    expect(loop).not.toContain("**Q1 —");
    expect(debug).not.toContain("LOOP_FIX");
    // The wait the question records stays as it was.
    expect(loop).toContain("--type=owner-pause --field=reason=loop");
    // Every answer the debug workflow offers still changes something.
    const allowed = new Set(["Stop", "Try again"]);
    const offered = [...loop.matchAll(/^[ \t]*[A-Z]\) ([^\n]+?) — /gm)].map((m) =>
      String(m[1]).trim(),
    );
    expect(offered.filter((o) => !allowed.has(o))).toEqual([]);
  });

  it("bkit-build resumes missing verification commits through full verification and fresh verdicts", () => {
    const build = workflow("build");
    const resume = bulletBlock(build, "Resume");
    const pause = section(build, /Decision Pause/);
    // Resume reads the signal before any open-decision branch; the pause before it asks or answers.
    expect(resume).toContain("verificationRecovery");
    expect(resume.indexOf("verificationRecovery")).toBeLessThan(
      resume.indexOf("**Open decision:**"),
    );
    expect(pause).toContain("verificationRecovery");
    expect(pause.indexOf("verificationRecovery")).toBeLessThan(
      pause.indexOf("decisions apply --by=owner"),
    );
    // The recovery path runs the full check from its first sub-step and never answers the old pause.
    const lines = build.split("\n").filter((l) => l.includes("verificationRecovery"));
    expect(lines.length).toBeGreaterThanOrEqual(2);
    for (const line of lines) {
      expect(line).toMatch(/sub-step 1/);
      expect(line).not.toMatch(/--rerun|apply --by=rerun|decisions skip/);
      expect(line).not.toMatch(/synthes/i);
    }
    // The saved verdicts and the gate-only holds stay with the gate-only path.
    expect(build).toMatch(/fresh|newly recorded/i);
    expect(resume).toMatch(/decisions route --rerun|--rerun/);
  });

  it("bkit-build Limits line names decisions route as the allowance grant", () => {
    const limits = workflow("build")
      .split("\n")
      .find((l) => l.startsWith("- **Limits:**"));
    expect(limits, "the header's Limits line").toBeDefined();
    expect(limits).toContain("`bkit decisions route`");
    expect(limits).not.toContain("bkit counters grant");
  });

  it("gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests", () => {
    const build = workflow("build");
    // The gate command is held with the other routing output, then handed on by Step 9 only on FAIL.
    expect(build).toMatch(
      /hold `gateVerdict` as `GATE_VERDICT`[^\n]*`gateCommand` as `GATE_COMMAND`/,
    );
    const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
    const context = step9
      .split("\n")
      .find((l) => l.includes("Context: Build phase. For verify, Group"));
    expect(context, "Step 9's remediation context line").toBeDefined();
    expect(context).toMatch(/With `GATE_VERDICT` = FAIL, supply `\{GATE_COMMAND\}`/);
    expect(context).toContain("`Group gate` for verify");
    expect(context).toContain("`Holistic gate` for holistic");
    // No other line hands the gate command to the helper, so a passed or skipped gate never does.
    const handing = step9.split("\n").filter((l) => l.includes("{GATE_COMMAND}"));
    expect(handing).toHaveLength(1);
    expect(step9).not.toMatch(/GATE_VERDICT` (?:=|!=) (?:PASS|SKIPPED)/);
    // The fallback helper receives the same gate only when one was supplied.
    expect(step9).toMatch(/append `--who="\{HELPER_WHO\}"` to its supplied gate/);
    // Step 9 hands the resume read back to the engine instead of routing on an old value.
    expect(step9).toContain("without routing this resume-only read");

    const step14 = stepBody(build, /Step 14 — Failure Remediate/);
    expect(step14).toContain("**Run only if** Step 12 tests FAIL.");
    // The restore read names the engine's tests loop and routes nothing.
    expect(step14).toMatch(/loops next[^\n]*--loop=tests/);
    expect(step14).toContain("This resume-only read does not route.");
    // After the repair the run goes back to a fresh Step 12 and routes on none of the old results.
    expect(step14).toContain("Finish, then re-run Step 12:");
    expect(step14).not.toMatch(/TEST_VERDICT|LOOP_NEXT|GATE_VERDICT/);
    expect(step14).toContain("--attempt-of=build-run-tests:current");
    // Step 12 is where the fresh round is judged and where a pause or fix is routed.
    const step12 = stepBody(build, /Step 12 — Run Tests/);
    expect(step12).toContain("Hold `attempt` as `TEST_ATTEMPT`");
    expect(step12).toContain("**If** `LOOP_NEXT` = fix → Step 13.");
  });

  it("plan review clears a stale loop before entering Decision Pause", () => {
    const body = stepBody(workflow("build"), /Step 4 —/);
    const pause = body.split("\n").find((l) => l.includes("`PAUSE_QUESTION` = `PLAN_REVIEW`"));
    expect(pause, "Step 4's plan review pause line").toBeDefined();
    expect(pause).toMatch(
      /clear `PAUSE_LOOP`[^\n]*`PAUSE_QUESTION` = `PLAN_REVIEW`[^\n]*\*\*Decision Pause\*\*/,
    );
  });
});

describe("plan reviewer smaller-alternative finding", () => {
  it("the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-plan-review-1.md"),
      "utf-8",
    );
    const line = prompt.split("\n").find((l) => l.includes("smaller alternative"));
    expect(line, "no smaller-alternative line").toBeDefined();
    expect(line!).toMatch(/source design/i);
    expect(line!).toMatch(/already/i);
    expect(line!).toMatch(/already asks/i);
    expect(line!).toMatch(/owner decision/i);
    expect(line!).toContain("Open Questions & Assumptions");
  });

  it("the smaller-alternative checks skip every plan that has a source design", () => {
    const prompts = path.join(REPO_ROOT, ".bkit", "core", "prompts");
    const review = fs
      .readFileSync(path.join(prompts, "bkit-plan-review-1.md"), "utf-8")
      .split("\n")
      .find((l) => l.includes("smaller alternative"));
    expect(review, "no smaller-alternative line in bkit-plan-review-1").toBeDefined();
    expect(review!).toMatch(/source design exists|no source design/i);
    const generate = fs
      .readFileSync(path.join(prompts, "bkit-plan-generate.md"), "utf-8")
      .split("\n")
      .find((l) => l.includes("**Smallest alternative:**"));
    expect(generate, "no Smallest alternative bullet in bkit-plan-generate").toBeDefined();
    expect(generate!).toMatch(/source design exists|no source design/i);
  });

  it("the plan reviewer's smaller-alternative question defaults to the plan as written", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-plan-review-1.md"),
      "utf-8",
    );
    const line = prompt.split("\n").find((l) => l.includes("smaller alternative"));
    expect(line, "no smaller-alternative line").toBeDefined();
    expect(line!).toMatch(/Default if unanswered:[^\n]*plan as written/);
  });

  it("the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-convert.md"),
      "utf-8",
    );
    const line = prompt.split("\n").find((l) => l.includes("`Smallest fix`"));
    expect(line, "no Smallest fix line").toBeDefined();
    expect(line!).toMatch(/the issue as written/);
    expect(line!).toMatch(/owner choice/i);
    expect(line!).toMatch(/safeguard/i);
    expect(line!).toMatch(/\btest\b/i);
    expect(line!).toMatch(/observability/i);
  });

  it("the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-plan-generate.md"),
      "utf-8",
    );
    const line = prompt.split("\n").find((l) => l.includes("**Smallest alternative:**"));
    expect(line, "no Smallest alternative bullet").toBeDefined();
    expect(line!).toMatch(/safeguard/i);
    expect(line!).toMatch(/observability/i);
    expect(line!).toMatch(/Default if unanswered:[^\n]*plan as written/);
  });
});

describe("verify ceiling record exemption", () => {
  const verifyPrompt = (): string =>
    fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-verify.md"),
      "utf-8",
    );
  const step9Bullet = (): string => {
    const text = verifyPrompt();
    const step9 = text.slice(text.indexOf("\n9. For each task"));
    const lines = step9.split("\n");
    const idx = lines.findIndex((l) => l.includes("bkit-text-ceiling.json"));
    expect(idx, "no ceiling bullet under step 9").toBeGreaterThanOrEqual(0);
    const indent = /^(\s*)/.exec(lines[idx]!)![1]!.length;
    const block = [lines[idx]!];
    for (let i = idx + 1; i < lines.length; i += 1) {
      const line = lines[i]!;
      if (line.trim() === "") break;
      if (/^(\s*)/.exec(line)![1]!.length <= indent) break;
      block.push(line);
    }
    return block.join("\n");
  };

  it("holistic integration step exempts a reason-carrying ceiling raise", () => {
    const text = verifyPrompt();
    const start = text.indexOf("7. **If** `Mode` = `Holistic`");
    const end = text.indexOf("8. **If** a test-first audit report");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const step7 = text.slice(start, end);
    expect(step7).toContain("bkit-text-ceiling.json");
    expect(step7).toContain("`reason`");
    expect(step7).toMatch(/no gap/);
  });

  it("verify's ceiling bullet says a lowered ceiling is no gap", () => {
    const bullet = step9Bullet();
    const sentences = bullet.split(/(?<=\.)\s+/);
    const lowered = sentences.find((s) => /lowered ceiling/i.test(s));
    expect(lowered, "no sentence about a lowered ceiling").toBeDefined();
    expect(lowered!).toMatch(/no gap/i);
    expect(lowered!).not.toMatch(/keep their gap status/);
    expect(bullet).toMatch(/raise with no `reason` change/);
    expect(bullet).toMatch(/keep their gap status/);
  });

  it("verify reads the ceiling record from git when a partial diff leaves it out", () => {
    const bullet = step9Bullet();
    expect(bullet).toContain("`git diff`");
    expect(bullet).toContain("not shown whole");
  });

  it("holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet", () => {
    const text = verifyPrompt();
    const start = text.indexOf("7. **If** `Mode` = `Holistic`");
    const end = text.indexOf("8. **If** a test-first audit report");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const step7 = text.slice(start, end);
    const bullet = step7.split("\n").find((l) => l.includes("bkit-text-ceiling.json"));
    expect(bullet, "no ceiling bullet under step 7").toBeDefined();
    expect(bullet!).toContain("bkit-text-ceiling.json");
    expect(bullet!).toContain("`reason`");
    expect(bullet!).toMatch(/no gap/);
    expect(bullet!).not.toMatch(/not a gap/);
    const coversRules = [
      /task-check `bkit-text-ceiling\.json` rule/i.test(bullet!),
      [/partial diff coverage|not shown whole|git diff/i, /\blowered\b/i].every((re) =>
        re.test(bullet!),
      ),
    ].some(Boolean);
    expect(
      coversRules,
      "step 7 ceiling bullet must point to the task-check ceiling rule or state both the partial-diff and lowered-ceiling rules",
    ).toBe(true);
  });

  it("verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json", () => {
    const bullet = step9Bullet();
    expect(bullet).toContain("partial diff coverage");
    expect(bullet).toContain("-- ':(glob)**/bkit-text-ceiling.json'");
    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+':\(glob\)\*\*\/bkit-text-ceiling\.json'/);
    expect(bullet).not.toContain("scripts/gate/bkit-text-ceiling.json");
    expect(bullet).not.toContain("origin/dev");
  });
});

describe("build challenge shared findings workflow shape", () => {
  let renders: readonly Readonly<{ label: string; body: string }>[] = [];

  beforeAll(() => {
    const source = workflow("build");
    renders = Object.freeze(
      (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
        const resolved = substituteWorkflow(source, tracker);
        expect(resolved.orphans, tracker).toEqual([]);
        return [
          { host: "claude", body: resolved.output },
          { host: "cursor", body: applyT2(applyT1(resolved.output)) },
          { host: "codex", body: applyCodexSkill(source, "bkit-build", tracker) },
          { host: "antigravity", body: applyAntigravitySkill(resolved.output, "bkit-build") },
          { host: "opencode", body: applyOpencodeCommand(resolved.output) },
        ].map(({ host, body }) => Object.freeze({ label: `${tracker}/${host}`, body }));
      }),
    );
  });

  it("bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const step11 = stepBody(body, /Step 11 — Build Challenge/);
      expect(commandLines(step11, "challenge merge"), label).toHaveLength(1);
      expect(commandLines(step11, "challenge gate"), label).toHaveLength(1);

      const reviewOpen = commandLines(step11, "review open");
      expect(reviewOpen.length, `${label}: Step 11 needs bkit review open`).toBeGreaterThanOrEqual(
        1,
      );
      expect(reviewOpen[0], label).toContain("--step=build-challenge");
      expect(reviewOpen[0], label).toContain("--artifact=");

      const reviewCheck = commandLines(step11, "review check");
      expect(
        reviewCheck.length,
        `${label}: Step 11 validate arm needs bkit review check`,
      ).toBeGreaterThanOrEqual(1);
      expect(reviewCheck[0], label).toContain("--step=build-challenge");

      const validateAt = step11.search(/`MERGE_ROUTE`\s*=\s*`validate`/);
      expect(validateAt, `${label}: Step 11 needs MERGE_ROUTE = validate arm`).toBeGreaterThan(-1);
      const validateArm = step11.slice(validateAt);
      expect(validateArm, label).toMatch(/sub-step 5/);
      expect(validateArm, label).toContain("Failure Path");
    }
  });

  const pauseItemBlock = (pause: string, question: string, label: string): string => {
    const start = pause.search(new RegExp(`\`PAUSE_QUESTION\`\\s*=\\s*\`${question}\``));
    expect(start, `${label}: Decision Pause needs ${question} items`).toBeGreaterThan(-1);
    const tail = pause.slice(start);
    const nextIdx = tail.search(/\n\s*-\s+\*\*If\*\*\s+`PAUSE_QUESTION`|\n\s*`\{COUNT_FLAGS\}`/);
    return nextIdx > 0 ? tail.slice(0, nextIdx) : tail;
  };

  it("bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const summary = stepBody(body, /Step 15 — Summary/);
      const firstSkip = summary.split("\n").find((line) => line.includes("**Skip if**"));
      expect(firstSkip, label).toContain("`Question: UNPROVEN`");

      const reviewOpen = commandLines(summary, "review open");
      expect(reviewOpen.length, `${label}: Step 15 needs bkit review open`).toBeGreaterThanOrEqual(
        1,
      );
      expect(reviewOpen[0], label).toContain("--step=build-challenge");
      expect(reviewOpen[0], label).toContain("--file=");

      expect(summary, label).toMatch(/`PAUSE_POINT`\s*=\s*`build\.challenge`/);
      expect(summary, label).toMatch(
        /`PAUSE_QUESTION`\s*=\s*`UNSETTLED`[^\n]*\*\*Decision Pause\*\*/,
      );
      expect(summary, label).toContain("`Question: UNSETTLED`");
      expect(summary, label).toMatch(/build-challenge/);

      const pause = section(body, /Decision Pause/);
      const unsettledBlock = pauseItemBlock(pause, "UNSETTLED", label);
      expect(unsettledBlock, label).toContain("Try again");
      expect(unsettledBlock, label).toContain("Stop");
      expect(unsettledBlock, label).toMatch(/no `Accept`|without `Accept`|hard blocker/i);
      expect(unsettledBlock, label).toMatch(/Task \{N\} \{id\} \[\{loc(?:ation)?\}\]/);

      const step4 = pause.slice(
        pause.indexOf("\n4. Ask the owner"),
        pause.indexOf("\n5. Apply each decision"),
      );
      expect(step4, label).toMatch(/`UNSETTLED`[^\n]*step 6|`Try again`[^\n]*step 6/);
    }
  });

  it("bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const pause = section(body, /Decision Pause/);
      const challengeBlock = pauseItemBlock(pause, "CHALLENGE", label);
      expect(challengeBlock, label).toMatch(/`Task \{N\} \{id\} \[\{loc(?:ation)?\}\]`/);
      expect(challengeBlock, label).toMatch(/`\{id\} \[\{loc(?:ation)?\}\]`/);
    }
  });

  it("bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const step11 = stepBody(body, /Step 11 — Build Challenge/);
      expect(step11, label).toMatch(
        /`PAUSE_QUESTION`\s*=\s*`CHECK_HARM`[^\n]*\*\*Decision Pause\*\*/,
      );
      expect(step11, label).toMatch(/`PAUSE_POINT`\s*=\s*`build\.challenge`/);

      const pause = section(body, /Decision Pause/);
      const checkHarmBlock = pauseItemBlock(pause, "CHECK_HARM", label);
      expect(checkHarmBlock, label).toContain("Run check");
      expect(checkHarmBlock, label).toContain("Skip check");
      expect(checkHarmBlock, label).toContain("Stop");

      const step4 = pause.slice(
        pause.indexOf("\n4. Ask the owner"),
        pause.indexOf("\n5. Apply each decision"),
      );
      expect(step4, label).toMatch(/(?:`CHECK_HARM`|`Run check`[^\n]*`Skip check`)[^\n]*step 6/);
      expect(step4, label).toMatch(/`Stop`[^\n]*step 7/);

      const resume = bulletBlock(body, "Resume");
      expect(resume, label).toMatch(
        /`Question: UNSETTLED`[^\n]*`build\.challenge`|`UNSETTLED`[^\n]*`build\.challenge`/,
      );
      expect(resume, label).toMatch(
        /`Question: UNPROVEN`[^\n]*`build\.verify`|`UNPROVEN`[^\n]*`build\.verify`/,
      );
      expect(resume, label).toContain("Step 11 sub-steps 2 and 5");
    }
  });

  it("bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const step11 = stepBody(body, /Step 11 — Build Challenge/);
      const reviewOpen = commandLines(step11, "review open");
      expect(reviewOpen[0], label).toContain("--round={CHALLENGE_ROUND}");

      expect(step11, label).toContain("`validationFindings`");

      const reviewCheck = commandLines(step11, "review check");
      expect(reviewCheck[0], label).toContain("--evidence-file=");
      expect(reviewCheck[0], label).toContain("--run=");

      const validateAt = step11.search(/`MERGE_ROUTE`\s*=\s*`validate`/);
      const validateArm = step11.slice(validateAt);
      const checkHarmIdx = validateArm.indexOf("CHECK_HARM");
      const setValidatedIdx = validateArm.search(
        /set\s+`CHALLENGE_VALIDATED`\s*=\s*`CHALLENGE_ROUND`/i,
      );
      expect(checkHarmIdx, label).toBeGreaterThan(-1);
      expect(setValidatedIdx, label).toBeGreaterThan(checkHarmIdx);
    }
  });

  it("bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const step11 = stepBody(body, /Step 11 — Build Challenge/);
      const reviewCheck = commandLines(step11, "review check");
      expect(reviewCheck.length, `${label}: Step 11 needs review check`).toBeGreaterThanOrEqual(1);
      for (const line of reviewCheck) {
        expect(line, label).toContain("--key='{FINDING_KEY}'");
        expect(line, label).toContain("--why='{CHECK_WHY}'");
        expect(line, label).toContain("--run='{CHECK_RUN}'");
        expect(line, label).not.toContain('--key="{FINDING_KEY}"');
        expect(line, label).not.toContain('--why="{CHECK_WHY}"');
        expect(line, label).not.toContain('--run="{CHECK_RUN}"');
      }
    }
  });

  it("build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion", () => {
    expect(renders).toHaveLength(4 * 5);
    for (const { label, body } of renders) {
      const reviewCheck = commandLines(stepBody(body, /Step 11 — Build Challenge/), "review check");
      expect(reviewCheck.length, `${label}: Step 11 needs review check`).toBeGreaterThanOrEqual(1);
      for (const line of reviewCheck) {
        for (const [flag, name] of [
          ["key", "FINDING_KEY"],
          ["why", "CHECK_WHY"],
          ["run", "CHECK_RUN"],
          ["evidence-file", "EVIDENCE_FILE"],
        ] as const) {
          expect(line, `${label}: ${flag}`).toContain(`--${flag}='{${name}}'`);
          expect(line, `${label}: ${flag}`).not.toContain(`--${flag}="{${name}}"`);
        }
      }
    }
  });
});

describe("verify and challenge Fixable rules", () => {
  const readPrompt = (name: string): string =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");

  it("plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices", () => {
    const text = readPrompt("bkit-build-plan-verify");
    const step4Start = text.indexOf("4. Update **Create**");
    const step5Start = text.indexOf("5. Determine `Mode`");
    expect(step4Start).toBeGreaterThanOrEqual(0);
    expect(step5Start).toBeGreaterThan(step4Start);
    const step4 = text.slice(step4Start, step5Start);

    expect(step4).toMatch(/`Fixable: false`[^\n]*choice nobody has made/i);
    expect(step4).toMatch(
      /planned test made wrong by a fix[^\n]*`Fixable: true`[^\n]*takeover task/i,
    );
    expect(step4).toMatch(/recorded owner decision[^\n]*`Fixable: true`[^\n]*decision key/i);

    const step7Start = text.indexOf("7. **If** `Mode` = `Holistic`");
    const step8Start = text.indexOf("8. **If** a test-first audit report");
    expect(step7Start).toBeGreaterThanOrEqual(0);
    expect(step8Start).toBeGreaterThan(step7Start);
    const step7 = text.slice(step7Start, step8Start);
    expect(step7).not.toContain("choice the plan does not make");
    expect(step7).toMatch(/log-entry `Fixable: false` rule|choice nobody has made/i);
  });

  it("bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking", () => {
    const text = readPrompt("bkit-build-plan-verify");
    const rule = text.split("\n").find((l) => /adversarial/i.test(l));
    expect(rule, "a line naming adversarial-only spellings").toBeDefined();
    // Unnamed adversarial-only spellings that need deliberate guard circumvention go to Notes.
    expect(rule).toMatch(/circumvent|bypass/i);
    expect(rule).toMatch(/`Notes`/);
    // The limit: only a DONE WHEN or TEST FIRST that names the spelling makes it a requirement.
    expect(rule).toMatch(/`DONE WHEN`/);
    expect(rule).toMatch(/`TEST FIRST`/);
    expect(rule).toMatch(/explicit/i);
    // Explicitly named requirements stay blocking when unmet.
    expect(text).toMatch(/explicitly named[^\n]*(gap|block|unmet)/i);
  });

  it("plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6", () => {
    const verify = readPrompt("bkit-build-plan-verify");
    expect(verify).toContain("Each entry ends `— Fixable: true` or `— Fixable: false`.");
    expect(verify).toContain(
      "because the workflow routes that gate. The holistic gate and the final run cover it after the last group.",
    );
    // Task 6's Notes line stays.
    expect(verify).toMatch(/adversarial[^\n]*`Notes`/i);

    const tests = readPrompt("bkit-build-plan-tests");
    expect(tests).toContain(
      "A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts.",
    );
    expect(tests).toContain("the rest of each block says what the test is for");
    expect(tests).toContain("as the state says");
    // Task 5's fixture allowance stays.
    expect(tests).toContain("tests/fixtures/");
  });

  it.each(["bkit-build-challenge-1", "bkit-build-challenge-2"])(
    "%s marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices",
    (name) => {
      const text = readPrompt(name);
      const step7Start = text.indexOf("7. Write one task block per finding");
      const step8Start = text.indexOf("8. Cross-reference each finding");
      expect(step7Start).toBeGreaterThanOrEqual(0);
      expect(step8Start).toBeGreaterThan(step7Start);
      const step7 = text.slice(step7Start, step8Start);

      expect(step7).toMatch(/`fixable: false`[^\n]*choice nobody has made/i);
      expect(step7).toMatch(
        /planned test made wrong by a fix[^\n]*`fixable: true`[^\n]*takeover task/i,
      );
      expect(step7).toMatch(/recorded owner decision[^\n]*`fixable: true`[^\n]*decision key/i);
      expect(step7).toMatch(/`class: architectural`[^\n]*`fixable: false`[^\n]*owner's decision/i);
    },
  );
});

describe("owner Stop writes full handover", () => {
  const bashBlocks = (text: string): string[] =>
    [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);
  const hasQuestionNoComment = (line: string): boolean =>
    line.includes("--question") && line.includes("--no-comment");
  const sliceUntil = (text: string, start: number, marker: string): string => {
    const end = text.indexOf(marker, start);
    return end > -1 ? text.slice(start, end) : text.slice(start);
  };

  it("bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    expect(loop).not.toMatch(
      /Create `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/debug-handover\.md` with/,
    );
    const diffAt = loop.indexOf(
      'context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover',
    );
    const invokeAt = loop.indexOf(
      "**Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:",
    );
    const handoverAt = loop.indexOf('"{BKIT}" workflows handover --post --workflow=debug');
    const lockAt = loop.indexOf('"{BKIT}" locks release --kind=workflow --workflow=debug');
    expect(diffAt).toBeGreaterThan(-1);
    expect(invokeAt).toBeGreaterThan(diffAt);
    expect(handoverAt).toBeGreaterThan(invokeAt);
    expect(lockAt).toBeGreaterThan(handoverAt);

    const subagent = loop.slice(invokeAt, handoverAt);
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`");
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`");
    expect(subagent).toContain("`tmp/bkit-diff-{FID}.md`");
    expect(subagent).toContain("Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.");
    expect(subagent).toContain(
      "Stopped by {the owner|the recommendation}; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.",
    );

    const blocks = bashBlocks(loop);
    const handoverBlock = blocks.find((b) => b.includes("workflows handover --post"));
    const lockBlock = blocks.find((b) => b.includes("locks release"));
    expect(handoverBlock).toBeDefined();
    expect(lockBlock).toBeDefined();
    expect(handoverBlock).not.toContain("locks release");
    expect(loop).toContain("NEVER run `workflows fail`");

    const handoverLines = loop
      .split("\n")
      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=debug'));
    expect(handoverLines.length).toBeGreaterThan(0);
    for (const line of handoverLines) {
      expect(line).toContain("--question");
    }
    expect(loop).toContain("labelsWrite");
    expect(loop).toContain("--no-comment");
    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);

    const step2 = stepBody(workflow("debug"), /Step 2 — Worktree Setup/);
    const exit8Start = step2.indexOf("exit 8 or 82");
    expect(exit8Start).toBeGreaterThan(-1);
    const locateAsk = sliceUntil(step2, exit8Start, "\n   - **Else**");
    expect(locateAsk).toMatch(/`RUNTIME_HEADLESS`\s*=\s*true[^\n]*\*\*Loop Question\*\* steps 5-6/);
    expect(locateAsk).toMatch(/`Stop`[^\n]*\*\*Loop Question\*\* steps 5-6/);
    expect(locateAsk).toContain("resumes at Step 2.");
  });

  it("bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover", () => {
    const pause = section(workflow("build"), /Decision Pause/);
    expect(pause).not.toMatch(
      /Create `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-handover\.md` =/,
    );
    const diffAt = pause.indexOf(
      'context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover',
    );
    const invokeAt = pause.indexOf(
      "**Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:",
    );
    const localHandoverAt = pause.indexOf(
      '"{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"',
    );
    const pushHandoverAt = pause.indexOf(
      '"{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"',
    );
    const lockAt = pause.indexOf('"{BKIT}" locks release --kind=workflow --workflow=build');
    expect(diffAt).toBeGreaterThan(-1);
    expect(invokeAt).toBeGreaterThan(diffAt);
    expect(localHandoverAt).toBeGreaterThan(invokeAt);
    expect(pushHandoverAt).toBeGreaterThan(localHandoverAt);
    expect(lockAt).toBeGreaterThan(pushHandoverAt);

    const subagent = pause.slice(invokeAt, localHandoverAt);
    expect(subagent).toContain("`docs/plans/{YYYYMM}/{FID}-plan.md`");
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`");
    expect(subagent).toContain(
      "`docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`",
    );
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/build-*.md`");
    expect(subagent).toContain("`tmp/bkit-diff-{FID}.md`");
    expect(subagent).toContain("Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.");
    expect(subagent).toContain(
      "Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.",
    );

    const blocks = bashBlocks(pause);
    for (const b of blocks.filter((x) => x.includes("workflows handover --post"))) {
      expect(b).not.toContain("locks release");
    }
    expect(blocks.some((b) => b.includes("locks release"))).toBe(true);
    expect(pause).toContain("NEVER run `workflows fail`");

    const handoverLines = pause
      .split("\n")
      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=build'));
    expect(handoverLines.length).toBeGreaterThanOrEqual(2);
    for (const line of handoverLines) {
      expect(line).toContain("--question");
    }
    expect(pause).toContain("labelsWrite");
    expect(pause).toContain("--no-comment");
    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
  });

  it("bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release", () => {
    const merge = section(workflow("ship"), /Merge Question/);
    expect(merge).not.toMatch(
      /create `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/ship-handover\.md` with/,
    );
    const diffAt = merge.indexOf(
      'context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover',
    );
    const invokeAt = merge.indexOf(
      "**Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:",
    );
    const handoverAt = merge.indexOf(
      '"{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"',
    );
    const lockAt = merge.indexOf('"{BKIT}" locks release --kind=workflow --workflow=ship');
    expect(diffAt).toBeGreaterThan(-1);
    expect(invokeAt).toBeGreaterThan(diffAt);
    expect(handoverAt).toBeGreaterThan(invokeAt);
    expect(lockAt).toBeGreaterThan(handoverAt);

    const subagent = merge.slice(invokeAt, handoverAt);
    expect(subagent).toContain("`{STATUS}`");
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md`");
    expect(subagent).toContain("`docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md`");
    expect(subagent).toContain("`tmp/bkit-diff-{FID}.md`");
    expect(subagent).toContain("Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.");
    expect(subagent).toContain(
      "Stopped by {the owner|the recommendation}; run stays IN_PROGRESS. /bkit-ship {FID} resumes at Step 10.",
    );
    expect(subagent).toContain("Next step: {NEXT_STEP}");

    const blocks = bashBlocks(merge);
    const handoverIdx = blocks.findIndex((b) => b.includes("workflows handover --post"));
    const lockIdx = blocks.findIndex((b) => b.includes("locks release"));
    expect(handoverIdx).toBeGreaterThan(-1);
    expect(lockIdx).toBeGreaterThan(handoverIdx);
    expect(blocks[handoverIdx]).not.toContain("locks release");
    expect(blocks[lockIdx]).not.toContain("workflows handover");

    const afterHandover = merge.slice(handoverAt);
    expect(afterHandover).toContain(
      "**If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.",
    );
    expect(afterHandover).toContain(
      "**Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.",
    );
    expect(afterHandover).not.toContain("**Failure Path**");
    expect(merge).toContain("NEVER run `workflows fail`");

    const handoverLines = merge
      .split("\n")
      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=ship'));
    expect(handoverLines.length).toBeGreaterThan(0);
    for (const line of handoverLines) {
      expect(line).toContain("--question");
    }
    expect(merge).toContain("labelsWrite");
    expect(merge).toContain("--no-comment");
    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
  });
});

describe("orchestrators settle open questions before close", () => {
  it("design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary", () => {
    const step10 = stepBody(workflow("design"), /Step 10 — Summary/);
    const resolveIdx = step10.indexOf("workflows promote --workflow=design");
    const summaryIdx = step10.indexOf("workflows summary --workflow=design");
    expect(resolveIdx).toBeGreaterThan(-1);
    expect(summaryIdx).toBeGreaterThan(resolveIdx);

    const settle = step10.slice(resolveIdx, summaryIdx);
    const decisionOrderIdx = settle.indexOf("Decision order");
    const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md");
    const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-design-update`/g)];
    expect(updateCalls).toHaveLength(1);
    const updateIdx = updateCalls[0]!.index;
    const recordLines = commandLines(settle, "decisions record");
    expect(recordLines.length).toBeGreaterThanOrEqual(1);
    const recordIdx = settle.indexOf("decisions record");

    expect(decisionOrderIdx).toBeGreaterThan(-1);
    expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
    expect(updateIdx).toBeGreaterThan(settledFileIdx);
    expect(recordIdx).toBeGreaterThan(updateIdx);

    expect(settle).toContain("Risks & Open Questions");
    expect(settle).toContain("## Settled questions");
    expect(settle).toContain("Settled:");
    expect(settle).toContain("Step:");
    expect(settle).toContain("Evidence:");
    expect(settle).toMatch(/Verdict.*FAIL.*Failure Path/s);

    const recordLine = recordLines.find((line) => line.includes("--point=design.questions"));
    expect(recordLine, "no decisions record --point=design.questions line").toBeDefined();
    expect(recordLine).toContain('--file="{STATUS}"');
    expect(recordLine).toContain("--workflow=design");
    expect(recordLine).toContain(
      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md"',
    );

    const gateIdx = step10.indexOf("### 🔒 Gate 10 — Summary");
    expect(gateIdx).toBeGreaterThan(-1);
    const gate = step10.slice(gateIdx);
    expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
  });

  it("plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary", () => {
    const step7 = stepBody(workflow("plan"), /Step 7 — Summary/);
    const resolveIdx = step7.indexOf("workflows promote --workflow=plan");
    const summaryIdx = step7.indexOf("workflows summary --workflow=plan");
    expect(resolveIdx).toBeGreaterThan(-1);
    expect(summaryIdx).toBeGreaterThan(resolveIdx);

    const settle = step7.slice(resolveIdx, summaryIdx);
    const decisionOrderIdx = settle.indexOf("Decision order");
    const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md");
    const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-plan-update`/g)];
    expect(updateCalls).toHaveLength(1);
    const updateIdx = updateCalls[0]!.index;
    const planCheckLines = commandLines(settle, "tests plan-check");
    expect(planCheckLines.length).toBeGreaterThanOrEqual(1);
    const planCheckIdx = settle.indexOf("tests plan-check");
    const recordLines = commandLines(settle, "decisions record");
    expect(recordLines.length).toBeGreaterThanOrEqual(1);
    const recordIdx = settle.indexOf("decisions record");

    expect(decisionOrderIdx).toBeGreaterThan(-1);
    expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
    expect(updateIdx).toBeGreaterThan(settledFileIdx);
    expect(planCheckIdx).toBeGreaterThan(updateIdx);
    expect(recordIdx).toBeGreaterThan(planCheckIdx);

    expect(settle).toContain("Open Questions & Assumptions");
    expect(settle).toContain("## Settled questions");
    expect(settle).toContain("bkit.workflows.plan.tasks");
    expect(settle).toContain("{PLAN_FINAL}");

    const planCheckLine = planCheckLines.find((line) => line.includes("--existence=refuse"));
    expect(planCheckLine, "no tests plan-check --existence=refuse line").toBeDefined();
    expect(settle).toMatch(/second exit 1[^\n]*\*\*Failure Path\*\*/);

    const recordLine = recordLines.find((line) => line.includes("--point=plan.questions"));
    expect(recordLine, "no decisions record --point=plan.questions line").toBeDefined();
    expect(recordLine).toContain('--file="{STATUS}"');
    expect(recordLine).toContain("--workflow=plan");
    expect(recordLine).toContain(
      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md"',
    );

    const gateIdx = step7.indexOf("### 🔒 Gate 7 — Summary");
    expect(gateIdx).toBeGreaterThan(-1);
    const gate = step7.slice(gateIdx);
    expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
  });

  it("plan and design take an owner override of a settled question through the Owner answers round", () => {
    for (const [name, heading, point, summaryFile, answersFile] of [
      [
        "design",
        /Step 12 — Close Workflow/,
        "design.questions",
        "design-summary.md",
        "design-answers.md",
      ],
      ["plan", /Step 8 — Close Workflow/, "plan.questions", "plan-summary.md", "plan-answers.md"],
    ] as const) {
      const close = stepBody(workflow(name), heading);
      const subStep8Start = close.search(/^8\. /m);
      const gateStart = close.indexOf("### 🔒 Gate");
      expect(subStep8Start, `${name}: no sub-step 8`).toBeGreaterThan(-1);
      expect(gateStart, `${name}: no close gate`).toBeGreaterThan(subStep8Start);

      const subStep8 = close.slice(subStep8Start, gateStart);
      const triggerLine = subStep8.split("\n")[0]!;
      expect(triggerLine, `${name}: trigger should still cover Open Questions`).toContain(
        "Open Questions",
      );
      expect(triggerLine, `${name}: trigger should cover ## Decisions Taken Without You`).toContain(
        "## Decisions Taken Without You",
      );
      expect(triggerLine, `${name}: trigger should name ${point}`).toContain(point);
      expect(triggerLine, `${name}: trigger should name ${summaryFile}`).toContain(summaryFile);

      expect(subStep8).toContain(`{OUTBOX}/${answersFile}`);
      expect(subStep8).toContain("## Owner answers");
    }
  });

  it("design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders", () => {
    for (const [name, heading, point, settledFile] of [
      [
        "design",
        /Step 10 — Summary/,
        "design.questions",
        "docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md",
      ],
      [
        "plan",
        /Step 7 — Summary/,
        "plan.questions",
        "docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md",
      ],
    ] as const) {
      const step = stepBody(workflow(name), heading);
      const resolveIdx = step.indexOf(`workflows promote --workflow=${name}`);
      const summaryIdx = step.indexOf(`workflows summary --workflow=${name}`);
      expect(resolveIdx, `${name}: no promote --resolve`).toBeGreaterThan(-1);
      expect(summaryIdx, `${name}: no workflows summary`).toBeGreaterThan(resolveIdx);

      const settle = step.slice(resolveIdx, summaryIdx);
      const recordLines = commandLines(settle, "decisions record");
      const recordLine = recordLines.find((line) => line.includes(`--point=${point}`));
      expect(recordLine, `${name}: no decisions record --point=${point} line`).toBeDefined();
      expect(recordLine).toContain('--file="{STATUS}"');
      expect(recordLine).toContain(`--workflow=${name}`);
      expect(recordLine).toMatch(
        new RegExp(`--from-settled="?(?:${settledFile.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})"?`),
      );
      expect(recordLine).not.toMatch(/--(?:question|chose|reason|evidence|goal)=/);
      expect(settle).not.toMatch(/--(?:question|chose|reason|evidence|goal)="\{[^}]+\}"/);
    }
  });
});

describe("Plan review workflow wiring", () => {
  const bashBlocks = (text: string): string[] =>
    [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);

  it("bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes", () => {
    const build = workflow("build");
    const step4 = stepBody(build, /Step 4 — Plan Convert/);
    const pause = section(build, /Decision Pause/);
    const step4Blocks = bashBlocks(step4);

    expect(step4).toMatch(/`PAUSE_POINT`\s*=\s*`build\.plan`/);
    expect(bashBlocks(pause).some((b) => b.includes("counters max --point={PAUSE_POINT}"))).toBe(
      true,
    );
    expect(step4Blocks.some((b) => b.includes("plans summary"))).toBe(true);
    expect(step4Blocks.some((b) => /issues comment[^\n]*--purpose=attention/.test(b))).toBe(true);
    expect(step4).toContain("PLAN_REVIEW");

    expect(pause).toContain("PLAN_REVIEW");
    expect(pause).toMatch(/From:[^\n]*\bplan\b/);
    expect(DECISION_ROUTES.build?.routes.plan).toBe("build-plan-current");
    expect(WORKFLOW_STEPS.build.some((s) => s.step === "build-plan-current")).toBe(true);
  });

  it("ship lists and defers assumed items before unchanged merge safeguards", () => {
    const ship = workflow("ship");
    const step = section(ship, /Assumed Items/);
    expect(step, "bkit-ship.md has no assumed-items step").not.toBe("");
    expect(step).toContain("decisions pending");
    expect(step).toMatch(/decisions pending[^\n]*--defer/);
    expect(step).toMatch(/unreviewed plans?|plan reviews?/i);
    // Checked defer: a non-zero exit stops at the Failure Path.
    expect(step).toMatch(/`decisions pending` exits non-zero[^\n]*\*\*Failure Path\*\*/);
    // No owner apply and no merges-either-way wording.
    expect(step).not.toContain("decisions apply --by=owner");
    expect(step).not.toMatch(/merges either way/i);
    expect(step).not.toMatch(/owner-pause|owner-answer/);
    expect(ship).not.toContain("reason=assumed");
    // The merge safeguards stay: CI check, base check and the merge question are still there.
    expect(ship).toMatch(/Merge Question/);
    expect(ship).toMatch(/Base Check/);
    expect(ship).toContain("MERGE_ATTEMPT");
    // The listing sits before the merge steps.
    expect(ship.indexOf(step)).toBeLessThan(ship.search(/^## .*Merge Question/m));
  });
});

describe("fix loops drop strategy labels", () => {
  const prompt = (name: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");

  it("workflows pass Repeat tests without Strategy, --strategy, or --require=strategy", () => {
    for (const phase of PHASES) {
      const text = workflow(phase);
      expect(text, phase).not.toContain("--require=strategy");
      expect(text, phase).not.toContain("--strategy");
      expect(text, phase).not.toContain("nextStrategy");
      expect(text, phase).not.toContain("`Strategy`");
      expect(text, phase).not.toContain("{STRATEGY}");
      expect(text, phase).not.toMatch(/`strategy`\s*\(`?STANDARD\|PIVOT\|FINAL`?\)/);
    }

    const build = workflow("build");
    const debug = workflow("debug");
    // Build passes the engine's `repeatLine` (`Repeat tests: a, b`); debug routes `repeatTests`.
    for (const heading of [/Step 9 — Plan Gaps Remediate/, /Step 13 — Failure Diagnose/]) {
      const body = stepBody(build, heading);
      expect(body, String(heading)).toContain("loops next");
      expect(body, String(heading)).toContain("`{REPEAT_LINE}`");
    }
    expect(build).toContain("`repeatLine` as `REPEAT_LINE`");
    const idx = debug.indexOf("--step=debug-failure-diagnose");
    expect(idx, "debug-failure-diagnose").toBeGreaterThan(-1);
    const window = debug.slice(idx, idx + 4500);
    expect(window).toContain("repeatTests");
    expect(window).toContain("REPEAT_TESTS");
    expect(window).toContain("Repeat tests");

    const step13 = section(build, /Step 13 — Failure Diagnose/);
    expect(step13).toContain("build-failure-diagnose-*.md");
    expect(step13).toContain("build-failure-remediate-*-log.md");
  });

  it("fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy", () => {
    const gapsRemediate = prompt("bkit-build-plan-gaps-remediate");
    expect(gapsRemediate).not.toMatch(/^Strategy:/m);
    expect(gapsRemediate).not.toContain("`Strategy`");
    expect(gapsRemediate).not.toMatch(/\b(STANDARD|PIVOT|FINAL)\b/);
    expect(gapsRemediate).toMatch(/Repeat tests/i);
    expect(gapsRemediate).toMatch(/why.*earlier.*attempt|earlier attempt.*failed/i);
    expect(gapsRemediate).toMatch(/BLOCKED —/);

    const diagnose = prompt("bkit-debug-failure-diagnose");
    expect(diagnose).not.toMatch(/^Strategy:/m);
    expect(diagnose).not.toContain("`Strategy`");
    expect(diagnose).not.toMatch(/\b(STANDARD|PIVOT|FINAL)\b/);
    expect(diagnose).toContain("Prior Attempts Reviewed");
    expect(diagnose).toMatch(/BLOCKED —/);
    expect(diagnose).toContain("Recommended Remediation");

    const remediate = prompt("bkit-debug-failure-remediate");
    expect(remediate).not.toMatch(/^Strategy:/m);
    expect(remediate).not.toContain("`Strategy`");
    expect(remediate).not.toMatch(/\b(STANDARD|PIVOT|FINAL)\b/);
    expect(remediate).not.toContain("strategy's framing");
    expect(remediate).toMatch(/Recommended Remediation[\s\S]{0,160}BLOCKED —/i);

    const handover = prompt("bkit-debug-abort-handover");
    const historyIdx = handover.indexOf("## Attempt History");
    expect(historyIdx).toBeGreaterThan(-1);
    const historySection = handover.slice(historyIdx, historyIdx + 400);
    expect(historySection).not.toMatch(/Strategy|STANDARD|PIVOT|FINAL/);

    const compress = prompt("bkit-utility-compress-markdown");
    expect(compress).not.toContain("`**Strategy:**`");
  });

  it("context.md triggers web block on retry rounds or SOAK without strategy labels", () => {
    const text = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", ".agents", "context.md"),
      "utf-8",
    );
    const webLine = text.split("\n").find((line) => line.startsWith("**`web`:**"));
    expect(webLine).toBeDefined();
    expect(webLine).not.toMatch(/Strategy|PIVOT|FINAL/);
    expect(webLine).toMatch(/attempt`?\s*>\s*1|retry/i);
    expect(webLine).toContain("DEBUG_MODE");
    expect(webLine).toContain("SOAK");
  });
});

/** Read a core prompt markdown file by basename without extension. */
function readCorePrompt(name: string): string {
  return fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
}

/** Lines of numbered step `n` inside a prompt's `**Process:**` section. */
function numberedProcessStep(content: string, stepNumber: number): string {
  const processStart = content.indexOf("**Process:**");
  if (processStart < 0) return "";
  const afterProcess = content.slice(processStart);
  const outputStart = afterProcess.indexOf("**Output format:**");
  const processBody = outputStart < 0 ? afterProcess : afterProcess.slice(0, outputStart);
  const lines = processBody.split("\n");
  const start = lines.findIndex((l) => l.startsWith(`${stepNumber}. `));
  if (start < 0) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^\d+\.\s/.test(l));
  return [lines[start]!, ...(end < 0 ? rest : rest.slice(0, end))].join("\n");
}

describe("challenge round 1 prompt invariants (group 3)", () => {
  it("bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation", () => {
    const diagnose = readCorePrompt("bkit-debug-failure-diagnose");
    const step16 = numberedProcessStep(diagnose, 16);
    expect(step16, "Step 16 in bkit-debug-failure-diagnose.md").not.toBe("");
    const failLine = step16.split("\n").find((l) => /^\s*-\s+`FAIL`\s*=/.test(l));
    expect(failLine, "Step 16 FAIL verdict line").toBeDefined();
    expect(failLine).toContain("Recommended Remediation");
    expect(failLine).toContain("BLOCKED —");
  });

  it("gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds", () => {
    const gapsStep6 = numberedProcessStep(readCorePrompt("bkit-build-plan-gaps-remediate"), 6);
    const diagnoseStep5 = numberedProcessStep(readCorePrompt("bkit-debug-failure-diagnose"), 5);

    const cases: Array<[string, string]> = [
      ["bkit-build-plan-gaps-remediate Step 6", gapsStep6],
      ["bkit-debug-failure-diagnose Step 5", diagnoseStep5],
    ];
    for (const [label, step] of cases) {
      expect(step, label).not.toBe("");
      expect(
        step,
        `${label}: must not use a round-level If Context names Repeat tests branch`,
      ).not.toMatch(/^\s*-\s+\*\*If\*\*\s+Context names `Repeat tests`/m);
      expect(step, `${label}: scopes retry rule per item`).toMatch(
        /(?:for each|per[- ](?:item|gap|failure|test)|only (?:to|for)|each (?:gap|item|failure|test) (?:named|in))/i,
      );
      expect(
        step,
        `${label}: preserves targeted handling for new/other items in mixed rounds`,
      ).toMatch(
        /(?:every other|other|new|brand-new|first-attempt|unattempted|non-repeated)[^\n]*targeted|targeted[^\n]*(?:every other|other|new|brand-new|first-attempt|unattempted|non-repeated)/i,
      );
      expect(step, `${label}: names Repeat tests`).toContain("Repeat tests");
      expect(step, `${label}: requires a different approach`).toMatch(/different approach/i);
      expect(step, `${label}: keeps BLOCKED — escape hatch`).toContain("BLOCKED —");
    }
  });
});

describe("challenge round 2 prompt invariants (group 4)", () => {
  it("bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation", () => {
    const remediate = readCorePrompt("bkit-debug-failure-remediate");
    const step5 = numberedProcessStep(remediate, 5);
    expect(step5, "Step 5 in bkit-debug-failure-remediate.md").not.toBe("");

    const blockedLine = step5
      .split("\n")
      .find((l) => /Recommended Remediation.*BLOCKED —|BLOCKED —.*Recommended Remediation/.test(l));
    expect(blockedLine, "Step 5 BLOCKED remediation bullet").toBeDefined();
    expect(
      blockedLine,
      "must not check the whole Recommended Remediation section at once",
    ).not.toMatch(/^\s*-\s+\*\*If\*\*\s+`Recommended Remediation`\s+carries\s+`BLOCKED —/);
    expect(blockedLine, "must not carry a global edit no source files directive").not.toMatch(
      /\bedit no source files\b/i,
    );
    expect(blockedLine, "must scope BLOCKED handling to the current remediation step").toMatch(
      /\b(?:this|the|a|current)\s+remediation(?:\s+step)?\b/i,
    );
    expect(blockedLine, "must skip applying / make no source edit for that step").toMatch(
      /\b(?:skip|do not apply|without editing|no source edit)\b/i,
    );
    expect(blockedLine).toContain("BLOCKED — Step {N}: {name / description} — {reason}");
    expect(blockedLine, "must advance to the next remediation step").toMatch(
      /\btake the next remediation\b/i,
    );

    const step11 = numberedProcessStep(remediate, 11);
    const failLine = step11.split("\n").find((l) => /^\s*-\s+`FAIL`\s*=/.test(l));
    expect(failLine, "Step 11 FAIL verdict line").toBeDefined();
    expect(failLine).toContain("BLOCKED");
  });
});

describe("plan and design shared findings prompts and workflows", () => {
  const PLAN_REVIEW_PROMPTS = [
    "bkit-plan-review-1",
    "bkit-plan-review-2",
    "bkit-plan-scope-check",
  ] as const;
  const DESIGN_REVIEW_PROMPTS = ["bkit-design-review-1", "bkit-design-review-2"] as const;
  const LETTER_REPLY_CLAUSE =
    "A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.";

  const processStepMatching = (content: string, pattern: RegExp): string => {
    const processStart = content.indexOf("**Process:**");
    if (processStart < 0) return "";
    const afterProcess = content.slice(processStart);
    const outputStart = afterProcess.indexOf("**Output format:**");
    const processBody = outputStart < 0 ? afterProcess : afterProcess.slice(0, outputStart);
    const blocks = processBody.split(/(?=^\d+\.\s)/m);
    return blocks.find((block) => pattern.test(block)) ?? "";
  };

  const agentReadLines = (text: string, agent: string): string[] => {
    const lines = text.split("\n");
    const marker = `Invoke \`@${agent}\``;
    return lines.flatMap((line, i) =>
      line.includes(marker)
        ? [lines.slice(i, i + 4).find((x) => x.trim().startsWith("Read:")) ?? ""]
        : [],
    );
  };

  const nextIndexMatching = (
    lines: readonly string[],
    afterIndex: number,
    predicate: (line: string) => boolean,
  ): number => lines.findIndex((line, idx) => idx > afterIndex && predicate(line));

  it("plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review", () => {
    for (const name of [...PLAN_REVIEW_PROMPTS, ...DESIGN_REVIEW_PROMPTS]) {
      const text = readCorePrompt(name);
      const outputStart = text.indexOf("**Output format:**");
      expect(outputStart, `${name}: missing Output format`).toBeGreaterThan(-1);
      const outputFormat = text.slice(outputStart);

      expect(text, `${name}: missing **Location:**`).toContain("**Location:**");
      expect(text, `${name}: missing **Confidence:**`).toContain("**Confidence:**");
      expect(text, `${name}: missing **Evidence:**`).toContain("**Evidence:**");
      expect(text, `${name}: missing proven confidence`).toMatch(/\bproven\b/);
      expect(text, `${name}: missing likely confidence`).toMatch(/\blikely\b/);
      expect(text, `${name}: missing possible confidence`).toMatch(/\bpossible\b/);
      expect(text, `${name}: missing security exploit-payload guard`).toMatch(/exploit payload/i);
      expect(text, `${name}: must forbid writing a status field`).toMatch(
        /(?:write|emit|add) no status|no status field/i,
      );
      expect(text, `${name}: missing top-level list-item shape`).toMatch(/top-level `-` item/i);
      expect(text, `${name}: must forbid ### headings inside items`).toMatch(/`###`/);

      expect(outputFormat, `${name}: Output format must preserve None`).toContain("`None`");
      expect(outputFormat, `${name}: Output format must include **Location:**`).toContain(
        "**Location:**",
      );
      expect(outputFormat, `${name}: Output format must include **Confidence:**`).toContain(
        "**Confidence:**",
      );
      expect(outputFormat, `${name}: Output format must include **Evidence:**`).toContain(
        "**Evidence:**",
      );
    }

    for (const name of PLAN_REVIEW_PROMPTS) {
      const text = readCorePrompt(name);
      expect(text, `${name}: plan review must declare **Prior:**`).toContain("**Prior:**");
      expect(text, `${name}: plan review must scope Prior to round 2`).toMatch(/round 2/i);
      expect(text, `${name}: plan review must keep Failures header`).toMatch(/^Failures:/m);
      expect(text, `${name}: plan review must keep Failures count step`).toMatch(/Set `Failures`/);
    }

    for (const name of DESIGN_REVIEW_PROMPTS) {
      const text = readCorePrompt(name);
      expect(text, `${name}: design review must omit **Prior:**`).not.toContain("**Prior:**");
      expect(text, `${name}: design review must omit prior field`).not.toMatch(/`prior`/i);
      expect(text, `${name}: design review must not add Failures header`).not.toMatch(
        /^Failures:/m,
      );
      expect(text, `${name}: design review must not add Failures count rule`).not.toMatch(
        /Set `Failures`/,
      );
    }
  });

  it("plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items", () => {
    const cases = [
      {
        name: "bkit-plan-update",
        unsettledSection: "Open Questions & Assumptions",
      },
      {
        name: "bkit-design-update",
        unsettledSection: "Risks & Open Questions",
      },
    ] as const;

    for (const { name, unsettledSection } of cases) {
      const text = readCorePrompt(name);
      expect(text, `${name}: must reference bkit review open artifact`).toMatch(
        /review open|review-open\.md/i,
      );
      expect(text, `${name}: must skip rejected findings and record their reasons`).toMatch(
        /rejected[^\n]*(?:skip|reason)|skip[^\n]*rejected/i,
      );
      expect(text, `${name}: must surface unsettled CRITICAL items`).toMatch(/unsettled/i);
      expect(text, `${name}: must name ${unsettledSection}`).toContain(unsettledSection);

      const applyCriticalStep = processStepMatching(text, /Apply every `CRITICAL` item/i);
      expect(applyCriticalStep, `${name}: missing Apply CRITICAL step`).not.toBe("");
      expect(
        applyCriticalStep,
        `${name}: Apply CRITICAL step must account for rejected items`,
      ).toMatch(/rejected/i);

      const verdictStep = processStepMatching(text, /Set `Verdict` in \*\*Create\*\*/);
      expect(verdictStep, `${name}: missing Set Verdict step`).not.toBe("");
      expect(
        verdictStep,
        `${name}: Set Verdict step must exempt logged rejected CRITICAL items from FAIL`,
      ).toMatch(/rejected/i);
    }
  });

  it("bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6", () => {
    const source = workflow("plan");

    const step2 = stepBody(source, /Step 2 — Worktree Setup/);
    const runtimeAssertLines = commandLines(step2, "runtime assert");
    expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
    expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
      ">/dev/null",
    );
    expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
      /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
    );

    const step5 = stepBody(source, /Step 5 — Review Plan/);
    const step5Open = commandLines(step5, "review open");
    expect(step5Open, "Step 5 needs review open for round 2").toHaveLength(1);
    expect(step5Open[0]).toContain("--step=plan-review");
    expect(step5Open[0]).toContain("--round=1");
    expect(step5Open[0]).toContain('--file="{STATUS}"');
    expect(step5Open[0]).toContain(
      '--artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"',
    );
    expect(agentsReading(step5, "plan-review-open.md")).toEqual([
      "bkit-plan-review-1",
      "bkit-plan-review-2",
      "bkit-plan-scope-check",
    ]);
    expect(commandLines(step5, "steps finish")).toHaveLength(1);
    expect(commandLines(step5, "review check")).toEqual([]);
    expect(step5).toMatch(/`REVIEW_VERDICT` = FAIL \*\*and\*\* `REVIEW_REDESIGN` = true/);
    expect(step5).toMatch(/`REVIEW_VERDICT` = FAIL \*\*and\*\* `REVIEW_ROUND` = 2/);

    const step6 = stepBody(source, /Step 6 — Apply Review/);
    const deriveIdx = step6.indexOf("counters derive");
    const updateIdx = step6.indexOf("Invoke `@bkit-plan-update`");
    expect(deriveIdx, "Step 6 needs counters derive").toBeGreaterThan(-1);
    expect(updateIdx, "Step 6 needs @bkit-plan-update").toBeGreaterThan(deriveIdx);

    const validationBlock = step6.slice(deriveIdx, updateIdx);
    const step6Open = commandLines(validationBlock, "review open");
    expect(
      step6Open.length,
      "Step 6 needs initial and refresh review open calls",
    ).toBeGreaterThanOrEqual(2);
    for (const line of step6Open) {
      expect(line).toContain("--step=plan-review");
      expect(line).toContain("--round={APPLY_ROUND}");
      expect(line).toContain('--file="{STATUS}"');
      expect(line).toContain('--artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"');
    }

    const step6Check = commandLines(validationBlock, "review check");
    expect(step6Check.length, "Step 6 needs review check").toBeGreaterThanOrEqual(1);
    expect(step6Check[0]).toContain("--step=plan-review");
    expect(step6Check[0]).toContain("--round={APPLY_ROUND}");
    expect(step6Check[0]).toContain("--attempt={APPLY_ROUND}");

    expect(validationBlock).toContain("needsValidation");
    expect(validationBlock).toContain("bkit:test:file");
    expect(validationBlock).toMatch(/exit 81|lock/i);
    expect(validationBlock).toContain("unsettled");
    expect(validationBlock).toContain("RUNTIME_HEADLESS");
    expect(validationBlock).toContain("Recommended:");
    expect(validationBlock).toContain("Default if unanswered:");
    expect(validationBlock).toContain(LETTER_REPLY_CLAUSE);
    expect(validationBlock).toContain("--type=owner-pause");
    expect(validationBlock).toContain("--field=reason=decision");
    expect(validationBlock).toContain("--type=owner-answer");

    const updateReads = agentReadLines(step6, "bkit-plan-update");
    expect(updateReads, "Step 6 needs both apply-round @bkit-plan-update launches").toHaveLength(2);
    for (const readLine of updateReads) {
      expect(readLine).toContain("plan-review-open.md");
    }

    const step7 = stepBody(source, /Step 7 — Summary/);
    expect(commandLines(step7, "status route").length).toBeGreaterThanOrEqual(1);
  });

  it("bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings", () => {
    const source = workflow("design");

    const step2 = stepBody(source, /Step 2 — Worktree Setup/);
    const runtimeAssertLines = commandLines(step2, "runtime assert");
    expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
    expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
      ">/dev/null",
    );
    expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
      /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
    );

    const step7 = stepBody(source, /Step 7 — Spike/);
    const step7Finish = commandLines(step7, "steps finish");
    expect(step7Finish).toHaveLength(1);
    expect(step7Finish[0]).toContain("--step=design-spike");
    expect(step7Finish[0]).toContain("design-spike.md");
    expect(commandLines(step7, "review check")).toEqual([]);

    const step8 = stepBody(source, /Step 8 — Apply Review/);
    const updateIdx = step8.indexOf("Invoke `@bkit-design-update`");
    expect(updateIdx, "Step 8 needs @bkit-design-update").toBeGreaterThan(-1);

    const validationBlock = step8.slice(0, updateIdx);
    const step8Open = commandLines(validationBlock, "review open");
    expect(
      step8Open.length,
      "Step 8 needs initial and refresh review open calls",
    ).toBeGreaterThanOrEqual(2);
    for (const line of step8Open) {
      expect(line).toContain("--step=design-review");
      expect(line).toContain("--round=1");
      expect(line).toContain('--file="{STATUS}"');
      expect(line).toContain('--artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"');
    }

    const step8Check = commandLines(validationBlock, "review check");
    expect(
      step8Check.length,
      "Step 8 needs spike and remaining review check calls",
    ).toBeGreaterThanOrEqual(2);
    expect(
      validationBlock,
      "Step 8 sets EVIDENCE_FILE to the committed design-spike.md path",
    ).toContain("`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`");
    const spikeCheckIdx = step8Check.findIndex((line) =>
      line.includes("--evidence-file='{EVIDENCE_FILE}'"),
    );
    expect(spikeCheckIdx, "Step 8 needs spike review check with EVIDENCE_FILE").toBeGreaterThan(-1);
    expect(
      step8Check[spikeCheckIdx],
      "the spike check must not carry a literal design-spike.md path",
    ).not.toContain("design-spike.md");
    const remainingCheckIdx = nextIndexMatching(step8Check, spikeCheckIdx, (line) =>
      line.includes("--step=design-review"),
    );
    expect(
      remainingCheckIdx,
      "Step 8 needs remaining review check after spike check",
    ).toBeGreaterThan(spikeCheckIdx);
    for (const line of step8Check) {
      expect(line).toContain("--step=design-review");
      expect(line).toContain("--round=1");
      expect(line).toContain("--attempt=1");
    }

    expect(validationBlock).toContain("needsValidation");
    expect(validationBlock).toContain("bkit:test:file");
    expect(validationBlock).toMatch(/exit 81|lock/i);
    expect(validationBlock).toContain("unsettled");
    expect(validationBlock).toContain("RUNTIME_HEADLESS");
    expect(validationBlock).toContain("Recommended:");
    expect(validationBlock).toContain("Default if unanswered:");
    expect(validationBlock).toContain(LETTER_REPLY_CLAUSE);
    expect(validationBlock).toContain("--type=owner-pause");
    expect(validationBlock).toContain("--field=reason=decision");
    expect(validationBlock).toContain("--type=owner-answer");

    expect(agentsReading(step8, "design-review-open.md")).toContain("bkit-design-update");
  });

  it("bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts", () => {
    const renderAllHosts = (phase: "plan" | "design") => {
      const source = workflow(phase);
      const skill = `bkit-${phase}`;
      return (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
        const resolved = substituteWorkflow(source, tracker);
        expect(resolved.orphans, `${phase}/${tracker}`).toEqual([]);
        return [
          { host: "claude", body: resolved.output },
          { host: "cursor", body: applyT2(applyT1(resolved.output)) },
          { host: "codex", body: applyCodexSkill(source, skill, tracker) },
          { host: "antigravity", body: applyAntigravitySkill(resolved.output, skill) },
          { host: "opencode", body: applyOpencodeCommand(resolved.output) },
        ].map(({ host, body }) => ({ label: `${phase}/${tracker}/${host}`, body }));
      });
    };

    const planRenders = renderAllHosts("plan");
    expect(planRenders).toHaveLength(4 * 5);
    for (const { label, body } of planRenders) {
      const step5 = stepBody(body, /Step 5 — Review Plan/);
      const step6 = stepBody(body, /Step 6 — Apply Review/);
      const step5Open = commandLines(step5, "review open");
      expect(step5Open, `${label}: Step 5 review open`).toHaveLength(1);
      expect(step5Open[0], label).toContain("--step=plan-review");
      expect(step5Open[0], label).toContain("plan-review-open.md");

      const step6Open = commandLines(step6, "review open");
      expect(step6Open.length, `${label}: Step 6 review open`).toBeGreaterThanOrEqual(2);
      for (const line of step6Open) {
        expect(line, label).toContain("--step=plan-review");
        expect(line, label).toContain("plan-review-open.md");
      }
      const step6Check = commandLines(step6, "review check");
      expect(step6Check.length, `${label}: Step 6 review check`).toBeGreaterThanOrEqual(1);
      expect(step6Check[0], label).toContain("--step=plan-review");
    }

    const designRenders = renderAllHosts("design");
    expect(designRenders).toHaveLength(4 * 5);
    for (const { label, body } of designRenders) {
      const step8 = stepBody(body, /Step 8 — Apply Review/);
      const step8Open = commandLines(step8, "review open");
      expect(step8Open.length, `${label}: Step 8 review open`).toBeGreaterThanOrEqual(2);
      for (const line of step8Open) {
        expect(line, label).toContain("--step=design-review");
        expect(line, label).toContain("design-review-open.md");
      }
      const step8Check = commandLines(step8, "review check");
      expect(step8Check.length, `${label}: Step 8 review check`).toBeGreaterThanOrEqual(2);
      expect(
        step8Check.some((line) => line.includes("--evidence-file='{EVIDENCE_FILE}'")),
        `${label}: Step 8 spike review check`,
      ).toBe(true);
      expect(step8, `${label}: Step 8 sets EVIDENCE_FILE to design-spike.md`).toContain(
        "`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`",
      );
    }
  });

  it("plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion", () => {
    const planChecks = commandLines(
      stepBody(workflow("plan"), /Step 6 — Apply Review/),
      "review check",
    );
    expect(planChecks.length, "plan Step 6 needs review check").toBeGreaterThanOrEqual(1);
    for (const line of planChecks) {
      expect(line).toContain("--key='{FINDING_KEY}'");
      expect(line).toContain("--why='{CHECK_WHY}'");
      expect(line).toContain("--run='{CHECK_RUN}'");
      expect(line).not.toContain('--key="{FINDING_KEY}"');
      expect(line).not.toContain('--why="{CHECK_WHY}"');
      expect(line).not.toContain('--run="{CHECK_RUN}"');
    }

    const designChecks = commandLines(
      stepBody(workflow("design"), /Step 8 — Apply Review/),
      "review check",
    );
    expect(
      designChecks.length,
      "design Step 8 needs spike and remaining review check",
    ).toBeGreaterThanOrEqual(2);
    for (const line of designChecks) {
      expect(line).toContain("--key='{FINDING_KEY}'");
      expect(line).toContain("--why='{CHECK_WHY}'");
      expect(line).toContain("--run='{CHECK_RUN}'");
      expect(line).not.toContain('--key="{FINDING_KEY}"');
      expect(line).not.toContain('--why="{CHECK_WHY}"');
      expect(line).not.toContain('--run="{CHECK_RUN}"');
    }
  });

  it("plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded", () => {
    for (const [name, heading] of [
      ["plan", /Step 6 — Apply Review/],
      ["design", /Step 8 — Apply Review/],
    ] as const) {
      const lines = commandLines(stepBody(workflow(name), heading), "review check");
      expect(lines.length, `${name}: review check`).toBeGreaterThanOrEqual(1);
      const withEvidence = lines.filter((line) => line.includes("--evidence-file="));
      expect(withEvidence.length, `${name}: --evidence-file`).toBeGreaterThanOrEqual(1);
      for (const line of withEvidence) {
        expect(line, name).toContain("--evidence-file='{EVIDENCE_FILE}'");
        expect(line, name).not.toContain('--evidence-file="{EVIDENCE_FILE}"');
      }
    }
  });

  it("Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish", () => {
    expect(WORKFLOW_STEPS.build).toContainEqual({
      step: "build-test-proof",
      number: 15,
      title: "Test Proof",
      resumeAt: "build-summary",
    });

    const summary = stepBody(workflow("build"), /Step 15 — Summary/);
    const replayLines = commandLines(summary, "tests replay");
    expect(replayLines.length).toBeGreaterThanOrEqual(2);
    expect(replayLines.some((line) => line.includes("--apply"))).toBe(true);

    const greenLines = commandLines(summary, "tests green");
    expect(greenLines).toHaveLength(2);

    const invocationLines = commandLines(summary, "status invocation");
    const proofInvocation = invocationLines.find((line) =>
      line.includes("--step=build-test-proof"),
    );
    expect(proofInvocation).toBeDefined();
    expect(proofInvocation).toContain("--agent=bkit-build-test-proof");

    const finishLines = commandLines(summary, "steps finish");
    const proofFinish = finishLines.find((line) => line.includes("--step=build-test-proof"));
    expect(proofFinish).toBeDefined();
    expect(proofFinish).toContain("--number=15");
    expect(proofFinish).toContain('--title="Test Proof"');
    expect(proofFinish).not.toContain("--agent=bkit-build-test-proof");

    expect(summary).toContain(
      "- **Subagent:** Invoke `@bkit-build-test-proof` using `Agent` tool:",
    );
    expect(summary).toMatch(
      /Context:[^\n]*\{WORKTREE_PATH\}[^\n]*Untrusted:[^\n]*build-unproven-evidence-/,
    );
    expect(summary).toMatch(/invoke `@bkit-build-test-proof`/);
    expect(summary).toMatch(/repairable|Interrupted review/i);

    const cursorStep15 = stepBody(
      fs.readFileSync(path.join(REPO_ROOT, ".cursor/commands/bkit-build.md"), "utf-8"),
      /Step 15 — Summary/,
    );
    expect(cursorStep15).toContain(
      "- **Subagent:** Invoke `/bkit-build-test-proof` using `Task` tool:",
    );
    const opencodeStep15 = stepBody(
      fs.readFileSync(path.join(REPO_ROOT, ".opencode/commands/bkit-build.md"), "utf-8"),
      /Step 15 — Summary/,
    );
    expect(opencodeStep15).toContain(
      "- **Subagent:** Invoke `/bkit-build-test-proof` using `subagent` tool:",
    );
    const agyStep15 = stepBody(
      fs.readFileSync(
        path.join(REPO_ROOT, ".agents/plugins/bkit/skills/bkit-build/SKILL.md"),
        "utf-8",
      ),
      /Step 15 — Summary/,
    );
    expect(agyStep15).toContain(
      "- **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-test-proof.md` using `invoke_subagent` / `swarm` route",
    );
    expect(agyStep15).not.toContain("@bkit-build-test-proof");
  });
});

it("build Decision Pause shows the owner's words beside each recorded answer", () => {
  const buildPause = stepBody(workflow("build"), /Decision Pause/);
  const buildApply = buildPause.indexOf("decisions apply --by=owner");
  expect(buildApply, "build Decision Pause missing decisions apply --by=owner").toBeGreaterThan(-1);
  const buildAfterApply = buildPause.slice(buildApply);
  expect(buildAfterApply, "build Decision Pause must read decisions answers after apply").toMatch(
    /decisions answers/,
  );
  expect(
    buildAfterApply,
    "build Decision Pause must show the owner's words beside what was saved",
  ).toMatch(/owner['’]s words/i);
  expect(
    buildAfterApply,
    "build Decision Pause must show words beside the recorded option",
  ).toMatch(/beside/i);
});

it("build Decision Pause guards the Owner quote and decisions answers echo on an owner answer", () => {
  const step6 = /\n6\. Write the decisions[\s\S]*?\n7\. /.exec(
    section(workflow("build"), /Decision Pause/),
  )?.[0];
  expect(step6, "build Decision Pause missing step 6").toBeDefined();
  expect(
    step6,
    "build Decision Pause step 6 must guard the Owner quote and decisions answers echo with '**If** the owner answered'",
  ).toMatch(
    /\*\*If\*\* the owner answered →[^\n]*`Owner \(\{YYYY-MM-DD\}\):`[^\n]*decisions answers[^\n]*owner['’]s words/i,
  );
  expect(
    step6,
    "build Decision Pause step 6 must not use subject-less '**If** answered'",
  ).not.toMatch(/\*\*If\*\* answered\b/);
});

it("manage prompts do not reference an undefined BKIT placeholder in Owner answers", () => {
  const managePrompts = [
    ".claude/commands/manage.md",
    ".cursor/commands/manage.md",
    ".opencode/commands/manage.md",
    ".agents/plugins/bkit/skills/manage/SKILL.md",
    ".agents/skills/manage/SKILL.md",
  ];
  for (const rel of managePrompts) {
    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
    const ownerAnswers = text.split("\n").find((line) => line.startsWith("**Owner answers:**"));
    expect(ownerAnswers, `${rel}: missing **Owner answers:** line`).toBeDefined();
    expect(ownerAnswers, `${rel}: missing decisions apply --by=owner`).toContain(
      "decisions apply --by=owner",
    );
    expect(ownerAnswers, `${rel}: missing decisions answers`).toContain("decisions answers");
    const definesBkit = /(?:[Hh]old `bkit` as `\{?BKIT\}?`|`\{?BKIT\}?`\s*=)/.test(text);
    expect(
      [!ownerAnswers!.includes("{BKIT}"), definesBkit].some(Boolean),
      `${rel}: references undefined {BKIT} placeholder in Owner answers`,
    ).toBe(true);
  }
});

it("every manage prompt sizes an unsized issue before the owner check for size L and larger", () => {
  for (const rel of [
    ".claude/commands/manage.md",
    ".cursor/commands/manage.md",
    ".opencode/commands/manage.md",
    ".agents/plugins/bkit/skills/manage/SKILL.md",
    ".agents/skills/manage/SKILL.md",
  ]) {
    const content = fs.readFileSync(path.resolve(rel), "utf-8");
    const sizing = content.indexOf("**If** the issue has no size →");
    const ownerCheck = content.indexOf("For size L or larger, post three plain sentences");
    expect(sizing, `${rel}: sizes an issue that has no size`).toBeGreaterThan(-1);
    expect(ownerCheck, `${rel}: keeps the owner check`).toBeGreaterThan(sizing);
    expect(content, `${rel}: the opening sweep sizes issues too`).toContain(
      "Size each swept issue that has none",
    );
  }
});

it("the Claude manage prompt starts CLI workers with a one-hour prompt cache", () => {
  const rel = ".claude/commands/manage.md";
  const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
  const start = text.split("\n").find((line) => line.startsWith("- **CLI:** `"));
  expect(start, `${rel}: missing CLI start command`).toBeDefined();
  const env = /^- \*\*CLI:\*\* `((?:[A-Z0-9_]+=\S+ )+)claude /.exec(start!)?.[1]?.split(" ");
  expect(env, `${rel}: CLI start command lacks agent teams`).toContain(
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1",
  );
  expect(env, `${rel}: CLI start command lacks the one-hour helper cache`).toContain(
    "CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h",
  );
});

describe("fix-loop tier raising and trend recording (#1192)", () => {
  it("shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier", () => {
    const step9 = stepBody(workflow("build"), /Step 9 — Plan Gaps Remediate/);
    const progressCalls = commandLines(step9, "counters progress");
    expect(progressCalls).toHaveLength(1);
    expect(progressCalls[0]).toContain('--file="{STATUS}"');
    expect(progressCalls[0]).toContain("--workflow=build");
    expect(progressCalls[0]).toContain("--loop={LOOP}");
    expect(progressCalls[0]).toContain("{GROUP_FLAG}");
    expect(step9).toMatch(/`rowTrend` as `FIX_TREND`/);
    expect(step9).toMatch(/`tier` as `FIX_TIER`/);
    expect(step9).toContain("@bkit-build-plan-gaps-remediate`");
    expect(step9).toContain("@bkit-build-plan-gaps-remediate-raised`");
    expect(step9).toMatch(/FIX_TIER[^\n]*raised[^\n]*bkit-build-plan-gaps-remediate-raised/);

    const finishes = commandLines(step9, "steps finish").filter((line) =>
      line.includes("--step=build-plan-gaps-remediate"),
    );
    expect(finishes).toHaveLength(2);
    for (const line of finishes) {
      expect(line).toMatch(/--tier=\{FIX_TIER\}/);
      expect(line).toMatch(/--trend=\{FIX_TREND\}|\{TREND_FLAG\}/);
    }
    expect(step9).toContain("--trend={FIX_TREND}");
  });

  it("build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier", () => {
    const build = workflow("build");
    const step13 = section(build, /Step 13 — Failure Diagnose/);
    const progressCalls = commandLines(step13, "counters progress");
    expect(progressCalls).toHaveLength(1);
    expect(progressCalls[0]).toContain('--file="{STATUS}"');
    expect(progressCalls[0]).toContain("--workflow=build");
    expect(progressCalls[0]).toContain("--loop=tests");
    expect(step13).toMatch(/`rowTrend` as `FIX_TREND`/);
    expect(step13).toMatch(/`tier` as `FIX_TIER`/);
    expect(step13).toContain("@bkit-debug-failure-diagnose`");
    expect(step13).toContain("@bkit-debug-failure-diagnose-raised`");
    expect(step13).toMatch(/FIX_TIER[^\n]*raised[^\n]*bkit-debug-failure-diagnose-raised/);

    const finishes = commandLines(step13, "steps finish").filter((line) =>
      line.includes("--step=build-failure-diagnose"),
    );
    expect(finishes).toHaveLength(1);
    expect(finishes[0]).toMatch(/--tier=\{FIX_TIER\}/);
    expect(finishes[0]).toMatch(/--trend=\{FIX_TREND\}|\{TREND_FLAG\}/);
    expect(step13).toContain("--trend={FIX_TREND}");

    const step14 = section(build, /Step 14 — Failure Remediate/);
    expect(step14).not.toContain("-raised");
    expect(commandLines(step14, "counters progress")).toEqual([]);
  });

  it("build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent", () => {
    const build = workflow("build");
    const step7 = stepBody(build, /Step 7 — Plan Execute/);
    const step11 = section(build, /Step 11 — Build Challenge/);

    expect(step11).toContain("`trend` as `CHALLENGE_TREND`");
    expect(step11).not.toContain("-raised");
    expect(step7).not.toContain("-raised");

    const tasksFinish = commandLines(step7, "steps finish").filter((line) =>
      line.includes("--step=build-plan-tasks"),
    );
    expect(tasksFinish).toHaveLength(1);
    expect(tasksFinish[0]).toContain('--plan="docs/plans/{YYYYMM}/{FID}-plan.md"');
    expect(tasksFinish[0]).toMatch(/--tier=normal|\{CHALLENGE_TIER_FLAGS\}|\{CHALLENGE_FLAGS\}/);

    const testsFinish = commandLines(step7, "steps finish").filter((line) =>
      line.includes("--step=build-plan-tests"),
    );
    expect(testsFinish).toHaveLength(1);
    expect(testsFinish[0]).toMatch(/--tier=normal|\{CHALLENGE_TIER_FLAGS\}|\{CHALLENGE_FLAGS\}/);

    expect(step7).toContain("--tier=normal");
    expect(step7).toContain("--trend={CHALLENGE_TREND}");
    expect(step7).toMatch(/Challenge round/i);
    expect(step7).toMatch(/clear[^\n]*`CHALLENGE_TREND`/i);
  });

  it("debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised", () => {
    const debug = workflow("debug");
    const loop = section(debug, /Loop Question/);
    expect(commandLines(loop, "counters progress")).toEqual([]);
    expect(loop).toContain("`recommended` as `LOOP_RECOMMENDED`");
    expect(loop).toMatch(
      /LOOP_ASK[^\n]*false[^\n]*LOOP_RECOMMENDED[^\n]*Try again|LOOP_RECOMMENDED[^\n]*Try again[^\n]*LOOP_ASK[^\n]*false/,
    );
    expect(loop).toMatch(/LOOP_RECOMMENDED[^\n]*Try again[\s\S]{0,300}return to the calling step/i);
    expect(loop).toMatch(/LOOP_RECOMMENDED[^\n]*Stop|A\) Stop/);

    const step6 = section(debug, /Step 6 — Failure Diagnose/);
    const progressCalls = commandLines(step6, "counters progress");
    expect(progressCalls).toHaveLength(1);
    expect(progressCalls[0]).toContain('--file="{STATUS}"');
    expect(progressCalls[0]).toContain("--workflow=debug");
    expect(progressCalls[0]).toContain("--loop=fix");
    expect(step6.indexOf("Hold `repeatTests` as `REPEAT_TESTS`.")).toBeLessThan(
      step6.indexOf("counters progress"),
    );
    expect(step6).toMatch(/`rowTrend` as `FIX_TREND`/);
    expect(step6).toMatch(/`tier` as `FIX_TIER`/);
    expect(step6).toContain("@bkit-debug-failure-diagnose`");
    expect(step6).toContain("@bkit-debug-failure-diagnose-raised`");
    expect(step6).toMatch(/FIX_TIER[^\n]*raised[^\n]*bkit-debug-failure-diagnose-raised/);

    const finishes = commandLines(step6, "steps finish").filter((line) =>
      line.includes("--step=debug-failure-diagnose"),
    );
    expect(finishes).toHaveLength(1);
    expect(finishes[0]).toMatch(/--tier=\{FIX_TIER\}/);
    expect(finishes[0]).toMatch(/--trend=\{FIX_TREND\}|\{TREND_FLAG\}/);
    expect(step6).toContain("--trend={FIX_TREND}");

    const step7 = section(debug, /Step 7 — Failure Remediate/);
    expect(step7).not.toContain("-raised");
    expect(commandLines(step7, "counters progress")).toEqual([]);

    const step8 = section(debug, /Step 8 — Failure Remediate Soak/);
    expect(step8).not.toContain("-raised");
    expect(commandLines(step8, "counters progress")).toEqual([]);
  });

  it("debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    const step2Idx = loop.indexOf("\n2. Route");
    expect(step2Idx).toBeGreaterThan(0);
    const step1 = loop.slice(0, step2Idx);
    const nonZeroIdx = step1.indexOf("exit non-zero");
    expect(nonZeroIdx).toBeGreaterThan(0);
    const beforeError = step1.slice(0, nonZeroIdx);
    expect(beforeError).toMatch(/Clear[^\n]*`LOOP_ROUTINE`/i);
    expect(beforeError).toMatch(/Clear[^\n]*`LOOP_RECOMMENDED`/i);
    expect(step1).toMatch(/exit non-zero[^\n]*`LOOP_ASK`\s*=\s*false[^\n]*step 2/i);
    const step2 = loop.slice(step2Idx);
    expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
  });

  it("debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds", () => {
    const loop = section(workflow("debug"), /Loop Question/);
    const step2Idx = loop.indexOf("\n2. Route");
    const step3Idx = loop.indexOf("\n3. Ask");
    expect(step2Idx).toBeGreaterThan(0);
    expect(step3Idx).toBeGreaterThan(step2Idx);

    const step1 = loop.slice(0, step2Idx);
    const nonZeroIdx = step1.indexOf("exit non-zero");
    expect(nonZeroIdx).toBeGreaterThan(0);
    const beforeError = step1.slice(0, nonZeroIdx);
    expect(beforeError).toMatch(
      /Clear[^\n]*`LOOP_ROUTINE`[^\n]*`LOOP_RECOMMENDED`|Clear[^\n]*`LOOP_RECOMMENDED`[^\n]*`LOOP_ROUTINE`/i,
    );
    expect(step1).toMatch(/exit non-zero[^\n]*`LOOP_ASK`\s*=\s*false[^\n]*step 2/i);

    const step2 = loop.slice(step2Idx, step3Idx);
    const autoContinueLine = step2
      .split("\n")
      .find((line) =>
        /`LOOP_RECOMMENDED`\s*=\s*`Try again`[^\n]*return to the calling step/i.test(line),
      );
    expect(autoContinueLine).toBeDefined();
    expect(autoContinueLine).toMatch(/`LOOP_ASK`\s*=\s*false/);
    expect(autoContinueLine).toMatch(/`LOOP_POINT`\s*=\s*`fix`/);
    expect(autoContinueLine).toMatch(/`LOOP_LIMIT`\s*(?:≠|!=)\s*true/);
    expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
  });
});

describe("a planned test that is itself wrong", () => {
  const prompt = (name: string) =>
    fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");

  it("verify sends a wrong planned test back to the tests step", () => {
    const verify = prompt("bkit-build-plan-verify").split("\n");
    const wrong = verify.filter((line) => line.includes("test-wrong"));
    const first = wrong.find((line) => /test-wrong:[^\n]*Fixable: true/.test(line));
    expect(String(first), "no first-time test-wrong log line").toContain("`Loosened`");
    expect(
      wrong.some((line) => /earlier[^\n]*`test-wrong`[^\n]*Fixable: false/.test(line)),
      "a repeated test-wrong does not go to the owner",
    ).toBe(true);
    // The header line holds both labels.
    expect(verify.find((line) => line.includes("Set `Loosened` ="))).toContain("test-wrong");
    expect(verify.find((line) => line.startsWith("Loosened: "))).toContain("test-wrong");

    const build = workflow("build");
    const route = stepBody(build, /Step 9 —/).split("\n");
    const restore = route.find((line) => line.includes("`VERIFY_LOOSENED` != `none`"));
    expect(restore).toContain("test-wrong");
    expect(restore).toContain("test-loosened");
    const context = route.find((line) => line.includes("`{VERIFY_LOOSENED}`"));
    expect(context).toContain("`test-wrong`");
    expect(context).toContain("`test-loosened`");
    const unfixable = section(build, /Decision Pause/)
      .split("\n")
      .find((line) => line.includes("Any unfixable gap"));
    expect(unfixable).toContain("`test-wrong`");

    const writer = prompt("bkit-build-plan-tests")
      .split("\n")
      .find((line) => line.includes("asks you to restore tests"));
    expect(writer).toContain("`test-wrong`");
  });

  it("the fixer skips a wrong planned test", () => {
    const skip = prompt("bkit-build-plan-gaps-remediate")
      .split("\n")
      .find((line) => line.includes("Skip each gap logged `test-loosened`"));
    expect(skip).toContain("`test-wrong`");
  });
});

describe("accepted conditions at Plan Convert", () => {
  it("Step 4 compares a converted plan with its input", () => {
    const build = workflow("build");
    const step4 = section(build, /Step 4 — Plan Convert/);
    const flag = '--input="docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md"';
    const convert = step4.indexOf("Invoke `@bkit-build-plan-convert`");
    // The engine's own check takes it only for a converted plan.
    const own = step4
      .slice(0, convert)
      .split("\n")
      .filter((line) => line.includes(flag));
    expect(own.length, "Step 4 passes no --input").toBeGreaterThan(0);
    for (const line of own) expect(line).toContain("`CONVERTED`");
    expect(commandLines(step4, "tests plan-check")[0]).not.toContain("--input=");
    // The converter's check command takes it too.
    expect(
      step4
        .slice(convert)
        .split("\n")
        .find((line) => line.includes("Check command:")),
    ).toContain(flag);
    for (const line of commandLines(section(build, /Decision Pause/), "tests plan-check"))
      expect(line).not.toContain("--input=");
  });

  it("Step 4 compares an earlier conversion with its input on a resume", () => {
    const build = workflow("build");
    const step2 = section(build, /Step 2 — Worktree Setup/);
    const input = step2.indexOf("workflows input");
    expect(input, "Step 2 builds no input").toBeGreaterThan(-1);
    // A later session holds `CONVERTED` only from what `workflows input` prints.
    expect(
      step2
        .slice(input)
        .split("\n")
        .filter((line) => line.includes("`converted`"))
        .filter((line) => line.includes("`CONVERTED`")),
    ).toHaveLength(1);
  });
});
