// audits/workflows/runtime-prose-audit.test.ts
//
// Narrow: PRESENCE, not BEHAVIOUR (whether prose rules honour the detected
// capabilities needs a real live-mode run).
//
//   (i)  every `runtime*` capability key has >=1 reader somewhere in
//        `.bkit/workflows/*.md`, and every phase workflow emits the
//        `runtime-resolved` row those readers depend on, through `bkit workflows start`.
//   (ii) no workflow sleeps in the foreground. Every wait lives in a command:
//        CI waits in `bkit runs wait|dispatch` (which hands a blocked sleep to
//        the agent's turn loop with exit 81, pinned in
//        commands/workflow/runs.test.ts) and the dev-landing backoff in
//        `pushToDev` (commands/land.ts). No raw `sleep N` in a workflow.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { getWorkflowsRoot } from "../../shared/package-roots";

const WORKFLOWS_DIR = getWorkflowsRoot();

const WORKFLOW_FILES = [
  "bkit-auto.md",
  "bkit-design.md",
  "bkit-plan.md",
  "bkit-build.md",
  "bkit-debug.md",
  "bkit-ship.md",
] as const;

function readWorkflow(name: string): string {
  return fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8");
}

function readAllWorkflows(): string {
  return WORKFLOW_FILES.map(readWorkflow).join("\n");
}

// (i) every runtime capability key a workflow acts on — `runtimeWorktrees`,
// `runtimeGithubCli` and the derived `runtimeHeadless` — must have >=1 reader
// across the workflow corpus, spelled as the command spells it.
// `runtimeDevPushes` is read by `bkit branches land` from the row, never by prose.
// Whether the runtime can sleep is measured inside `bkit runs wait|dispatch`, not
// predicted by a capability row.
const RUNTIME_FLAGS = ["runtimeWorktrees", "runtimeGithubCli", "runtimeHeadless"] as const;

/** Every match of a global regex in `text`, or an empty list. */
function allMatches(text: string, re: RegExp): string[] {
  return text.match(re) ?? [];
}

describe("bkit-runtime-prose-audit (presence, NOT behaviour)", () => {
  describe("sandbox recovery before the Failure Path", () => {
    it.each(WORKFLOW_FILES)("%s continues after a verified approved retry", (file) => {
      const text = readWorkflow(file);
      const failures = text.match(/^- \*\*Failures:\*\*.*(?:\n {2,}.*)*/m)?.[0];
      const recovery = text.match(/^- \*\*Sandbox recovery:\*\*.*(?:\n {2,}.*)*/m)?.[0];
      const commands = text.split("\n").find((line) => line.startsWith("- **Commands:**"));

      expect(failures).toMatch(/recovery routes.*before.*\*\*Failure Path\*\*/);
      expect(failures).toMatch(
        /^  - \*\*If\*\*.*still fails.*gate cannot pass.*\*\*Failure Path\*\*\.$/m,
      );
      expect(recovery).toMatch(/^- \*\*Sandbox recovery:\*\* \*\*If\*\*.*host.*sandbox.*denial:$/m);
      expect(recovery).toMatch(
        /^  - Retry the same operation once.*approval mechanism.*permitted\.$/m,
      );
      expect(recovery).toMatch(/^  - \*\*If\*\* approval is pending → pause the operation\.$/m);
      expect(recovery).toMatch(
        /^  - \*\*If\*\* approval is denied.*unavailable.*\*\*Failure Path\*\*\.$/m,
      );
      expect(recovery).toMatch(/^  - Verify the retry's exit status and required outputs\.$/m);
      expect(recovery).toMatch(
        /^  - \*\*If\*\* the retry succeeds:\n    - Continue from the interrupted sub-step\.\n    - Do not enter \*\*Failure Path\*\* for the recovered denial\.$/m,
      );
      expect(text).toMatch(/^- \*\*Recovery scope:\*\*.*test.*gate failures.*explicit.*routes\.$/m);
      expect(commands).toMatch(/no.*Route:.*or recovery.*\*\*Failure Path\*\*/);
    });
  });

  describe("read-only helper recovery before the Failure Path", () => {
    it.each(WORKFLOW_FILES)("%s bounds correction to a verified read-only helper retry", (file) => {
      const text = readWorkflow(file);
      const recovery = text.match(/^- \*\*Read-only helper recovery:\*\*.*(?:\n {2,}.*)*/m)?.[0];

      expect(text).toMatch(/Failures:.*\*\*Read-only helper recovery\*\*.*before.*Failure Path/);
      expect(recovery).toMatch(/agent-authored.*read-only.*helper.*logic error/);
      expect(recovery).toMatch(/Confirm.*failed.*corrected.*operations.*only read.*stdout/);
      expect(recovery).toMatch(/writes.*side effects.*uncertain.*Failure Path/);
      expect(recovery).toMatch(/Correct.*helper.*retry once.*same inputs.*intended read/);
      expect(recovery).toMatch(/Keep.*retry limit.*helper rewrites.*tool switches/);
      expect(recovery).toMatch(/Verify.*exit status.*required output.*correctness.*completeness/);
      expect(recovery).toMatch(/retry fails.*output.*unverified.*Failure Path/);
      expect(recovery).toMatch(
        /Resume.*interrupted sub-step.*after verification.*without.*Failure Path/,
      );
      expect(text).toMatch(
        /Recovery scope:.*Repository.*bkit.*test.*gate failures.*explicit.*routes/,
      );
    });
  });

  describe("(i) every runtime capability key has >=1 reader in .bkit/workflows/", () => {
    const corpus = readAllWorkflows();

    for (const flag of RUNTIME_FLAGS) {
      it(`${flag} is read at least once`, () => {
        // A "reader" = any reference to the flag name outside its own
        // definition site (`bkit runtime detect`, commands/workflow/runtime.ts,
        // NOT under .bkit/workflows/ — so any occurrence here is necessarily a
        // consumer: a conditional, an interpolation, or explanatory prose
        // naming the flag a reader depends on).
        const occurrences = allMatches(corpus, new RegExp(flag, "g")).length;
        expect(occurrences).toBeGreaterThanOrEqual(1);
      });
    }

    it("CAN_SLEEP is absent (deleted — measured by bkit runs, not a capability row)", () => {
      expect(corpus).not.toContain("CAN_SLEEP");
    });

    it("no workflow names runtimeGithubCli by an upper-case spelling the row never carries", () => {
      expect(corpus).not.toMatch(/RUNTIME_GITHUBCLI/);
    });

    it("auto has no gh MCP fallback: its one gh read (`runs context`) routes exit 80 to the Failure Path", () => {
      const auto = readWorkflow("bkit-auto.md");
      expect(auto).not.toContain("**gh MCP fallback:**");
      expect(auto).toMatch(/^- \*\*External tools:\*\* [^\n]*exit 80\) → \*\*Failure Path\*\*/m);
    });

    it("bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing", () => {
      const auto = readWorkflow("bkit-auto.md");
      const commands = auto.split("\n").find((line) => line.startsWith("- **Commands:**"));
      expect(commands).toBeDefined();
      expect(commands).not.toContain("gh MCP fallback");
      expect(commands).not.toMatch(/\bexit 80\b/);
      expect(commands).toContain(
        "exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route",
      );
      expect(auto).not.toContain("gh MCP fallback");
    });

    it("bkit-auto Commands bullet routes no exit 80 to gh MCP fallback", () => {
      const auto = readWorkflow("bkit-auto.md");
      const commands = auto.split("\n").find((line) => line.startsWith("- **Commands:**"));
      expect(commands).toBeDefined();
      expect(commands).not.toMatch(/exit 80\s*→/);
      expect(commands).not.toContain("gh MCP fallback");
      expect(auto).not.toContain("gh MCP fallback");
      expect(auto).toMatch(/^- \*\*External tools:\*\* [^\n]*exit 80\) → \*\*Failure Path\*\*/m);
    });

    it("every phase workflow carries the same gh MCP fallback line, and its transport-row call passes --file", () => {
      const phases = WORKFLOW_FILES.filter((f) => f !== "bkit-auto.md");
      const lines = phases.map((f) =>
        readWorkflow(f)
          .split("\n")
          .filter((l) => l.startsWith("- **gh MCP fallback:**")),
      );
      for (const [i, found] of lines.entries()) {
        expect(found, `${phases[i]} carries exactly one gh MCP fallback line`).toHaveLength(1);
      }
      expect(new Set(lines.map((l) => l[0])).size, "gh MCP fallback lines differ").toBe(1);
      // `bkit prs transport-row` requires --file (commands/workflow/status.ts FILE_FLAG).
      expect(lines[0]![0]).toMatch(/`bkit prs transport-row --file=\{STATUS\} --kind=fallback /);
    });

    it("runtimeGithubCli's reader chain includes the runtime-resolved row it is durably read back from", () => {
      // runtimeGithubCli: BOTH halves present — the reader (the gh->MCP fallback rule,
      // close-guard) and the emission call site: Step 1's `workflows start`, which writes
      // the row before it asserts the runtime from it. Of the sections above Step 1,
      // the Decision Pause is entered only after Step 1 has run; the Failure Path is also entered
      // from a failed Step 1.
      expect(corpus).toContain("runtime-resolved");
      for (const workflow of ["design", "plan", "build", "debug", "ship"] as const) {
        const content = readWorkflow(`bkit-${workflow}.md`);
        const step1 = content.indexOf("## 🤖 Step 1 — ");
        const start = content.indexOf(`"{BKIT}" workflows start --workflow=${workflow}`);
        expect(step1, `bkit-${workflow}.md has a Step 1 heading`).toBeGreaterThan(-1);
        expect(start, `bkit-${workflow}.md emits the runtime-resolved row`).toBeGreaterThan(step1);
      }
      const engine = fs.readFileSync(
        path.resolve(__dirname, "../../commands/workflow/workflows.ts"),
        "utf-8",
      );
      const row = engine.indexOf("writeRuntimeRow(\n");
      expect(row).toBeGreaterThan(-1);
      expect(row).toBeLessThan(engine.indexOf("assertRuntime(file, workflow, log)"));
    });
  });

  describe("(ii) no workflow sleeps in the foreground — waits live in bkit commands", () => {
    for (const file of WORKFLOW_FILES) {
      it(`${file} carries no raw \`sleep N\``, () => {
        const sleeps = allMatches(readWorkflow(file), /\bsleep\s+\d+/g);
        expect(
          sleeps,
          `raw sleep in ${file} — wait through bkit runs wait|dispatch or bkit locks acquire`,
        ).toEqual([]);
      });
    }
  });
});
