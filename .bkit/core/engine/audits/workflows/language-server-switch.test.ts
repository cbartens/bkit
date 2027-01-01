import * as fs from "node:fs";
import { describe, expect, it } from "vitest";

const workflows = ["bkit-build", "bkit-debug", "bkit-ship"];
const allWorkflows = ["bkit-design", "bkit-plan", ...workflows];
const read = (name: string) => fs.readFileSync(`.bkit/core/workflows/${name}.md`, "utf-8");

describe("workflow language-server routing", () => {
  it("every workflow that points the language server at the worktree points it back at the repo root before it ends", () => {
    for (const name of workflows) {
      const text = read(name);
      const close = text.lastIndexOf("workflows close ");
      expect(close, name).toBeGreaterThan(0);
      const preceding = text.slice(Math.max(0, close - 4000), close);
      expect(preceding, name).toMatch(
        /(?:restore|switch back|point[^\n]*back|return)[\s\S]{0,400}\{REPO_ROOT\}/i,
      );
      expect(preceding, name).toMatch(/(?:if|only)[^\n]*(?:switched|switch[^\n]*occurred)/i);
    }
  });

  it("workflows switch only with verified per-chat isolation and otherwise search the target worktree", () => {
    const doc = fs.readFileSync(".bkit/core/.bkit/prompts.md", "utf-8");
    const marker = doc.indexOf("Language-server lookups");
    expect(marker).toBeGreaterThan(0);
    const policy = doc.slice(marker).split("\n## ")[0]!;
    expect(policy).toMatch(/verified[^\n]*per-chat/i);
    for (const host of ["Claude", "Codex", "Cursor", "OpenCode", "Antigravity", "Pi"]) {
      expect(policy).toContain(host);
    }
    expect(policy).toMatch(/(?:unknown|unverified)[\s\S]{0,400}(?:text search|fallback)/i);
    expect(policy).toMatch(
      /(?:subagent|child agent)[\s\S]{0,400}(?:text search|fallback|never switch)/i,
    );
    expect(policy).toMatch(/(?:rg|ripgrep)[\s\S]{0,300}git grep/i);
    expect(policy).toMatch(/(?:text search|search)[^\n]*\{WORKTREE_PATH\}/i);
    for (const name of allWorkflows) {
      const text = read(name);
      expect(text, name).not.toContain(
        "Point the language server at it when the server can switch projects.",
      );
      expect(text, name).toMatch(/Language-server lookups/);
      const step1 = text.split("## 🤖 Step 1")[1]!.split("## 🤖 Step 2")[0]!;
      expect(step1.indexOf("Language-server lookups"), name).toBeGreaterThan(
        step1.indexOf('cd "{WORKTREE_PATH}"'),
      );
      expect(step1, name).toContain("Route on the printed `languageServer`");
      expect(step1, name).toMatch(
        /\*\*If\*\*[^\n]*verified per-chat isolation \*\*and\*\* `languageServer\.canSwitch` = true/,
      );
      expect(text.split("## 🤖 Step 2")[1], name).not.toContain("Language-server lookups");
      expect(text, name).not.toContain("serena-check");
      expect(text, name).toMatch(/canSwitch/);
      expect(text, name).toMatch(/searchRoot/);
    }
  });

  it("every workflow handover and stop exit after switching restores the language server to the repo root", () => {
    const restoreClause = "**If** this chat switched projects → **Restore `{REPO_ROOT}`**.";

    const build = read("bkit-build");
    const decisionPause = build
      .split("## 🤖 Decision Pause")[1]!
      .split("### 🔒 Gate — Decision Pause")[0]!;
    const buildStep7 = decisionPause.split("\n7. ")[1]!;
    expect(buildStep7, "bkit-build Decision Pause step 7").toContain(restoreClause);

    const debug = read("bkit-debug");
    const loopQuestion = debug
      .split("## 🤖 Loop Question")[1]!
      .split("### 🔒 Gate — Loop Question")[0]!;
    const debugStep5 = loopQuestion.split("\n5. ")[1]!;
    expect(debugStep5, "bkit-debug Loop Question step 5").toContain(restoreClause);

    const debugStep2 = debug
      .split("## 🤖 Step 2 — Prepare Input")[1]!
      .split("### 🔒 Gate 2 — Prepare Input")[0]!;
    const ciStopMatch = /\*\*If\*\* the answer is `Stop`[^\n]*/.exec(debugStep2);
    expect(ciStopMatch, "bkit-debug Step 2 sub-step 2 Stop").not.toBeNull();
    expect(ciStopMatch![0], "bkit-debug Step 2 sub-step 2 Stop").toContain(
      "**Loop Question** steps 5-6",
    );

    const ship = read("bkit-ship");
    const mergeQuestion = ship
      .split("## 🤖 Merge Question")[1]!
      .split("### 🔒 Gate — Merge Question")[0]!;
    const shipStep3 = mergeQuestion.split("\n3. ")[1]!;
    expect(shipStep3, "bkit-ship Merge Question step 3").toContain(restoreClause);

    for (const name of workflows) {
      const failurePath = read(name).split("## 🤖 Failure Path")[1]!.split("\n## ")[0]!;
      expect(failurePath, `${name} Failure Path`).toContain(restoreClause);
    }
  });

  it("workflow restoration and switch context forbid quoting registered project names on activation failure", () => {
    for (const contextPath of [
      ".bkit/templates/scripts/serena/bkit-serena.context.yml",
      "scripts/serena/bkit-serena.context.yml",
    ]) {
      const text = fs.readFileSync(contextPath, "utf-8");
      expect(text, contextPath).toMatch(
        /verified[^\n]*existing[^\n]*absolute path|existing[^\n]*absolute path/i,
      );
      expect(text, contextPath).toContain("activate_project");
      expect(text, contextPath).toContain("Existing project names");
      expect(text, contextPath).toMatch(
        /(?:never quote|do not quote|omit)[\s\S]{0,160}Existing project names/i,
      );
    }

    for (const name of allWorkflows) {
      const text = read(name);
      const restoration = text.split("## Language-server restoration")[1]!.split("\n## ")[0]!;
      expect(restoration, `${name} Language-server restoration`).toContain(
        "Existing project names",
      );
      expect(restoration, `${name} Language-server restoration`).toMatch(
        /(?:never quote|do not quote|without quoting|omit)[\s\S]{0,160}Existing project names/i,
      );
    }

    const instructions = fs.readFileSync(".bkit/instructions.md", "utf-8");
    const returnFailureClause = instructions
      .split("### workflow-lookup-return-failure")[1]!
      .split("\n### ")[0]!;
    expect(returnFailureClause).toContain("Existing project names");
  });
});
