// audits/workflows/workflow-lock-snippet.integration.test.ts — the FID lookup
// `workflows start` runs (the `bkit fids resolve` form), the guard that no phase workflow
// takes its lock itself, and each phase's Step 1 `workflows start` line. Spawns real bash
// to execute the lines against the repo's built dist/.
//
// The month-bucket derivation and the refusal of a feature split across two
// buckets live in `bkit locks acquire --kind=workflow`; their cases live in
// commands/workflow/locks.test.ts ("month bucket").

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gatePackage } from "../../../../../vitest.gate-fixture";
import { startRepo } from "../../../../../vitest.workflows-start-fixture";
import { substituteWorkflow } from "../../render/trackers";
import { getWorkflowsRoot } from "../../shared/package-roots";
import { parseText } from "../../shared/text";

const WORKFLOWS_DIR = getWorkflowsRoot();
const BKIT_BIN = path.resolve("dist/cli.js");
const MONTH = "202605";
const OTHER_MONTH = "202608";
const FID = "68-digital-agent-mvp";

const roots: string[] = [];

/** A git repo with `node_modules/.bin/bkit` linked to the built CLI and the given log dirs. */
function repoWith(logDirs: string[]): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fid-issue-"));
  roots.push(dir);
  execFileSync("git", ["init", "-q"], { cwd: dir });
  fs.mkdirSync(path.join(dir, "node_modules/.bin"), { recursive: true });
  fs.symlinkSync(BKIT_BIN, path.join(dir, "node_modules/.bin/bkit"));
  for (const rel of logDirs) fs.mkdirSync(path.join(dir, rel), { recursive: true });
  return dir;
}

// Issue 68's feature beside a longer issue number sharing its digits (680) and a
// newer feature holding a leftover `.lock` — neither may be returned for 68.
let issueRoot: string;
// Two features logged for the same issue — the lookup must list both.
let ambiguousRoot: string;

beforeAll(() => {
  issueRoot = repoWith([
    `docs/plans/${MONTH}/logs/${FID}`,
    `docs/plans/${OTHER_MONTH}/logs/680-longer-issue`,
    `docs/plans/${OTHER_MONTH}/logs/70-some-other-feature`,
    `docs/plans/${MONTH}/logs/abc-12-linear-feature`,
    `docs/plans/${MONTH}/logs/ab1-12-jira-feature`,
  ]);
  fs.writeFileSync(
    path.join(issueRoot, `docs/plans/${OTHER_MONTH}/logs/70-some-other-feature/.lock`),
    "2026-08-01T00:00:00Z design\n",
  );
  ambiguousRoot = repoWith([
    `docs/plans/${MONTH}/logs/68-first-try`,
    `docs/plans/${MONTH}/logs/68-second-try`,
  ]);
});

afterAll(() => {
  for (const dir of roots.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

const workflowFiles = fs
  .readdirSync(WORKFLOWS_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => path.join(WORKFLOWS_DIR, f));

// Resolve FID: with an issue ID and nothing named, every phase reuses the feature
// already logged for THAT issue, never the newest leftover `.lock` or newest bucket.
const PHASES = ["bkit-build.md", "bkit-debug.md", "bkit-design.md", "bkit-plan.md", "bkit-ship.md"];
/** The FID lookup `workflows start` runs for an issue, as a command line per phase. */
const issueLookups = PHASES.map((file) => ({
  file,
  line: `"{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=${file.replace(/^bkit-|\.md$/g, "")}`,
}));

const readPhase = (file: string) => fs.readFileSync(path.join(WORKFLOWS_DIR, file), "utf-8");

const HAS_ZSH = spawnSync("zsh", ["-c", "true"]).status === 0;

interface Resolved {
  fid: string | null;
  source: string | null;
  fids: string[];
}

function runLookup(
  lookup: { line: string },
  issueId: string,
  repoRoot: string,
  shell = "bash",
  tracker = "github",
): { status: number | null; out: Resolved | null } {
  const session = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fid-session-"));
  roots.push(session);
  fs.writeFileSync(path.join(session, "prompt.md"), "carry on\n");
  fs.writeFileSync(
    path.join(session, "issue-facts.json"),
    JSON.stringify({ title: "Digital agent MVP" }),
  );
  const script = `${lookup.line
    .replace(/<!--[^>]*-->/g, "")
    .replaceAll("{BKIT}", path.join(repoRoot, "node_modules/.bin/bkit"))
    .replaceAll("{SESSION_DIR}", session)
    .replaceAll("{ISSUE_ID}", issueId)} --tracker=${tracker}`;
  const res = spawnSync(shell, ["-c", script], { cwd: repoRoot, encoding: "utf-8" });
  return {
    status: res.status,
    out: res.stdout.trim() === "" ? null : (parseText(res.stdout) as Resolved | null),
  };
}

describe("Resolve FID — issue lookup reuses only that issue's feature", () => {
  it("every phase workflow starts through workflows start, which runs the lookup", () => {
    for (const file of PHASES) {
      const phase = file.replace(/^bkit-|\.md$/g, "");
      expect(readPhase(file), file).toContain(`"{BKIT}" workflows start --workflow=${phase}`);
    }
  });

  it.each(issueLookups)("$file: names issue 68's feature, not 680's or a locked one", (lookup) => {
    expect(runLookup(lookup, "68", issueRoot)).toEqual({
      status: 0,
      out: expect.objectContaining({ fid: FID, source: "logged", fids: [FID] }),
    });
  });

  it.each(issueLookups)("$file: matches a Linear-style issue ID case-insensitively", (lookup) => {
    expect(runLookup(lookup, "ABC-12", issueRoot, "bash", "linear").out?.fid).toBe(
      "abc-12-linear-feature",
    );
  });

  it.each(issueLookups)("$file: matches a Jira-style issue key case-insensitively", (lookup) => {
    expect(runLookup(lookup, "AB1-12", issueRoot, "bash", "jira").out?.fid).toBe(
      "ab1-12-jira-feature",
    );
  });

  it.each(issueLookups)("$file: lists both features when one issue has two (exit 4)", (lookup) => {
    expect(runLookup(lookup, "68", ambiguousRoot)).toEqual({
      status: 4,
      out: expect.objectContaining({ fid: null, fids: ["68-first-try", "68-second-try"] }),
    });
  });

  it.each(issueLookups)("$file: mints from the title for an issue with no logs", (lookup) => {
    expect(runLookup(lookup, "999", issueRoot)).toEqual({
      status: 0,
      out: expect.objectContaining({ fid: "999-digital-agent-mvp", source: "minted", fids: [] }),
    });
  });

  it.each(issueLookups)("$file: mints when docs/plans does not exist", (lookup) => {
    expect(runLookup(lookup, "68", repoWith([])).out?.source).toBe("minted");
  });

  it.skipIf(!HAS_ZSH).each(issueLookups)("$file: runs the same under zsh", (lookup) => {
    expect(runLookup(lookup, "68", issueRoot, "zsh").out?.fid).toBe(FID);
    expect(runLookup(lookup, "999", issueRoot, "zsh").out?.source).toBe("minted");
  });
});

describe("every phase takes its feature lock through workflows start", () => {
  // `workflows start` takes it, and owns the month bucket and the split-bucket refusal.
  it.each(PHASES)("%s", (file) => {
    const content = readPhase(file);
    expect(content).toContain("`lockToken` as `LOCK_TOKEN`");
    expect(content).not.toContain("locks acquire --kind=workflow");
  });
});

describe("a start refused by a live lock stops without the Failure Path", () => {
  // `workflows start` prints the route: `stop` for a live holder (the other run is healthy, so this
  // start writes no failed run, label or comment).
  it.each(PHASES)("%s", (file) => {
    const lines = readPhase(file)
      .split("\n")
      .map((l) => l.trim());
    expect(lines).toContain(
      "- **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.",
    );
    expect(lines.join("\n")).not.toMatch(/\*\*If\*\* exit [08] → hold `token`/);
  });
});

describe("no workflow guesses FID from a leftover lock or the newest bucket", () => {
  it.each(workflowFiles.map((f) => ({ file: path.basename(f), f })))("$file", ({ f }) => {
    const content = fs.readFileSync(f, "utf-8");
    expect(content).not.toMatch(/`FID` hint/);
    expect(content).not.toMatch(/logs\/\*\/\.lock/);
  });
});

describe("Step 1 workflows start, run as each workflow writes it", () => {
  const PHASE_NAMES = ["build", "debug", "design", "plan", "ship"] as const;
  type Phase = (typeof PHASE_NAMES)[number];
  type Repo = ReturnType<typeof startRepo>;

  /** The phase's Step 1 `workflows start` line as a wired consumer renders it; "" when it has none. */
  function startLine(phase: Phase): string {
    const source = fs.readFileSync(path.join(WORKFLOWS_DIR, `bkit-${phase}.md`), "utf-8");
    const line = substituteWorkflow(source, "github")
      .output.replace(/\\\n\s*/g, " ")
      .split("\n")
      .map((l) => l.trim())
      .find(
        (l) =>
          l.startsWith(`"{BKIT}" workflows start --workflow=${phase} `) &&
          l.includes("--prompt-file="),
      );
    return line ?? "";
  }

  /** A ship adopts an existing branch, so only its repo gets one. */
  function seedBranch(t: Repo, phase: Phase, fid: string) {
    if (phase === "ship") t.branch(`feat/${fid}`);
  }

  /** Runs the extracted line in bash for a new session holding `prompt`. */
  function start(t: Repo, phase: Phase, prompt: string, sessionFiles: Record<string, string> = {}) {
    const session = t.session(phase, prompt);
    for (const [name, body] of Object.entries(sessionFiles)) session.write(name, body);
    const script = `${startLine(phase)
      .replaceAll("{BKIT}", BKIT_BIN)
      .replaceAll("{SESSION_DIR}", session.dir)} --json`;
    const res = spawnSync("bash", ["-c", script], { cwd: t.cwd, encoding: "utf-8" });
    return {
      code: res.status,
      err: res.stderr,
      json: res.stdout.trim() ? JSON.parse(res.stdout) : undefined,
    };
  }

  /** The step each workflow records straight after its start, which keeps its lock live. */
  function recordStartStep(phase: Phase, worktree: string, file: string) {
    const res = spawnSync(
      "node",
      [
        BKIT_BIN,
        "steps",
        "done",
        `--workflow=${phase}`,
        `--step=${phase}-start-workflow`,
        `--file=${file}`,
        "--commit=none",
      ],
      { cwd: worktree, encoding: "utf-8" },
    );
    expect(res.status, `${phase}: ${res.stderr}`).toBe(0);
  }

  /** A jira key is read from a prompt only when it carries the configured project. */
  const jiraPackage = JSON.stringify({
    ...gatePackage,
    bkit: {
      tracker: { default: "jira", jira: { project: "AB1" } },
      workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
    },
  });

  const logFile = (month: string, fid: string) => `docs/plans/${month}/logs/${fid}/note.md`;

  /** The facts an MCP read leaves in the session folder for a keyed tracker. */
  const keyedFacts = (key: string) => ({
    "issue-description.md": "Digital agent.\n",
    "issue-comments.json": "[]\n",
    "issue-blockers.json": "[]\n",
    "issue-facts.json": JSON.stringify({
      title: "Digital agent MVP",
      url: `https://tracker.example/issue/${key}`,
      state: "Todo",
      labels: [],
      terminal: false,
    }),
  });

  /** Every Step 1 case for one phase's line. */
  function check(phase: Phase) {
    const issue = { title: "Digital agent MVP" };

    const logged = startRepo({
      issues: { "68": issue },
      files: {
        [logFile(MONTH, FID)]: "68\n",
        [logFile(OTHER_MONTH, "680-longer-issue")]: "680\n",
        [`docs/plans/${OTHER_MONTH}/logs/70-some-other-feature/.lock`]:
          "2026-08-01T00:00:00Z design\n",
      },
    });
    seedBranch(logged, phase, FID);
    const first = start(logged, phase, `/bkit-${phase} #68`);
    expect(first.code, `${phase}: ${first.err}`).toBe(0);
    expect(first.json, phase).toMatchObject({ route: "go", fid: FID });
    const lock = path.join(logged.cwd, `docs/plans/${MONTH}/logs/${FID}/.lock`);
    expect(logged.locks(), phase).toContain(lock);
    const held = fs.readFileSync(lock, "utf-8");
    expect(held, phase).toContain(first.json.lockToken);

    recordStartStep(phase, first.json.worktreePath, first.json.file);

    const second = start(logged, phase, `/bkit-${phase} #68`);
    expect(second.code, `${phase}: ${second.err}`).toBe(0);
    expect(second.json.route, phase).toBe("stop");
    expect(second.json.message, phase).toBeTruthy();
    expect(fs.readFileSync(lock, "utf-8"), phase).toBe(held);

    const several = startRepo({
      issues: { "68": issue },
      files: {
        [logFile(MONTH, "68-first-try")]: "one\n",
        [logFile(MONTH, "68-second-try")]: "two\n",
      },
    });
    const many = start(several, phase, `/bkit-${phase} #68`);
    expect(many.code, `${phase}: ${many.err}`).toBe(4);
    expect(many.json.fids, phase).toEqual(["68-first-try", "68-second-try"]);
    expect(several.locks(), phase).toEqual([]);

    const fresh = startRepo({ issues: { "999": issue } });
    seedBranch(fresh, phase, "999-digital-agent-mvp");
    const minted = start(fresh, phase, `/bkit-${phase} #999`);
    expect(minted.code, `${phase}: ${minted.err}`).toBe(0);
    expect(minted.json, phase).toMatchObject({ route: "go", fid: "999-digital-agent-mvp" });

    for (const { tracker, key, fid } of [
      { tracker: "linear", key: "ENG-12", fid: "eng-12-linear-feature" },
      { tracker: "jira", key: "AB1-12", fid: "ab1-12-jira-feature" },
    ] as const) {
      const keyed = startRepo({
        tracker,
        files: {
          [logFile(MONTH, fid)]: `${key}\n`,
          ...(tracker === "jira" ? { "package.json": jiraPackage } : {}),
        },
      });
      seedBranch(keyed, phase, fid);
      const found = start(keyed, phase, `/bkit-${phase} ${key}`, keyedFacts(key));
      expect(found.code, `${phase}/${tracker}: ${found.err}`).toBe(0);
      expect(found.json, `${phase}/${tracker}`).toMatchObject({ route: "go", fid });
    }
  }

  it("extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders", () => {
    expect(PHASE_NAMES.filter((phase) => startLine(phase) === "")).toEqual([]);
    for (const phase of PHASE_NAMES) check(phase);
  }, 300_000);
});
