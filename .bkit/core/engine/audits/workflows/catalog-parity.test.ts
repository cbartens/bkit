// audits/workflows/catalog-parity.test.ts — catalog-parity guards.
//
// Recomputes the canonical catalogs from disk and asserts the bkit-authored index
// docs stay in sync. Deterministic, no install.
//
// Direction matters: file -> doc. Every catalog FILE must be documented, but the docs
// MAY describe entries that have no dedicated file.

import * as fs from "node:fs";
import * as path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { getBkitDocsRoot, getPromptsRoot, getWorkflowsRoot } from "../../shared/package-roots";
import { applyCodexSkill } from "../../install/modules/codex";
import {
  applyAntigravityPrompt,
  applyAntigravitySkill,
  applyCodexAgent,
  applyEffortRemap,
  applyOpencodeAgent,
  applyOpencodeCommand,
  applyT1,
  applyT2,
  applyT3,
} from "../../render/hosts";
import {
  buildAntigravityModelLookup,
  buildOpencodeModelLookup,
  parseEffortMap,
  parseModelLookup,
} from "../../render/models";
import { substituteWorkflow } from "../../render/trackers";

const PROMPTS_INDEX = path.join(getBkitDocsRoot(), "prompts.md");
const WORKFLOWS_INDEX = path.join(getBkitDocsRoot(), "workflows.md");

// Canonical catalog entry names = sorted `.md` basenames (extension stripped),
// computed once from disk (e.g. "bkit-design-review-1").
const mdRe = /\.md$/;
const PROMPT_NAMES = fs
  .readdirSync(getPromptsRoot())
  .filter((f) => mdRe.test(f))
  .map((f) => f.replace(mdRe, ""))
  .sort();
const WORKFLOW_NAMES = fs
  .readdirSync(getWorkflowsRoot())
  .filter((f) => mdRe.test(f))
  .map((f) => f.replace(mdRe, ""))
  .sort();

/** The `### `/<name>`` section of workflows.md, up to the next `##` or `###` heading. */
function workflowSection(index: string, name: string): string {
  const start = index.indexOf("### `/" + name + "`");
  expect(start, name).toBeGreaterThanOrEqual(0);
  const body = index.slice(start + 3);
  const end = body.search(/^#{2,3} /m);
  return end === -1 ? body : body.slice(0, end);
}

describe("catalog parity — workflows", () => {
  const index = fs.readFileSync(WORKFLOWS_INDEX, "utf-8");

  it("has at least one workflow file (sanity)", () => {
    expect(WORKFLOW_NAMES.length).toBeGreaterThan(0);
  });

  it("every .bkit/workflows/*.md file has a `### `/<name>`` section in workflows.md", () => {
    const undocumented = WORKFLOW_NAMES.filter((n) => !index.includes("### `/" + n + "`"));
    expect(undocumented).toEqual([]);
  });

  it("no workflow section holds a step table", () => {
    const holding = WORKFLOW_NAMES.filter((n) => /^\| Step\b/m.test(workflowSection(index, n)));
    expect(holding).toEqual([]);
  });

  it("each workflow section names its workflow file", () => {
    const unnamed = WORKFLOW_NAMES.filter(
      (n) => !workflowSection(index, n).includes(`.bkit/core/workflows/${n}.md`),
    );
    expect(unnamed).toEqual([]);
  });
});

describe("catalog parity — prompts", () => {
  const index = fs.readFileSync(PROMPTS_INDEX, "utf-8");

  it("has at least one prompt file (sanity)", () => {
    expect(PROMPT_NAMES.length).toBeGreaterThan(0);
  });

  it("every .bkit/prompts/*.md agent is referenced in the prompts.md catalog", () => {
    const missing = PROMPT_NAMES.filter((n) => !index.includes(n));
    expect(missing).toEqual([]);
  });
});

interface ReportingWorkflow {
  readonly host: string;
  readonly body: string;
  readonly name: string;
  readonly tracker: "github" | "linear" | "jira" | "none";
  readonly label: string;
}

let reportingWorkflowCache: readonly ReportingWorkflow[] | undefined;

function renderedReportingWorkflows(): readonly ReportingWorkflow[] {
  if (reportingWorkflowCache) return reportingWorkflowCache;
  reportingWorkflowCache = Object.freeze(
    WORKFLOW_NAMES.flatMap((name) => {
      const source = fs.readFileSync(path.join(getWorkflowsRoot(), `${name}.md`), "utf8");
      return (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
        const resolved = substituteWorkflow(source, tracker);
        expect(resolved.orphans, `${name}/${tracker}`).toEqual([]);
        return [
          { host: "claude", body: resolved.output },
          { host: "cursor", body: applyT2(applyT1(resolved.output)) },
          { host: "codex", body: applyCodexSkill(source, name, tracker) },
          { host: "antigravity", body: applyAntigravitySkill(resolved.output, name) },
          { host: "opencode", body: applyOpencodeCommand(resolved.output) },
        ].map((rendered) =>
          Object.freeze({
            ...rendered,
            name,
            tracker,
            label: `${name}/${tracker}/${rendered.host}`,
          }),
        );
      });
    }),
  );
  return reportingWorkflowCache;
}

const isWired = (workflow: ReportingWorkflow) => workflow.tracker !== "none";
const isUnwired = (workflow: ReportingWorkflow) => workflow.tracker === "none";
const isAuto = (workflow: ReportingWorkflow) => workflow.name === "bkit-auto";
const isPhase = (workflow: ReportingWorkflow) => workflow.name !== "bkit-auto";
const isLinear = (workflow: ReportingWorkflow) => workflow.tracker === "linear";
const isJira = (workflow: ReportingWorkflow) => workflow.tracker === "jira";

const REVIEW_COMPLETIONS: Record<string, { step: string; agents: string[] }> = {
  "bkit-plan": {
    step: "plan-review",
    agents: ["bkit-plan-review-1", "bkit-plan-review-2", "bkit-plan-scope-check"],
  },
  "bkit-design": {
    step: "design-review",
    agents: ["bkit-design-review-1", "bkit-design-review-2"],
  },
  "bkit-build": {
    step: "build-challenge",
    agents: ["bkit-build-challenge-1", "bkit-build-challenge-2"],
  },
};

function reportingCommands(body: string): string[] {
  return [...body.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((match) =>
    (match[1] ?? "")
      .split("\n")
      .filter(
        (line) =>
          /(?:issues comment|workflows start).*--post/.test(line) && !/--kind=failure/.test(line),
      ),
  );
}

function commentsClause(body: string): string {
  return body.split("\n").find((line) => line.startsWith("- **Comments:**")) ?? "";
}

function commentGates(body: string): string[] {
  return body
    .split("\n")
    .filter((line) => /^- \[[ x]\]/.test(line) && /comment|tracker.*(?:post|deliver)/i.test(line));
}

describe("rendered workflow comment contracts", () => {
  beforeAll(() => {
    renderedReportingWorkflows();
  });

  it("preserves interrupted reviewer recovery across host and tracker renders", () => {
    const rendered = renderedReportingWorkflows().filter(({ name }) => name in REVIEW_COMPLETIONS);
    expect(rendered).toHaveLength(3 * 4 * 5);
    for (const { body, label, name } of rendered) {
      const recovery = body
        .split(/\n## /)[0]!
        .split(/\n- \*\*/)
        .filter((block) => /interrupt|turn[ -](?:cap|limit)/i.test(block))
        .join(" ")
        .replace(/[*`\n]/g, " ")
        .replace(/\s+/g, " ");
      expect(recovery, label).toMatch(/(?:current|this).{0,80}(?:dispatch|invocation)/i);
      expect(recovery, label).toMatch(/(?:one|once|1).{0,100}(?:continuation|resume|re.?ask)/i);
      expect(recovery, label).toMatch(
        /(?:shar|same).{0,100}(?:allowance|budget|continuation|re.?ask)|(?:allowance|budget).{0,100}(?:shar|same)/i,
      );
      expect(recovery, label).toMatch(/(?:same|existing|prior).{0,80}(?:report|output|artifact)/i);
      expect(recovery, label).toMatch(/(?:preserv|retain|keep).{0,100}findings/i);
      expect(recovery, label).toMatch(
        /(?:second|again|repeat|exhaust|already used).{0,160}Failure Path/i,
      );

      const { step, agents: expectedAgents } = REVIEW_COMPLETIONS[name]!;
      const finish = body
        .split("\n")
        .filter((line) => line.includes("steps finish"))
        .find((line) => line.includes(`--step=${step}`));
      expect(finish, label).toBeDefined();
      const agents = [...finish!.matchAll(/--agent=([\w-]+)/g)].map((match) => match[1]);
      const artifacts = [...finish!.matchAll(/--artifact=([^\s]+)/g)].map((match) => match[1]);
      expect(agents, label).toEqual(expectedAgents);
      expect(artifacts, label).toHaveLength(expectedAgents.length);
      for (const [index, agent] of expectedAgents.entries())
        expect(artifacts[index], label).toContain(`${agent.replace("bkit-", "")}.md`);
    }
  });

  it("reuses the complete immutable rendered workflow matrix", () => {
    const rendered = renderedReportingWorkflows();
    expect(rendered).toHaveLength(6 * 4 * 5);
    expect(renderedReportingWorkflows()).toBe(rendered);
    expect(Object.isFrozen(rendered)).toBe(true);
    expect(rendered.every(Object.isFrozen)).toBe(true);
  });

  it("renders explicit invocation association at fileless and lifecycle posting sites", () => {
    const rendered = renderedReportingWorkflows();
    expect(rendered).toHaveLength(6 * 4 * 5);
    for (const { body, label } of rendered.filter(isUnwired)) {
      expect(body, label).not.toMatch(
        /mcp__github__add_issue_comment|mcp__linear__save_comment|mcp__jira__addOrEditJiraIssueComment/,
      );
    }
    for (const { body, label } of rendered.filter(isWired)) {
      const commands = reportingCommands(body);
      expect(commands.length, label).toBeGreaterThan(0);
      for (const command of commands) expect(command, label).toMatch(/--(?:session-dir|file)=/);
    }
    for (const { body, label } of rendered.filter(isWired).filter(isAuto)) {
      expect(body, label).toMatch(
        /auto[^\n]*(?:separate|distinct)[^\n]*(?:phase|invocation)|(?:phase|invocation)[^\n]*(?:separate|distinct)[^\n]*auto/i,
      );
    }
    for (const { body, label } of rendered.filter(isWired).filter(isPhase)) {
      const starts = [...body.matchAll(/^\s*"\{BKIT\}" workflows start[^\n]*$/gm)];
      expect(starts.length, label).toBeGreaterThan(0);
      for (const start of starts) expect(start[0], label).toContain("--session-dir=");
    }
  });

  it("renders engine progress authority with verbatim create only agent fallback", () => {
    const rendered = renderedReportingWorkflows().filter(isWired);
    for (const { body, label } of rendered) {
      const clause = commentsClause(body);
      expect(clause.length, label).toBeGreaterThan(0);
      expect(clause, label).toMatch(/engine[^\n]*(?:append|edit|updat)/i);
      expect(clause, label).toContain("commentFile");
      expect(clause, label).toMatch(/byte-for-byte|verbatim/);
      expect(clause, label).toMatch(/new comment|create-only/);
      expect(clause, label).toMatch(/NEVER edit|never edit|do not edit/i);
    }
    for (const { body, label } of rendered.filter(isLinear))
      expect(commentsClause(body), label).toMatch(/no `id`|without[^\n]*`id`/);
    for (const { body, label } of rendered.filter(isJira))
      expect(commentsClause(body), label).toMatch(/no `commentId`|without[^\n]*`commentId`/);
  });

  it("renders nonfatal comment fallback friction and attempted delivery gates", () => {
    for (const { body, label } of renderedReportingWorkflows().filter(isWired)) {
      const clause = commentsClause(body);
      expect(clause, label).toMatch(
        /nonfatal|non-fatal|never[^\n]*(?:stop|block)|does not[^\n]*(?:stop|block)/i,
      );
      expect(clause, label).toMatch(/friction/i);
      expect(clause, label).toMatch(/best effort|best-effort/i);
      expect(clause, label).toMatch(/continu/i);
      expect(clause, label).not.toMatch(/(?:failure|error)[^\n]*→ \*\*Failure Path\*\*/i);
      const gates = commentGates(body);
      expect(gates.length, label).toBeGreaterThan(0);
      for (const gate of gates) {
        expect(gate, label).toMatch(/attempt|skip|not required|when applicable/i);
        expect(gate, label).not.toMatch(
          /successful delivery|comment (?:delivered|posted successfully)/i,
        );
      }
    }
  });

  it("every rendered issues comment call carries a workflow-run proof its workflow holds", () => {
    const holdsSession = /`sessionDir` as `SESSION_DIR`/;
    for (const { body, label } of renderedReportingWorkflows().filter(isWired)) {
      const calls = body
        .split("\n")
        .filter((line) =>
          /(?:"\{BKIT\}"|bin\/bkit") (?:issues comment|workflows start)/.test(line),
        );
      expect(calls.length, label).toBeGreaterThan(0);
      for (const call of calls) {
        expect(call, label).toMatch(/--session-dir="\{SESSION_DIR\}"|--file=/);
      }
      const passesSession = calls.filter((call) => call.includes('--session-dir="{SESSION_DIR}"'));
      for (const call of passesSession) {
        expect(body, `${label}: ${call}`).toMatch(holdsSession);
      }
    }
    const auto = renderedReportingWorkflows().filter(isAuto);
    expect(auto.length).toBeGreaterThan(0);
    for (const { body, label } of auto) expect(body, label).toMatch(holdsSession);
  });

  it("the audit prompt's issues comment call carries its outbox body file", () => {
    const prompt = fs.readFileSync(path.join(getPromptsRoot(), "bkit-audit-generate.md"), "utf8");
    const calls = prompt.split("\n").filter((line) => /issues comment --post/.test(line));
    expect(calls.length).toBeGreaterThan(0);
    for (const call of calls) {
      expect(call).toMatch(/--body-file="\{OUTBOX_ROOT\}\/audit-\{slug\}\//);
    }
  });

  it("no rendered Comments clause tells an agent to omit its run proof", () => {
    for (const { body, label } of renderedReportingWorkflows().filter(isWired)) {
      const clause = commentsClause(body);
      expect(clause.length, label).toBeGreaterThan(0);
      expect(clause, label).not.toMatch(/Omit `--session-dir`/);
      expect(clause, label).toMatch(/keep `--session-dir` on the call/);
    }
  });
});

describe("#1079 — guide adoption conditions across host and tracker renders", () => {
  interface RenderedAuditPrompt {
    readonly host: "claude" | "cursor" | "codex" | "antigravity" | "opencode";
    readonly tracker: "github" | "linear" | "jira" | "none";
    readonly label: string;
    readonly body: string;
    readonly orphans: readonly string[];
  }

  function renderAuditPromptMatrix(): RenderedAuditPrompt[] {
    const source = fs.readFileSync(path.join(getPromptsRoot(), "bkit-audit-generate.md"), "utf8");
    const effortMap = parseEffortMap(PROMPTS_INDEX);
    const cursorLookup = parseModelLookup(PROMPTS_INDEX);
    const codexLookup = buildOpencodeModelLookup(PROMPTS_INDEX, "openai");
    const antigravityLookup = buildAntigravityModelLookup(PROMPTS_INDEX);
    const opencodeLookup = buildOpencodeModelLookup(PROMPTS_INDEX, "openrouter");

    return (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
      const resolved = substituteWorkflow(source, tracker);
      const variants: Array<{
        host: RenderedAuditPrompt["host"];
        body: string;
      }> = [
        { host: "claude", body: applyEffortRemap(resolved.output, effortMap, "claude") },
        { host: "cursor", body: applyT3(resolved.output, cursorLookup, effortMap) },
        { host: "codex", body: applyCodexAgent(resolved.output, codexLookup, effortMap) },
        {
          host: "antigravity",
          body: applyAntigravityPrompt(resolved.output, antigravityLookup, effortMap),
        },
        {
          host: "opencode",
          body: applyOpencodeAgent(resolved.output, opencodeLookup, effortMap, "openrouter"),
        },
      ];
      return variants.map((v) => ({
        host: v.host,
        tracker,
        label: `bkit-audit-generate/${tracker}/${v.host}`,
        body: v.body,
        orphans: resolved.orphans,
      }));
    });
  }

  function collectAuditParityProblems(renders: readonly RenderedAuditPrompt[]): string[] {
    const problems: string[] = [];
    for (const r of renders) {
      if (r.orphans.length > 0) problems.push(`${r.label}: orphans ${r.orphans.join(",")}`);
      if (r.tracker === "none") {
        if (!r.body.includes("_No tracker connected, skip step._")) {
          problems.push(`${r.label}: missing no-tracker skip stub`);
        }
        if (/mcp__(?:github|linear|jira)__/.test(r.body)) {
          problems.push(`${r.label}: leaked wired MCP call in tracker=none render`);
        }
        if (!r.body.includes("Audit reports:")) {
          problems.push(`${r.label}: missing Audit reports reference`);
        }
        continue;
      }
      if (!r.body.includes("How to organise work in the tracker")) {
        problems.push(`${r.label}: dropped How to organise work in the tracker condition`);
      }
      if (!/(?:Project Rules|bkit:end)/.test(r.body)) {
        problems.push(`${r.label}: dropped project-owned rules pointer boundary`);
      }
      if (!/(?:Feature[\s\S]{0,160}Area|Area[\s\S]{0,160}Feature)/.test(r.body)) {
        problems.push(`${r.label}: missing adopted Feature/Area delivery parent ownership`);
      }
      if (!r.body.includes("Audit reports:")) {
        problems.push(`${r.label}: missing durable Audit reports link`);
      }
      if (!/sub-issues/i.test(r.body)) {
        problems.push(`${r.label}: dropped non-adopted sub-issues fallback`);
      }
      if (r.body.includes("standing audit parent issue that runs {TPL}")) {
        problems.push(`${r.label}: kept restrictive unadopted-only GitHub search query`);
      }
      if (/bkit\.tracker\.(?:guide|adopted|adoptGuide)/.test(r.body)) {
        problems.push(`${r.label}: broadened adoption condition to a tracker config flag`);
      }
    }
    return problems;
  }

  it("all host and tracker renders preserve guide adoption conditions", () => {
    const renders = renderAuditPromptMatrix();
    expect(renders).toHaveLength(4 * 5);
    expect(collectAuditParityProblems(renders)).toEqual([]);

    const rulesDoc = fs.readFileSync(path.resolve(".bkit/core/.agents/rules.md"), "utf8");
    const managedEnd = rulesDoc.lastIndexOf("<!-- bkit:end -->");
    const managedRules = rulesDoc.slice(0, managedEnd);
    expect(managedRules).toContain("How to organise work in the tracker");
    expect(managedRules).toMatch(/Project Rules[\s\S]{0,260}How to organise work in the tracker/i);
    expect(managedRules).toMatch(/`area`[\s\S]{0,160}`audit`[\s\S]{0,160}`manage`/);

    const workflows = renderedReportingWorkflows();
    expect(workflows).toHaveLength(6 * 4 * 5);
  });
});

describe("rendered workflows start posting sites", () => {
  const postingStarts = (body: string) =>
    [...body.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((match) =>
      (match[1] ?? "")
        .replace(/\\\n\s*/g, " ")
        .split("\n")
        .filter((line) => /\bworkflows start\b.*--post\b/.test(line)),
    );

  it("every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir", () => {
    const rendered = renderedReportingWorkflows().filter(isWired).filter(isPhase);
    expect(rendered).toHaveLength(5 * 3 * 5);
    const calls = rendered.map(({ body, label }) => ({ label, starts: postingStarts(body) }));
    expect(calls.filter(({ starts }) => starts.length === 0).map(({ label }) => label)).toEqual([]);
    for (const { label, starts } of calls) {
      for (const start of starts) expect(start, label).toContain('--session-dir="{SESSION_DIR}"');
    }
  });
});
