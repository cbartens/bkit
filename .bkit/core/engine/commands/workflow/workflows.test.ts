import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";
import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";

import { contractUnits, deriveContract } from "../../checks/status-holes";
import { foldFrom, validate } from "../../ledgers/telemetry";
import { substituteWorkflow } from "../../render/trackers";
import { isManagedRun, runCommand } from "../lib";
import { countersCommand } from "./counters";
import { tipsText } from "../tips";
import { newRecord, writeRecord } from "./ledgers";
import { branchesCommand } from "./branches";
import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
import { chatFingerprint, restateOutcome } from "./run-facts";
import { sessionPublication } from "./tracker";
import { artifactLinks, workflowsCommand } from "./workflows";

useGateRunner();

// Real git repos and worktrees per test; a busy machine needs more than the default 5s.
vi.setConfig({ testTimeout: localLimit(30_000) });

/** A hook run as `removeWorktree` is entered, before it removes anything. */
const removing = vi.hoisted(() => ({ onEnter: null as null | (() => void) }));
vi.mock("./worktrees", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./worktrees")>();
  return {
    ...actual,
    removeWorktree: (...args: Parameters<typeof actual.removeWorktree>) => {
      removing.onEnter?.();
      return actual.removeWorktree(...args);
    },
  };
});
/** Makes the completeness checker throw when a test sets a flag; otherwise the real one. */
const holes = vi.hoisted(() => ({ throwCheck: false, throwRead: false, unserialisable: false }));
vi.mock("../../checks/status-holes", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../checks/status-holes")>();
  return {
    ...actual,
    check: (...args: Parameters<typeof actual.check>) => {
      if (holes.throwCheck) throw new Error("forced checker failure");
      // A verdict the row write cannot serialise: the write throws, the check does not.
      if (holes.unserialisable) return { ...actual.check(...args), extra: 1n };
      return actual.check(...args);
    },
    readCompleteness: (...args: Parameters<typeof actual.readCompleteness>) => {
      if (holes.throwRead) throw new Error("forced checker failure");
      return actual.readCompleteness(...args);
    },
  };
});
afterEach(() => {
  removing.onEnter = null;
  holes.throwCheck = false;
  holes.throwRead = false;
  holes.unserialisable = false;
});

const WORKFLOWS_DIR = path.resolve(__dirname, "../../../workflows");

const dirs: string[] = [];
// The close reads every host's chats under HOME to fill `outcome.models`: each test gets an
// empty HOME, so no test reads (or matches its run to) the developer's real chats.
beforeEach(() => {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
  dirs.push(home);
  vi.stubEnv("HOME", home);
});
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const FID = "12-export-csv";
const M = "202607";
const REL = `docs/plans/${M}/logs/${FID}`;

const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-")));
  dirs.push(cwd);
  git(cwd, "init", "-q", "-b", "dev");
  // The commands commit too, without the `-c` identity the helper passes.
  git(cwd, "config", "user.email", "t@t");
  git(cwd, "config", "user.name", "t");
  git(cwd, "remote", "add", "origin", "https://github.com/cbartens/bkit.git");
  fs.mkdirSync(path.join(cwd, REL), { recursive: true });
  fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
  fs.writeFileSync(path.join(cwd, ".bkit/version"), JSON.stringify({ pinnedVersion: "4.6.3" }));
  fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(gatePackage));
  git(cwd, "add", "-A");
  git(cwd, "commit", "-qm", "base");
  return cwd;
}

const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};
const jsonl = (rows: object[]) => rows.map((r) => `${JSON.stringify(r)}\n`).join("");
const rows = (file: string) =>
  fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
/** True while git holds a rebase open (merge-backend or apply-backend state dir). */
const rebaseInProgress = (gitDir: string) =>
  fs.existsSync(path.join(gitDir, "rebase-merge")) ||
  fs.existsSync(path.join(gitDir, "rebase-apply"));
const statusOf = (cwd: string) => path.join(cwd, REL, "status.jsonl");
const restoreEnvironment = (name: string, value: string | undefined) => {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
};
/** A `package.json` whose worktree copy list also names a file outside the checkout. */
const outsideCopy = {
  ...gatePackage,
  bkit: { workflows: { worktrees: { copy: [".env", "../shared/.env"] } } },
};

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    [...argv, "--json"],
    [workflowsCommand, locksCommand, branchesCommand],
    {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const wf = (verb: string, workflow: string, ...extra: string[]) => [
  "workflows",
  verb,
  `--workflow=${workflow}`,
  `--fid=${FID}`,
  ...extra,
];

/** Every host's chat-id variable; a test sets the ones its host would. */
const HOST_ID_VARS = [
  "CLAUDE_CODE_SESSION_ID",
  "CODEX_THREAD_ID",
  "OPENCODE_SESSION_ID",
  "CURSOR_CONVERSATION_ID",
  "ANTIGRAVITY_CONVERSATION_ID",
];

/**
 * Make this process look launched by `ancestry` (names, nearest first): a `ps` first on PATH
 * prints that parent chain from `process.ppid`, and TMPDIR points at an empty folder, so no
 * session-start hook record is found. Every host chat-id variable is cleared; set the ones
 * the host under test would set after calling this. Undone by `vi.unstubAllEnvs()`. The `ps`
 * runs once first, untimed: macOS can take over 250 ms to start a program it has not run
 * before, which would hit `readAncestry`'s limit.
 */
function launchedBy(ancestry: string[]): void {
  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ps-")));
  const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-")));
  dirs.push(bin, tmpRoot);
  const start = "Sat Dec 12 10:00:00 2026";
  const pids = [process.ppid, ...ancestry.slice(1).map((_, i) => 700_001 + i)];
  const lines = ancestry.map((name, i) => `${pids[i]} ${pids[i + 1] ?? 1} ${start} ${name}`);
  fs.writeFileSync(path.join(bin, "ps"), `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`, {
    mode: 0o755,
  });
  spawnSync(path.join(bin, "ps"), { encoding: "utf-8" });
  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
  vi.stubEnv("TMPDIR", tmpRoot);
  for (const name of HOST_ID_VARS) vi.stubEnv(name, "");
}

/**
 * A Linear GraphQL stub: `commentCreate` appends to the issue's comments and to the
 * returned `sent`; any other query answers the issue with those comments.
 */
function linearCommentServer(): string[] {
  const sent: string[] = [];
  const comments: Array<{ body: string; createdAt: string }> = [];
  const create = (body: string) => {
    sent.push(body);
    comments.push({ body, createdAt: "2026-10-24T00:00:00Z" });
    return { data: { commentCreate: { success: true, comment: { url: "https://l/c" } } } };
  };
  const read = () => ({
    data: {
      issue: {
        identifier: "ENG-4",
        title: "t",
        url: "u",
        description: "",
        state: { name: "Todo" },
        labels: { nodes: [] },
        comments: { nodes: comments },
      },
    },
  });
  const answers: Record<string, (q: { variables: any }) => object> = {
    create: (q) => create(q.variables.input.body),
    read,
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_u: string, init: RequestInit) => {
      const q = JSON.parse(String(init.body)) as { query: string; variables: any };
      const kind = ["read", "create"][Number(q.query.includes("commentCreate"))]!;
      return new Response(JSON.stringify(answers[kind]!(q)));
    }),
  );
  return sent;
}

// ---------------------------------------------------------------------------

describe("bkit workflows start", () => {
  /** A closed build run that recorded only its close step: a step hole on every other required step. */
  const holeyBuild = [
    { type: "workflow-started", workflow: "build", at: "2020-01-01T00:00:00Z" },
    {
      type: "step-done",
      workflow: "build",
      step: "build-close-workflow",
      status: "DONE",
      at: "2020-01-01T00:59:00Z",
      parentSha: "x",
      artifacts: [],
    },
    { type: "workflow-done", workflow: "build", at: "2020-01-01T01:00:00Z" },
  ];
  const warnings = (err: string) =>
    err.split("\n").filter((l) => l.includes("[bkit-workflows]") && l.includes("previous run"));

  it("warns when the previous run for this fid was holey", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl(holeyBuild));
    const r = await run(cwd, wf("start", "design"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resumed: false, run: 1 });
    const lines = warnings(r.err);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("build");
    expect(lines[0]).toContain("run 1");
    expect(lines[0]).toContain("2020-01-01T01:00:00Z");
    expect(lines[0]).toContain("bkit completeness check");
  });

  it("prints nothing when the previous run is clean, absent, or unreadable", async () => {
    // Positive control: the same fixture warns while the checker works.
    const control = repo();
    write(control, `${REL}/status.jsonl`, jsonl(holeyBuild));
    expect(warnings((await run(control, wf("start", "design"))).err)).toHaveLength(1);

    // Absent: the first run of a feature has no previous run.
    const first = await run(repo(), wf("start", "design"));
    expect(first.code).toBe(0);
    expect(warnings(first.err)).toHaveLength(0);

    // Clean: a stored CLEAN verdict.
    const clean = repo();
    write(
      clean,
      `${REL}/status.jsonl`,
      jsonl([
        ...holeyBuild.slice(0, 2),
        { type: "completeness", workflow: "build", at: "2020-01-01T01:00:00Z", verdict: "CLEAN" },
        holeyBuild[2]!,
      ]),
    );
    const c = await run(clean, wf("start", "design"));
    expect(c.code).toBe(0);
    expect(warnings(c.err)).toHaveLength(0);

    // Unreadable: the checker throws at start.
    holes.throwRead = true;
    const broken = repo();
    write(broken, `${REL}/status.jsonl`, jsonl(holeyBuild));
    const b = await run(broken, wf("start", "design"));
    expect(b.code).toBe(0);
    expect(b.err).not.toMatch(/forced checker failure|error/i);
    expect(warnings(b.err)).toHaveLength(0);
    expect(b.json).toMatchObject({ resumed: false, run: 1 });
  });

  it("takes the lock and opens run 1 with a workflow-started row carrying HEAD", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resumed: false, run: 1 });
    expect(r.json.lock.month).toBe(M);
    expect(fs.existsSync(r.json.lock.path)).toBe(true);
    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toEqual([
      {
        type: "workflow-started",
        workflow: "build",
        at: r.json.row.at,
        parentSha: git(cwd, "rev-parse", "HEAD"),
        decisionLayout: "rows",
        limits: {
          "build.verify": { ask: false, max: 2 },
          "build.holistic": { ask: false, max: 2 },
          "build.challenge": { ask: false, max: 2 },
          "build.tests": { ask: false, max: 2 },
          "build.plan": { ask: true, max: 1 },
        },
      },
    ]);
  });

  it("workflow-started freezes ask false defaults for build and debug runs", async () => {
    expect((await run(repo(), wf("start", "build"))).json.row.limits).toEqual({
      "build.verify": { ask: false, max: 2 },
      "build.holistic": { ask: false, max: 2 },
      "build.challenge": { ask: false, max: 2 },
      "build.tests": { ask: false, max: 2 },
      "build.plan": { ask: true, max: 1 },
    });
    expect((await run(repo(), wf("start", "debug"))).json.row.limits).toEqual({
      "debug.fix": { ask: false, max: 2 },
      "debug.soak": { ask: false, max: 2 },
    });
  });

  it("freezes the workflow's own limits from package.json in the workflow-started row", async () => {
    const cwd = repo();
    write(
      cwd,
      "package.json",
      JSON.stringify({ bkit: { workflows: { debug: { fix: { ask: true, maxAttempts: 4 } } } } }),
    );
    expect((await run(cwd, wf("start", "debug"))).json.row.limits).toEqual({
      "debug.fix": { ask: true, max: 4 },
      "debug.soak": { ask: false, max: 2 },
    });
  });

  it("writes no limits for a workflow with no ask point", async () => {
    const cwd = repo();
    expect((await run(cwd, wf("start", "plan"))).json.row).not.toHaveProperty("limits");
  });

  it("does not open a new run when resuming the same workflow's IN_PROGRESS run", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" }]),
    );
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=build",
      `--fid=${FID}`,
    ]);
    const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(1);
  });

  it("resumes the workflow's own IN_PROGRESS run when another workflow's run came after it", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
        { type: "workflow-started", workflow: "debug", at: "2026-07-02T00:00:00Z" },
        { type: "workflow-done", workflow: "debug", at: "2026-07-02T01:00:00Z" },
      ]),
    );
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=build",
      `--fid=${FID}`,
    ]);
    const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(3);
  });

  describe("start records the chat that runs the workflow", () => {
    const A = "0a0a0a0a-1111-2222-3333-444455556666";
    const B = "0b0b0b0b-1111-2222-3333-444455556666";
    const fp = (id: string) => chatFingerprint("claude-code", id);
    const sessions = (cwd: string) => rows(statusOf(cwd)).filter((x) => x.type === "session");
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it("writes one session row per chat; a resume in the same chat adds none", async () => {
      const cwd = repo();
      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
      expect(sessions(cwd)).toEqual([
        expect.objectContaining({ workflow: "build", platform: "claude-code", session: fp(A) }),
      ]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", B);
      expect((await run(cwd, wf("start", "build", "--lock-held", token))).code).toBe(0);
      expect(sessions(cwd).map((x) => x.session)).toEqual([fp(A), fp(B)]);
      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
    });

    it("a new run in the same chat gets its own session row", async () => {
      const cwd = repo();
      write(
        cwd,
        `${REL}/status.jsonl`,
        jsonl([
          { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
          { type: "session", workflow: "build", at: "2026-07-01T00:00:01Z", session: fp(A) },
          { type: "workflow-done", workflow: "build", at: "2026-07-01T01:00:00Z" },
        ]),
      );
      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
      await run(cwd, wf("start", "build"));
      expect(sessions(cwd)).toHaveLength(2);
    });

    it("names the host with no session field when the host sets no chat-id variable", async () => {
      const cwd = repo();
      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
      await run(cwd, wf("start", "build"));
      const written = sessions(cwd);
      expect(written).toEqual([
        expect.objectContaining({ workflow: "build", platform: "claude-code" }),
      ]);
      expect(written[0]).not.toHaveProperty("session");
    });

    it("writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set", async () => {
      const cwd = repo();
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", A);
      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
      expect(sessions(cwd)).toEqual([
        expect.objectContaining({
          workflow: "build",
          platform: "antigravity",
          session: chatFingerprint("antigravity", A),
        }),
      ]);
      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
    });

    it("workflows start writes a session row with platform unknown when no host is found", async () => {
      const cwd = repo();
      launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
      const start = await run(cwd, wf("start", "build"));
      expect(start.code).toBe(0);
      const written = sessions(cwd);
      expect(written).toEqual([
        expect.objectContaining({ type: "session", workflow: "build", platform: "unknown" }),
      ]);
      expect(written[0]).not.toHaveProperty("session");
      // A resume that still finds no host adds no second row.
      const token = `--token=${start.json.lock.token}`;
      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
      expect(sessions(cwd)).toHaveLength(1);
    });

    it("a run resumed in another host gets a second session row naming that host", async () => {
      const cwd = repo();
      const CX = "019a0b0c-1111-7222-8333-444455556666";
      launchedBy(["/bin/zsh", "/Applications/Claude.app/Contents/MacOS/claude"]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
      const start = await run(cwd, wf("start", "build"));
      expect(start.code).toBe(0);
      // Codex opened from a shell of that Claude Code chat: it inherits CLAUDE_CODE_SESSION_ID.
      launchedBy([
        "/bin/zsh",
        "/opt/homebrew/bin/codex",
        "/bin/zsh",
        "/Applications/Claude.app/Contents/MacOS/claude",
      ]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
      vi.stubEnv("CODEX_THREAD_ID", CX);
      const token = `--token=${start.json.lock.token}`;
      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
      expect(sessions(cwd)).toEqual([
        expect.objectContaining({ workflow: "build", platform: "claude-code", session: fp(A) }),
        expect.objectContaining({
          workflow: "build",
          platform: "codex",
          session: chatFingerprint("codex", CX),
        }),
      ]);
      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(CX);
    });
  });

  it("opens the next run after a finished one, and after another workflow's run", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
        { type: "workflow-done", workflow: "build", at: "2026-07-01T01:00:00Z" },
        { type: "workflow-started", workflow: "debug", at: "2026-07-02T00:00:00Z" },
      ]),
    );
    const r = await run(cwd, wf("start", "build"));
    expect(r.json).toMatchObject({ resumed: false, run: 2 });
  });

  it("writes workflow-started for ship in the worktree being shipped, its lock in the main checkout", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    const r = await run(wt, wf("start", "ship"));
    expect(r.code).toBe(0);
    expect(r.json.file).toBe(statusOf(wt));
    expect(r.json.lock.path).toBe(path.join(cwd, REL, ".lock"));
    expect(
      rows(statusOf(wt))
        .filter((x) => x.type !== "session")
        .at(-1),
    ).toMatchObject({
      type: "workflow-started",
      workflow: "ship",
    });
    expect(fs.existsSync(statusOf(cwd))).toBe(false);
  });

  it("design / plan / build / debug book in the current worktree", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    const r = await run(wt, wf("start", "design"));
    expect(r.json.file).toBe(statusOf(wt));
    expect(r.json.lock.path).toBe(path.join(cwd, REL, ".lock"));
  });

  it("refuses when the lock is live, writing no row", async () => {
    const cwd = repo();
    const at = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const log = jsonl([
      { type: "workflow-started", workflow: "design", at },
      { type: "step-done", workflow: "design", step: "design-context", status: "DONE", at },
    ]);
    write(cwd, `${REL}/status.jsonl`, log);
    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design\n");
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(EXIT_LOCK_BUSY);
    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(log);
  });

  it("--lock-held checks the lock is ours", async () => {
    const cwd = repo();
    expect((await run(cwd, wf("start", "build", "--lock-held"))).code).toBe(6);
    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design x abc\n");
    expect((await run(cwd, wf("start", "build", "--lock-held"))).code).toBe(6);
    expect((await run(cwd, wf("start", "design", "--lock-held", "--token=zzz"))).code).toBe(6);
    expect((await run(cwd, wf("start", "design", "--lock-held", "--token=abc"))).code).toBe(0);
    expect((await run(cwd, wf("start", "design", "--token=abc"))).code).toBe(2);
  });

  it("rejects an unknown workflow", async () => {
    expect((await run(repo(), wf("start", "deploy"))).code).toBe(2);
  });

  it("--branch refuses a checkout on another branch (exit 15), writing no row and taking no lock", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("start", "ship", "--branch=feat/other"));
    expect(r.code).toBe(15);
    expect(r.err).toContain("not on feat/other");
    expect(fs.existsSync(statusOf(cwd))).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    expect((await run(cwd, wf("start", "ship", "--branch=dev"))).code).toBe(0);
  });

  it("ship clears stale sentinels beside status.jsonl; other workflows leave them", async () => {
    const cwd = repo();
    write(cwd, `${REL}/.rebase-failed`, "");
    write(cwd, `${REL}/.deferred-blocked`, "");
    const build = await run(cwd, wf("start", "build"));
    expect(build.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(true);
    await run(cwd, ["locks", "release", "--kind=workflow", "--workflow=build", `--fid=${FID}`]);
    const ship = await run(cwd, wf("start", "ship"));
    expect(ship.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".deferred-blocked"))).toBe(false);
  });
});

describe("bkit workflows start — resume facts", () => {
  const started = (at: string) => ({ type: "workflow-started", workflow: "build", at });
  const done = (step: string, at: string, extra: object = {}) => ({
    type: "step-done",
    workflow: "build",
    step,
    status: "DONE",
    at,
    parentSha: "x",
    artifacts: [],
    ...extra,
  });
  const writeDecision = (cwd: string, run: number, n: number, header: string[]) =>
    write(cwd, `${REL}/build-decision-${run}-${n}.md`, `${header.join("\n")}\n\n**Q1 — x:** y\n`);

  it("a new run has no last step and no open decision", async () => {
    const r = await run(repo(), wf("start", "build"));
    expect(r.json).toMatchObject({ lastDoneStep: null, openDecision: null });
  });

  it("a resumed run prints its last DONE step; a closed decision is not open", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        started("2026-07-01T00:00:00Z"),
        done("build-start-workflow", "2026-07-01T00:01:00Z"),
        done("build-worktree-setup", "2026-07-01T00:02:00Z"),
        { ...done("build-plan-tasks", "2026-07-01T00:03:00Z"), status: "FAILED" },
        done("build-decision", "2026-07-01T00:04:00Z", {
          route: "verify",
          artifacts: [`${REL}/build-decision-1-1.md`],
        }),
      ]),
    );
    writeDecision(cwd, 1, 1, ["Status: DECIDED", "Question: CHALLENGE", "From: challenge"]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.json).toMatchObject({
      resumed: true,
      lastDoneStep: "build-decision",
      openDecision: null,
    });
  });

  it("an OPEN decision of an earlier run never resurfaces", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        started("2026-07-01T00:00:00Z"),
        { type: "workflow-done", workflow: "build", at: "2026-07-01T01:00:00Z" },
        started("2026-07-02T00:00:00Z"),
        done("build-start-workflow", "2026-07-02T00:01:00Z"),
      ]),
    );
    writeDecision(cwd, 1, 1, ["Status: OPEN", "Question: CHALLENGE", "From: challenge"]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.json).toMatchObject({ resumed: true, run: 2, openDecision: null });
  });

  it("an OPEN decision mid-build prints its header fields", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        started("2026-07-01T00:00:00Z"),
        done("build-start-workflow", "2026-07-01T00:01:00Z"),
        done("build-plan-verify", "2026-07-01T00:05:00Z", { group: 2, attempt: 3 }),
      ]),
    );
    writeDecision(cwd, 1, 1, ["Status: DECIDED", "Question: CHALLENGE", "From: challenge"]);
    writeDecision(cwd, 1, 2, [
      "Status: OPEN",
      "Question: VERIFY_LOOP",
      "From: verify",
      "Pause step: 7",
      "Group: 2",
      "Verify attempt: 3",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.lastDoneStep).toBe("build-plan-verify");
    expect(r.json.openDecision).toEqual({
      file: `${REL}/build-decision-1-2.md`,
      decision: 2,
      question: "VERIFY_LOOP",
      from: "verify",
      pauseStep: 7,
      group: 2,
      verifyAttempt: 3,
      testAttempt: null,
      gate: null,
      sourceChanged: null,
      status: "OPEN",
      questions: 1,
      counted: false,
      plan: `docs/plans/${M}/${FID}-plan.md`,
    });
  });

  it("openDecision carries the Gate header", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    writeDecision(cwd, 1, 1, [
      "Status: OPEN",
      "Question: VERIFY_LOOP",
      "From: verify",
      "Pause step: 7",
      "Group: 1",
      "Gate: FAIL",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).toMatchObject({ decision: 1, gate: "FAIL" });
  });

  it("openDecision carries the Source changed header", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    writeDecision(cwd, 1, 1, [
      "Status: OPEN",
      "Question: VERIFY_LOOP",
      "From: holistic",
      "Pause step: 10",
      "Source changed: false",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).toMatchObject({ decision: 1, sourceChanged: "false" });
  });

  it("workflows start reports openDecision for a DECIDED decision file that no build-decision row names", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([started("2026-07-01T00:00:00Z"), done("build-challenge", "2026-07-01T00:05:00Z")]),
    );
    writeDecision(cwd, 1, 1, [
      "Status: DECIDED",
      "Question: CHALLENGE",
      "From: challenge",
      "Pause step: 11",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).toMatchObject({
      file: `${REL}/build-decision-1-1.md`,
      decision: 1,
      question: "CHALLENGE",
      from: "challenge",
      pauseStep: 11,
    });
  });

  it("workflows start reports the status of a reopened DECIDED decision file in openDecision", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([started("2026-07-01T00:00:00Z"), done("build-challenge", "2026-07-01T00:05:00Z")]),
    );
    writeDecision(cwd, 1, 1, [
      "Status: DECIDED",
      "Question: VERIFY_LOOP",
      "From: verify",
      "Pause step: 7",
      "Group: 1",
      "Gate: FAIL",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const decided = await run(cwd, wf("start", "build"));
    expect(decided.code).toBe(0);
    expect(decided.json.openDecision).toMatchObject({ decision: 1, status: "DECIDED" });

    const open = repo();
    write(open, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    writeDecision(open, 1, 1, [
      "Status: OPEN",
      "Question: VERIFY_LOOP",
      "From: verify",
      "Pause step: 7",
      "Group: 1",
      "Gate: FAIL",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(open, wf("start", "build"));
    expect(r.json.openDecision).toMatchObject({ decision: 1, status: "OPEN" });
  });

  it("workflows start does not report openDecision for a DECIDED decision file that a build-decision row names", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        started("2026-07-01T00:00:00Z"),
        done("build-challenge", "2026-07-01T00:05:00Z"),
        done("build-decision", "2026-07-01T00:06:00Z", {
          route: "verify",
          artifacts: [`${REL}/build-decision-1-1.md`],
        }),
      ]),
    );
    writeDecision(cwd, 1, 1, [
      "Status: DECIDED",
      "Question: CHALLENGE",
      "From: challenge",
      "Pause step: 11",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).toBeNull();
  });

  it("openDecision gate is null without the header", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    writeDecision(cwd, 1, 1, [
      "Status: OPEN",
      "Question: VERIFY_LOOP",
      "From: verify",
      "Pause step: 7",
      "Group: 1",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).not.toBeNull();
    expect(r.json.openDecision.gate).toBeNull();
  });

  it("openDecision gate ignores a Gate line below the header", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    write(
      cwd,
      `${REL}/build-decision-1-1.md`,
      [
        "Status: OPEN",
        "Question: CHALLENGE",
        "From: challenge",
        "",
        "**Q1 — Task 3:** Fix it?",
        "Gate: FAIL",
        "",
      ].join("\n"),
    );
    const r = await run(cwd, wf("start", "build"));
    expect(r.code).toBe(0);
    expect(r.json.openDecision).not.toBeNull();
    expect(r.json.openDecision.gate).toBeNull();
  });

  it("reads Test attempt from a tests pause", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([started("2026-07-01T00:00:00Z")]));
    writeDecision(cwd, 1, 1, [
      "Status: OPEN",
      "Question: TESTS_LOOP",
      "From: tests",
      "Pause step: 11",
      "Test attempt: 4",
      `Plan: docs/plans/${M}/${FID}-plan.md`,
    ]);
    const r = await run(cwd, wf("start", "build"));
    expect(r.json.openDecision).toMatchObject({
      decision: 1,
      from: "tests",
      pauseStep: 11,
      verifyAttempt: null,
      testAttempt: 4,
    });
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows fail", () => {
  it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
    const cwd = repo();
    for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
      for (const [target, expected] of [
        [[], ["next:ship", "bkit:failed"]],
        [["--next-step="], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
      ] as const) {
        const result = await run(
          cwd,
          wf(
            "fail",
            workflow,
            `--label=bkit:${workflow}`,
            "--label=bkit:auto",
            "--label=customer",
            "--label=next:ship",
            ...target,
          ),
        );
        expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
          `bkit:${workflow}`,
          "bkit:auto",
          "customer",
          ...expected,
        ]);
      }
    }
    // A run that took its lock and fails for a non-debug reason still clears the queue label.
    const started = await run(cwd, wf("start", "build"));
    const locked = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--label=bkit:build",
        "--label=next:ship",
      ),
    );
    expect(locked.code, locked.err).toBe(0);
    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
  });

  it("workflows fail before the lock keeps the waiting next label", async () => {
    const result = await run(
      repo(),
      wf("fail", "build", "--label=bkit:plan", "--label=next:build"),
    );
    expect(result.code, result.err).toBe(0);
    expect(result.json.labels).toEqual(["bkit:plan", "next:build", "bkit:failed"]);
    expect(result.json.add).toEqual(["bkit:failed"]);
  });

  it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
    const result = await mergedQueueFailure(["customer", "bkit:ship", "bkit:auto", "next:ship"]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.prState).toBe("MERGED");
    expect(result.json.labels).toEqual([
      "customer",
      "bkit:auto",
      "bkit:merged",
      "bkit:failed",
      "next:debug",
    ]);
  });

  it("merged ship failure preserves label order while replacing stale next labels", async () => {
    const result = await mergedQueueFailure([
      "first",
      "bkit:failed",
      "bkit:auto",
      "bkit:merged",
      "next:plan",
      "last",
    ]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.labels).toEqual([
      "first",
      "bkit:auto",
      "bkit:merged",
      "last",
      "bkit:failed",
      "next:debug",
    ]);
    expect(result.json.add).toEqual(["next:debug"]);
  });
  it("writes workflow-failed, releases its lock, and reports no handover", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const r = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`),
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      rebaseAborted: false,
      sentinels: [],
      handoverNeeded: false,
      lock: { existed: true, released: true, heldBy: null },
    });
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("writes no row when status.jsonl does not exist", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("fail", "design", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json.row).toBeNull();
    expect(fs.existsSync(statusOf(cwd))).toBe(false);
  });

  it("leaves a lock it never got in place (the Step 1 refusal path)", async () => {
    const cwd = repo();
    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv abc\n");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=not-abc"));
    expect(r.code).toBe(0);
    expect(r.json.lock).toMatchObject({ existed: true, released: false });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("aborts a rebase only when one is in progress", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "rebase", "other");
    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(gitDir)).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(fs.existsSync(path.join(gitDir, "rebase-merge"))).toBe(false);
    expect(
      (await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"))).json.rebaseAborted,
    ).toBe(false);
  });

  it("failState aborts an in-progress rebase in a registered linked worktree outside .worktrees", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", wt, `feat/${FID}`);
    git(wt, "rebase", "dev");
    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(wtGitDir)).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json.rebaseAborted).toBe(true);
    expect(rebaseInProgress(wtGitDir)).toBe(false);
  });

  it("failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" }]),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "seed status on dev");

    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" },
        { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
      ]),
    );

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });

    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
    expect(wtRows).toContainEqual(
      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
    );
    const mainRows = rows(path.join(cwd, REL, "status.jsonl"));
    expect(mainRows.some((row) => row.type === "workflow-failed")).toBe(false);
    expect(git(cwd, "status", "--porcelain")).toBe("");
  });

  it("failState does not abort a rebase in an unrelated repository at a stale worktree path", async () => {
    const cwd = repo();
    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-stale-")));
    dirs.push(parent);
    const stale = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, stale);
    fs.rmSync(stale, { recursive: true, force: true });

    fs.mkdirSync(stale, { recursive: true });
    git(stale, "init", "-q", "-b", "main");
    write(stale, "x.txt", "base\n");
    git(stale, "add", "x.txt");
    git(stale, "commit", "-qm", "base");
    git(stale, "checkout", "-q", "-b", "other");
    write(stale, "x.txt", "ours\n");
    git(stale, "commit", "-qam", "ours");
    git(stale, "checkout", "-q", "main");
    write(stale, "x.txt", "theirs\n");
    git(stale, "commit", "-qam", "theirs");
    git(stale, "checkout", "-q", "other");
    git(stale, "rebase", "main");

    const unrelatedGitDir = git(stale, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.rebaseAborted).toBe(false);
    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
  });

  it("failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees", async () => {
    const cwd = repo();
    write(cwd, "a.txt", "base\n");
    git(cwd, "add", "a.txt");
    git(cwd, "commit", "-qm", "base");

    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);

    // Commit 1 conflicts with dev; commit 2 adds status.jsonl after it.
    write(wt, "a.txt", "ours\n");
    git(wt, "commit", "-qam", "ours");
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" }]),
    );
    git(wt, "add", "-A");
    git(wt, "commit", "-qm", "start build status");

    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");

    git(wt, "rebase", "dev");
    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(wtGitDir)).toBe(true);
    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(false);

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.rebaseAborted).toBe(true);
    expect(rebaseInProgress(wtGitDir)).toBe(false);
    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(true);
    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });

    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
    expect(wtRows).toContainEqual(
      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
    );
    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
  });

  it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "merge", "other");
    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "a.txt"), "utf-8")).toBe("ours\n");
  });

  it("the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree", async () => {
    // `git rebase --abort` resets the tree, discarding an uncommitted append to a
    // tracked status.jsonl — so the abort must run before the row is written.
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-started", workflow: "build" }]));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "status");
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "rebase", "other");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
  });

  it("clears .rebase-failed inside the worktree it was created in, and says a handover is due", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, `${REL}/.rebase-failed`, "");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.sentinels).toEqual([
      { name: ".rebase-failed", path: path.join(wt, REL, ".rebase-failed") },
    ]);
    expect(r.json.handoverNeeded).toBe(true);
    expect(fs.existsSync(path.join(wt, REL, ".rebase-failed"))).toBe(false);
  });

  it("reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict", async () => {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    git(cwd, "push", "-q", "origin", "dev");
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, "a.txt", "feature\n");
    git(wt, "add", "a.txt");
    git(wt, "commit", "-qm", "feat: edit a.txt");
    write(cwd, "a.txt", "dev\n");
    git(cwd, "add", "a.txt");
    git(cwd, "commit", "-qm", "chore: dev edit a.txt");
    git(cwd, "push", "-q", "origin", "dev");
    const sentinel = `${REL}/.rebase-failed`;
    const sync = await run(wt, [
      "branches",
      "sync",
      "--merge",
      `--fid=${FID}`,
      `--sentinel=${sentinel}`,
    ]);
    expect(sync.code).toBe(24);
    expect(sync.json).toMatchObject({
      outcome: "pending",
      pending: ["a.txt"],
    });
    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      rebaseAborted: true,
      sentinels: [{ name: ".rebase-failed", path: path.join(wt, sentinel) }],
      handoverNeeded: true,
    });
    expect(sync.json.sentinel).toBe(sentinel);
    expect(fs.existsSync(path.join(wt, sentinel))).toBe(false);
    expect(git(wt, "rev-parse", "-q", "--verify", "MERGE_HEAD")).toBe("");
  });

  it("clears ship's .deferred-blocked in the worktree being shipped", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, `${REL}/.deferred-blocked`, "");
    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
    expect(r.json.sentinels).toEqual([
      { name: ".deferred-blocked", path: path.join(wt, REL, ".deferred-blocked") },
    ]);
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("--max-exceeded says a handover is due without any sentinel", async () => {
    const r = await run(repo(), wf("fail", "build", `--month=${M}`, "--max-exceeded", "--token=t"));
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("without --token changes nothing: the failure came before Step 1 locked", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    write(cwd, `${REL}/.rebase-failed`, "");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--max-exceeded"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ row: null, lock: null, sentinels: [], handoverNeeded: false });
    expect(
      rows(statusOf(cwd))
        .filter((x) => x.type !== "session")
        .at(-1),
    ).toMatchObject({
      type: "workflow-started",
    });
    expect(fs.existsSync(started.json.lock.path)).toBe(true);
    expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(true);
  });

  it("treats empty --fid / --token / --month (placeholders not held yet) as absent", async () => {
    const r = await run(repo(), [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=",
      "--token=",
      "--month=",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toBeNull();
    expect((await run(repo(), ["workflows", "fail", "--workflow=build", "--token=t"])).code).toBe(
      2,
    );
  });

  it("computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker", async () => {
    const r = await run(repo(), wf("fail", "build", "--label=bkit:build", "--label=bkit:auto"));
    expect(r.json.labels).toEqual(
      expect.arrayContaining(["bkit:build", "bkit:auto", "bkit:failed"]),
    );
    expect(r.json.add).toEqual(["bkit:failed"]);
    expect(r.json.prState).toBeNull();
    expect(r.json.trackerState).toBeNull();
    const again = await run(
      repo(),
      wf("fail", "build", "--label=bkit:build", "--label=bkit:failed"),
    );
    expect(again.json.add).toEqual([]);
  });

  it.each([
    [{ tracker: { default: "linear" } }, "In Review"],
    [{ tracker: { default: "linear", linear: { review: "Code Review" } } }, "Code Review"],
    [{ tracker: { default: "jira" } }, "In Review"],
    [{ tracker: { default: "jira", jira: { review: "QA" } } }, "QA"],
    [{ tracker: { default: "github" } }, null],
  ])("a failed issue under %j moves to review status %j", async (bkit, state) => {
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit }));
    const r = await run(cwd, wf("fail", "build", "--label=bkit:build"));
    expect(r.json.trackerState).toBe(state);
  });

  it("rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines", async () => {
    const cwd = repo();
    const secret = "ghp_fakeSecretValue1234567890";
    const before = process.env["BKIT_GH_TOKEN"];
    process.env["BKIT_GH_TOKEN"] = secret;
    try {
      const stderr = Array.from({ length: 30 }, (_, i) => `line ${i + 1} token=${secret}`);
      write(cwd, `${REL}/build-error.md`, `tests failed with ${secret}\n`);
      write(cwd, `${REL}/build-stderr.md`, `${stderr.join("\n")}\n`);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      const errorText = fs.readFileSync(path.join(cwd, `${REL}/build-error.md`), "utf8");
      const stderrText = fs.readFileSync(path.join(cwd, `${REL}/build-stderr.md`), "utf8");
      expect(errorText).not.toContain(secret);
      expect(errorText).toContain("<BKIT_GH_TOKEN>");
      expect(stderrText).not.toContain(secret);
      expect(stderrText).toContain("<BKIT_GH_TOKEN>");
      expect(stderrText.split("\n").filter((l) => l !== "")).toHaveLength(20);
      expect(stderrText).toContain("line 30 ");
      expect(stderrText).not.toContain("line 10 ");
    } finally {
      restoreEnvironment("BKIT_GH_TOKEN", before);
    }
  });

  it("redacts credentials beyond the tracker keys from the error and stderr files", async () => {
    const cwd = repo();
    const token = "svc_fakeTokenValue9876543210";
    const password = "fakePassw0rdValue";
    const before = process.env["BKIT_TEST_SERVICE_TOKEN"];
    process.env["BKIT_TEST_SERVICE_TOKEN"] = token;
    try {
      const body = `migration failed: ${token} at postgres://app:${password}@db/app\n`;
      write(cwd, `${REL}/build-error.md`, body);
      write(cwd, `${REL}/build-stderr.md`, body);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
        const text = fs.readFileSync(path.join(cwd, f), "utf8");
        expect(text, f).not.toContain(token);
        expect(text, f).not.toContain(password);
        expect(text, f).toContain("<BKIT_TEST_SERVICE_TOKEN>");
        expect(text, f).toContain("<redacted>");
      }
    } finally {
      restoreEnvironment("BKIT_TEST_SERVICE_TOKEN", before);
    }
  });

  it("redacts token-shaped values that no environment variable holds from the error and stderr files", async () => {
    const cwd = repo();
    const bearer = ["fakeBearer", "Value", "0123456789abcdef"].join("");
    const pemBody = ["MIIFakeKeyBody", "LineOne0123456789", "LineTwoABCDEFGHIJ"].join("");
    const ghp = ["ghp", "_", "fakeGithubTokenValue", "1234567890"].join("");
    const body = [
      `curl failed: Authorization: Bearer ${bearer}`,
      "-----BEGIN RSA PRIVATE KEY-----",
      pemBody,
      "-----END RSA PRIVATE KEY-----",
      `read from .env: ${ghp}`,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(bearer);
      expect(text, f).not.toContain(pemBody);
      expect(text, f).not.toContain(ghp);
      expect(text, f).toContain("<redacted>");
    }
  });

  it("redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes", async () => {
    const cwd = repo();
    const fake = (prefix: string) => [prefix, "fakeTokenValue", "0123456789AB"].join("");
    const values = [
      ["refreshFake", "TokenValue", "0123"].join(""),
      ["idFake", "TokenValue", "4567"].join(""),
      fake("ghu_"),
      fake("ghr_"),
      fake("sk_live_"),
      fake("rk_live_"),
      ["ASIA", "FAKEKEYID0123456"].join(""),
      ["AIza", "FakeGoogleKey0123456789abcdefghij-_"].join(""),
      ["npm_", "FakeNpmToken0123456789abcdefghijklm"].join("") + "n",
    ];
    const body = [
      `oauth failed: refresh_token=${values[0]}&id_token=${values[1]}`,
      ...values.slice(2).map((v) => `read: ${v}`),
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      for (const v of values) expect(text, `${f} ${v.slice(0, 8)}`).not.toContain(v);
      expect(text, f).toContain("refresh_token=<redacted>");
      expect(text, f).toContain("id_token=<redacted>");
    }
  });

  it("redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys", async () => {
    const cwd = repo();
    const values = [
      ["ya29.fakeAccess", "Value0123"].join(""),
      ["1//0gFakeRefresh", "Value4567"].join(""),
      ["eyJfakeId", "Value89AB"].join(""),
    ];
    const body = `oauth: {"access_token":"${values[0]}", "refresh_token" : "${values[1]}","id_token":"${values[2]}"}\n`;
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      for (const v of values) expect(text, f).not.toContain(v);
      expect(text, f).toContain('"access_token":"<redacted>"');
      expect(text, f).toContain('"id_token":"<redacted>"');
    }
  });

  it("keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped", async () => {
    const cwd = repo();
    const body = [
      "TypeError: process.env.npm_package_version is undefined",
      "npm_config_registry=https://registry.npmjs.org/ npm_lifecycle_event=test",
      "region ASIA_PACIFIC_REGION and AKIA_STYLE_NAME",
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8")).toBe(body);
  });

  it("scrubs the log folder of a linked worktree that sits outside the main checkout", async () => {
    const cwd = repo();
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-wt-")));
    try {
      const wt = path.join(outside, "wt");
      git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
      const secret = ["refreshFake", "Worktree", "0123"].join("");
      write(wt, `${REL}/build-error.md`, `oauth failed: refresh_token=${secret}\n`);
      const r = await run(
        wt,
        wf(
          "fail",
          "build",
          `--month=${M}`,
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${path.join(wt, REL, "build-error.md")}`,
        ),
      );
      expect(r.err).not.toContain("log folder");
      expect(r.code).toBe(0);
      const text = fs.readFileSync(path.join(wt, REL, "build-error.md"), "utf8");
      expect(text).not.toContain(secret);
      expect(text).toContain("refresh_token=<redacted>");
    } finally {
      git(cwd, "worktree", "remove", "--force", path.join(outside, "wt"));
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("redacts a private-key body whose BEGIN or END line is missing from the error and stderr files", async () => {
    const cwd = repo();
    const tail = ["MIIFakeTailBody", "LineOne0123456789+/"].join("");
    const tailTwo = ["FakeTailBody", "LineTwoABCDEFGHIJ=="].join("");
    const head = ["MIIFakeHeadBody", "LineOne0123456789"].join("");
    const body = [
      "stderr tail starts mid-key:",
      tail,
      tailTwo,
      "-----END RSA PRIVATE KEY-----",
      "then a key that never ends:",
      "-----BEGIN PRIVATE KEY-----",
      head,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(tail);
      expect(text, f).not.toContain(tailTwo);
      expect(text, f).not.toContain(head);
      expect(text, f).toContain("stderr tail starts mid-key:");
      expect(text, f).toContain("then a key that never ends:");
    }
  });

  it("skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-outside-"));
    try {
      const abs = path.join(outside, "notes.md");
      const secret = ["fakeOutside", "Value", "1234"].join("");
      const original = `kept as is: token=${secret}\n${"x\n".repeat(30)}`;
      fs.writeFileSync(abs, original);
      for (const bad of ["package.json", abs]) {
        const cwd = repo();
        const pkg = `${JSON.stringify({ name: "x", note: secret }, null, 2)}\n${"\n".repeat(25)}`;
        write(cwd, "package.json", pkg);
        const valid = `tests failed: token=${["fakeInside", "Value", "5678"].join("")}\n`;
        write(cwd, `${REL}/build-error.md`, valid);
        const started = await run(cwd, wf("start", "build"));
        const r = await run(
          cwd,
          wf(
            "fail",
            "build",
            `--month=${M}`,
            `--token=${started.json.lock.token}`,
            "--step-number=14",
            "--step-title=Run Tests",
            `--error-file=${REL}/build-error.md`,
            `--stderr-file=${bad}`,
          ),
        );
        expect(r.code, bad).toBe(0);
        expect(r.json.refusedFiles, bad).toEqual([bad]);
        expect(rows(statusOf(cwd)).at(-1), bad).toMatchObject({ type: "workflow-failed" });
        expect(r.json.lock, bad).toMatchObject({ released: true });
        expect(fs.existsSync(path.join(cwd, REL, ".lock")), bad).toBe(false);
        expect(String(r.json.comment), bad).not.toContain(secret);
        expect(fs.readFileSync(path.join(cwd, "package.json"), "utf8"), bad).toBe(pkg);
        expect(fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8"), bad).toContain(
          "token=<redacted>",
        );
      }
      expect(fs.readFileSync(abs, "utf8")).toBe(original);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-outside-"));
    try {
      const target = path.join(outside, "notes.md");
      const secret = ["fakeOutside", "Value", "1234"].join("");
      const original = `kept as is: token=${secret}\n${"x\n".repeat(30)}`;
      fs.writeFileSync(target, original);
      for (const [flag, name, other, otherName] of [
        ["--error-file", "build-error.md", "--stderr-file", "build-stderr.md"],
        ["--stderr-file", "build-stderr.md", "--error-file", "build-error.md"],
      ]) {
        const cwd = repo();
        write(cwd, `${REL}/${otherName}`, "tests failed\n");
        const link = path.join(cwd, REL, name);
        fs.symlinkSync(target, link);
        const started = await run(cwd, wf("start", "build"));
        const r = await run(
          cwd,
          wf(
            "fail",
            "build",
            `--month=${M}`,
            `--token=${started.json.lock.token}`,
            "--step-number=14",
            "--step-title=Run Tests",
            `${flag}=${REL}/${name}`,
            `${other}=${REL}/${otherName}`,
          ),
        );
        expect(r.code, flag).toBe(0);
        expect(r.json.refusedFiles, flag).toEqual([`${REL}/${name}`]);
        expect(rows(statusOf(cwd)).at(-1), flag).toMatchObject({ type: "workflow-failed" });
        expect(fs.existsSync(path.join(cwd, REL, ".lock")), flag).toBe(false);
        expect(String(r.json.comment), flag).not.toContain(secret);
        expect(fs.readFileSync(target, "utf8"), flag).toBe(original);
        expect(fs.lstatSync(link).isSymbolicLink(), flag).toBe(true);
        expect(fs.readFileSync(path.join(cwd, REL, otherName), "utf8"), flag).toBe(
          "tests failed\n",
        );
      }
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const secret = ["fakeNotes", "Value", "1357"].join("");
    const notes = `token=${secret}\n`;
    write(cwd, `${REL}/notes.md`, notes);
    fs.appendFileSync(
      statusOf(cwd),
      jsonl(Array.from({ length: 25 }, (_, n) => ({ type: "padding", n }))),
    );
    const before = fs.readFileSync(statusOf(cwd), "utf8");
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/notes.md`,
        `--stderr-file=${REL}/status.jsonl`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.refusedFiles).toEqual([`${REL}/notes.md`, `${REL}/status.jsonl`]);
    expect(fs.readFileSync(path.join(cwd, REL, "notes.md"), "utf8")).toBe(notes);
    expect(fs.readFileSync(statusOf(cwd), "utf8").startsWith(before)).toBe(true);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(String(r.json.comment)).not.toContain(secret);
  });

  it("skips an error file it cannot rewrite, quotes none of it, and still records the failure", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const secret = ["fakeReadOnly", "Value", "2468"].join("");
    write(cwd, `${REL}/build-error.md`, `tests failed: token=${secret}\n`);
    fs.chmodSync(path.join(cwd, REL, "build-error.md"), 0o444);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
    expect(String(r.json.comment)).not.toContain(secret);
    // Scrubbing leaves "tests failed" in place, so its absence shows the file was never quoted.
    expect(String(r.json.comment)).not.toContain("tests failed");
    expect(String(r.json.comment)).toMatch(
      /^Error: \(error file skipped: cannot be opened for writing \(EACCES\)\)$/m,
    );
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  /** Runs `workflows fail` for a started build with `flags`, and asserts the failure is recorded and the lock released. */
  async function failRecorded(cwd: string, ...flags: string[]) {
    const started = await run(cwd, wf("start", "build"));
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        ...flags,
      ),
    );
    expect(r.code).toBe(0);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    return r;
  }

  it("keeps the --error text and says on the Error line that the error file was skipped, and why", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    const r = await failRecorded(cwd, "--error=gate red", `--error-file=${REL}/build-error.md`);
    expect(String(r.json.comment)).toMatch(
      /^Error: gate red \(error file skipped: does not resolve to a file \(ENOENT\)\)$/m,
    );
  });

  it("skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-hardlink-"));
    try {
      const target = path.join(outside, "notes.md");
      const original = `kept as is, line 0\n${Array.from({ length: 40 }, (_, i) => `kept as is, line ${i + 1}\n`).join("")}`;
      fs.writeFileSync(target, original);
      const cwd = repo();
      fs.mkdirSync(path.join(cwd, REL), { recursive: true });
      fs.linkSync(target, path.join(cwd, REL, "build-stderr.md"));
      const r = await failRecorded(cwd, `--stderr-file=${REL}/build-stderr.md`);
      expect(r.json.refusedFiles).toEqual([`${REL}/build-stderr.md`]);
      expect(String(r.json.comment)).not.toContain("kept as is");
      expect(fs.readFileSync(target, "utf8")).toBe(original);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips an error file in the log folder that is a directory", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL, "build-error.md"), { recursive: true });
    const r = await failRecorded(cwd, `--error-file=${REL}/build-error.md`);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
  });

  it("skips a stderr file in the log folder that is a FIFO, without waiting on it", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    const fifo = path.join(cwd, REL, "build-stderr.md");
    expect(spawnSync("mkfifo", [fifo]).status).toBe(0);
    const r = await failRecorded(cwd, `--stderr-file=${REL}/build-stderr.md`);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-stderr.md`]);
  });

  it.each<[string, (cwd: string) => void]>([
    ["a missing error file", () => undefined],
    [
      "an error file that is a dangling symbolic link",
      (cwd) => fs.symlinkSync(path.join(cwd, "gone.md"), path.join(cwd, REL, "build-error.md")),
    ],
  ])("skips %s, still prints the comment and names it in refusedFiles", async (_name, place) => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    place(cwd);
    write(cwd, `${REL}/build-stderr.md`, "tests failed\n");
    const r = await failRecorded(
      cwd,
      `--error-file=${REL}/build-error.md`,
      `--stderr-file=${REL}/build-stderr.md`,
    );
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
    expect(String(r.json.comment)).toContain("tests failed");
  });

  it("scrubs an AWS key ID followed by more letters, digits or an underscore", async () => {
    const cwd = repo();
    const keys = [
      "AKIAIOSFODNN7EXAMPLE_backup",
      "AKIAIOSFODNN7EXAMPLE2X9",
      "ASIAIOSFODNN7EXAMPLEZZ",
      "KEY_AKIAIOSFODNN7EXAMPLE",
      "backup_ASIAIOSFODNN7EXAMPLE",
    ];
    write(cwd, `${REL}/build-error.md`, `${keys.map((k) => `aws key ${k}`).join("\n")}\n`);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8");
    expect(text).not.toContain("IOSFODNN7EXAMPLE");
    expect(text.match(/<redacted>/g)).toHaveLength(5);
  });

  it("redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files", async () => {
    const cwd = repo();
    const values: Record<string, string> = {
      BKIT_TEST_SERVICE_ROLE_KEY: ["fakeServiceRole", "Value", "98765"].join(""),
      BKIT_TEST_SMTP_PASS: ["fakeSmtp", "Pass", "Value4321"].join(""),
      BKIT_TEST_ALERT_WEBHOOK_URL: `https://hooks.example.test/services/${["T0FAKE", "B0FAKE", "xyz123"].join("/")}`,
    };
    const before = Object.fromEntries(Object.keys(values).map((k) => [k, process.env[k]]));
    for (const [k, v] of Object.entries(values)) process.env[k] = v;
    try {
      const body = `${Object.values(values)
        .map((v) => `failed with ${v}`)
        .join("\n")}\n`;
      write(cwd, `${REL}/build-error.md`, body);
      write(cwd, `${REL}/build-stderr.md`, body);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
        const text = fs.readFileSync(path.join(cwd, f), "utf8");
        for (const [k, v] of Object.entries(values)) {
          expect(text, `${f} ${k}`).not.toContain(v);
          expect(text, `${f} ${k}`).toContain(`<${k}>`);
        }
      }
    } finally {
      for (const [k, v] of Object.entries(before)) restoreEnvironment(k, v);
    }
  });

  it("redacts the password of a URL with an empty user name from the error and stderr files", async () => {
    const cwd = repo();
    const password = ["fakeRedis", "Passw0rd", "Value"].join("");
    const body = `connect failed: redis://:${password}@cache:6379/0\n`;
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(password);
      expect(text, f).toContain("redis://:<redacted>@cache:6379/0");
    }
  });

  it("redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files", async () => {
    const cwd = repo();
    const dump = ["eyJfakeRuntime", "MintedJwt", "Value.abc123"].join("");
    const jsonDump = ["eyJfakeJson", "BearerJwt", "Value.def456"].join("");
    const body = [
      `AxiosError: Request failed { headers: { Authorization: 'Bearer ${dump}' } }`,
      `{"Authorization":"Bearer ${jsonDump}"}`,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(dump);
      expect(text, f).not.toContain(jsonDump);
      expect(text, f).toContain("<redacted>");
    }
  });

  it("writes the stderr file with the checkout path made relative and the home directory as ~", async () => {
    const cwd = repo();
    const home = os.homedir();
    write(
      cwd,
      `${REL}/build-stderr.md`,
      [`Error at ${cwd}/src/a.ts:10`, `    at load (${home}/.cache/tool/index.js:3)`, ""].join(
        "\n",
      ),
    );
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, `${REL}/build-stderr.md`), "utf8");
    expect(text).not.toContain(cwd);
    expect(text).not.toContain(home);
    expect(text).toContain("src/a.ts:10");
    expect(text).toContain("~/.cache/tool/index.js:3");
  });

  it("prints the failure comment from --error-file, naming a lock it could not remove", async () => {
    const cwd = repo();
    write(cwd, `${REL}/build-error.md`, "tests failed: 3\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        "--sub-step=2",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.json.comment).toContain("### Workflow Failure");
    expect(r.json.comment).toContain("Step: 14 — Run Tests; Sub-step: 2");
    expect(r.json.comment).toContain("Error: tests failed: 3");
    expect((await run(cwd, wf("fail", "build"))).json.comment).toBeNull();
  });

  it("bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep", async () => {
    const cwd = repo();
    write(cwd, `${REL}/ship-error.md`, "CI is red\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--step-number=10",
        "--step-title=Merge Gate + Merge PR",
        `--error-file=${REL}/ship-error.md`,
        "--next-step=/bkit-debug 911-ship-failed-merge",
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.nextStep).toBe("/bkit-debug 911-ship-failed-merge");
    expect(r.json.comment).toContain("Next step: `/bkit-debug 911-ship-failed-merge`");
    expect(r.json.comment).toContain("Error: CI is red");
  });

  it("bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    const before = fs.readFileSync(statusOf(cwd), "utf-8");
    const bads = [
      "/bkit-debug a\n/bkit-debug b",
      "rm -rf /",
      "bkit-debug x",
      // Each of these could end the comment's code span or start live markdown or HTML.
      "/bkit-debug x` [link](https://example.com) `",
      "/bkit-debug <img src=x>",
      "/bkit-debug ![x](y)",
      "/bkit-debug @someone",
      "/bkit-debug a /bkit-debug b",
      "/bkit-debug a b",
      "/bkit-debug a\u0085b",
      "/bkit-debug  x",
      "/bkit-debug x ",
    ];
    for (const bad of bads) {
      const r = await run(cwd, wf("fail", "build", `--month=${M}`, token, `--next-step=${bad}`));
      expect(r.code).toBe(6);
      expect(r.err).toContain("--next-step must be one /bkit-* command line");
    }
    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(before);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    // A usage error raised after the state write: a step number that is not a number.
    const other = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, token, "--step-number=x", "--step-title=Some step"),
    );
    expect(other.code).toBe(2);
    expect(other.err).toContain('--step-number "x" is not a step number');
    const refused = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, token, "--next-step=rm -rf /"),
    );
    expect(refused.err).toContain("--next-step must be one /bkit-* command line");
    expect(refused.code).not.toBe(0);
    expect(refused.code).not.toBe(other.code);
    expect(refused.code).not.toBe(2);
  });

  it("bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    const before = fs.readFileSync(statusOf(cwd), "utf-8");
    for (const bad of ["/bkit-debug {FID}", "{NEXT_STEP}"]) {
      const r = await run(cwd, wf("fail", "build", `--month=${M}`, token, `--next-step=${bad}`));
      expect(r.err).toContain("--next-step carries the unsubstituted placeholder");
      expect(r.code).toBe(6);
    }
    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(before);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("bkit workflows fail treats an empty --next-step as absent", async () => {
    const cwd = repo();
    write(cwd, `${REL}/ship-error.md`, "CI is red\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--step-number=10",
        "--step-title=Merge Gate + Merge PR",
        `--error-file=${REL}/ship-error.md`,
        "--next-step=",
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.nextStep).toBeNull();
    expect(r.json.comment).not.toContain("Next step:");
  });

  it("a debug run in SOAK mode always needs a handover", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "debug", at: "2026-07-01T00:00:00Z" },
        { type: "workflow-meta", workflow: "debug", at: "2026-07-01T00:00:01Z", debugMode: "SOAK" },
      ]),
    );
    const r = await run(cwd, wf("fail", "debug", `--month=${M}`, "--token=t"));
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("workflows fail writes cause and step on workflow-failed and appends a failed outcome row", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    const started = await run(cwd, wf("start", "build"));
    fs.appendFileSync(
      statusOf(cwd),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tests",
        at: new Date().toISOString(),
      })}\n`,
    );
    const head = git(cwd, "rev-parse", "HEAD");

    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=3",
        "--step-title=Verify",
        "--sub-step=build-verify",
        "--error=verify failed",
      ),
    );
    expect(r.code).toBe(0);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
      parentSha: head,
      cause: "step-error",
      stepNumber: "3",
      stepTitle: "Verify",
      subStep: "build-verify",
      lastStep: "build-plan-tests",
    });

    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
    expect(fs.existsSync(statsPath)).toBe(true);
    const statsRows = rows(statsPath);
    const outcome = statsRows.at(-1)!;
    expect(outcome).toMatchObject({
      kind: "outcome",
      ending: "failed",
      cause: "step-error",
      failedStep: "build-verify",
      run: { parentSha: head },
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(validate(outcome)).toEqual({ ok: true });

    const stray = await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray"));
    expect(stray.code).toBe(0);
    expect(stray.json.modified).not.toContain(".bkit/stats.jsonl");
    expect(stray.json.untracked).not.toContain(".bkit/stats.jsonl");

    // Pre-lock call (without --token) writes neither workflow-failed nor a failed outcome row.
    const preLock = repo();
    write(
      preLock,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" }]),
    );
    const skipped = await run(
      preLock,
      wf("fail", "build", `--month=${M}`, "--step-number=1", "--error=pre-lock error"),
    );
    expect(skipped.code).toBe(0);
    expect(skipped.json.row).toBeNull();
    expect(rows(statusOf(preLock)).some((e) => e.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(preLock, ".bkit", "stats.jsonl"))).toBe(false);
  });

  it("workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    const started = await run(cwd, wf("start", "build"));
    expect(started.code).toBe(0);
    const now = Date.now();
    const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        {
          type: "test-span",
          workflow: "build",
          step: "build-plan-tests",
          at: sAt(65_000),
          startedAt: sAt(5_000),
          endedAt: sAt(65_000),
          lockWaitMs: 10_000,
          testMs: 50_000,
          outcome: "acquired",
          slots: 1,
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          at: sAt(70_000),
        },
      ]),
    );

    const firstFail = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=3",
        "--step-title=Verify",
        "--sub-step=build-verify",
        "--error=verify failed",
      ),
    );
    expect(firstFail.code).toBe(0);

    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
    const firstStats = rows(statsPath);
    expect(firstStats).toHaveLength(1);
    const firstOutcome = firstStats[0]!;
    expect(firstOutcome.time).not.toBeNull();
    expect((firstOutcome.time as { start?: number }).start).toBeTypeOf("number");

    // Retry fails after acquiring a fresh workflow lock and before calling `workflows start`.
    const retryLock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=build",
      `--fid=${FID}`,
    ]);
    expect(retryLock.code).toBe(0);

    const secondFail = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${retryLock.json.token}`,
        "--step-number=1",
        "--step-title=Setup",
        "--error=setup failed",
      ),
    );
    expect(secondFail.code).toBe(0);

    const secondStatusRow = rows(statusOf(cwd)).at(-1)!;
    expect(secondStatusRow).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
      stepNumber: "1",
      stepTitle: "Setup",
    });
    expect(secondStatusRow.lastStep).toBeUndefined();

    const allStats = rows(statsPath);
    expect(allStats).toHaveLength(2);
    const secondOutcome = allStats[1]!;
    expect(secondOutcome).toMatchObject({
      kind: "outcome",
      ending: "failed",
      time: null,
      testsLock: {
        slots: null,
        heldMinutes: 0,
        waitMinutes: 0,
        giveUps: 0,
      },
    });
    expect(secondOutcome.steps).toBeUndefined();
    expect(validate(secondOutcome)).toEqual({ ok: true });

    const folded = [...foldFrom([statsPath]).state.values()];
    expect(folded).toHaveLength(2);
    expect(folded).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ending: "failed",
          failedStep: "build-verify",
          time: expect.objectContaining({ start: expect.any(Number) }),
        }),
        expect.objectContaining({
          ending: "failed",
          time: null,
        }),
      ]),
    );
  });

  it("workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo", async () => {
    const outer = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-fail-parent-")));
    dirs.push(outer);
    const cwd = path.join(outer, "repo");
    fs.mkdirSync(cwd, { recursive: true });
    git(cwd, "init", "-q", "-b", "dev");
    git(cwd, "config", "user.email", "t@t");
    git(cwd, "config", "user.name", "t");
    git(cwd, "remote", "add", "origin", "https://github.com/cbartens/bkit.git");
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".bkit/version"), JSON.stringify({ pinnedVersion: "4.6.3" }));
    fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(gatePackage));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "base");

    const statusFile = path.join(cwd, REL, "status.jsonl");
    const initialStatus = jsonl([
      { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
    ]);
    fs.writeFileSync(statusFile, initialStatus);
    const sentinel = path.join(cwd, REL, ".rebase-failed");
    fs.writeFileSync(sentinel, "keep\n");

    const r = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=../..",
      `--month=${M}`,
      `--file=${statusFile}`,
      "--token=tok-1",
      "--step-number=1",
      "--error=boom",
    ]);

    expect(r.code).toBe(2);
    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
    expect(fs.existsSync(path.join(cwd, ".bkit", "stats.jsonl"))).toBe(false);
    expect(fs.existsSync(sentinel)).toBe(true);
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(initialStatus);

    // Pre-lock call without --token also rejects invalid --fid before scrubbing files.
    const preLock = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=../escape",
      `--month=${M}`,
      "--error=boom",
    ]);
    expect(preLock.code).toBe(2);
    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
  });

  it("workflows fail derives every closed-list cause and validates --cause", async () => {
    const runValid = async (setup: (cwd: string) => void, extraFlags: string[]) => {
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      setup(cwd);
      const r = await run(
        cwd,
        wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`, ...extraFlags),
      );
      const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
      expect(r.code).toBe(0);
      expect(fs.existsSync(statsPath)).toBe(true);
      return { cwd, r, outcome: rows(statsPath).at(-1)! };
    };

    const maxAttempts = await runValid(() => {}, ["--max-exceeded"]);
    expect(maxAttempts.r.json.row).toMatchObject({ cause: "max-attempts" });
    expect(maxAttempts.outcome).toMatchObject({ ending: "failed", cause: "max-attempts" });

    const rebaseConflict = await runValid(
      (cwd) => write(cwd, `${REL}/.rebase-failed`, "conflict\n"),
      [],
    );
    expect(rebaseConflict.r.json.row).toMatchObject({ cause: "rebase-conflict" });
    expect(rebaseConflict.outcome).toMatchObject({ ending: "failed", cause: "rebase-conflict" });

    const deferredBlocked = await runValid(
      (cwd) => write(cwd, `${REL}/.deferred-blocked`, "blocked\n"),
      [],
    );
    expect(deferredBlocked.r.json.row).toMatchObject({ cause: "deferred-blocked" });
    expect(deferredBlocked.outcome).toMatchObject({ ending: "failed", cause: "deferred-blocked" });

    const ciFailed = await runValid(() => {}, [
      "--next-step=/bkit-debug 12-export-csv",
      "--step-title=CI",
      "--error=CI failed on PR",
    ]);
    expect(ciFailed.r.json.row).toMatchObject({ cause: "ci-failed" });
    expect(ciFailed.outcome).toMatchObject({ ending: "failed", cause: "ci-failed" });

    const lockCwd = repo();
    await run(lockCwd, wf("start", "build"));
    write(lockCwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv other\n");
    const lockFailed = await run(
      lockCwd,
      wf("fail", "build", `--month=${M}`, "--token=wrong-token", "--error=Lock failed"),
    );
    expect(lockFailed.code).toBe(0);
    expect(lockFailed.json.row).toMatchObject({ cause: "lock-failed" });
    expect(rows(path.join(lockCwd, ".bkit", "stats.jsonl")).at(-1)).toMatchObject({
      ending: "failed",
      cause: "lock-failed",
    });

    const summaryFailed = await runValid(() => {}, [
      "--step-title=Summary",
      "--sub-step=build-summary",
      "--error=Summary failed",
    ]);
    expect(summaryFailed.r.json.row).toMatchObject({ cause: "summary-failed" });
    expect(summaryFailed.outcome).toMatchObject({ ending: "failed", cause: "summary-failed" });

    const stepError = await runValid(() => {}, [
      "--step-number=2",
      "--step-title=Build",
      "--error=unexpected failure",
    ]);
    expect(stepError.r.json.row).toMatchObject({ cause: "step-error" });
    expect(stepError.outcome).toMatchObject({ ending: "failed", cause: "step-error" });

    // Explicit --cause overrides derived cause.
    const overridden = await runValid(() => {}, ["--max-exceeded", "--cause=step-error"]);
    expect(overridden.r.json.row).toMatchObject({ cause: "step-error" });
    expect(overridden.outcome).toMatchObject({ ending: "failed", cause: "step-error" });

    // Unknown --cause is rejected with exit 2 before any state mutation.
    const badCwd = repo();
    const badStarted = await run(badCwd, wf("start", "build"));
    const bad = await run(
      badCwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${badStarted.json.lock.token}`,
        "--cause=not-a-cause",
      ),
    );
    expect(bad.code).toBe(2);
    expect(rows(statusOf(badCwd)).some((e) => e.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(badCwd, ".bkit", "stats.jsonl"))).toBe(false);
  });
});

async function mergedQueueFailure(labels: string[]) {
  const cwd = repo();
  const bin = path.join(cwd, "queue-bin");
  fs.mkdirSync(bin);
  fs.writeFileSync(
    path.join(bin, "gh"),
    '#!/bin/sh\necho \'{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}\'\n',
    { mode: 0o755 },
  );
  const previous = process.env.PATH;
  process.env.PATH = `${bin}:${previous}`;
  try {
    return await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--pr=9",
        "--next-step=/bkit-debug 12",
        ...labels.map((label) => `--label=${label}`),
      ),
    );
  } finally {
    restoreEnvironment("PATH", previous);
  }
}

// ---------------------------------------------------------------------------

describe("bkit workflows close", () => {
  /** A run that started at a fixed past time from `base`, then committed some work. */
  function closable(workflow = "build") {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow, at: "2020-01-01T00:00:00Z", parentSha: base }]),
    );
    write(
      cwd,
      ".bkit/friction.jsonl",
      jsonl([
        { ts: 1577836801000, kind: "friction", workflow, key: "fr1" },
        { ts: 1577836799000, kind: "friction", workflow, key: "before-start" },
        { ts: 1577836802000, kind: "friction", workflow: "other", key: "other-workflow" },
      ]),
    );
    write(cwd, "a.txt", "base\nline1\n");
    write(cwd, "b.txt", "new\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "work");
    return cwd;
  }

  /** The close's rows as `ledgers append` wrote them to `.bkit/stats.jsonl`. */
  const statsOf = (cwd: string) => rows(path.join(cwd, ".bkit/stats.jsonl"));
  const writtenOutcome = (cwd: string) => statsOf(cwd).find((x) => x.kind === "outcome");
  const NO_LINES = { added: 0, deleted: 0, files: 0 };

  // A close reads the running Claude Code or Antigravity session's transcripts: tests may run inside one.
  beforeEach(() => {
    vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("context peaks", () => {
    const SID = "0f0e0d0c-1111-2222-3333-444455556666";
    /** A Claude config dir whose session SID ran one `bkit-build-plan-tasks` subagent. */
    function claudeDir() {
      const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-")));
      dirs.push(dir);
      const sub = path.join(dir, "projects", "-repo", SID, "subagents");
      fs.mkdirSync(sub, { recursive: true });
      const line = {
        type: "assistant",
        timestamp: "2026-01-01T00:00:00.000Z",
        message: {
          id: "m1",
          model: "m",
          usage: { input_tokens: 1, cache_creation_input_tokens: 2, cache_read_input_tokens: 3 },
        },
      };
      fs.writeFileSync(path.join(sub, "agent-a.jsonl"), `${JSON.stringify(line)}\n`);
      fs.writeFileSync(
        path.join(sub, "agent-a.meta.json"),
        JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
      );
      return dir;
    }

    it("records each agent type's peak from the closing Claude Code session", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      launchedBy(["/bin/zsh", "/Applications/Claude.app/Contents/MacOS/claude"]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", SID);
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "claude-code",
        byAgent: { "bkit-build-plan-tasks": { peak: 6, runs: 1 } },
      });
      expect(validate(outcome)).toEqual({ ok: true });
    });

    it("counts subagents of an earlier chat the run's session rows name", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
      const cwd = closable();
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "session",
            workflow: "build",
            at: "2020-01-01T00:00:01Z",
            platform: "claude-code",
            session: chatFingerprint("claude-code", SID),
          },
        ]),
      );
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)?.context).toEqual({
        host: "claude-code",
        byAgent: { "bkit-build-plan-tasks": { peak: 6, runs: 1 } },
      });
    });

    it("workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows", async () => {
      const start = Date.parse("2020-01-01T00:00:00Z");
      const min = 60_000;
      const at = (m: number) => new Date(start + m * min).toISOString();

      // 1. workflows close writes time.split, time.activeSpans, steps.*.split, and testsLock.
      const cwd = closable("build");
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "test-span",
            workflow: "build",
            step: "build-plan-tasks",
            at: at(5),
            startedAt: at(2),
            endedAt: at(5),
            lockWaitMs: 1 * min,
            testMs: 2 * min,
            outcome: "ran",
            slots: 2,
          },
          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: at(6) },
          { type: "owner-pause", workflow: "build", at: at(7), reason: "decision" },
          { type: "owner-answer", workflow: "build", at: at(11) },
          { type: "step-done", workflow: "build", step: "build-decision", at: at(12) },
        ]),
      );
      const closed = await run(cwd, wf("close", "build"));
      expect(closed.code, closed.err).toBe(0);
      const closeOutcome = writtenOutcome(cwd);
      expect(closeOutcome).toBeDefined();
      expect(closeOutcome?.time).toMatchObject({
        split: {
          agentWork: expect.any(Number),
          tests: 2,
          lockWait: 1,
          ownerWait: 4,
          idle: null,
        },
        activeSpans: expect.any(Array),
      });
      expect(closeOutcome?.steps).toMatchObject({
        total: {
          split: {
            agentWork: expect.any(Number),
            tests: 2,
            lockWait: 1,
            ownerWait: 4,
            idle: null,
          },
        },
        byStep: {
          "build-decision": {
            split: expect.objectContaining({ ownerWait: 4 }),
          },
        },
      });
      expect(closeOutcome?.testsLock).toEqual({
        slots: 2,
        heldMinutes: 2,
        waitMinutes: 1,
        giveUps: 0,
      });
      expect(validate(closeOutcome)).toEqual({ ok: true });

      // 2. workflows fail also writes time.split, time.activeSpans, steps.*.split, and testsLock.
      const failCwd = repo();
      git(failCwd, "checkout", "-q", "-b", `feat/${FID}`);
      const started = await run(failCwd, wf("start", "build"));
      const now = Date.now();
      const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
      fs.appendFileSync(
        statusOf(failCwd),
        jsonl([
          {
            type: "test-span",
            workflow: "build",
            step: "build-plan-tasks",
            at: sAt(3000),
            startedAt: sAt(1000),
            endedAt: sAt(3000),
            lockWaitMs: 2000,
            testMs: 0,
            outcome: "gave-up",
            slots: 2,
          },
          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: sAt(4000) },
        ]),
      );
      const failed = await run(
        failCwd,
        wf(
          "fail",
          "build",
          `--month=${M}`,
          `--token=${started.json.lock.token}`,
          "--step-number=2",
          "--step-title=Tasks",
          "--cause=lock-failed",
          "--error=lock wait gave up",
        ),
      );
      expect(failed.code, failed.err).toBe(0);
      const failOutcome = statsOf(failCwd).at(-1);
      expect(failOutcome).toMatchObject({
        kind: "outcome",
        ending: "failed",
        cause: "lock-failed",
        time: {
          split: {
            agentWork: expect.any(Number),
            tests: expect.any(Number),
            lockWait: expect.any(Number),
            ownerWait: expect.any(Number),
            idle: null,
          },
          activeSpans: expect.any(Array),
        },
        steps: {
          total: {
            split: expect.objectContaining({ idle: null }),
          },
        },
        testsLock: {
          slots: 2,
          giveUps: 1,
        },
      });
      expect(validate(failOutcome)).toEqual({ ok: true });
    });

    it("a Codex close started from a Claude Code shell reads no context from the inherited Claude chat", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      launchedBy([
        "/bin/zsh",
        "/opt/homebrew/bin/codex",
        "/bin/zsh",
        "/Applications/Claude.app/Contents/MacOS/claude",
      ]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", SID);
      vi.stubEnv("CODEX_THREAD_ID", "019a0b0c-1111-7222-8333-444455556666");
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)).not.toHaveProperty("context");
    });

    it("closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise", async () => {
      const CXT = "019a0b0c-1111-7222-8333-777788889999";
      const codexHome = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-")));
      dirs.push(codexHome);
      const rolloutLine = (iso: string, type: string, payload: unknown) =>
        JSON.stringify({ timestamp: iso, type, payload }) + "\n";
      const tokenCount = {
        type: "token_count",
        info: {
          total_token_usage: { total_tokens: 100 },
          last_token_usage: {
            input_tokens: 10,
            cached_input_tokens: 0,
            output_tokens: 5,
            total_tokens: 15,
          },
        },
      };
      // The run opens at 2020-01-01T00:00:00Z: the chat is active for 2 minutes, then silent for
      // 28 minutes, then active again.
      const file = path.join(
        codexHome,
        "sessions",
        "2020",
        "01",
        "01",
        `rollout-2020-01-01T00-00-00-${CXT}.jsonl`,
      );
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        rolloutLine("2020-01-01T00:00:01Z", "session_meta", { id: CXT, cwd: "/tmp/repo" }) +
          rolloutLine("2020-01-01T00:01:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:02:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:30:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:31:00Z", "event_msg", tokenCount),
      );
      vi.stubEnv("CODEX_HOME", codexHome);
      launchedBy(["/bin/zsh", "/opt/homebrew/bin/codex"]);
      vi.stubEnv("CODEX_THREAD_ID", CXT);
      const measuredCwd = closable();
      const measured = await run(measuredCwd, wf("close", "build"));
      expect(measured.code, measured.err).toBe(0);
      const measuredOutcome = writtenOutcome(measuredCwd);
      expect(measuredOutcome?.time).toMatchObject({
        split: { idle: expect.any(Number) },
      });
      expect((measuredOutcome?.time as { split: { idle: number } }).split.idle).toBeGreaterThan(0);
      expect(validate(measuredOutcome)).toEqual({ ok: true });

      // Fail-open: the reader finds no chat records for the run, so idle is null (never 0).
      vi.stubEnv(
        "CODEX_HOME",
        fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cx0-"))),
      );
      const emptyCwd = closable();
      const empty = await run(emptyCwd, wf("close", "build"));
      expect(empty.code, empty.err).toBe(0);
      expect(writtenOutcome(emptyCwd)?.time).toMatchObject({ split: { idle: null } });
    });

    it("records no context block, and still closes, outside a Claude Code session", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)).not.toHaveProperty("context");
    });

    it("records orchestrator context peak from the closing Antigravity 2.0 session", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
      fs.mkdirSync(logDir, { recursive: true });
      fs.writeFileSync(
        path.join(logDir, "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 100,
            cache_read_tokens: 25,
            output_tokens: 10,
          },
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 200,
            cache_read_tokens: 50,
            output_tokens: 15,
          },
        ]),
      );
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: { orchestrator: { peak: 250, runs: 1 } },
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 0,
      });
      expect(validate(outcome)).toEqual({ ok: true });
      expect(rows(statusOf(cwd)).filter((x) => x.type === "session")).toEqual([
        expect.objectContaining({
          workflow: "build",
          platform: "antigravity",
          session: chatFingerprint("antigravity", SID),
        }),
      ]);
    });

    it("close writes its outcome row when an Antigravity conversation database cannot be queried", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      // An older or newer Antigravity build: a `steps` table without the columns the reader selects.
      const dbFile = path.join(appDataDir, "conversations", `${SID}.db`);
      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
      const db = new DatabaseSync(dbFile);
      db.exec("create table steps(idx integer, data blob)");
      db.exec("insert into steps values (1, x'00')");
      db.close();
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = closable();
      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const stats = statsOf(cwd);
      expect(stats.filter((x) => x.kind === "counter")).toHaveLength(1);
      const outcome = writtenOutcome(cwd);
      expect(outcome).toBeDefined();
      expect(validate(outcome)).toEqual({ ok: true });
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: {},
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 1,
      });
      // One close, one `workflow-done` row.
      expect(rows(statusOf(cwd)).filter((x) => x.type === "workflow-done")).toHaveLength(1);
    });

    it("closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
      fs.mkdirSync(logDir, { recursive: true });
      fs.writeFileSync(
        path.join(logDir, "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 300_000,
            cache_read_tokens: 50_000,
            output_tokens: 100,
          },
        ]),
      );
      const fp = chatFingerprint("antigravity", SID);
      fs.appendFileSync(
        statusOf(cwd),
        `${JSON.stringify({
          type: "compaction-advice",
          workflow: "build",
          at: started.json.row.at,
          step: "build-plan-tasks",
          platform: "antigravity",
          session: fp,
          result: "advised",
          size: 350_000,
          window: 300_000,
          posted: false,
        })}\n`,
      );

      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
        windowCrossedAdvised: 1,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 0,
      });
      expect(validate(outcome)).toEqual({ ok: true });
      const undeliveredLines = r.err
        .split("\n")
        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
      expect(undeliveredLines).toHaveLength(1);
      expect(undeliveredLines[0]).toContain(fp);
    });

    it("closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row", async () => {
      const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      for (const [id, input] of [
        [SID, 350_000],
        [OTHER, 320_000],
      ] as const) {
        const logDir = path.join(appDataDir, "brain", id, ".system_generated", "logs");
        fs.mkdirSync(logDir, { recursive: true });
        fs.writeFileSync(
          path.join(logDir, "transcript.jsonl"),
          jsonl([
            {
              type: "PLANNER_RESPONSE",
              created_at: started.json.row.at,
              input_tokens: input,
              cache_read_tokens: 0,
              output_tokens: 50,
            },
          ]),
        );
      }
      const fpDelivered = chatFingerprint("antigravity", SID);
      const fpUnclosed = chatFingerprint("antigravity", OTHER);
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "session",
            workflow: "build",
            at: started.json.row.at,
            platform: "antigravity",
            session: fpUnclosed,
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tests",
            platform: "antigravity",
            session: fpDelivered,
            result: "advised",
            size: 350_000,
            window: 300_000,
            posted: false,
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tasks",
            platform: "antigravity",
            session: fpDelivered,
            result: "delivered",
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tasks",
            platform: "antigravity",
            session: fpUnclosed,
            result: "advised",
            size: 320_000,
            window: 300_000,
            posted: false,
          },
        ]),
      );

      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const undeliveredLines = r.err
        .split("\n")
        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
      expect(undeliveredLines).toHaveLength(1);
      expect(undeliveredLines[0]).toContain(fpUnclosed);
      expect(undeliveredLines[0]).not.toContain(fpDelivered);
    });
  });

  describe("outcome.models", () => {
    const CL = "0c0c0c0c-1111-2222-3333-444455556666";
    const AG = "0a9a9a9a-1111-2222-3333-444455556666";
    /** A home folder `shared/chats.ts` reads instead of the real one; the close runs in no host. */
    function isolatedHome(): string {
      const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-home-")));
      dirs.push(home);
      launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
      vi.stubEnv("HOME", home);
      vi.stubEnv("CLAUDE_CONFIG_DIR", "");
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", "");
      return home;
    }
    const sessionRow = (workflow: string, at: string, platform: string, id: string) => ({
      type: "session",
      workflow,
      at,
      platform,
      session: chatFingerprint(platform, id),
    });
    const outcomeOf = (cwd: string, workflow: string) =>
      statsOf(cwd).find(
        (x) =>
          x.kind === "outcome" &&
          (x.by as { workflow?: string } | undefined)?.workflow === workflow,
      );
    /** The hosts an outcome row's `models` entries name. */
    const hostsOf = (outcome: Record<string, unknown> | undefined) =>
      ((outcome?.models ?? []) as Array<{ host: string }>).map((m) => m.host);

    it("two runs in one status file each record their own host in outcome.models", async () => {
      const home = isolatedHome();
      const claudeProject = path.join(home, ".claude", "projects", "-repo");
      fs.mkdirSync(claudeProject, { recursive: true });
      fs.writeFileSync(
        path.join(claudeProject, `${CL}.jsonl`),
        jsonl([
          {
            type: "assistant",
            timestamp: "2021-01-01T00:00:00.000Z",
            effort: "high",
            message: { id: "m1", model: "claude-opus-5-5", usage: { input_tokens: 1 } },
          },
        ]),
      );
      const agyLogs = path.join(home, ".gemini", "antigravity", "brain", AG, ".system_generated");
      fs.mkdirSync(path.join(agyLogs, "logs"), { recursive: true });
      fs.writeFileSync(
        path.join(agyLogs, "logs", "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: "2021-01-01T00:00:00.000Z",
            model: "gemini-3.5-pro-high",
            input_tokens: 10,
            cache_read_tokens: 1,
            output_tokens: 1,
          },
        ]),
      );
      // A build run in Claude Code and a design run in Antigravity, open at the same time.
      const cwd = closable("build");
      const base = git(cwd, "rev-list", "--max-parents=0", "HEAD");
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
          {
            type: "workflow-started",
            workflow: "design",
            at: "2020-01-01T00:00:02Z",
            parentSha: base,
          },
          sessionRow("design", "2020-01-01T00:00:03Z", "antigravity", AG),
        ]),
      );

      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const build = outcomeOf(cwd, "build");
      expect(validate(build)).toEqual({ ok: true });
      expect(build?.models).toEqual(
        expect.arrayContaining([
          {
            role: "main",
            host: "claude-code",
            model: "claude-opus-5-5",
            effort: "high",
            agent: null,
            source: "read",
          },
        ]),
      );
      expect(hostsOf(build)).not.toContain("antigravity");

      expect((await run(cwd, wf("close", "design"))).code).toBe(0);
      const design = outcomeOf(cwd, "design");
      expect(validate(design)).toEqual({ ok: true });
      expect(design?.models).toEqual(
        expect.arrayContaining([
          {
            role: "main",
            host: "antigravity",
            model: "gemini-3.5-pro",
            effort: "high",
            agent: null,
            source: "read",
          },
        ]),
      );
      expect(hostsOf(design)).not.toContain("claude-code");
    });

    it("an unreadable chat file never fails the close and the outcome row is still written", async () => {
      const home = isolatedHome();
      // A Claude Code chat file nobody can read.
      const claudeProject = path.join(home, ".claude", "projects", "-repo");
      fs.mkdirSync(claudeProject, { recursive: true });
      const claudeFile = path.join(claudeProject, `${CL}.jsonl`);
      fs.writeFileSync(claudeFile, "{not json\n");
      fs.chmodSync(claudeFile, 0o000);
      // An Antigravity conversation database another process holds an exclusive lock on.
      const dbFile = path.join(home, ".gemini", "antigravity", "conversations", `${AG}.db`);
      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
      const lock = new DatabaseSync(dbFile);
      lock.exec(
        "create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob); create table gen_metadata (idx integer primary key, data blob, size integer)",
      );
      lock.exec(
        "PRAGMA locking_mode=EXCLUSIVE; BEGIN EXCLUSIVE; insert into gen_metadata values (0, x'00', 0)",
      );
      try {
        const cwd = closable("build");
        fs.appendFileSync(
          statusOf(cwd),
          jsonl([
            sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
            sessionRow("build", "2020-01-01T00:00:02Z", "antigravity", AG),
          ]),
        );
        const r = await run(cwd, wf("close", "build"));
        expect(r.code, r.err).toBe(0);
        const outcome = outcomeOf(cwd, "build");
        expect(outcome).toBeDefined();
        expect(validate(outcome)).toEqual({ ok: true });
        // The hosts are known from the run's session rows; nothing read leaves the rest empty.
        expect(outcome?.models).toEqual(
          expect.arrayContaining([
            {
              role: "main",
              host: "claude-code",
              model: null,
              effort: null,
              agent: null,
              source: "read",
            },
            {
              role: "main",
              host: "antigravity",
              model: null,
              effort: null,
              agent: null,
              source: "read",
            },
          ]),
        );
      } finally {
        lock.exec("ROLLBACK");
        lock.close();
        fs.chmodSync(claudeFile, 0o600);
      }
    });
  });

  it("writes workflow-done and schema-valid counter + outcome rows", async () => {
    const cwd = closable();
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    // The run's join key on its status row: what `runs dispatch` restates the outcome by.
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-done",
      workflow: "build",
      parentSha: head,
    });
    const all = statsOf(cwd);
    // The grader's compliance rows come first: the report below must carry this run's grade.
    expect(all.map((x) => x.kind)).toEqual(["compliance", "compliance", "counter", "outcome"]);
    for (const row of all) expect(validate(row)).toEqual({ ok: true });
    const [counter, outcome] = all.slice(2);
    expect(counter).toMatchObject({
      schema: 3,
      kind: "counter",
      repo: "cbartens/bkit",
      bkit: { version: "4.6.3" },
      by: { workflow: "build", step: "build-close-workflow" },
      run: { parentSha: head },
      counter: { name: "BUILD_ATTEMPT", value: 1, source: "shell-bus" },
    });
    expect(outcome).toMatchObject({
      schema: 3,
      kind: "outcome",
      by: { workflow: "build", step: "build-close-workflow" },
      run: { parentSha: head },
      ending: "done",
      // a.txt +1, b.txt +1; the status / friction logs committed with the work are left out
      lines: {
        total: { added: 2, deleted: 0, changed: 2, files: 2 },
        code: { added: 2, deleted: 0, files: 2 },
        tests: NO_LINES,
        docs: NO_LINES,
        merges: 0,
      },
      ledgers: {
        deferrals: { repo: 0, added: 0 },
        failures: { repo: 0, added: 0 },
        friction: { added: 1 },
      },
      build: { verify: [], gapsRemediate: [], holistic: null, challenge: null, redTests: 0 },
    });
    expect((outcome!.time as { totalMinutes: number }).totalMinutes).toBeGreaterThan(0);
    expect(outcome!.run).not.toHaveProperty("pr");
    expect(outcome).not.toHaveProperty("plan");
    expect(outcome).not.toHaveProperty("taskCount");
    // The printed rows are the drafts the ledger copies were written from.
    expect(r.json.outcomeRow).toMatchObject({ kind: "outcome", run: { parentSha: head } });
    expect(r.json).toMatchObject({
      telemetryWritten: true,
      compliance: 0,
      roadmapFoldNeeded: true,
      featureStatus: "BUILT",
      commit: null,
      comment: null,
    });
    expect(r.json.report.length).toBeGreaterThan(0);
  });

  it("records ending held and publish false on the workflow-done row", async () => {
    const cwd = closable();
    const r = await run(cwd, wf("close", "build", "--ending=held", "--publish=false"));
    expect(r.code).toBe(0);
    const done = rows(statusOf(cwd)).filter((x) => x.type === "workflow-done");
    expect(done).toHaveLength(1);
    expect(done[0]).toMatchObject({ ending: "held", publish: false });
    const outcome = writtenOutcome(cwd);
    expect(outcome).toMatchObject({ ending: "held", publish: false });
    expect(validate(outcome!)).toEqual({ ok: true });
  });

  it("defaults the close row to ending done", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const done = rows(statusOf(cwd)).filter((x) => x.type === "workflow-done");
    expect(done[0]).toMatchObject({ ending: "done" });
    expect(done[0]).not.toHaveProperty("publish");
    expect(writtenOutcome(cwd)).toMatchObject({ ending: "done" });
    expect(writtenOutcome(cwd)).not.toHaveProperty("publish");
  });

  it("refuses an unknown ending", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build", "--ending=paused"))).code).toBe(2);
    expect((await run(cwd, wf("close", "build", "--publish=maybe"))).code).toBe(2);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-done")).toBe(false);
  });

  it("stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const all = statsOf(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    expect(all.map((x) => (x.run as { parentSha: string }).parentSha)).toEqual([
      head,
      head,
      head,
      head,
    ]);
    for (const row of all) {
      expect(row.by).toEqual({ workflow: "build", step: "build-close-workflow" });
    }
  });

  it("writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts", async () => {
    const cwd = closable();
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        {
          type: "workflow-meta",
          workflow: "build",
          at: "2020-01-01T00:00:01Z",
          planSource: "brief",
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-convert",
          at: "2020-01-01T00:00:02Z",
          parentSha: "0".repeat(40),
          attempt: 1,
          artifacts: [`docs/plans/${M}/${FID}-plan.md`],
        },
      ]),
    );
    write(
      cwd,
      `docs/plans/${M}/${FID}-plan.md`,
      "<!-- bkit:group 1 start -->\n### GROUP 1: Work\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** One.\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n",
    );
    write(
      cwd,
      "docs/deferrals.jsonl",
      jsonl([
        { kind: "deferral", key: "d1", workflow: "plan", ts: 1 },
        { kind: "deferral", key: "d1", workflow: "plan", ts: 2 },
        { kind: "deferral", key: "d2", workflow: "build", ts: 1577836805000 },
      ]) + "not json\n",
    );
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome!.plan).toEqual({
      source: "converted",
      total: { tasks: 1, kb: 0 },
      groups: [{ tasks: [{ tests: null, testFiles: null }] }],
    });
    expect((outcome!.ledgers as Record<string, unknown>).deferrals).toEqual({ repo: 2, added: 1 });
  });

  it("counts plan tasks from the task headings, never the sub-step checkboxes", async () => {
    const cwd = closable();
    const taskBlock = (n: number) =>
      [
        `<!-- bkit:task ${n} start -->`,
        `- [ ] **TASK ${n}:** Do ${n}.`,
        "  - **DONE WHEN:** done.",
        "  - **TEST FIRST:**",
        `    - \`a.test.ts\` \`t${n}\``,
        ...[1, 2, 3].map((i) => `  - [ ] Step ${n}.${i}`),
        `<!-- bkit:task ${n} end -->`,
      ].join("\n");
    const group = (g: number, ...ns: number[]) =>
      `<!-- bkit:group ${g} start -->\n### GROUP ${g}: Work\n${ns.map(taskBlock).join("\n")}\n<!-- bkit:group ${g} end -->`;
    write(cwd, `docs/plans/${M}/${FID}-plan.md`, `# Plan\n\n${group(1, 1, 2)}\n${group(2, 3)}\n`);
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    // Twelve `- [` lines, three tasks.
    expect(outcome!.plan).toMatchObject({
      source: "file",
      total: { tasks: 3 },
      groups: [
        {
          tasks: [
            { tests: 1, testFiles: 1 },
            { tests: 1, testFiles: 1 },
          ],
        },
        { tasks: [{ tests: 1, testFiles: 1 }] },
      ],
    });
  });

  it("always writes the telemetry, whatever the runtime", async () => {
    const cwd = closable("design");
    const r = await run(cwd, wf("close", "design"));
    expect(r.code).toBe(0);
    expect(statsOf(cwd).map((x) => x.kind)).toEqual([
      "compliance",
      "compliance",
      "counter",
      "outcome",
    ]);
    expect(r.json.featureStatus).toBe("DESIGNED");
  });

  it("with no workflow-started row: time null, per-run counts omitted, attempt 1", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, "");
    const r = await run(cwd, wf("close", "debug"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome!.time).toBeNull();
    expect(outcome!.ledgers).toEqual({
      deferrals: { repo: 0 },
      failures: { repo: 0 },
      friction: {},
    });
    expect(r.json.counterRow.counter.value).toBe(1);
  });

  it("counts attempts from distinct workflow-started rows (a union merge may duplicate one)", async () => {
    const cwd = closable();
    const first = rows(statusOf(cwd))[0];
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([first!, { type: "workflow-started", workflow: "build", at: "2020-01-02T00:00:00Z" }]),
    );
    expect((await run(cwd, wf("close", "build"))).json.counterRow.counter.value).toBe(2);
  });

  it("an unwritable stats path is logged and never fails the close", async () => {
    const cwd = closable();
    fs.rmSync(path.join(cwd, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".bkit"), "");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    expect(r.json.telemetryWritten).toBe(false);
    expect(r.err).toContain("[bkit-telemetry] stats rows not written");
    expect(r.json.outcomeRow).toBeNull();
    expect(r.json.counterRow).toBeNull();
  });

  it("appends the completeness row before the workflow-done row", async () => {
    const cwd = closable("build");
    const r = await run(cwd, wf("close", "build", "--record-step"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    const at = all.findIndex((x) => x.type === "completeness");
    expect(at).toBeGreaterThan(-1);
    expect(all[at]).toMatchObject({ workflow: "build", journalSuspect: true });
    expect(["CLEAN", "HOLEY"]).toContain(all[at]!.verdict);
    expect(all[at - 1]).toMatchObject({ type: "step-done", step: "build-close-workflow" });
    expect(all[at + 1]).toMatchObject({ type: "workflow-done", workflow: "build" });
  });

  it("close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run", async () => {
    const cwd = closable("ship");
    const workflow = "ship";
    const AT = "2020-01-02T00:00:00Z";
    const rendered = substituteWorkflow(
      fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-ship.md"), "utf-8"),
      "none",
    ).output;
    const replay = contractUnits(deriveContract(rendered, workflow)).flatMap((u) => {
      const take = (position: "pre" | "post") =>
        u.calls
          .filter((c) => c.position === position)
          .filter((c) => !c.branch)
          .filter((c) => `${c.noun} ${c.verb}` !== "workflows start")
          .map((c) => ({
            type: "engine-call",
            workflow,
            at: AT,
            noun: c.noun,
            verb: c.verb,
            flags: [],
          }));
      return [
        ...take("pre"),
        ...u.keys.map((k) => ({ type: "step-done", workflow, step: k, status: "DONE", at: AT })),
        ...take("post"),
      ];
    });
    fs.appendFileSync(statusOf(cwd), jsonl(replay));
    expect((await run(cwd, wf("close", workflow))).code).toBe(0);
    const stored = rows(statusOf(cwd)).find((x) => x.type === "completeness");
    expect(stored).toMatchObject({ workflow, holey: false, verdict: "CLEAN" });
  });

  it("prints one telemetry line on stderr when the journal looks dead at close", async () => {
    const cwd = closable("build");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const lines = r.err.split("\n").filter((l) => l.includes("journal looks dead"));
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("[bkit-telemetry] journal looks dead at close");
    // stdout is still the one output object, with no journal field.
    expect(JSON.stringify(r.json)).not.toContain("journal looks dead");
    expect(r.json).not.toHaveProperty("journalSuspect");
  });

  it("writes one completeness row per close", async () => {
    const cwd = closable("build");
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.filter((x) => x.type === "completeness")).toHaveLength(2);
    expect(all.filter((x) => x.type === "workflow-done")).toHaveLength(2);
    expect(all.map((x) => x.type).slice(-4)).toEqual([
      "completeness",
      "workflow-done",
      "completeness",
      "workflow-done",
    ]);
  });

  it("leaves out the previous run's rows that share a second with this run's start", async () => {
    const cwd = closable("build");
    const T = "2020-01-01T00:00:00Z";
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "build", at: "2019-12-31T00:00:00Z" },
        { type: "step-done", workflow: "build", step: "build-stray-step", status: "DONE", at: T },
        { type: "workflow-done", workflow: "build", at: T },
        { type: "workflow-started", workflow: "build", at: T },
      ]),
    );
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const stored = rows(statusOf(cwd)).find((x) => x.type === "completeness");
    expect(stored?.unexpected).toEqual([]);
  });

  it("still closes when the completeness check throws", async () => {
    const cwd = closable("build");
    holes.throwCheck = true;
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.at(-1)).toMatchObject({ type: "workflow-done", workflow: "build" });
    expect(all.some((x) => x.type === "completeness")).toBe(false);
    const lines = r.err.split("\n").filter((l) => l.includes("completeness row not written"));
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("forced checker failure");
  });

  it("still closes when the completeness row write throws", async () => {
    const cwd = closable("build");
    holes.unserialisable = true;
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.at(-1)).toMatchObject({ type: "workflow-done", workflow: "build" });
    expect(all.some((x) => x.type === "completeness")).toBe(false);
    const lines = r.err.split("\n").filter((l) => l.includes("completeness row not written"));
    expect(lines).toHaveLength(1);
  });

  it("refuses without status.jsonl and writes nothing", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(3);
    expect(fs.existsSync(path.join(cwd, ".bkit/stats.jsonl"))).toBe(false);
  });

  it("ship: run.pr, size of the squash commit, and coverage", async () => {
    const cwd = closable("ship");
    write(cwd, "c.txt", "1\n2\n3\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "squash");
    const squash = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "coverage/unit/coverage-summary.json",
      JSON.stringify({
        total: {
          lines: { pct: 91.5 },
          branches: { pct: 80 },
          functions: { pct: 70 },
          statements: { pct: 90 },
        },
      }),
    );
    write(
      cwd,
      "coverage/e2e/coverage-summary.json",
      JSON.stringify({ total: { lines: { pct: "n/a" } } }),
    );
    const r = await run(cwd, wf("close", "ship", "--pr-number=42", `--squash-sha=${squash}`));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome).toMatchObject({
      run: { pr: 42 },
      lines: { total: { added: 3, files: 1 } },
      ship: { coverage: { unit: { lines: 91.5, branches: 80, functions: 70, statements: 90 } } },
    });
    expect(validate(outcome)).toEqual({ ok: true });
    expect((await run(cwd, wf("close", "ship", "--squash-sha=HEAD"))).code).toBe(2);
  });

  it("lists the feature's docs and this workflow's logs on the ref as links", async () => {
    const cwd = closable("design");
    write(cwd, `docs/plans/${M}/${FID}-design.md`, "d\n");
    write(cwd, `docs/plans/${M}/99-other-design.md`, "d\n");
    write(cwd, `docs/plans/${M}/archive/20260101T000000Z-${FID}-design.md`, "d\n");
    write(cwd, `${REL}/design-summary.md`, "s\n");
    write(cwd, `${REL}/plan-summary.md`, "s\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "docs");
    const r = await run(cwd, wf("close", "design"));
    expect(r.json.artifacts.map((a: { path: string }) => a.path)).toEqual([
      `docs/plans/${M}/${FID}-design.md`,
      `${REL}/design-summary.md`,
    ]);
    expect(r.json.artifactLinks).toBe(
      [
        `- [${FID}-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/${M}/${FID}-design.md)`,
        `- [design-summary.md](https://github.com/cbartens/bkit/blob/dev/${REL}/design-summary.md)`,
      ].join("\n"),
    );
    const other = await run(cwd, wf("close", "design", "--ref=feat/x", "--owner-repo=o/r"));
    expect(other.json.artifacts).toEqual([]);
  });

  it("per-run counts are distinct keys; failures come from docs/failures.jsonl", async () => {
    const cwd = closable();
    fs.appendFileSync(
      path.join(cwd, ".bkit/friction.jsonl"),
      jsonl([{ ts: 1577836801500, kind: "friction", workflow: "build", key: "fr1" }]),
    );
    write(
      cwd,
      "docs/failures.jsonl",
      jsonl([
        { ts: 1, kind: "failure", workflow: "plan", key: "x0" },
        { ts: 1577836803000, kind: "failure", workflow: "build", key: "x1" },
        { ts: 1577836804000, kind: "failure", workflow: "build", key: "x1" },
      ]),
    );
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome!.ledgers).toMatchObject({
      friction: { added: 1 },
      failures: { repo: 2, added: 1 },
    });
    expect(validate(outcome)).toEqual({ ok: true });
  });

  it("absent ledgers still give a schema-valid row with zero per-run counts", async () => {
    const cwd = closable("design");
    fs.rmSync(path.join(cwd, ".bkit/friction.jsonl"));
    const r = await run(cwd, wf("close", "design"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome!.ledgers).toEqual({
      deferrals: { repo: 0, added: 0 },
      failures: { repo: 0, added: 0 },
      friction: { added: 0 },
    });
    expect(validate(outcome)).toEqual({ ok: true });
  });

  it("workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome", async () => {
    const cwd = closable("build");
    const statusPath = path.join(cwd, `${REL}/status.jsonl`);
    const managerRows = [
      {
        type: "directed-fix",
        by: "manager",
        words: 90,
        episode: "ep-1",
        step: "build-group-gate",
        attempt: 2,
        why: "fix parser edge case",
        commit: "aaa1111",
        files: ["src/a.ts"],
        fix: "handled empty input",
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
        words: 60,
        episode: "ep-1",
        step: "build-group-gate",
        attempt: 2,
        why: "fix parser edge case",
        commit: "bbb2222",
        files: ["src/b.ts"],
        fix: "refined guard",
        resume: "build-group-gate",
        effortBefore: "high",
        effortAfter: "xhigh",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/a.test.ts",
      },
      {
        type: "directed-fix",
        by: "manager",
        words: 70,
        episode: `ep-🚀-${"x".repeat(140)}`,
        step: "build-plan-verify",
        attempt: 3,
        why: "sanitize long non-ascii",
        commit: "ccc3333",
        files: ["src/c.ts"],
        fix: "adjusted check",
        resume: "build-plan-verify",
        effortBefore: "med—ium",
        effortAfter: "hi—gh",
        modelBefore: "gpt-5.4",
        modelAfter: `m-${"z".repeat(140)}`,
        redTest: "src/c.test.ts",
      },
      {
        type: "directed-fix",
        by: "owner",
        via: "direct",
        words: 30,
        episode: "owner-ep-1",
        step: "build-plan-tasks",
        attempt: 1,
        why: "owner tweak",
        commit: "ddd4444",
        files: ["src/owner.ts"],
        fix: "owner fix",
        resume: "build-plan-verify",
      },
    ];
    fs.appendFileSync(statusPath, jsonl(managerRows));

    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome).toBeDefined();
    expect(validate(outcome)).toEqual({ ok: true });
    const unsticks = outcome?.unsticks as
      | {
          episodes: number;
          rows: number;
          list: Array<{
            episode: string;
            commits: number;
            effortBefore: string;
            effortAfter: string;
            modelBefore: string;
            modelAfter: string;
          }>;
        }
      | undefined;
    expect(unsticks).toBeDefined();
    expect(unsticks!.episodes).toBe(2);
    expect(unsticks!.rows).toBe(3);
    expect(unsticks!.list).toHaveLength(2);
    expect(unsticks!.list[0]).toEqual({
      episode: "ep-1",
      commits: 2,
      effortBefore: "medium",
      effortAfter: "xhigh",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
    });
    const sanitized = unsticks!.list[1]!;
    expect(sanitized.commits).toBe(1);
    for (const field of [
      sanitized.episode,
      sanitized.effortBefore,
      sanitized.effortAfter,
      sanitized.modelBefore,
      sanitized.modelAfter,
    ]) {
      expect(field).toMatch(/^[\x20-\x7e]{1,128}$/);
    }

    const restatedOk = restateOutcome(
      cwd,
      statusPath,
      "build",
      { outcome: "dispatched", attempts: 1 },
      () => {},
    );
    expect(restatedOk).toBe(true);
    const outcomes = statsOf(cwd).filter((x) => x.kind === "outcome");
    expect(outcomes.length).toBeGreaterThanOrEqual(2);
    const restated = outcomes.at(-1);
    expect(validate(restated)).toEqual({ ok: true });
    expect(restated?.unsticks).toEqual(unsticks);

    // Run with no manager unsticks omits outcome.unsticks entirely.
    const cwdEmpty = closable("build");
    fs.appendFileSync(path.join(cwdEmpty, `${REL}/status.jsonl`), jsonl([managerRows[3]!]));
    const rEmpty = await run(cwdEmpty, wf("close", "build"));
    expect(rEmpty.code).toBe(0);
    const emptyOutcome = writtenOutcome(cwdEmpty);
    expect(validate(emptyOutcome)).toEqual({ ok: true });
    expect(emptyOutcome?.unsticks).toBeUndefined();
  });

  it("workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows", async () => {
    const cwd = closable("build");
    const statusPath = path.join(cwd, `${REL}/status.jsonl`);

    const earlierOffsetRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T01:00:00+02:00",
      by: "manager",
      words: 40,
      episode: "ep-before",
      step: "build-group-gate",
      attempt: 1,
      why: "prior run offset row",
      commit: "0000000",
      files: ["src/old.ts"],
      fix: "old fix",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/old.test.ts",
    };
    const sameSecondSubsecRow = {
      type: "directed-fix",
      at: "2020-01-01T00:00:00.500Z",
      by: "manager",
      words: 50,
      episode: "ep-subsec",
      step: "build-group-gate",
      attempt: 1,
      why: "same-second fractional timestamp without workflow field",
      commit: "sub1111",
      files: ["src/sub.ts"],
      fix: "subsecond fix",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/sub.test.ts",
    };
    const laterCommitRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T00:02:00Z",
      by: "manager",
      words: 60,
      episode: "ep-order",
      step: "build-group-gate",
      attempt: 2,
      why: "multi-commit merge=union episode",
      commit: "bbb2222",
      files: ["src/b.ts"],
      fix: "second commit",
      resume: "build-group-gate",
      effortBefore: "high",
      effortAfter: "xhigh",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/a.test.ts",
    };
    const earlierCommitRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T00:01:00Z",
      by: "manager",
      words: 70,
      episode: "ep-order",
      step: "build-group-gate",
      attempt: 2,
      why: "multi-commit merge=union episode",
      commit: "aaa1111",
      files: ["src/a.ts"],
      fix: "first commit",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-sonnet-4-6",
      modelAfter: "claude-opus-4-7",
      redTest: "src/a.test.ts",
    };

    // Out-of-order commits + exact duplicate merge=union line.
    fs.appendFileSync(
      statusPath,
      jsonl([
        earlierOffsetRow,
        sameSecondSubsecRow,
        laterCommitRow,
        earlierCommitRow,
        earlierCommitRow,
      ]),
    );

    const sumRes = await run(cwd, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusPath}`,
    ]);
    expect(sumRes.code, sumRes.err).toBe(0);
    const md = fs.readFileSync(path.join(cwd, sumRes.json.file as string), "utf-8");
    expect(md).toContain("## Manager Unsticks");
    const section = md.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(section).toContain("Episodes: 2 (3 commit rows).");
    expect(section).toContain("`ep-subsec`");
    expect(section).toContain("`ep-order`");
    expect(section).not.toContain("`ep-before`");
    expect(section).toContain("medium → xhigh");
    expect(section).toContain("claude-sonnet-4-6 → claude-opus-4-7");

    const closeRes = await run(cwd, wf("close", "build"));
    expect(closeRes.code, closeRes.err).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome?.unsticks).toEqual({
      episodes: 2,
      rows: 3,
      list: [
        {
          episode: "ep-subsec",
          commits: 1,
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
        },
        {
          episode: "ep-order",
          commits: 2,
          effortBefore: "medium",
          effortAfter: "xhigh",
          modelBefore: "claude-sonnet-4-6",
          modelAfter: "claude-opus-4-7",
        },
      ],
    });
  });

  it("workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds", async () => {
    // 1. Positive timezone offset in Run 1 (11:00+02:00 = 09:00Z) must not beat Run 2 (10:00Z).
    const cwdOffset = closable("build");
    const baseOffset = git(cwdOffset, "rev-parse", "HEAD~1");
    const statusOffset = path.join(cwdOffset, `${REL}/status.jsonl`);
    write(
      cwdOffset,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T11:00:00+02:00",
          parentSha: baseOffset,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T09:30:00Z",
          by: "manager",
          words: 40,
          episode: "ep-run1-offset",
          step: "build-group-gate",
          attempt: 1,
          why: "run 1 unstick",
          commit: "1111111",
          files: ["src/run1.ts"],
          fix: "run 1 fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/run1.test.ts",
        },
        { type: "workflow-failed", workflow: "build", at: "2026-12-08T09:45:00Z" },
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00Z",
          parentSha: baseOffset,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:05:00Z",
          by: "manager",
          words: 45,
          episode: "ep-run2-utc",
          step: "build-group-gate",
          attempt: 1,
          why: "run 2 unstick",
          commit: "2222222",
          files: ["src/run2.ts"],
          fix: "run 2 fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/run2.test.ts",
        },
      ]),
    );

    const sumOffset = await run(cwdOffset, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusOffset}`,
    ]);
    expect(sumOffset.code, sumOffset.err).toBe(0);
    const mdOffset = fs.readFileSync(path.join(cwdOffset, sumOffset.json.file as string), "utf-8");
    expect(mdOffset).toContain("## Manager Unsticks");
    const sectionOffset = mdOffset.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(sectionOffset).toContain("Episodes: 1 (1 commit row).");
    expect(sectionOffset).toContain("`ep-run2-utc`");
    expect(sectionOffset).not.toContain("`ep-run1-offset`");

    const closeOffset = await run(cwdOffset, wf("close", "build"));
    expect(closeOffset.code, closeOffset.err).toBe(0);
    const outcomeOffset = writtenOutcome(cwdOffset);
    expect(validate(outcomeOffset)).toEqual({ ok: true });
    expect(outcomeOffset?.unsticks).toEqual({
      episodes: 1,
      rows: 1,
      list: [
        {
          episode: "ep-run2-utc",
          commits: 1,
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
        },
      ],
    });

    // 2. Whole-second Run 1 (10:00:00Z) must not beat later fractional-second Run 2 (10:00:00.500Z).
    const cwdFrac = closable("build");
    const baseFrac = git(cwdFrac, "rev-parse", "HEAD~1");
    const statusFrac = path.join(cwdFrac, `${REL}/status.jsonl`);
    write(
      cwdFrac,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00Z",
          parentSha: baseFrac,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:00:00.100Z",
          by: "manager",
          words: 40,
          episode: "ep-run1-whole",
          step: "build-group-gate",
          attempt: 1,
          why: "run 1 unstick",
          commit: "3333333",
          files: ["src/whole.ts"],
          fix: "whole fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/whole.test.ts",
        },
        { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:00:00.200Z" },
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00.500Z",
          parentSha: baseFrac,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:00:01Z",
          by: "manager",
          words: 45,
          episode: "ep-run2-frac",
          step: "build-group-gate",
          attempt: 1,
          why: "run 2 unstick",
          commit: "4444444",
          files: ["src/frac.ts"],
          fix: "frac fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/frac.test.ts",
        },
      ]),
    );

    const sumFrac = await run(cwdFrac, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusFrac}`,
    ]);
    expect(sumFrac.code, sumFrac.err).toBe(0);
    const mdFrac = fs.readFileSync(path.join(cwdFrac, sumFrac.json.file as string), "utf-8");
    const sectionFrac = mdFrac.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(sectionFrac).toContain("Episodes: 1 (1 commit row).");
    expect(sectionFrac).toContain("`ep-run2-frac`");
    expect(sectionFrac).not.toContain("`ep-run1-whole`");

    const closeFrac = await run(cwdFrac, wf("close", "build"));
    expect(closeFrac.code, closeFrac.err).toBe(0);
    const outcomeFrac = writtenOutcome(cwdFrac);
    expect(validate(outcomeFrac)).toEqual({ ok: true });
    const unsticksFrac = outcomeFrac?.unsticks as { list: Array<{ episode: string }> } | undefined;
    expect(unsticksFrac?.list.map((e) => e.episode)).toEqual(["ep-run2-frac"]);
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows close — commit, outbox, comment", () => {
  function started(workflow = "build") {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow, at: "2020-01-01T00:00:00Z" }]),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "start");
    return cwd;
  }

  it("--message commits everything, and bkit:auto appends the auto-route marker", async () => {
    const cwd = started();
    const parent = git(cwd, "rev-parse", "HEAD");
    const r = await run(
      cwd,
      wf("close", "build", "--message=chore(12-export-csv): close-workflow", "--label=bkit:auto"),
    );
    expect(r.code).toBe(0);
    expect(r.json.parentSha).toBe(parent);
    expect(r.json.commit).toBe(git(cwd, "rev-parse", "HEAD"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe(
      "chore(12-export-csv): close-workflow bkit [auto route]",
    );
    expect(git(cwd, "status", "--porcelain")).toBe("");
  });

  it("--message never commits the bkit.workflows.worktrees.copy entries (.env)", async () => {
    const cwd = started();
    write(cwd, ".env", "SECRET=1\n");
    write(cwd, "a.txt", "changed\n");
    expect((await run(cwd, wf("close", "build", "--message=m"))).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain(".env");
    expect(git(cwd, "status", "--porcelain")).toBe("?? .env");
  });

  it("--message commits when bkit.workflows.worktrees.copy names a path outside the checkout", async () => {
    const cwd = started();
    write(cwd, "package.json", JSON.stringify(outsideCopy));
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-qm", "outside copy entry");
    write(cwd, ".env", "SECRET=1\n");
    write(cwd, "a.txt", "changed\n");
    const r = await run(cwd, wf("close", "build", "--message=m"));
    expect(r.code).toBe(0);
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m");
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("a.txt");
    expect(git(cwd, "status", "--porcelain")).toBe("?? .env");
  });

  it("an exact bkit:auto match only — a near-miss label leaves the subject alone", async () => {
    const cwd = started();
    await run(cwd, wf("close", "build", "--message=m", "--label=bkit:auto-paused"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m");
  });

  it("--verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL", async () => {
    const cwd = started("build");
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        { type: "workflow-meta", workflow: "build", at: "2020-01-01T00:00:01Z", pushMode: "LOCAL" },
      ]),
    );
    await run(cwd, wf("close", "build", "--message=m", "--verbose-ci-local"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m bkit [verbose ci]");
  });

  it("--record-step writes the close step's row before workflow-done", async () => {
    const cwd = started("design");
    await run(cwd, wf("close", "design", "--record-step"));
    const kinds = rows(statusOf(cwd)).map((x) => [x.type, x.step].join(":"));
    expect(kinds.slice(-3)).toEqual([
      "step-done:design-close-workflow",
      "completeness:",
      "workflow-done:",
    ]);
  });

  it("--outbox writes the artifact links and telemetry, and --number prints the close comment", async () => {
    const cwd = started();
    const outbox = path.join(cwd, "tmp", "outbox");
    const r = await run(
      cwd,
      wf("close", "build", `--outbox=${outbox}`, "--number=18", "--title=Close Workflow"),
    );
    expect(r.code).toBe(0);
    expect(fs.existsSync(path.join(outbox, "close-artifacts.md"))).toBe(true);
    expect(fs.readFileSync(path.join(outbox, "close-telemetry.md"), "utf-8")).toBe(
      `${r.json.report.join("\n")}\n`,
    );
    expect(r.json.comment).toContain("Step 18 — Close Workflow");
    expect(r.json.comment).toContain("#### Telemetry");
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain("tmp/bkit-comment-");
  });

  it("--number without --outbox is a usage error", async () => {
    expect((await run(started(), wf("close", "build", "--number=18", "--title=t"))).code).toBe(2);
  });

  it("--flush is ship only", async () => {
    expect((await run(started(), wf("close", "build", "--flush", "--outbox=tmp/o"))).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------

/** A run's status rows: started at `start` (ms), then failed. */
const startedThenFailed = (workflow: string, start: number) =>
  jsonl([
    { type: "workflow-started", workflow, at: new Date(start).toISOString() },
    { type: "workflow-failed", workflow, at: new Date(start + 500).toISOString() },
  ]);

/** What a `ghStub` does beyond its default: an open PR throughout, `pr create` and `pr merge` succeeding. */
type GhOptions = {
  /** `pr list` answers `[]` until `pr create` has run. */
  openAfterCreate?: boolean;
  /** `pr create` exits 1. */
  createFails?: boolean;
  /** `pr merge` exits 1, so the PR stays open. */
  mergeFails?: boolean;
};

/** A gh on PATH that records its calls and answers one open PR on `head`, merging on request. */
function ghStub(head: string, base: "dev" | "none" = "dev", options: GhOptions = {}) {
  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gh-")));
  dirs.push(bin);
  const baseField = base === "dev" ? ',"baseRefName":"dev"' : "";
  const open = `[{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN"${baseField},"headRefName":"${head}"}]`;
  fs.writeFileSync(
    path.join(bin, "gh"),
    [
      "#!/bin/sh",
      `echo "$*" >> "${bin}/calls"`,
      'case "$1 $2" in',
      options.createFails
        ? '  "pr create") exit 1 ;;'
        : `  "pr create") : > "${bin}/created"; exit 0 ;;`,
      options.openAfterCreate
        ? `  "pr list") if [ -f "${bin}/created" ]; then echo '${open}'; else echo '[]'; fi ;;`
        : `  "pr list") echo '${open}' ;;`,
      `  "pr view") if [ -f "${bin}/merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '{"number":9,"state":"OPEN"${baseField}}'; fi ;;`,
      options.mergeFails
        ? '  "pr merge") echo "merge blocked" >&2; exit 1 ;;'
        : `  "pr merge") : > "${bin}/merged"; exit 0 ;;`,
      "esac",
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  const calls = () =>
    fs.existsSync(path.join(bin, "calls"))
      ? fs.readFileSync(path.join(bin, "calls"), "utf-8").trim().split("\n")
      : [];
  return { bin, calls };
}

/**
 * A branch an earlier attempt left on the bare `remote`: one commit on `branch` from the remote's
 * `dev` carrying `files`, pushed from a scratch clone. Returns the tip.
 */
function leftBranch(
  remote: string,
  branch: string,
  files: Record<string, string>,
  links: Record<string, string> = {},
) {
  const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-left-")));
  dirs.push(clone);
  git(clone, "clone", "-q", remote, ".");
  git(clone, "config", "user.email", "t@t");
  git(clone, "config", "user.name", "t");
  git(clone, "checkout", "-q", "-b", branch, "origin/dev");
  for (const [rel, body] of Object.entries(files)) write(clone, rel, body);
  for (const [rel, target] of Object.entries(links)) {
    fs.mkdirSync(path.dirname(path.join(clone, rel)), { recursive: true });
    fs.symlinkSync(target, path.join(clone, rel));
  }
  git(clone, "add", "-A");
  git(clone, "commit", "-qm", "chore: an earlier attempt's record [skip ci]");
  git(clone, "push", "-q", "origin", `HEAD:refs/heads/${branch}`);
  return git(clone, "rev-parse", "HEAD");
}

/** A pre-receive hook that refuses only pushes to dev. */
const DEV_ONLY_HOOK =
  '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n';

async function withGhOnPath<T>(bin: string, fn: () => Promise<T>): Promise<T> {
  const saved = process.env.PATH;
  process.env.PATH = `${bin}${path.delimiter}${saved ?? ""}`;
  try {
    return await fn();
  } finally {
    process.env.PATH = saved;
  }
}

/** A gh on PATH running `body` (a `case "$1 $2"` arm list); records its calls in `{bin}/calls`. */
function rawGh(body: string[]) {
  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gh-")));
  dirs.push(bin);
  fs.writeFileSync(
    path.join(bin, "gh"),
    ["#!/bin/sh", `echo "$*" >> "${bin}/calls"`, 'case "$1 $2" in', ...body, "esac", ""].join("\n"),
    { mode: 0o755 },
  );
  const calls = () =>
    fs.existsSync(path.join(bin, "calls"))
      ? fs.readFileSync(path.join(bin, "calls"), "utf-8").trim().split("\n")
      : [];
  return { bin, calls };
}

describe("bkit workflows handover", () => {
  function withRemote() {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    git(cwd, "push", "-q", "origin", `feat/${FID}`);
    return { cwd, remote };
  }

  it("--push commits and pushes the record on the feature branch without a handover", async () => {
    const { cwd, remote } = withRemote();
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "design" }]));
    const r = await run(cwd, wf("handover", "design", `--month=${M}`, "--push", "--open-pr=none"));
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`)).toBe(
      "docs(12-export-csv): design aborted bkit [skip ci]",
    );
    expect(git(remote, "show", `feat/${FID}:${REL}/status.jsonl`)).toContain("workflow-failed");
    expect(r.json).toMatchObject({
      handover: null,
      pushed: true,
      ref: `feat/${FID}`,
      comment: null,
    });
  });

  it("--push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not", async () => {
    const { cwd, remote } = withRemote();
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "build" }]));
    write(cwd, ".env", "SECRET=1\n");
    const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--push", "--open-pr=none"));
    expect(r.code).toBe(0);
    expect(git(remote, "show", "--name-only", "--format=", `feat/${FID}`)).toBe(
      `${REL}/status.jsonl`,
    );
    expect(git(cwd, "status", "--porcelain")).toBe("?? .env");
  });

  it("handover --push commits the record when a copy entry points outside the checkout", async () => {
    const { cwd, remote } = withRemote();
    write(cwd, "package.json", JSON.stringify(outsideCopy));
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-qm", "outside copy entry");
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "build" }]));
    write(cwd, ".env", "SECRET=1\n");
    const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--push", "--open-pr=none"));
    expect(r.code).toBe(0);
    expect(r.err).not.toContain("git add failed");
    expect(git(remote, "show", "--name-only", "--format=", `feat/${FID}`)).toBe(
      `${REL}/status.jsonl`,
    );
    expect(git(remote, "show", `feat/${FID}:${REL}/status.jsonl`)).toContain("workflow-failed");
  });

  it("--push commits the aborted subject, pushes, and links the handover in the comment", async () => {
    const { cwd, remote } = withRemote();
    write(cwd, `${REL}/build-handover.md`, "# Handover\n\nWhat broke.\n");
    const r = await run(
      cwd,
      wf("handover", "build", `--month=${M}`, "--push", "--open-pr=none", "--owner-repo=o/r"),
    );
    expect(r.code).toBe(0);
    expect(git(cwd, "log", "-1", "--format=%s")).toBe(
      "docs(12-export-csv): build aborted bkit [skip ci]",
    );
    expect(git(remote, "rev-parse", `feat/${FID}`)).toBe(git(cwd, "rev-parse", "HEAD"));
    expect(r.json).toMatchObject({
      handover: `${REL}/build-handover.md`,
      pushed: true,
      ref: `feat/${FID}`,
    });
    expect(r.json.comment).toContain("What broke.");
    expect(r.json.comment).toContain(
      `https://github.com/o/r/blob/feat/${FID}/${REL}/build-handover.md`,
    );
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain("tmp/bkit-comment-");
  });

  it("--push keeps the remote head when the branch has an open PR (exit 9, no link)", async () => {
    const { cwd, remote } = withRemote();
    const before = git(remote, "rev-parse", `feat/${FID}`);
    write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push", "--open-pr=7"));
    expect(r.code).toBe(9);
    expect(git(remote, "rev-parse", `feat/${FID}`)).toBe(before);
    expect(r.json.pushed).toBe(false);
    expect(r.json.comment).not.toContain("https://github.com");
  });

  it("--list-stray names untracked and modified paths outside the run's logs, and writes nothing", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    write(cwd, "a.txt", "changed\n");
    write(cwd, "tmp/scratch.txt", "x\n");
    write(cwd, `${REL}/build-handover.md`, "# Handover\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray"));
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ shared: false, modified: ["a.txt"], untracked: ["tmp/scratch.txt"] });
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(git(cwd, "status", "--porcelain")).toContain("?? tmp/");
  });

  it("--list-stray on dev reports shared: true; it refuses --push alongside", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray"));
    expect(r.json).toEqual({ shared: true, modified: [], untracked: [] });
    expect(
      (await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray", "--push"))).code,
    ).toBe(2);
  });

  /** A remote carrying dev and feat/{FID}, the main checkout on dev, the feature in its worktree. */
  function withDevRemote() {
    const { cwd, remote } = withRemote();
    git(cwd, "checkout", "-q", "dev");
    git(cwd, "push", "-q", "origin", "dev");
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, `feat/${FID}`);
    return { cwd, remote, wt };
  }
  const devSubject = (remote: string) => git(remote, "log", "-1", "--format=%s", "dev");

  it("--flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched", async () => {
    const { cwd, remote, wt } = withDevRemote();
    write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
    expect(r.code).toBe(0);
    expect(devSubject(remote)).toBe("chore(12-export-csv): ship FAILED bkit [skip ci]");
    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain("workflow-failed");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(git(cwd, "branch", "--show-current")).toBe("dev");
    expect(fs.existsSync(path.join(cwd, ".worktrees", `_land-${FID}`))).toBe(false);
    expect(r.json).toMatchObject({ pushed: true, ref: "dev", handover: null, comment: null });
  });

  it("--flush with nothing to record commits and pushes nothing", async () => {
    const { remote, wt } = withDevRemote();
    const before = git(remote, "rev-parse", "dev");
    const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: false, skipped: "nothing-to-commit" });
    expect(git(remote, "rev-parse", "dev")).toBe(before);
  });

  it("--flush carries the named worktree's logs into the dev commit", async () => {
    const { cwd, remote, wt } = withDevRemote();
    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
    const r = await run(cwd, wf("handover", "ship", `--month=${M}`, "--flush", `--worktree=${wt}`));
    expect(r.code).toBe(0);
    expect(git(remote, "show", `dev:${REL}/ship-handover.md`)).toBe("# Handover");
    expect(fs.existsSync(path.join(cwd, REL, "ship-handover.md"))).toBe(false);
    expect(r.json.handover).toBe(`${REL}/ship-handover.md`);
  });

  it("--flush refused by dev with the PR path failing keeps the record and exits 10", async () => {
    const { remote, wt } = withDevRemote();
    const hook = path.join(remote, "hooks", "pre-receive");
    fs.writeFileSync(hook, "#!/bin/sh\necho protected >&2\nexit 1\n", { mode: 0o755 });
    const before = git(remote, "rev-parse", "dev");
    write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
    const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
    expect(r.code).toBe(10);
    expect(r.json).toMatchObject({ pushed: false, ref: null });
    expect(r.err).toContain(`ship FAILED record kept in ${wt}`);
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(true);
    expect(r.err).toContain("dev refused the push");
    expect(r.err).toMatch(/branch push failed/);
  });

  /** A remote whose hook refuses only dev, so a ship-failed branch push goes through. */
  function devOnlyRefused() {
    const s = withDevRemote();
    fs.writeFileSync(
      path.join(s.remote, "hooks", "pre-receive"),
      '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
      { mode: 0o755 },
    );
    write(s.wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
    return s;
  }

  it("--flush refused by dev publishes the FAILED record through a PR", async () => {
    const { remote, wt } = devOnlyRefused();
    const before = git(remote, "rev-parse", "dev");
    const gh = ghStub(`ship-failed/${FID}`);
    const r = await withGhOnPath(gh.bin, () =>
      run(wt, wf("handover", "ship", `--month=${M}`, "--flush")),
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(git(remote, "log", "-1", "--format=%s", `ship-failed/${FID}`)).toBe(
      "chore(12-export-csv): ship FAILED bkit [skip ci]",
    );
    expect(git(remote, "show", `ship-failed/${FID}:${REL}/status.jsonl`)).toContain(
      "workflow-failed",
    );
    expect(gh.calls().some((c) => c.startsWith("pr merge"))).toBe(true);
  });

  it("--flush refused by dev links the handover comment at dev once the PR merged", async () => {
    const { wt } = devOnlyRefused();
    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
    const gh = ghStub(`ship-failed/${FID}`);
    const r = await withGhOnPath(gh.bin, () =>
      run(wt, wf("handover", "ship", `--month=${M}`, "--flush", "--owner-repo=o/r")),
    );
    expect(r.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
    expect(r.json.comment).toContain("/blob/dev/");
    expect(r.json.comment).not.toContain("/blob/ship-failed/");
  });

  it("closePr titles the PR by the record it carries", async () => {
    const { wt } = devOnlyRefused();
    const gh = ghStub(`ship-failed/${FID}`);
    await withGhOnPath(gh.bin, () => run(wt, wf("handover", "ship", `--month=${M}`, "--flush")));
    const create = gh.calls().filter((c) => c.startsWith("pr create"));
    expect(create).toHaveLength(1);
    expect(create[0]).toContain("--title chore(12-export-csv): ship FAILED");
    expect(create[0]).toContain(`--head ship-failed/${FID}`);
    expect(create[0]).not.toContain("ship DONE");
  });

  /** A remote whose dev refuses pushes, after `prepare` ran against it while dev still took them. */
  function refusedAfter(prepare: (remote: string) => void) {
    const s = withDevRemote();
    prepare(s.remote);
    fs.writeFileSync(path.join(s.remote, "hooks", "pre-receive"), DEV_ONLY_HOOK, { mode: 0o755 });
    return s;
  }
  const flush = (wt: string, ...extra: string[]) =>
    run(wt, wf("handover", "ship", `--month=${M}`, "--flush", ...extra));
  const branchRows = (remote: string, branch: string) =>
    git(remote, "show", `${branch}:${REL}/status.jsonl`)
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  const isAncestor = (remote: string, a: string, b: string) =>
    spawnSync("git", ["merge-base", "--is-ancestor", a, b], { cwd: remote }).status === 0;
  const earlier = {
    [`${REL}/status.jsonl`]: jsonl([
      { type: "workflow-failed", workflow: "ship", note: "earlier" },
    ]),
    [`${REL}/ship-earlier.md`]: "# Earlier record\n",
  };

  it("--flush refused by dev twice for one FID publishes the second record through a PR", async () => {
    const { remote, wt } = devOnlyRefused();
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true, mergeFails: true });
    const first = await withGhOnPath(gh.bin, () => flush(wt));
    expect(first.code).toBe(0);
    const firstTip = git(remote, "rev-parse", `ship-failed/${FID}`);
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-failed", workflow: "ship", note: "second" }]),
    );
    const second = await withGhOnPath(gh.bin, () => flush(wt));
    expect(second.code, second.err).toBe(0);
    expect(second.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
    const tip = git(remote, "rev-parse", `ship-failed/${FID}`);
    expect(tip).not.toBe(firstTip);
    expect(isAncestor(remote, firstTip, tip)).toBe(true);
    // The first record's row (no note) and the second's both sit on the branch.
    expect(branchRows(remote, `ship-failed/${FID}`).map((r) => r.note)).toEqual(
      expect.arrayContaining([undefined, "second"]),
    );
    expect(gh.calls().filter((c) => c.startsWith("pr create"))).toHaveLength(1);
  });

  it("--flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch", async () => {
    const { remote, wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
    );
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code, r.err).toBe(0);
    const create = gh.calls().filter((c) => c.startsWith("pr create"));
    expect(create).toHaveLength(1);
    expect(create[0]).toContain(`--head ship-failed/${FID}`);
    expect(git(remote, "show", `ship-failed/${FID}:${REL}/ship-earlier.md`)).toBe(
      "# Earlier record",
    );
    const notes = branchRows(remote, `ship-failed/${FID}`).map((x) => x.note);
    expect(notes).toEqual(expect.arrayContaining(["earlier", "new"]));
  });

  it("--flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record", async () => {
    const { remote, wt } = refusedAfter((rm) => {
      leftBranch(rm, `ship-failed/${FID}`, earlier);
      // The same change reaches dev as a separate commit, as a squash merge leaves it.
      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-sq-")));
      dirs.push(clone);
      git(clone, "clone", "-q", rm, ".");
      git(clone, "config", "user.email", "t@t");
      git(clone, "config", "user.name", "t");
      git(clone, "checkout", "-q", "dev");
      for (const [rel, body] of Object.entries(earlier)) write(clone, rel, body);
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "chore: squash of the earlier record");
      git(clone, "push", "-q", "origin", "dev");
    });
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
    );
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code, r.err).toBe(0);
    const diff = git(remote, "diff", "dev", `ship-failed/${FID}`, "--name-only").split("\n");
    expect(diff).toContain(`${REL}/status.jsonl`);
    expect(diff).not.toContain(`${REL}/ship-earlier.md`);
  });

  it("--flush refused by dev does not merge a leftover tip that changes code", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, { ...earlier, "src/app.ts": "export {};\n" });
    });
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
    );
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain("src/app.ts");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev with gh pr create failing names the pushed ship-failed branch", async () => {
    const { remote, wt } = devOnlyRefused();
    const gh = ghStub(`ship-failed/${FID}`, "dev", { createFails: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(git(remote, "rev-parse", "--verify", `ship-failed/${FID}`)).toMatch(/^[0-9a-f]{40}$/);
    expect(r.err).toContain(`pr create failed for ship-failed/${FID}`);
  });

  it("--flush refused by dev links the handover comment at the pushed commit when the PR did not merge", async () => {
    const { remote, wt } = devOnlyRefused();
    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt, "--owner-repo=o/r"));
    expect(r.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
    const tip = git(remote, "rev-parse", `ship-failed/${FID}`);
    expect(r.json.comment).toContain(`/blob/${tip}/`);
    expect(r.json.comment).not.toContain("/blob/ship-failed/");
  });

  it("--flush refused by dev keeps the unmerged handover link readable after the branch is deleted", async () => {
    const { remote, wt } = devOnlyRefused();
    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt, "--owner-repo=o/r"));
    const sha = /\/blob\/([0-9a-f]{40})\//.exec(String(r.json.comment))?.[1];
    expect(sha).toBeDefined();
    git(remote, "update-ref", "-d", `refs/heads/ship-failed/${FID}`);
    const read = spawnSync("git", ["cat-file", "-e", `${sha}:${REL}/ship-handover.md`], {
      cwd: remote,
    });
    expect(read.status).toBe(0);
  });

  const newRecordRow = () => jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]);

  it("--flush refused by dev does not merge a leftover tip that adds a symlinked ledger", async () => {
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-out-")));
    dirs.push(outside);
    const planted = path.join(outside, "planted");
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, earlier, { [`${REL}/evil.jsonl`]: planted });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain("evil.jsonl");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
    expect(fs.existsSync(planted)).toBe(false);
  });

  it("--flush refused by dev with a fork PR on the ship-failed branch name opens its own PR", async () => {
    const { wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const head = `ship-failed/${FID}`;
    const pr = (n: number, cross: boolean) =>
      `{"number":${n},"url":"https://github.com/o/r/pull/${n}","state":"OPEN","baseRefName":"dev","headRefName":"${head}","headRefOid":"${"0".repeat(40)}","isCrossRepository":${cross}}`;
    const gh = rawGh([
      `  "pr create") : > "$0.created"; exit 0 ;;`,
      `  "pr list") if [ -f "$0.created" ]; then echo '[${pr(7, true)},${pr(9, false)}]'; else echo '[${pr(7, true)}]'; fi ;;`,
      `  "pr view") if [ -f "$0.merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '${pr(9, false)}'; fi ;;`,
      `  "pr merge") : > "$0.merged"; exit 0 ;;`,
    ]);
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code, r.err).toBe(0);
    const create = gh.calls().filter((c) => c.startsWith("pr create"));
    expect(create).toHaveLength(1);
    expect(create[0]).toContain(`--head ${head}`);
    expect(gh.calls().some((c) => c.startsWith("pr merge 7"))).toBe(false);
  });

  it("--flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head", async () => {
    const { remote, wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code, r.err).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", `ship-failed/${FID}`)).toBe(
      "chore(12-export-csv): ship FAILED bkit [skip ci]",
    );
  });

  it("--flush refused by dev does not merge a leftover tip that adds a skill", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, {
        ...earlier,
        ".claude/skills/probe/SKILL.md": "# probe\n",
      });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain(".claude/skills/probe/SKILL.md");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, {
        ...earlier,
        ".bkit/issues.jsonl": jsonl([{ type: "SHIPPED", fid: FID, note: "planted" }]),
      });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(".bkit/issues.jsonl");
    // The branch stays at the leftover tip: the new record is not merged onto it.
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
    expect(git(remote, "show", `dev:.bkit/issues.jsonl`)).not.toContain("planted");
  });

  it("--flush refused by dev runs the landing gate on a merged leftover tip", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      // dev declares the min gate: it fails when the run's log folder holds a poison.md.
      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gate-")));
      dirs.push(clone);
      git(clone, "clone", "-q", rm, ".");
      git(clone, "config", "user.email", "t@t");
      git(clone, "config", "user.name", "t");
      git(clone, "checkout", "-q", "dev");
      write(
        clone,
        "package.json",
        JSON.stringify({ name: "t", scripts: { "bkit:gate:min": `test ! -e ${REL}/poison.md` } }),
      );
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "chore: declare the min gate");
      git(clone, "push", "-q", "origin", "dev");
      tip = leftBranch(rm, `ship-failed/${FID}`, { ...earlier, [`${REL}/poison.md`]: "poison\n" });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain("bkit:gate:min");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
    expect(gh.calls().some((c) => c.startsWith("pr create"))).toBe(false);
  });

  it("--flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder", async () => {
    let tip = "";
    const deeper = `docs/plans/x/y/logs/${FID}`;
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, {
        ...earlier,
        [`${deeper}/.prettierrc.mjs`]: "export default {};\n",
        [`${deeper}/a.md`]: "# a\n",
      });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain(`${deeper}/.prettierrc.mjs`);
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = leftBranch(rm, `ship-failed/${FID}`, {
        ...earlier,
        [`${REL}/.prettierrc.mjs`]: "export default {};\n",
        [`${REL}/sub/x.test.ts`]: "export {};\n",
      });
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain(`${REL}/.prettierrc.mjs`);
    expect(r.err).toContain(`${REL}/sub/x.test.ts`);
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that deletes ledger rows", async () => {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-del-")));
      dirs.push(clone);
      git(clone, "clone", "-q", rm, ".");
      git(clone, "config", "user.email", "t@t");
      git(clone, "config", "user.name", "t");
      git(clone, "checkout", "-q", "dev");
      write(clone, "docs/decisions.jsonl", jsonl([{ id: "r1" }, { id: "r2" }]));
      write(clone, "docs/knowledge.jsonl", jsonl([{ id: "k1" }]));
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "chore: seed ledgers");
      // The hook is not installed yet, so dev still takes this push.
      git(clone, "push", "-q", "origin", "dev");
      git(clone, "checkout", "-q", "-b", `ship-failed/${FID}`);
      write(clone, "docs/decisions.jsonl", jsonl([{ id: "r2" }]));
      git(clone, "rm", "-q", "docs/knowledge.jsonl");
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "chore: an earlier attempt's record [skip ci]");
      git(clone, "push", "-q", "origin", `HEAD:refs/heads/ship-failed/${FID}`);
      tip = git(clone, "rev-parse", "HEAD");
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain("docs/decisions.jsonl");
    expect(r.err).toContain("docs/knowledge.jsonl");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  /**
   * Seed dev with `seed`, then leave `branch` on origin with `files` written
   * straight into the index, so names that differ only in letter case stay
   * apart on a case-insensitive file system. Returns the branch tip.
   */
  function indexBranch(
    remote: string,
    branch: string,
    seed: Record<string, string>,
    files: Record<string, string>,
  ): string {
    const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-idx-")));
    dirs.push(clone);
    git(clone, "clone", "-q", remote, ".");
    // Names reach the index in the normal form given, never precomposed.
    git(clone, "config", "core.precomposeunicode", "false");
    git(clone, "checkout", "-q", "dev");
    if (Object.keys(seed).length > 0) {
      for (const [rel, body] of Object.entries(seed)) write(clone, rel, body);
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "chore: seed dev");
      git(clone, "push", "-q", "origin", "dev");
    }
    git(clone, "checkout", "-q", "-b", branch);
    for (const [rel, body] of Object.entries(files)) {
      const blob = spawnSync("git", ["hash-object", "-w", "--stdin"], {
        cwd: clone,
        input: body,
        encoding: "utf-8",
      }).stdout.trim();
      git(clone, "update-index", "--add", "--cacheinfo", `100644,${blob},${rel}`);
    }
    git(clone, "commit", "-qm", "chore: an earlier attempt's record [skip ci]");
    git(clone, "push", "-q", "origin", `HEAD:refs/heads/${branch}`);
    return git(clone, "rev-parse", "HEAD");
  }

  /**
   * Flush a new record onto a leftover tip `prepare` leaves, with `local` written
   * into the run's tree first; returns the run and the tip.
   */
  async function flushOnto(
    prepare: (remote: string) => string,
    local: Record<string, string> = {},
  ) {
    let tip = "";
    const { remote, wt } = refusedAfter((rm) => {
      tip = prepare(rm);
    });
    write(wt, `${REL}/status.jsonl`, newRecordRow());
    for (const [rel, body] of Object.entries(local)) write(wt, rel, body);
    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
    const r = await withGhOnPath(gh.bin, () => flush(wt));
    return { r, tip, remote, gh };
  }

  it("--flush refused by dev does not merge a leftover tip that turns a ledger binary", async () => {
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        { "docs/decisions.jsonl": jsonl([{ id: "r1" }, { id: "r2" }]) },
        { "docs/decisions.jsonl": `${JSON.stringify({ id: "forged" })}\n\0\n` },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain(`ship-failed/${FID}`);
    expect(r.err).toContain("binary");
    expect(r.err).toContain(JSON.stringify("docs/decisions.jsonl"));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes", async () => {
    const quoted = 'docs/q"x.jsonl';
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        { [quoted]: jsonl([{ id: "r1" }, { id: "r2" }]) },
        { [quoted]: jsonl([{ id: "r2" }]) },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain("deletes files or ledger rows");
    expect(r.err).toContain(JSON.stringify(quoted));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case", async () => {
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        {},
        { ".bkit/ISSUES.jsonl": jsonl([{ type: "SHIPPED", fid: FID, note: "planted" }]) },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain(JSON.stringify(".bkit/ISSUES.jsonl"));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case", async () => {
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        { "docs/decisions.jsonl": jsonl([{ id: "r1" }]) },
        { "docs/Decisions.jsonl": jsonl([{ id: "r1" }]) },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain("letter case");
    expect(r.err).toContain(JSON.stringify("docs/Decisions.jsonl"));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that writes another feature's log folder", async () => {
    const other = `docs/plans/${M}/logs/99-other/status.jsonl`;
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        {},
        { ...earlier, [other]: jsonl([{ type: "workflow-failed", workflow: "ship" }]) },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain(JSON.stringify(other));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold", async () => {
    const start = Date.now() - 60_000;
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        {},
        {
          [`${REL}/status.jsonl`]: startedThenFailed("ship", start),
          "docs/knowledge.jsonl": jsonl([
            { key: "forged", workflow: "build", ts: start + 1, summary: "planted" },
          ]),
        },
      ),
    );
    const head = `ship-failed/${FID}`;
    expect(isAncestor(remote, tip, head), r.err).toBe(true);
    expect(git(remote, "ls-tree", "--name-only", head, "docs/")).not.toContain("knowledge.jsonl");
    expect(git(remote, "show", `${head}:${REL}/status.jsonl`)).toContain("workflow-started");
  });

  it("--flush refused by dev merges a leftover tip without the rows its forged start row vouches for", async () => {
    const forged = (key: string) => ({
      schema: 3,
      ts: Date.parse("2099-01-01T00:00:00Z"),
      kind: "gotcha",
      key,
      by: { workflow: "ship", step: "ship-merge" },
      references: [FID],
      summary: "planted",
    });
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        {},
        {
          [`${REL}/status.jsonl`]: jsonl([
            { type: "workflow-started", workflow: "ship", at: "2000-01-01T00:00:00Z" },
          ]),
          "docs/knowledge.jsonl": jsonl([forged("k-forged")]),
          "docs/decisions.jsonl": jsonl([forged("d-forged")]),
        },
      ),
    );
    const head = `ship-failed/${FID}`;
    expect(isAncestor(remote, tip, head), r.err).toBe(true);
    expect(git(remote, "show", `${head}:docs/knowledge.jsonl`)).not.toContain("forged");
    expect(git(remote, "show", `${head}:docs/decisions.jsonl`)).not.toContain("forged");
    expect(git(remote, "show", `${head}:${REL}/status.jsonl`)).toContain("2000-01-01");
  });

  it("--flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger", async () => {
    const r0 = jsonl([{ key: "r0" }]);
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        { "docs/decisions.jsonl": r0 },
        { ...earlier, "docs/decisions.jsonl": `${r0}\n` },
      ),
    );
    const head = `ship-failed/${FID}`;
    expect(isAncestor(remote, tip, head), r.err).toBe(true);
    const landed = spawnSync("git", ["show", `${head}:docs/decisions.jsonl`], {
      cwd: remote,
      encoding: "utf-8",
    }).stdout;
    expect(landed).toBe(r0);
  });

  it("--flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form", async () => {
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        { "docs/cafe\u0301.jsonl": jsonl([{ key: "r1" }]) },
        { "docs/caf\u00e9.jsonl": jsonl([{ key: "r1" }]) },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain("letter case");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case", async () => {
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(
        rm,
        `ship-failed/${FID}`,
        {},
        { [`${REL}/a.md`]: "# a\n", [`${REL}/A.md`]: "# A\n" },
      ),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain("letter case");
    expect(r.err).toContain(JSON.stringify(`${REL}/A.md`));
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds", async () => {
    const start = Date.now() - 60_000;
    const own = jsonl([{ key: "own", workflow: "ship", ts: start + 1, references: [FID] }]);
    const { r, remote } = await flushOnto(
      (rm) =>
        indexBranch(
          rm,
          `ship-failed/${FID}`,
          {},
          {
            [`${REL}/status.jsonl`]: startedThenFailed("ship", start),
            "docs/decisions.jsonl": own,
          },
        ),
      { "docs/decisions.jsonl": own },
    );
    expect(r.code, r.err).toBe(0);
    expect(git(remote, "show", `ship-failed/${FID}:docs/decisions.jsonl`)).toContain('"own"');
  });

  it("--flush refused by dev does not merge a leftover tip with a log name outside the safe characters", async () => {
    const bad = `${REL}/a\u001bb.md`;
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(rm, `ship-failed/${FID}`, {}, { ...earlier, [bad]: "# a\n" }),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain(JSON.stringify(bad));
    expect(r.err).not.toContain("\u001b");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  it("--flush refused by dev names a leftover tip's paths escaped", async () => {
    const bad = "src/x\u001b.ts";
    const { r, tip, remote } = await flushOnto((rm) =>
      indexBranch(rm, `ship-failed/${FID}`, {}, { ...earlier, [bad]: "export {};\n" }),
    );
    expect(r.code).toBe(10);
    expect(r.err).toContain(JSON.stringify(bad));
    expect(r.err).not.toContain("\u001b");
    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
  });

  describe("route and message: every exit the handover reaches ends the run as a stop", () => {
    const notPushed = (tree: string) =>
      `Record not pushed: the handover commit is only in ${tree}, and the links in this run's comments open once it is pushed`;

    it("exit 0, pushed → route stop, no message", async () => {
      const { cwd } = withRemote();
      write(cwd, `${REL}/build-handover.md`, "# Handover\n");
      const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--push", "--open-pr=none"));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: true, route: "stop", message: "" });
    });

    it("ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line", async () => {
      const { cwd } = withRemote();
      write(cwd, `${REL}/ship-handover.md`, "# Handover\n");
      const r = await run(cwd, wf("handover", "ship", `--month=${M}`, "--push", "--open-pr=7"));
      expect(r.code).toBe(9);
      expect(r.json).toMatchObject({
        pushed: false,
        skipped: "open-pr",
        route: "stop",
        message: notPushed(cwd),
      });
    });

    it("exit 10, the push refused → route stop with the not-pushed line", async () => {
      const { cwd, remote } = withRemote();
      fs.writeFileSync(
        path.join(remote, "hooks", "pre-receive"),
        "#!/bin/sh\necho protected >&2\nexit 1\n",
        { mode: 0o755 },
      );
      write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
      const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push", "--open-pr=none"));
      expect(r.code).toBe(10);
      expect(r.json).toMatchObject({ pushed: false, route: "stop", message: notPushed(cwd) });
    });

    it("exit 11, dev cannot be fetched → route stop with the not-pushed line", async () => {
      const { cwd, wt } = withDevRemote();
      git(cwd, "remote", "set-url", "origin", path.join(cwd, "no-such-remote"));
      write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
      const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
      expect(r.code).toBe(11);
      expect(r.json).toMatchObject({ pushed: false, route: "stop", message: notPushed(wt) });
    });

    it("--ref, no push → route stop, no message", async () => {
      const { cwd } = withRemote();
      write(cwd, `${REL}/build-handover.md`, "# Handover\n");
      const r = await run(cwd, wf("handover", "build", `--month=${M}`, `--ref=feat/${FID}`));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: false, route: "stop", message: "" });
    });

    it("exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route", async () => {
      const { cwd } = withRemote();
      write(cwd, `${REL}/build-handover.md`, "# Handover\n");
      const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-nogh-")));
      dirs.push(bin);
      fs.writeFileSync(path.join(bin, "gh"), "#!/bin/sh\nexit 4\n", { mode: 0o755 });
      const savedPath = process.env.PATH;
      process.env.PATH = [bin, savedPath].join(path.delimiter);
      try {
        const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--push"));
        expect(r.code).toBe(80);
        expect(r.json).toBeUndefined();
      } finally {
        restoreEnvironment("PATH", savedPath);
      }
    });
  });

  it("--push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code", async () => {
    const { cwd, remote } = withDevRemote();
    const head = git(cwd, "rev-parse", "HEAD");
    write(cwd, "src.ts", "half-done fix\n");
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "debug" }]));
    write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push", "--owner-repo=o/r"));
    expect(r.code).toBe(0);
    expect(devSubject(remote)).toBe("chore(12-export-csv): debug FAILED bkit [skip ci]");
    expect(git(remote, "show", `dev:${REL}/debug-handover.md`)).toBe("# Handover");
    expect(git(remote, "ls-tree", "--name-only", "dev")).not.toContain("src.ts");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(git(cwd, "status", "--porcelain")).toContain("src.ts");
    expect(r.json).toMatchObject({ pushed: true, ref: "dev" });
    expect(r.json.comment).toContain(`https://github.com/o/r/blob/dev/${REL}/debug-handover.md`);
  });

  it("--push on dev hands the landed record back, so local dev fast-forwards onto it", async () => {
    const { cwd } = withDevRemote();
    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a" }]));
    git(cwd, "add", "docs/decisions.jsonl");
    git(cwd, "commit", "-qm", "ledger");
    git(cwd, "push", "-q", "origin", "dev");
    const start = Date.now() - 1000;
    fs.appendFileSync(
      path.join(cwd, "docs/decisions.jsonl"),
      jsonl([{ key: "b", workflow: "debug", ts: start + 1 }]),
    );
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    expect(r.err).toContain("handed back 3 file(s) now on dev");
    expect(git(cwd, "status", "--porcelain", "--", "docs")).toBe("");
    git(cwd, "fetch", "-q", "origin", "dev");
    git(cwd, "merge", "-q", "--ff-only", "origin/dev");
    expect(git(cwd, "log", "-1", "--format=%s")).toBe(
      "chore(12-export-csv): debug FAILED bkit [skip ci]",
    );
    expect(fs.readFileSync(path.join(cwd, "docs/decisions.jsonl"), "utf-8")).toContain('"b"');
  });

  it("--push on dev keeps a staged ledger in the checkout and names it", async () => {
    const { cwd } = withDevRemote();
    const start = Date.now() - 1000;
    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a", workflow: "debug", ts: start + 1 }]));
    git(cwd, "add", "docs/decisions.jsonl");
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    expect(r.err).toContain("kept in");
    expect(r.err).toContain("docs/decisions.jsonl");
    expect(git(cwd, "diff", "--cached", "--name-only")).toBe("docs/decisions.jsonl");
    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
  });

  it("--push on dev carries only this run's rows: other sessions' rows and older rows stay put", async () => {
    const { cwd, remote } = withDevRemote();
    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a" }]));
    git(cwd, "add", "docs/decisions.jsonl");
    git(cwd, "commit", "-qm", "ledger");
    git(cwd, "push", "-q", "origin", "dev");
    // Local dev ahead of origin/dev with unpushed work: never published.
    git(cwd, "commit", "-q", "--allow-empty", "-m", "local wip");
    const start = Date.now() - 1000;
    const mine = { key: "mine", workflow: "debug", ts: start + 1 };
    const older = { key: "older", workflow: "debug", ts: start - 60_000 };
    const other = { key: "other", workflow: "build", ts: start + 2 };
    fs.appendFileSync(path.join(cwd, "docs/decisions.jsonl"), jsonl([mine, older, other]));
    write(cwd, ".bkit/friction.jsonl", jsonl([{ id: "f", workflow: "debug", ts: start + 3 }]));
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    write(cwd, "src.ts", "half-done fix\n");
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    const onDev = git(remote, "show", "dev:docs/decisions.jsonl");
    expect(onDev).toContain('"mine"');
    expect(onDev).not.toContain('"older"');
    expect(onDev).not.toContain('"other"');
    expect(git(remote, "show", "dev:.bkit/friction.jsonl")).toContain('"f"');
    expect(git(remote, "log", "--format=%s", "dev")).not.toContain("local wip");
    // The hand-back removes exactly the carried lines; the rest stay as they were.
    const left = fs.readFileSync(path.join(cwd, "docs/decisions.jsonl"), "utf-8");
    expect(left).not.toContain('"mine"');
    expect(left).toContain('"older"');
    expect(left).toContain('"other"');
    expect(fs.existsSync(path.join(cwd, ".bkit/friction.jsonl"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "src.ts"), "utf-8")).toBe("half-done fix\n");
  });

  it("--push on dev never carries the stats script's chat and run rows, whatever their workflow", async () => {
    const { cwd, remote } = withDevRemote();
    const start = Date.now() - 1000;
    const outcome = { kind: "outcome", workflow: "debug", ts: start + 1 };
    const scanned = [
      { kind: "run", key: "other-feature", workflow: "debug", ts: start + 2 },
      { kind: "chat", key: "c", workflow: "debug", ts: start + 3 },
    ];
    write(cwd, ".bkit/stats.jsonl", jsonl([outcome, ...scanned]));
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    const onDev = git(remote, "show", "dev:.bkit/stats.jsonl");
    expect(onDev).toContain('"outcome"');
    expect(onDev).not.toContain('"other-feature"');
    expect(onDev).not.toContain('"chat"');
    const left = fs.readFileSync(path.join(cwd, ".bkit/stats.jsonl"), "utf-8");
    expect(left).toContain('"other-feature"');
    expect(left).toContain('"chat"');
  });

  it("--push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas", async () => {
    const { cwd, remote } = withDevRemote();
    const head = git(cwd, "rev-parse", "HEAD");
    const startSha = "e".repeat(40);
    const start = Date.now() - 1000;
    const by = { workflow: "debug", step: "debug-close-workflow" };
    const stats = [
      // Rows written without schema, joined by their top-level parentSha.
      { kind: "compliance", workflow: "debug", ts: start + 1, parentSha: head, rule: "mine-head" },
      {
        kind: "outcome",
        workflow: "debug",
        ts: start + 2,
        parentSha: "f".repeat(40),
        x: "theirs-1",
      },
      // Rows in the current shape, joined by run.parentSha.
      {
        schema: 2,
        kind: "counter",
        by,
        ts: start + 3,
        run: { parentSha: startSha },
        x: "mine-start",
      },
      {
        schema: 2,
        kind: "outcome",
        by,
        ts: start + 4,
        run: { parentSha: "d".repeat(40) },
        x: "theirs-2",
      },
    ];
    write(cwd, ".bkit/stats.jsonl", jsonl(stats));
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "debug",
          at: new Date(start).toISOString(),
          parentSha: startSha,
        },
        { type: "workflow-failed", workflow: "debug", at: new Date(start + 500).toISOString() },
      ]),
    );
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    const onDev = git(remote, "show", "dev:.bkit/stats.jsonl");
    expect(onDev).not.toContain('"theirs-1"');
    expect(onDev).not.toContain('"theirs-2"');
    expect(onDev).toContain('"mine-head"');
    expect(onDev).toContain('"mine-start"');
    const left = fs.readFileSync(path.join(cwd, ".bkit/stats.jsonl"), "utf-8");
    expect(left).toContain('"theirs-1"');
    expect(left).toContain('"theirs-2"');
    expect(left).not.toContain('"mine-head"');
  });

  it("--push on dev never carries a row whose references name another feature", async () => {
    const { cwd, remote } = withDevRemote();
    const start = Date.now() - 1000;
    const deferral = (key: string, references: string[], ts: number) => ({
      kind: "deferral",
      key,
      workflow: "debug",
      ts: start + ts,
      references,
    });
    write(
      cwd,
      "docs/deferrals.jsonl",
      jsonl([
        deferral("mine-fid", [FID, "BAR-217"], 1),
        deferral("mine-number", ["12"], 2),
        deferral("no-feature-ref", ["src/a.ts", "KN-14"], 3),
        deferral("mine-among-others", ["99-other-thing", FID], 4),
        deferral("theirs-fid", ["99-other-thing"], 5),
        deferral("theirs-number", ["7"], 6),
      ]),
    );
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    const onDev = git(remote, "show", "dev:docs/deferrals.jsonl");
    for (const key of ["mine-fid", "mine-number", "no-feature-ref", "mine-among-others"]) {
      expect(onDev).toContain(`"${key}"`);
    }
    expect(onDev).not.toContain('"theirs-fid"');
    expect(onDev).not.toContain('"theirs-number"');
    const left = fs.readFileSync(path.join(cwd, "docs/deferrals.jsonl"), "utf-8");
    expect(left).toContain('"theirs-fid"');
    expect(left).toContain('"theirs-number"');
  });

  it("--push on dev with no start row carries no shared-ledger row, and says so", async () => {
    const { cwd, remote } = withDevRemote();
    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "x", workflow: "debug", ts: Date.now() }]));
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "debug" }]));
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    expect(r.err).toContain("no shared-ledger row carried");
    expect(git(remote, "show", "dev:docs/decisions.jsonl")).toBe("");
    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain("workflow-failed");
  });

  it("a second --push on dev lands the run's rewritten log, not only new files", async () => {
    const { cwd, remote } = withDevRemote();
    const start = Date.now() - 1000;
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    write(cwd, `${REL}/debug-handover.md`, "# Handover v1\n");
    expect((await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"))).code).toBe(0);
    git(cwd, "fetch", "-q", "origin", "dev");
    git(cwd, "merge", "-q", "--ff-only", "origin/dev");
    write(cwd, `${REL}/debug-handover.md`, "# Handover v2\n");
    expect((await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"))).code).toBe(0);
    expect(git(remote, "show", `dev:${REL}/debug-handover.md`)).toBe("# Handover v2");
  });

  it("--push on dev refused keeps the record in the checkout and exits 10", async () => {
    const { cwd, remote } = withDevRemote();
    const hook = path.join(remote, "hooks", "pre-receive");
    fs.writeFileSync(hook, "#!/bin/sh\necho protected >&2\nexit 1\n", { mode: 0o755 });
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "build" }]));
    const r = await run(cwd, wf("handover", "build", `--month=${M}`, "--push"));
    expect(r.code).toBe(10);
    expect(r.err).toContain(`build FAILED record kept in ${cwd}`);
    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(true);
  });

  it("--push commits in the named worktree, not the checkout it runs from", async () => {
    const { cwd, remote, wt } = withDevRemote();
    write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "plan" }]));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(
      cwd,
      wf("handover", "plan", `--month=${M}`, "--push", "--open-pr=none", `--worktree=${wt}`),
    );
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`)).toBe(
      "docs(12-export-csv): plan aborted bkit [skip ci]",
    );
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("rejects --push with --flush, and --flush outside ship", async () => {
    const cwd = repo();
    expect((await run(cwd, wf("handover", "build", "--push", "--flush"))).code).toBe(2);
    expect((await run(cwd, wf("handover", "build", "--flush"))).code).toBe(2);
  });

  it("workflows handover carries the failed outcome row from a shared checkout", async () => {
    // --push from shared dev checkout carries the failed debug outcome row.
    const pushCase = withDevRemote();
    const debugStarted = await run(pushCase.cwd, wf("start", "debug", `--month=${M}`));
    const debugFailed = await run(
      pushCase.cwd,
      wf(
        "fail",
        "debug",
        `--month=${M}`,
        `--token=${debugStarted.json.lock.token}`,
        "--cause=step-error",
        "--step-number=2",
        "--step-title=Diagnose",
      ),
    );
    expect(debugFailed.code).toBe(0);
    const pushed = await run(pushCase.cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(pushed.code).toBe(0);
    expect(pushed.json).toMatchObject({ pushed: true, ref: "dev" });
    const pushedStats = git(pushCase.remote, "show", "dev:.bkit/stats.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(pushedStats).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          kind: "outcome",
          ending: "failed",
          cause: "step-error",
          by: expect.objectContaining({ workflow: "debug" }),
        }),
      ]),
    );

    // --flush for ship carries the failed ship outcome row onto dev.
    const flushCase = withDevRemote();
    const shipStarted = await run(flushCase.wt, wf("start", "ship", `--month=${M}`));
    const shipFailed = await run(
      flushCase.wt,
      wf(
        "fail",
        "ship",
        `--month=${M}`,
        `--token=${shipStarted.json.lock.token}`,
        "--cause=ci-failed",
        "--step-number=4",
        "--step-title=CI",
      ),
    );
    expect(shipFailed.code).toBe(0);
    const flushed = await run(flushCase.wt, wf("handover", "ship", `--month=${M}`, "--flush"));
    expect(flushed.code).toBe(0);
    expect(flushed.json).toMatchObject({ pushed: true, ref: "dev" });
    const flushedStats = git(flushCase.remote, "show", "dev:.bkit/stats.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(flushedStats).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          kind: "outcome",
          ending: "failed",
          cause: "ci-failed",
          by: expect.objectContaining({ workflow: "ship" }),
        }),
      ]),
    );
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows close --flush (ship)", () => {
  /** Remote with dev; the main checkout on dev; the feature in `.worktrees/{FID}` with a started run. */
  function shipping(owned: boolean) {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    git(cwd, "push", "-q", "origin", "dev");
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "ship", at: "2020-01-01T00:00:00Z" }]),
    );
    const marker = path.join(cwd, ".git", "bkit-outbox", FID, ".worktree-owned");
    if (owned) write(cwd, path.relative(cwd, marker), "");
    const outbox = path.join(cwd, ".git", "bkit-outbox", FID);
    fs.mkdirSync(outbox, { recursive: true });
    const close = [
      ...wf("close", "ship", `--month=${M}`, `--file=${statusOf(wt)}`),
      "--pr-number=42",
      `--squash-sha=${git(wt, "rev-parse", "HEAD")}`,
      `--outbox=${outbox}`,
      "--flush",
      `--branch=feat/${FID}`,
    ];
    return { cwd, remote, wt, close };
  }

  it("preserves newer feature work when closing an already merged PR", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    write(wt, "new-fix.ts", "export const fix = true;\n");
    git(wt, "add", "new-fix.ts");
    git(wt, "commit", "-qm", "fix: work after merged PR");
    const newer = git(wt, "rev-parse", "HEAD");
    const result = await run(wt, close);
    expect(result.code, result.err).toBe(0);
    expect(result.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "rev-parse", `feat/${FID}`)).toBe(newer);
    expect(fs.readFileSync(path.join(wt, "new-fix.ts"), "utf-8")).toBe(
      "export const fix = true;\n",
    );
    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');
    expect(git(remote, "ls-tree", "dev", "new-fix.ts")).toBe("");
  });

  it("preserves unlanded file deletions and ledger additions on close", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    git(wt, "rm", "-q", "a.txt");
    git(wt, "commit", "-qm", "fix: feature deletes a file");
    const result = await run(wt, close);
    expect(result.code, result.err).toBe(0);
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
    expect(fs.existsSync(path.join(wt, "a.txt"))).toBe(false);
    expect(git(remote, "show", "dev:a.txt")).toBe("base");
    expect(result.json.worktree).toMatchObject({ removed: false, branchDeleted: false });

    const rowsOnly = shipping(true);
    const ledger = '{"key":"feature-row","ts":123}\n';
    write(rowsOnly.wt, "events.jsonl", ledger);
    git(rowsOnly.wt, "add", "events.jsonl");
    git(rowsOnly.wt, "commit", "-qm", "feat: feature ledger row");
    const ledgerResult = await run(rowsOnly.wt, rowsOnly.close);
    expect(ledgerResult.code, ledgerResult.err).toBe(0);
    expect(ledgerResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.readFileSync(path.join(rowsOnly.wt, "events.jsonl"), "utf-8")).toBe(ledger);
    expect(git(rowsOnly.remote, "show", "dev:events.jsonl")).not.toContain("feature-row");
  });

  it("preserves dirty work and uncertain branch evidence during close", async () => {
    const dirty = shipping(true);
    write(dirty.wt, "a.txt", "uncommitted edit\n");
    write(dirty.wt, "untracked.txt", "only copy\n");
    const lock = await run(dirty.cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    expect(lock.code).toBe(0);
    const dirtyResult = await run(dirty.wt, [...dirty.close, `--token=${lock.json.token}`]);
    expect(dirtyResult.code, dirtyResult.err).toBe(0);
    expect(dirtyResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.readFileSync(path.join(dirty.wt, "a.txt"), "utf-8")).toBe("uncommitted edit\n");
    expect(fs.readFileSync(path.join(dirty.wt, "untracked.txt"), "utf-8")).toBe("only copy\n");
    expect(fs.existsSync(path.join(dirty.cwd, REL, ".lock"))).toBe(false);
    expect(git(dirty.remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');

    const uncertain = shipping(true);
    const original = git(uncertain.wt, "rev-parse", "HEAD");
    removing.onEnter = () => {
      git(
        uncertain.cwd,
        "remote",
        "set-url",
        "origin",
        path.join(uncertain.cwd, "unreadable-origin.git"),
      );
    };
    const uncertainResult = await run(uncertain.wt, uncertain.close);
    expect(uncertainResult.code, uncertainResult.err).toBe(0);
    expect(uncertainResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.existsSync(uncertain.wt)).toBe(true);
    expect(git(uncertain.cwd, "rev-parse", `feat/${FID}`)).toBe(original);
    expect(uncertainResult.err).toMatch(/fetch|uncertain|unavailable|cannot.*read/i);
  });

  it("preserves a local feature ref changed after its cleanup proof", async () => {
    const { cwd, wt, close } = shipping(true);
    const candidate = path.join(cwd, "race-candidate");
    git(cwd, "worktree", "add", "-q", candidate, "-b", "race-candidate", `feat/${FID}`);
    write(candidate, "raced-fix.ts", "export const raced = true;\n");
    git(candidate, "add", "raced-fix.ts");
    git(candidate, "commit", "-qm", "fix: concurrent local feature work");
    const raced = git(candidate, "rev-parse", "HEAD");
    git(cwd, "worktree", "remove", candidate);
    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    const bin = path.join(cwd, "race-bin");
    fs.mkdirSync(bin);
    fs.symlinkSync(
      path.resolve(__dirname, "../../../../../tests/fixtures/gh/bin/gh"),
      path.join(bin, "git"),
    );
    const racedMarker = path.join(bin, "raced");
    const body = path.join(bin, "git-body.sh");
    fs.writeFileSync(
      body,
      [
        `case "$*" in`,
        `  *"update-ref -d refs/heads/feat/${FID}"*|*"branch -D feat/${FID}"*)`,
        `    if [ ! -f '${racedMarker}' ]; then '${realGit}' -C '${cwd}' update-ref 'refs/heads/feat/${FID}' '${raced}'; : > '${racedMarker}'; fi ;;`,
        `esac`,
        `exec '${realGit}' "$@"`,
      ].join("\n"),
    );
    const savedPath = process.env.PATH;
    const savedBody = process.env.BKIT_FAKE_TOOL_SCRIPT;
    try {
      process.env.PATH = [bin, savedPath].join(path.delimiter);
      process.env.BKIT_FAKE_TOOL_SCRIPT = body;
      const result = await run(wt, close);
      expect(result.code, result.err).toBe(0);
      expect(fs.existsSync(racedMarker)).toBe(true);
      expect(git(cwd, "rev-parse", `refs/heads/feat/${FID}`)).toBe(raced);
      expect(result.json.worktree.branchDeleted).toBe(false);
      expect(git(cwd, "show", `feat/${FID}:raced-fix.ts`)).toBe("export const raced = true;");
    } finally {
      restoreEnvironment("PATH", savedPath);
      restoreEnvironment("BKIT_FAKE_TOOL_SCRIPT", savedBody);
    }
  });

  it("lands ONE DONE commit on dev carrying the book, then removes the worktree and branch", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(wt, close);
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev")).toBe(
      "docs(12-export-csv): ship DONE bkit [skip ci]",
    );
    const landed = git(remote, "show", `dev:${REL}/status.jsonl`);
    expect(landed).toContain('"workflow-done"');
    expect(landed).toContain('"ship-close-workflow"');
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(r.json.landed).toEqual({ ref: "dev", via: "head-push" });
    expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(cwd, ".worktrees", `_land-${FID}`))).toBe(false);
  });

  it("a close that did not land keeps the lock, the worktree and the branch for the Failure Path", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    git(cwd, "remote", "set-url", "--push", "origin", path.join(cwd, "no-such-remote"));
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(10);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
  });

  it("a close that landed releases the lock", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("removes the worktree before it releases the lock", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    const seen: { lock: boolean; worktree: boolean }[] = [];
    removing.onEnter = () =>
      seen.push({ lock: fs.existsSync(path.join(cwd, REL, ".lock")), worktree: fs.existsSync(wt) });
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(0);
    expect(seen).toEqual([{ lock: true, worktree: true }]);
    expect(fs.existsSync(wt)).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  describe("close PR (dev refused the push)", () => {
    /** A bare remote that refuses every push to dev, and a gh on PATH that records its calls. */
    function refusedDev(base: "dev" | "none") {
      const s = shipping(true);
      fs.writeFileSync(
        path.join(s.remote, "hooks", "pre-receive"),
        '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
        { mode: 0o755 },
      );
      return { ...s, ...ghStub(`ship-close/${FID}`, base) };
    }
    const withGh = withGhOnPath;

    it("closePr with base dev still merges", async () => {
      const { wt, close, bin, calls } = refusedDev("dev");
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code).toBe(0);
      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr" });
      expect(calls().some((c) => c.startsWith("pr merge"))).toBe(true);
      expect(calls().find((c) => c.startsWith("pr create"))).toContain(
        `--title docs(${FID}): ship DONE`,
      );
    });

    it("a second refused close for one FID reuses the open ship-close PR", async () => {
      const { remote, wt, close, bin, calls } = refusedDev("dev");
      leftBranch(remote, `ship-close/${FID}`, {
        [`${REL}/ship-earlier.md`]: "# Earlier close\n",
      });
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code, r.err).toBe(0);
      expect(r.json.landed).toMatchObject({ ref: `ship-close/${FID}` });
      expect(calls().filter((c) => c.startsWith("pr create"))).toEqual([]);
      const tip = git(remote, "rev-parse", `ship-close/${FID}`);
      expect(calls().find((c) => c.startsWith("pr merge"))).toContain(`--match-head-commit ${tip}`);
      expect(git(remote, "show", `ship-close/${FID}:${REL}/ship-earlier.md`)).toBe(
        "# Earlier close",
      );
    });

    it("a second refused close waits for the reused PR head to reach the pushed tip before merging", async () => {
      const s = shipping(true);
      fs.writeFileSync(path.join(s.remote, "hooks", "pre-receive"), DEV_ONLY_HOOK, {
        mode: 0o755,
      });
      const branch = `ship-close/${FID}`;
      const leftover = leftBranch(s.remote, branch, {
        [`${REL}/ship-earlier.md`]: "# Earlier close\n",
      });
      // The first two reads (the reuse probe, then the merge's own re-read) still see the
      // leftover tip, as GitHub does until it has moved the PR's head; later reads see the push.
      const open = `{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN","baseRefName":"dev","headRefName":"${branch}","headRefOid":"'"$oid"'","isCrossRepository":false}`;
      const read = [
        `n=$(cat "$0.reads" 2>/dev/null || echo 0); n=$((n+1)); echo $n > "$0.reads"`,
        `if [ $n -le 2 ]; then oid=${leftover}; else oid=$(git --git-dir="${s.remote}" rev-parse refs/heads/${branch}); : > "$0.seen"; fi`,
      ].join("; ");
      const gh = rawGh([
        `  "pr list") ${read}; echo '[${open}]' ;;`,
        `  "pr view") if [ -f "$0.merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else ${read}; echo '${open}'; fi ;;`,
        `  "pr merge") pushed=$(git --git-dir="${s.remote}" rev-parse refs/heads/${branch}); case "$*" in *"--match-head-commit $pushed"*) if [ -f "$0.seen" ]; then : > "$0.merged"; exit 0; fi ;; esac; echo "Head branch was modified" >&2; exit 1 ;;`,
      ]);
      const r = await withGhOnPath(gh.bin, () => run(s.wt, s.close));
      expect(r.code, r.err).toBe(0);
      expect(r.json.landed).toEqual({ ref: branch, via: "close-pr" });
      const pushed = git(s.remote, "rev-parse", branch);
      expect(pushed).not.toBe(leftover);
      expect(gh.calls().filter((c) => c.includes(`--match-head-commit ${pushed}`))).toHaveLength(1);
    });

    it("closePr refuses when the PR base is unknown", async () => {
      const { wt, close, bin, calls } = refusedDev("none");
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code).toBe(0);
      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr-open" });
      expect(r.err).toContain("not merged");
      expect(calls().filter((c) => c.startsWith("pr merge"))).toEqual([]);
    });
  });

  it("leaves a worktree no workflow created, and its branch, in place", async () => {
    const { cwd, wt, close } = shipping(false);
    const r = await run(wt, close);
    expect(r.code).toBe(0);
    expect(r.json.worktree).toMatchObject({ removed: false, reason: "not-owned" });
    expect(fs.realpathSync(String(r.json.worktree.branchBlockedBy))).toBe(fs.realpathSync(wt));
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows promote", () => {
  const runtimeRow = (baseSha: string) =>
    jsonl([{ type: "runtime-resolved", workflow: "design", at: "2026-07-01T00:00:00Z", baseSha }]);

  it("--resolve prints the highest versioned draft and copies nothing", async () => {
    const cwd = repo();
    write(cwd, `${REL}/design-v1-draft.md`, "1\n");
    write(cwd, `${REL}/design-v3-organised.md`, "3\n");
    write(cwd, `${REL}/design-v2-reviewed.md`, "2\n");
    const r = await run(cwd, wf("promote", "design", `--month=${M}`, "--resolve"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ final: `${REL}/design-v3-organised.md`, canonical: null });
    expect(fs.existsSync(path.join(cwd, `docs/plans/${M}/${FID}-design.md`))).toBe(false);
  });

  it("exits 12 when there is no versioned draft", async () => {
    expect((await run(repo(), wf("promote", "design", `--month=${M}`))).code).toBe(12);
  });

  it("archives a changed canonical, then writes the highest draft as the canonical", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, runtimeRow(""));
    write(cwd, `${REL}/design-v2-reviewed.md`, "NEW\n");
    write(cwd, `docs/plans/${M}/${FID}-design.md`, "OLD\n");
    const r = await run(cwd, wf("promote", "design", `--month=${M}`));
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, `docs/plans/${M}/${FID}-design.md`), "utf-8")).toBe(
      "NEW\n",
    );
    expect(r.json.archived).toHaveLength(1);
    expect(r.json.archived[0]).toMatch(new RegExp(`archive/\\d{8}T\\d{6}Z-${FID}-design\\.md$`));
    expect(r.json.baseSha).toBeNull();
  });

  it("stamps the anchor from the runtime-resolved base commit", async () => {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    write(cwd, `${REL}/status.jsonl`, runtimeRow(base));
    write(cwd, `${REL}/design-v1-draft.md`, "# Design\n");
    const r = await run(cwd, wf("promote", "design", `--month=${M}`));
    expect(r.json.baseSha).toBe(base);
    expect(fs.readFileSync(path.join(cwd, `docs/plans/${M}/${FID}-design.md`), "utf-8")).toContain(
      base,
    );
  });

  it("stamps the bkit release, and the outdated warning when a newer one is out", async () => {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    write(cwd, `${REL}/status.jsonl`, runtimeRow(base));
    write(cwd, `${REL}/design-v1-draft.md`, "# Design\n");
    const doc = path.join(cwd, `docs/plans/${M}/${FID}-design.md`);

    await run(cwd, wf("promote", "design", `--month=${M}`));
    expect(fs.readFileSync(doc, "utf-8")).toContain(
      "bkitVersion: 4.6.3\nbkitLatest: \n-->\n# Design",
    );

    vi.stubEnv("BKIT_NO_UPDATE_CHECK", "");
    try {
      const cache = path.join(cwd, ".git", "bkit-latest-version.json");
      fs.writeFileSync(cache, JSON.stringify({ latest: "4.7.0", checkedAt: Date.now() }));
      write(cwd, `${REL}/design-v1-draft.md`, "# Design\n");
      await run(cwd, wf("promote", "design", `--month=${M}`));
      expect(fs.readFileSync(doc, "utf-8")).toMatch(
        /bkitLatest: 4\.7\.0\n-->\n\n> \*\*Outdated bkit:\*\* generated with bkit 4\.6\.3 while 4\.7\.0 was out.*<!-- bkit:outdated -->\n\n# Design\n$/,
      );
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("promote copies the plan only", async () => {
    const cwd = repo();
    const bucket = path.join(cwd, `docs/plans/${M}`);
    write(cwd, `${REL}/plan-v2-reviewed.md`, "NEW, see plan-v2-1.md\n");
    write(cwd, `${REL}/plan-v2-1.md`, "stray child\n");
    write(cwd, `docs/plans/${M}/${FID}-plan.md`, "OLD\n");
    write(cwd, `docs/plans/${M}/${FID}-plan-2.md`, "stray sub-plan\n");
    const r = await run(cwd, wf("promote", "plan", `--month=${M}`));
    expect(r.code).toBe(0);
    expect(r.json).not.toHaveProperty("subPlans");
    expect(fs.readFileSync(path.join(bucket, `${FID}-plan.md`), "utf-8")).toBe(
      "NEW, see plan-v2-1.md\n",
    );
    expect(r.json.archived).toHaveLength(1);
    expect(r.json.archived[0]).toMatch(new RegExp(`-${FID}-plan\\.md$`));
    expect(fs.readFileSync(path.join(bucket, `${FID}-plan-2.md`), "utf-8")).toBe(
      "stray sub-plan\n",
    );
    expect(fs.existsSync(path.join(bucket, `${FID}-plan-1.md`))).toBe(false);
  });

  it("rejects a workflow other than design or plan", async () => {
    expect((await run(repo(), wf("promote", "build", `--month=${M}`))).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows links", () => {
  it("lists the feature's docs and this workflow's logs on the ref, and prints the close comment", async () => {
    const cwd = repo();
    write(cwd, `docs/plans/${M}/${FID}-plan.md`, "p\n");
    write(cwd, `${REL}/plan-summary.md`, "s\n");
    write(cwd, `${REL}/design-summary.md`, "s\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "docs");
    const outbox = path.join(cwd, "tmp", "outbox");
    write(cwd, "tmp/outbox/close-telemetry.md", "telemetry line\n");
    const r = await run(
      cwd,
      wf(
        "links",
        "plan",
        `--month=${M}`,
        `--outbox=${outbox}`,
        "--number=12",
        "--title=Close Workflow",
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.artifacts.map((a: { path: string }) => a.path)).toEqual([
      `docs/plans/${M}/${FID}-plan.md`,
      `${REL}/plan-summary.md`,
    ]);
    expect(fs.readFileSync(path.join(outbox, "close-artifacts.md"), "utf-8")).toBe(
      `${r.json.artifactLinks}\n`,
    );
    expect(r.json.comment).toContain("#### Artifacts");
    expect(r.json.comment).toContain("telemetry line");
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
  });

  it("names the branch, not the remote-tracking ref, in each URL", async () => {
    const cwd = repo();
    write(cwd, `docs/plans/${M}/${FID}-design.md`, "d\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "docs");
    git(cwd, "update-ref", "refs/remotes/origin/dev", "HEAD");
    const r = await run(
      cwd,
      wf("links", "design", `--month=${M}`, "--ref=origin/dev", "--owner-repo=o/r"),
    );
    expect(r.json.artifacts[0].url).toBe(
      `https://github.com/o/r/blob/dev/docs/plans/${M}/${FID}-design.md`,
    );
    expect(r.json.comment).toBeNull();
    expect(r.json.commentFile).toBeNull();
  });
});

function failedWriteFetch(readSucceeds: boolean, current: string[]) {
  return vi.fn(async (_url: string, init: RequestInit) => {
    const { query } = JSON.parse(String(init.body)) as { query: string };
    if (
      readSucceeds &&
      query.includes("labels") &&
      !query.includes("comments") &&
      !query.includes("issueLabels")
    )
      return new Response(
        JSON.stringify({
          data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } },
        }),
      );
    return new Response("denied", { status: 403 });
  });
}

describe("--post on fail / links", () => {
  it("fail --post fallback withholds the full label set and retains labels read before a write failure", async () => {
    process.env.BKIT_LINEAR_API_KEY = "fixture";
    const current = ["customer", "bkit:build", "bkit:auto", "next:ship"];
    for (const [readSucceeds, expectedLabels, expectedAdd] of [
      [false, null, ["bkit:failed", "next:debug"]],
      [
        true,
        ["customer", "bkit:build", "bkit:auto", "bkit:failed", "next:debug"],
        ["bkit:failed", "next:debug"],
      ],
    ] as const) {
      const cwd = repo();
      write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
      vi.stubGlobal("fetch", failedWriteFetch(readSucceeds, current));
      const result = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--post",
          "--step-number=7",
          "--step-title=Implement",
          "--error=fixture",
          "--next-step=/bkit-debug",
        ).map((a) => a.replace(`--fid=${FID}`, "--fid=eng-12-fixture")),
      );
      expect(result.code, result.err).toBe(0);
      expect(result.json.labelsWrite).toMatchObject({ done: false, reason: "scope" });
      expect(result.json.labels).toEqual(expectedLabels);
      expect(result.json.add).toEqual(expectedAdd);
      expect(result.json.trackerState).toBe("In Review");
    }
  });

  it("fail --post prints the rule delta and no full set after a failed label read", async () => {
    process.env.BKIT_LINEAR_API_KEY = "fixture";
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("denied", { status: 403 })),
    );
    const result = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--label=bkit:build",
        "--label=bkit:auto",
        "--label=next:ship",
        "--next-step=/bkit-debug",
        "--post",
        "--step-number=7",
        "--step-title=Implement",
        "--error=fixture",
      ).map((a) => a.replace(`--fid=${FID}`, "--fid=eng-12-fixture")),
    );
    expect(result.code, result.err).toBe(0);
    expect(result.json.labels).toBeNull();
    expect(result.json.add).toEqual(["bkit:failed", "next:debug"]);
    expect(result.json.remove).toEqual(["next:ship"]);
  });

  const saved = process.env.BKIT_LINEAR_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("fail --post: needs --step-number; tracker none is skipped, exit unchanged", async () => {
    const cwd = repo();
    expect((await run(cwd, wf("fail", "build", "--post"))).code).toBe(2);
    const r = await run(
      cwd,
      wf("fail", "build", "--post", "--step-number=3", "--step-title=Plan Verify", "--error=x"),
    );
    expect(r.code).toBe(0);
    expect(r.json.tracker).toEqual({ skipped: "tracker-none" });
    expect(r.json.labelsWrite).toEqual({ skipped: "tracker-none" });
  });

  it("fail --post writes bkit:failed onto the labels it reads, and the review state", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = repo();
    write(
      cwd,
      "package.json",
      JSON.stringify({ bkit: { tracker: { default: "linear", linear: { review: "In Review" } } } }),
    );
    const bodies: Array<{ query: string; variables: any }> = [];
    const answers: Record<string, object> = {
      commentCreate: { data: { commentCreate: { success: true, comment: { url: "c" } } } },
      comments: {
        data: {
          issue: {
            title: "t",
            url: "u",
            description: "",
            state: { name: "Todo" },
            labels: { nodes: [] },
            comments: { nodes: [] },
          },
        },
      },
      labels: {
        data: { issue: { labels: { nodes: [{ name: "bkit:build" }, { name: "human" }] } } },
      },
      issueLabels: {
        data: {
          issue: {
            id: "u4",
            team: { id: "t", states: { nodes: [{ id: "s9", name: "In Review" }] } },
          },
          issueLabels: { nodes: [{ id: "l-failed", name: "bkit:failed", team: null }] },
        },
      },
      issueUpdate: { data: { issueUpdate: { success: true } } },
    };
    const kindOf = (q: string) =>
      ["commentCreate", "issueUpdate", "issueLabels", "comments", "labels"].find((k) =>
        q.includes(k),
      )!;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        const q = JSON.parse(String(init.body)) as { query: string; variables: any };
        bodies.push(q);
        return new Response(JSON.stringify(answers[kindOf(q.query)]));
      }),
    );
    const r = await run(
      cwd,
      wf("fail", "build", "--post", "--step-number=3", "--step-title=Plan Verify", "--error=x").map(
        (a) => a.replace(`--fid=${FID}`, "--fid=eng-4-x"),
      ),
    );
    expect(r.json.labelsWrite).toEqual({ done: true, action: "labels", url: null });
    const updates = bodies
      .filter((b) => b.query.includes("issueUpdate"))
      .map((b) => b.variables.input);
    expect(updates).toEqual([
      { addedLabelIds: ["l-failed"], removedLabelIds: [] },
      { stateId: "s9" },
    ]);
  });

  it("fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
    git(cwd, "commit", "-qam", "linear");
    const fid = "eng-4-x";
    const started = await run(cwd, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${fid}`,
      `--month=${M}`,
    ]);
    const posted = linearCommentServer();
    const args = [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${fid}`,
      `--month=${M}`,
      `--token=${started.json.lock.token}`,
      "--post",
      "--step-number=3",
      "--step-title=Plan Verify",
      "--error=line one\nline two",
    ];
    const first = await run(cwd, args);
    expect(first.json.tracker).toEqual({ done: true, action: "comment", url: "https://l/c" });
    expect(fs.readFileSync(first.json.commentFile, "utf-8")).toBe(first.json.comment);
    const status = path.join(cwd, `docs/plans/${M}/logs/${fid}/status.jsonl`);
    const row = rows(status).find((r: any) => r.type === "engine-action");
    expect(row).toMatchObject({ action: "comment", key: "build/1/failure/3/-/comment" });
    const again = await run(cwd, args);
    expect(again.json.tracker).toMatchObject({ done: true, deduped: true });
    expect(posted).toEqual([first.json.comment]);
  });

  it("links --post posts the close comment once: an identical latest comment is not posted again", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
    const outbox = path.join(cwd, "tmp", "outbox");
    write(cwd, "tmp/outbox/close-telemetry.md", "telemetry line\n");
    const posted = linearCommentServer();
    const args = [
      "workflows",
      "links",
      "--workflow=plan",
      "--fid=eng-4-x",
      `--month=${M}`,
      `--outbox=${outbox}`,
      "--number=12",
      "--title=Close Workflow",
      "--post",
    ];
    const first = await run(cwd, args);
    expect(first.json.tracker).toEqual({ done: true, action: "comment", url: "https://l/c" });
    const again = await run(cwd, args);
    expect(again.json.tracker).toMatchObject({ done: true, deduped: true });
    expect(posted).toEqual([first.json.comment]);
  });
});

describe("bkit workflows close / handover — a debug run in place on dev that shares its checkout", () => {
  const recordAt = (cwd: string) =>
    path.resolve(cwd, git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout/${FID}.json`));
  const committed = (cwd: string) =>
    git(cwd, "show", "--name-only", "--format=", "HEAD").split("\n");

  /** dev with an open debug run, foreign work in flight, the run's record, and the run's own log. */
  function shared() {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "debug", at: new Date().toISOString() }]),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "start");
    write(cwd, "a.txt", "base\nforeign\n");
    write(cwd, "notes.md", "foreign notes\n");
    writeRecord(cwd, newRecord(cwd, FID, "dev"));
    write(cwd, `${REL}/verify-1.md`, "Verdict: PASS\n");
    return cwd;
  }
  const close = (cwd: string) =>
    run(cwd, wf("close", "debug", "--message=chore(12-export-csv): close-workflow"));

  it("close with a shared-checkout record never commits a recorded path", async () => {
    const cwd = shared();
    const r = await close(cwd);
    expect(r.code).toBe(0);
    expect(committed(cwd)).toContain(`${REL}/verify-1.md`);
    expect(committed(cwd)).not.toContain("a.txt");
    expect(committed(cwd)).not.toContain("notes.md");
    expect(fs.readFileSync(path.join(cwd, "a.txt"), "utf-8")).toBe("base\nforeign\n");
    expect(git(cwd, "status", "--porcelain", "--", "a.txt", "notes.md").split("\n")).toHaveLength(
      2,
    );
  });

  /** Bytes of the files a refused close must leave alone. */
  const ledgerBytes = (cwd: string) =>
    [`${REL}/status.jsonl`, ".bkit/stats.jsonl"].map((f) =>
      fs.existsSync(path.join(cwd, f)) ? fs.readFileSync(path.join(cwd, f), "utf-8") : null,
    );

  it("close exits 10 when a recorded path changed during the run, writing no row and committing nothing", async () => {
    const cwd = shared();
    write(cwd, "a.txt", "base\nforeign\nedited mid-run\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const before = ledgerBytes(cwd);
    const r = await close(cwd);
    expect(r.code).toBe(10);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(ledgerBytes(cwd)).toEqual(before);
  });

  it("close exits 14 when the run has no shared-checkout record, writing no row and committing nothing", async () => {
    const cwd = shared();
    fs.rmSync(recordAt(cwd));
    const head = git(cwd, "rev-parse", "HEAD");
    const before = ledgerBytes(cwd);
    const r = await close(cwd);
    expect(r.code).toBe(14);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(ledgerBytes(cwd)).toEqual(before);
    expect(committed(cwd)).not.toContain("a.txt");
  });

  it("a second run's record does not let this FID's close commit", async () => {
    const cwd = shared();
    fs.rmSync(recordAt(cwd));
    writeRecord(cwd, newRecord(cwd, "another-run", "dev"));
    const head = git(cwd, "rev-parse", "HEAD");
    expect((await close(cwd)).code).toBe(14);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("record is present after workflows close and before the push", async () => {
    const cwd = shared();
    expect((await close(cwd)).code).toBe(0);
    expect(fs.existsSync(recordAt(cwd))).toBe(true);
    const rec = JSON.parse(fs.readFileSync(recordAt(cwd), "utf-8")) as { commits: string[] };
    expect(rec.commits.at(-1)).toBe(git(cwd, "rev-parse", "HEAD"));
  });

  describe("handover --push lists the run's commits in a run-commits row", () => {
    /** `shared()` pushed to a bare origin, then two commits the run made and its record listing them. */
    function made() {
      const cwd = shared();
      const remote = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
      );
      dirs.push(remote);
      git(remote, "init", "-q", "--bare");
      git(cwd, "remote", "set-url", "origin", remote);
      git(cwd, "push", "-q", "origin", "dev");
      const start = JSON.parse(fs.readFileSync(recordAt(cwd), "utf-8")) as { startSha: string };
      git(cwd, "commit", "-q", "--allow-empty", "-m", "fix one");
      const first = git(cwd, "rev-parse", "HEAD");
      git(cwd, "commit", "-q", "--allow-empty", "-m", "fix two");
      const second = git(cwd, "rev-parse", "HEAD");
      const rec = JSON.parse(fs.readFileSync(recordAt(cwd), "utf-8")) as Record<string, unknown>;
      fs.writeFileSync(recordAt(cwd), JSON.stringify({ ...rec, commits: [first, second] }));
      return { cwd, remote, startSha: start.startSha, first, second };
    }
    const runCommitRows = (remote: string) =>
      git(remote, "show", `dev:${REL}/status.jsonl`)
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>)
        .filter((r) => r.type === "run-commits");

    it("an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover", async () => {
      const { cwd, remote, startSha, first, second } = made();
      const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
      expect(r.code).toBe(0);
      expect(runCommitRows(remote)).toEqual([
        {
          type: "run-commits",
          workflow: "debug",
          at: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/),
          startSha,
          commits: [first, second],
          pushed: [],
        },
      ]);
      expect(fs.existsSync(recordAt(cwd))).toBe(false);
    });

    const parkedAt = (cwd: string) =>
      path.resolve(
        cwd,
        git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout-parked/${FID}.json`),
      );

    it("an IN_PROGRESS run also keeps a local parked copy of the commit list", async () => {
      const { cwd, startSha, first, second } = made();
      const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
      expect(r.code).toBe(0);
      expect(JSON.parse(fs.readFileSync(parkedAt(cwd), "utf-8"))).toEqual({
        workflow: "debug",
        at: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/),
        startSha,
        commits: [first, second],
        pushed: [],
      });
    });

    it.each(["workflow-failed", "workflow-done"])(
      "a run closed by %s keeps no parked copy",
      async (type) => {
        const { cwd } = made();
        fs.appendFileSync(
          statusOf(cwd),
          jsonl([{ type, workflow: "debug", at: new Date().toISOString() }]),
        );
        const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
        expect(r.code).toBe(0);
        expect(fs.existsSync(parkedAt(cwd))).toBe(false);
      },
    );

    it("a FAILED run gets no row", async () => {
      const { cwd, remote } = made();
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([{ type: "workflow-failed", workflow: "debug", at: new Date().toISOString() }]),
      );
      const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
      expect(r.code).toBe(0);
      expect(runCommitRows(remote)).toEqual([]);
    });

    it("a DONE run gets no row", async () => {
      const { cwd, remote } = made();
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([{ type: "workflow-done", workflow: "debug", at: new Date().toISOString() }]),
      );
      const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
      expect(r.code).toBe(0);
      expect(runCommitRows(remote)).toEqual([]);
    });
  });

  it("failed handover from dev removes the record and keeps recorded paths", async () => {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a" }]));
    git(cwd, "add", "docs/decisions.jsonl");
    git(cwd, "commit", "-qm", "ledger");
    git(cwd, "push", "-q", "origin", "dev");
    const start = Date.now() - 1000;
    // A foreign row that looks like the run's own: same workflow, inside the run's window.
    fs.appendFileSync(
      path.join(cwd, "docs/decisions.jsonl"),
      jsonl([{ key: "foreign", workflow: "debug", ts: start + 1 }]),
    );
    fs.mkdirSync(path.dirname(recordAt(cwd)), { recursive: true });
    fs.writeFileSync(
      recordAt(cwd),
      JSON.stringify({
        fid: FID,
        branch: "dev",
        startSha: git(cwd, "rev-parse", "HEAD"),
        originSha: git(cwd, "rev-parse", "HEAD"),
        aheadAtStart: 0,
        paths: [
          {
            path: "docs/decisions.jsonl",
            hash: git(cwd, "hash-object", "--", "docs/decisions.jsonl"),
            lines: 2,
          },
        ],
        commits: [],
      }),
    );
    fs.appendFileSync(
      path.join(cwd, "docs/decisions.jsonl"),
      jsonl([{ key: "mine", workflow: "debug", ts: start + 2 }]),
    );
    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
    expect(r.code).toBe(0);
    expect(fs.existsSync(recordAt(cwd))).toBe(false);
    const left = fs.readFileSync(path.join(cwd, "docs/decisions.jsonl"), "utf-8");
    expect(left).toContain('"foreign"');
    expect(left).not.toContain('"mine"');
    const onDev = git(remote, "show", "dev:docs/decisions.jsonl");
    expect(onDev).toContain('"mine"');
    expect(onDev).not.toContain('"foreign"');
  });
});

describe("bkit workflows input", () => {
  const input = (workflow: string, ...extra: string[]) => [
    "workflows",
    "input",
    `--workflow=${workflow}`,
    `--fid=${FID}`,
    `--month=${M}`,
    "--run=2",
    "--prompt-file=s/prompt.md",
    ...extra,
  ];

  function withIssue() {
    const cwd = repo();
    write(cwd, "s/prompt.md", "/bkit-design #12\n\nplease\n");
    write(cwd, "s/issue-description.md", "The ask.\n");
    write(
      cwd,
      "s/issue-comments.json",
      JSON.stringify([
        { body: "later", createdAt: "2026-10-02T00:00:00Z" },
        { body: "###### bkit:generated\n### Step 1", createdAt: "2026-10-01T12:00:00Z" },
        { body: "earlier", createdAt: "2026-10-01T00:00:00Z" },
      ]),
    );
    return cwd;
  }
  const ISSUE = [
    "--description-file=s/issue-description.md",
    "--comments-file=s/issue-comments.json",
  ];

  const PROMPT =
    "## Session Prompt — this run's, newer than everything below\n\n/bkit-design #12\n\nplease\n";
  /** The author date git records for the last commit of `rel`, in UTC. */
  const authored = (cwd: string, rel: string) =>
    new Date(git(cwd, "log", "-1", "--format=%aI", "--", rel)).toISOString();
  const commitAt = (cwd: string, rel: string, at: string) => {
    git(cwd, "add", "--", rel);
    spawnSync("git", ["commit", "-qm", rel, "--", rel], {
      cwd,
      env: { ...process.env, GIT_AUTHOR_DATE: at, GIT_COMMITTER_DATE: at },
    });
  };

  it("writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated", async () => {
    const cwd = withIssue();
    const r = await run(cwd, input("design", ...ISSUE));
    expect(r.code).toBe(0);
    const rel = `${REL}/design-input-2.md`;
    const text = fs.readFileSync(path.join(cwd, rel), "utf-8");
    expect(r.json).toEqual({ path: rel, bytes: Buffer.byteLength(text), newerThanPlan: 0 });
    expect(text).toBe(
      `${PROMPT}\n## Issue description — oldest\n\nThe ask.\n\n` +
        "## Issue comment — posted 2026-10-01T00:00:00.000Z\n\nearlier\n\n" +
        "## Issue comment — posted 2026-10-02T00:00:00.000Z\n\nlater\n",
    );
  });

  it("the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest", async () => {
    const cwd = withIssue();
    write(
      cwd,
      "s/issue-comments.json",
      JSON.stringify([
        { body: "dropped", createdAt: "2026-10-01T00:00:00Z" },
        {
          body: "also dropped\n###### bkit:ignore-earlier\nkept",
          createdAt: "2026-10-02T00:00:00Z",
        },
        "undated",
      ]),
    );
    await run(cwd, input("design", ...ISSUE));
    expect(fs.readFileSync(path.join(cwd, REL, "design-input-2.md"), "utf-8")).toBe(
      `${PROMPT}\n## Issue comment — posted 2026-10-02T00:00:00.000Z\n\nkept\n\n` +
        "## Issue comment — no date, counts as oldest\n\nundated\n",
    );
  });

  it("a run with no issue holds the prompt alone", async () => {
    const cwd = withIssue();
    await run(cwd, input("design"));
    expect(fs.readFileSync(path.join(cwd, REL, "design-input-2.md"), "utf-8")).toBe(PROMPT);
  });

  it("plan appends the parent design and the audit reports in order, each dated; a missing one exits 13", async () => {
    const cwd = withIssue();
    write(cwd, "docs/plans/202606/9-parent-design.md", "# Design\n");
    commitAt(cwd, "docs/plans/202606/9-parent-design.md", "2026-09-30T08:00:00+10:00");
    write(cwd, "docs/audits/a.md", "A report\n");
    write(cwd, "docs/audits/b.md", "B report\n");
    const r = await run(
      cwd,
      input(
        "plan",
        "--design=docs/plans/202606/9-parent-design.md",
        "--audit=docs/audits/b.md",
        "--audit=docs/audits/a.md",
      ),
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, REL, "plan-input-2.md"), "utf-8")).toBe(
      `${PROMPT}\n` +
        "## Design — docs/plans/202606/9-parent-design.md — last committed 2026-09-29T22:00:00.000Z\n\n# Design\n\n" +
        "## Audit Report — docs/audits/b.md — uncommitted changes, newer than any commit\n\nB report\n\n" +
        "## Audit Report — docs/audits/a.md — uncommitted changes, newer than any commit\n\nA report\n",
    );
    const missing = await run(cwd, input("plan", "--design=docs/plans/202606/gone.md"));
    expect(missing.code).toBe(13);
    expect((await run(cwd, input("plan", "--audit=docs/audits/gone.md"))).code).toBe(13);
  });

  it("--plan is appended when the file exists and skipped when it does not", async () => {
    const cwd = withIssue();
    write(cwd, `docs/plans/${M}/${FID}-plan.md`, "# Plan\n");
    await run(cwd, input("build", `--plan=docs/plans/${M}/${FID}-plan.md`));
    expect(fs.readFileSync(path.join(cwd, REL, "build-input-2.md"), "utf-8")).toContain(
      `## Plan — docs/plans/${M}/${FID}-plan.md — uncommitted changes, newer than any commit\n\n# Plan\n`,
    );
    const r = await run(cwd, input("ship", `--plan=docs/plans/${M}/none.md`));
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, REL, "ship-input-2.md"), "utf-8")).not.toContain(
      "## Plan",
    );
  });

  it("newerThanPlan counts the comments posted after the plan's last commit, by author date", async () => {
    const cwd = withIssue();
    const plan = `docs/plans/${M}/${FID}-plan.md`;
    write(cwd, plan, "# Plan\n");
    commitAt(cwd, plan, "2026-10-01T06:00:00Z");
    // A rebase rewrites the committer date; the author date stays the plan's own.
    expect(authored(cwd, plan)).toBe("2026-10-01T06:00:00.000Z");
    const r = await run(cwd, input("build", ...ISSUE, `--plan=${plan}`));
    expect(r.json).toMatchObject({ newerThanPlan: 1 });
    expect(fs.readFileSync(path.join(cwd, REL, "build-input-2.md"), "utf-8")).toContain(
      `## Plan — ${plan} — last committed 2026-10-01T06:00:00.000Z\n`,
    );
    // Uncommitted edits make the plan the newest text: nothing is newer.
    write(cwd, plan, "# Plan, edited\n");
    expect((await run(cwd, input("build", ...ISSUE, `--plan=${plan}`))).json).toMatchObject({
      newerThanPlan: 0,
    });
  });

  it("a missing prompt file exits 13", async () => {
    const cwd = repo();
    expect((await run(cwd, input("design"))).code).toBe(13);
  });

  const GRILL = "# Grill\n\n## Grill decisions\n\n- Ship it behind a flag.\n";
  const occurrences = (text: string, part: string) => text.split(part).length - 1;

  it("a rebuilt design input keeps the owner-interview record appended after the first build", async () => {
    const cwd = withIssue();
    const rel = `${REL}/design-input-2.md`;
    await run(cwd, input("design", ...ISSUE));
    write(cwd, `${REL}/design-grill-2.md`, GRILL);
    fs.appendFileSync(path.join(cwd, rel), `\n${GRILL}`);
    const r = await run(cwd, input("design", ...ISSUE));
    const text = fs.readFileSync(path.join(cwd, rel), "utf-8");
    expect(text.endsWith(`\n\n${GRILL}`)).toBe(true);
    expect(occurrences(text, "## Grill decisions")).toBe(1);
    expect(r.json).toMatchObject({ path: rel, bytes: Buffer.byteLength(text) });
  });

  it("a grill file that was never appended is appended once, after a blank line", async () => {
    const cwd = withIssue();
    const rel = `${REL}/design-input-2.md`;
    write(cwd, `${REL}/design-grill-2.md`, GRILL);
    const r = await run(cwd, input("design"));
    const text = fs.readFileSync(path.join(cwd, rel), "utf-8");
    expect(text).toBe(`${PROMPT}\n${GRILL}`);
    expect(r.json).toMatchObject({ bytes: Buffer.byteLength(text) });
  });

  it("a workflow with no grill file writes exactly the sections", async () => {
    const cwd = withIssue();
    write(cwd, `${REL}/design-grill-2.md`, GRILL);
    const r = await run(cwd, input("plan"));
    const text = fs.readFileSync(path.join(cwd, REL, "plan-input-2.md"), "utf-8");
    expect(text).toBe(PROMPT);
    expect(r.json).toMatchObject({ bytes: Buffer.byteLength(PROMPT) });
  });
});

/** What `bkit tips --workflow=build` prints, under its heading; nothing when no tip fires. */
function tipsBlock(cwd: string): string[] {
  const tips = tipsText(false, "build", cwd);
  return tips === "" ? [] : ["## bkit Tips", tips];
}

describe("bkit workflows close --final-return", () => {
  function closable() {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2020-01-01T00:00:00Z",
          parentSha: base,
        },
      ]),
    );
    write(cwd, "out/build-summary.md", "# Build Summary\n\nAll green.\n");
    return cwd;
  }
  const PLAIN =
    "Would you like me to explain any of this in plain English? Then write 'yes, explain in plain english'.";

  it("prints the summary verbatim, the issue link, the suggested replies and the tips", async () => {
    const cwd = closable();
    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const session = path.join(common, "bkit-outbox", "sessions", "20261024T010203Z-0a1b2c3d");
    write(
      session,
      "issue-facts.json",
      JSON.stringify({ title: "Export CSV", url: "https://github.com/cbartens/bkit/issues/12" }),
    );
    const r = await run(
      cwd,
      wf(
        "close",
        "build",
        "--final-return",
        "--summary-file=out/build-summary.md",
        "--warning=No issue was found for this run.",
        "--suggest=Want me to ask you the open questions one by one?",
        `--session-dir=${session}`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.finalReturn).toBe(
      [
        "No issue was found for this run.",
        "# Build Summary\n\nAll green.",
        "[Export CSV](https://github.com/cbartens/bkit/issues/12)",
        "## Suggested Replies",
        "Want me to ask you the open questions one by one?",
        PLAIN,
        ...tipsBlock(cwd),
      ].join("\n\n"),
    );
    // The facts were read before the session folder went.
    expect(r.json.sessionRemoved).toBe(true);
  });

  it("without facts or a warning prints the summary, the replies and the tips only", async () => {
    const cwd = closable();
    const r = await run(
      cwd,
      wf("close", "build", "--final-return", "--summary-file=out/build-summary.md"),
    );
    expect(
      r.json.finalReturn.startsWith("# Build Summary\n\nAll green.\n\n## Suggested Replies\n\n"),
    ).toBe(true);
    expect(r.json.finalReturn).toContain(PLAIN);
  });

  it("puts each --line after the summary, in flag order", async () => {
    const cwd = closable();
    const r = await run(
      cwd,
      wf(
        "close",
        "build",
        "--final-return",
        "--summary-file=out/build-summary.md",
        "--line=First.",
        "--line=Second.",
      ),
    );
    expect(
      r.json.finalReturn.startsWith(
        "# Build Summary\n\nAll green.\n\nFirst.\n\nSecond.\n\n## Suggested Replies",
      ),
    ).toBe(true);
  });

  it("refuses --final-return without --summary-file", async () => {
    const r = await run(closable(), wf("close", "build", "--final-return"));
    expect(r.code).toBe(2);
  });

  it("--summary prints the file and keeps a copy in --outbox", async () => {
    const cwd = closable();
    const outbox = path.join(cwd, "box");
    const r = await run(
      cwd,
      wf(
        "close",
        "build",
        "--final-return",
        "--summary=out/build-summary.md",
        "--summary-missing=PR was already merged — no ship summary this run.",
        `--outbox=${outbox}`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.finalReturn.startsWith("# Build Summary\n\nAll green.\n\n")).toBe(true);
    expect(fs.readFileSync(path.join(outbox, "build-summary.md"), "utf-8")).toBe(
      "# Build Summary\n\nAll green.\n",
    );
  });

  it("--summary on a missing file prints the --summary-missing line instead of exiting 13", async () => {
    const cwd = closable();
    const outbox = path.join(cwd, "box");
    write(cwd, "box/none.md", "stale summary from an earlier run\n");
    const r = await run(
      cwd,
      wf(
        "close",
        "build",
        "--final-return",
        "--summary=out/none.md",
        "--summary-missing=PR was already merged — no ship summary this run.",
        `--outbox=${outbox}`,
      ),
    );
    expect(r.code).toBe(0);
    expect(
      r.json.finalReturn.startsWith("PR was already merged — no ship summary this run.\n\n"),
    ).toBe(true);
    expect(fs.readFileSync(path.join(outbox, "none.md"), "utf-8")).toBe(
      "PR was already merged — no ship summary this run.\n",
    );
  });

  it("--summary and --summary-file are exclusive; --summary needs --summary-missing", async () => {
    const cwd = closable();
    const both = wf(
      "close",
      "build",
      "--final-return",
      "--summary=out/build-summary.md",
      "--summary-file=out/build-summary.md",
      "--summary-missing=x",
    );
    expect((await run(cwd, both)).code).toBe(2);
    const bare = wf("close", "build", "--final-return", "--summary=out/build-summary.md");
    expect((await run(cwd, bare)).code).toBe(2);
  });

  it("a missing summary file exits 13 before anything is written", async () => {
    const cwd = closable();
    const r = await run(cwd, wf("close", "build", "--final-return", "--summary-file=out/none.md"));
    expect(r.code).toBe(13);
    expect(rows(statusOf(cwd)).map((x) => x.type)).toEqual(["workflow-started"]);
  });
});

describe("--session-dir on fail / close", () => {
  const sessionIn = (cwd: string) => {
    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const dir = path.join(common, "bkit-outbox", "sessions", "20261024T010203Z-0a1b2c3d");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "prompt.md"), "p\n");
    return dir;
  };

  it("fail deletes the run's session folder", async () => {
    const cwd = repo();
    const dir = sessionIn(cwd);
    const r = await run(cwd, wf("fail", "build", `--session-dir=${dir}`));
    expect(r.code).toBe(0);
    expect(r.json.sessionRemoved).toBe(true);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("a folder outside the outbox sessions folder is kept", async () => {
    const cwd = repo();
    write(cwd, "keep/prompt.md", "p\n");
    const r = await run(cwd, wf("fail", "build", "--session-dir=keep"));
    expect(r.json.sessionRemoved).toBe(false);
    expect(fs.existsSync(path.join(cwd, "keep/prompt.md"))).toBe(true);
    expect(r.err).toContain("not a session folder");
  });

  it("without --session-dir prints no sessionRemoved", async () => {
    const r = await run(repo(), wf("fail", "build"));
    expect(r.json).not.toHaveProperty("sessionRemoved");
  });
});

describe("bkit workflows summary", () => {
  const SFID = "682-summary-verb";
  const SREL = `docs/plans/${M}/logs/${SFID}`;
  const START = "2020-01-01T00:00:00Z";
  const START_MS = Date.parse(START);
  const done = (step: string, at: string, extra: object = {}) => ({
    type: "step-done",
    workflow: "build",
    step,
    status: "DONE",
    at,
    attempt: 1,
    ...extra,
  });
  const task = (n: number, ticked: boolean) =>
    [
      `<!-- bkit:task ${n} start -->`,
      `- [${ticked ? "x" : " "}] **TASK ${n}:** Do ${n}.`,
      "  - **DONE WHEN:** done.",
      "  - **TEST FIRST:**",
      `    - \`a.test.ts\` \`t${n}\``,
      `<!-- bkit:task ${n} end -->`,
    ].join("\n");
  /** A plan holding `tasks` in GROUP 1. */
  const planOf = (...tasks: string[]) =>
    `# Plan\n\n<!-- bkit:group 1 start -->\n### GROUP 1: Work\n${tasks.join("\n")}\n<!-- bkit:group 1 end -->\n`;

  /** A github-tracked tree with one build run's status rows. */
  function tree(steps: object[], plan?: string, workflow = "build") {
    const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-summary-")));
    dirs.push(cwd);
    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "github" } } }));
    write(
      cwd,
      `${SREL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow, at: START }, ...steps]),
    );
    if (plan !== undefined) write(cwd, `docs/plans/${M}/${SFID}-plan.md`, plan);
    return cwd;
  }
  const summarize = (cwd: string, workflow = "build") =>
    run(cwd, [
      "workflows",
      "summary",
      `--workflow=${workflow}`,
      `--file=${path.join(cwd, SREL, "status.jsonl")}`,
    ]);

  it("passes publish into the summary input", async () => {
    const cwd = tree(
      [done("build-plan-verify", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
      planOf(task(1, true)),
    );
    const md = () => fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    const base = [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${path.join(cwd, SREL, "status.jsonl")}`,
    ];
    expect((await run(cwd, [...base, "--publish=false"])).code).toBe(0);
    expect(md()).toContain("Publish: held");
    expect(md()).toContain("Docs: not synced");
    expect((await run(cwd, [...base, "--publish=true"])).code).toBe(0);
    expect(md()).toContain("Publish: pr");
    expect((await run(cwd, base)).code).toBe(0);
    expect(md()).toContain("Publish: pr");
    expect((await run(cwd, [...base, "--publish=maybe"])).code).toBe(2);
  });

  it("lists ship-failure rows from a run started before their removal", async () => {
    const cwd = tree(
      [
        done("ship-merge-pr", "2020-01-01T00:10:00Z", { workflow: "ship" }),
        done("ship-failure-diagnose", "2020-01-01T00:11:00Z", { workflow: "ship" }),
        done("ship-failure-remediate", "2020-01-01T00:12:00Z", {
          workflow: "ship",
          verdict: "PASS",
          strategy: "STANDARD",
        }),
      ],
      undefined,
      "ship",
    );
    const r = await summarize(cwd, "ship");
    expect(r.code).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
    expect(md).toContain("ship-failure-diagnose");
    expect(md).toContain("ship-failure-remediate");
  });

  it("counts an assumed item in an engine file once", async () => {
    const decisionRel = `${SREL}/build-decision-1-1.md`;
    const orchestrator = [
      "Question: CHALLENGE",
      "From: challenge",
      "",
      "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the caller already caps it",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const answer = (workflow: string, at: string, extra: object) => ({
      type: "decision-answer",
      workflow,
      at,
      file: decisionRel,
      q: 1,
      ...extra,
    });
    const countsRow = {
      type: "decision-counts",
      workflow: "build",
      at: "2020-01-01T00:04:30Z",
      file: decisionRel,
    };
    const assumedRow = answer("build", "2020-01-01T00:05:00Z", {
      answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
      by: "headless",
      assumed: true,
    });
    const shipRow = answer("ship", "2020-01-01T00:11:00Z", {
      answer: "Accept — confirmed at ship",
      by: "owner",
    });

    // A ship summary: the assumed item is read once, from its row, with no -engine.md file.
    const shipTree = tree(
      [countsRow, assumedRow, done("ship-merge-pr", "2020-01-01T00:10:00Z", { workflow: "ship" })],
      undefined,
      "ship",
    );
    write(shipTree, decisionRel, orchestrator);
    const r = await summarize(shipTree, "ship");
    expect(r.code).toBe(0);
    expect(r.json.reasons).toContain("shipped with 1 assumed item(s) the owner did not confirm");
    expect(fs.existsSync(path.join(shipTree, `${SREL}/build-decision-1-1-engine.md`))).toBe(false);

    // A build summary: a ship answer row for the same question is not a build answer, so the
    // item stays assumed and is counted once as accepted without the owner.
    const buildTree = tree(
      [
        done("build-plan-verify", "2020-01-01T00:04:00Z", { verdict: "PASS", failures: 0 }),
        countsRow,
        done("build-decision", "2020-01-01T00:06:00Z", { artifacts: [decisionRel] }),
        assumedRow,
        shipRow,
      ],
      planOf(task(1, true)),
    );
    write(buildTree, decisionRel, orchestrator);
    const b = await summarize(buildTree);
    expect(b.code).toBe(0);
    expect(b.json.reasons).toContain(
      "1 item(s) accepted without the owner (assumed; ship asks to confirm)",
    );
    expect(b.json.reasons).not.toContain("1 item(s) accepted at the Decision Pause");
  });

  it("summary is FAIL when a plan task is not done", async () => {
    const cwd = tree(
      [done("build-plan-verify", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
      planOf(task(1, true), task(2, false)),
    );
    const r = await summarize(cwd);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("FAIL");
    expect(r.json.failures).toBeGreaterThanOrEqual(1);
    expect(r.json.file).toBe(`${SREL}/build-summary.md`);
    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    expect(md.startsWith("Verdict: FAIL\nFailures: ")).toBe(true);
    expect(md).toContain("<!-- verdict:end -->");
  });

  it("summary is CONCERNS when a deferral was written", async () => {
    const cwd = tree(
      [done("build-plan-verify", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
      planOf(task(1, true)),
    );
    write(
      cwd,
      "docs/deferrals.jsonl",
      jsonl([
        { kind: "deferral", key: "old", by: { workflow: "build" }, ts: START_MS - 1 },
        { kind: "deferral", key: "new", by: { workflow: "build" }, ts: START_MS + 5 },
      ]),
    );
    const r = await summarize(cwd);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("CONCERNS");
    expect(r.json.failures).toBe(0);
  });

  const withOwnerPlanReview = (cwd: string) => {
    const decRel = `${SREL}/build-decision-1-1.md`;
    write(
      cwd,
      decRel,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "",
        "**Q1 — Plan review:** Review the plan summary before proceeding?",
        "A) Accept — I have reviewed the plan",
        "B) Stop — pause and adjust the plan",
        "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );
    fs.appendFileSync(
      path.join(cwd, SREL, "status.jsonl"),
      jsonl([
        {
          type: "decision-counts",
          workflow: "build",
          at: "2020-01-01T00:00:10Z",
          file: decRel,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2020-01-01T00:00:20Z",
          file: decRel,
          q: 1,
          answer: "A",
          by: "owner",
          assumed: false,
        },
      ]),
    );
  };

  it("a deferral closed later no longer lowers the verdict, while its history stays on disk", async () => {
    const cwd = tree([], planOf(task(1, true)));
    withOwnerPlanReview(cwd);
    const ledger = jsonl([
      {
        kind: "deferral",
        key: "fixed",
        by: { workflow: "build" },
        ts: START_MS + 5,
        status: "OPEN",
      },
      {
        kind: "deferral",
        key: "fixed",
        by: { workflow: "utility" },
        ts: START_MS + 10,
        status: "CLOSED",
      },
    ]);
    write(cwd, "docs/deferrals.jsonl", ledger);
    const r = await summarize(cwd);
    expect(r.json.verdict).toBe("PASS");
    expect(fs.readFileSync(path.join(cwd, "docs/deferrals.jsonl"), "utf-8")).toBe(ledger);
  });

  it("recomputes the verdict from resolved work without rewriting the earlier summary event", async () => {
    const cwd = tree(
      [
        done("build-plan-tasks", "2020-01-01T00:01:00Z", { verdict: "FAIL", group: 1 }),
        done("build-summary", "2020-01-01T00:02:00Z", { verdict: "FAIL" }),
        done("build-plan-verify", "2020-01-01T00:03:00Z", { verdict: "PASS", group: 1 }),
      ],
      planOf(task(1, true)),
    );
    withOwnerPlanReview(cwd);
    const before = fs.readFileSync(path.join(cwd, SREL, "status.jsonl"), "utf-8");
    const r = await summarize(cwd);
    expect(r.json.verdict).toBe("PASS");
    expect(fs.readFileSync(path.join(cwd, SREL, "status.jsonl"), "utf-8")).toBe(before);
    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    expect(md).toContain("build-plan-tasks (group 1) FAIL, resolved by build-plan-verify");
    expect(md).toContain("build-summary | FAIL");
  });

  it("prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved", async () => {
    const decisionRel = `${SREL}/build-decision-1-1.md`;
    const verifyRel = `${SREL}/build-verify-10-1.md`;
    const block = (n: number) => task(n, true);
    const plan = [
      "# Plan",
      "",
      `<!-- bkit:group 9 start -->\n### GROUP 9: Work\n${block(41)}\n<!-- bkit:group 9 end -->`,
      `<!-- bkit:group 10 start -->\n### GROUP 10: Fix\n${block(42)}\n<!-- bkit:group 10 end -->`,
      "",
    ].join("\n");
    const scope = "src/a.test.ts";
    const cwd = tree(
      [
        done("build-plan-tasks", "2020-01-01T00:01:00Z", { verdict: "FAIL", group: 9 }),
        done("build-plan-verify", "2020-01-01T00:02:00Z", { verdict: "FAIL", group: 9 }),
        done("build-plan-gaps-remediate", "2020-01-01T00:03:00Z", { verdict: "FAIL", group: 9 }),
        done("build-decision", "2020-01-01T00:04:00Z", {
          route: "verify",
          artifacts: [decisionRel],
        }),
        done("build-plan-tasks", "2020-01-01T00:05:00Z", { verdict: "PASS", group: 10 }),
        done("build-plan-verify", "2020-01-01T00:06:00Z", {
          verdict: "PASS",
          failures: 0,
          group: 10,
          artifacts: [verifyRel],
        }),
        done("build-run-tests", "2020-01-01T00:07:00Z", {
          verdict: "FAIL",
          failures: 1,
          scope,
        }),
        done("build-failure-remediate", "2020-01-01T00:08:00Z", { verdict: "FAIL" }),
        done("build-run-tests", "2020-01-01T00:09:00Z", {
          verdict: "PASS",
          failures: 0,
          attempt: 2,
          scope,
        }),
      ],
      plan,
    );
    write(
      cwd,
      decisionRel,
      [
        "Status: DECIDED",
        "Question: VERIFY_GAPS",
        "From: verify",
        "Pause step: 8",
        "Plan: docs/plans/p-plan.md",
        "Group: 9",
        "Verify attempt: 2",
        "",
        "**Q1 — Gap one:** accept it?",
        "Options: A) Accept / B) Fix now",
        "Recommended: A) Accept — minor",
        "Decision: Accept — minor",
        "",
        "**Q2 — Gap two:** fix it?",
        "Options: A) Accept / B) Fix now",
        "Recommended: B) Fix now — real",
        "Decision: Fix now",
        "Fix task: 42",
        "",
      ].join("\n"),
    );
    write(cwd, verifyRel, "Verdict: PASS\nTasks: 42\n<!-- verdict:end -->\n");
    const r = await summarize(cwd);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("CONCERNS");
    expect(r.json.failures).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    expect(md.split("## Resolved Findings")[1]!.split("## ")[0]!).toContain(
      "build-decision-1-1.md",
    );
  });

  it("summary recommends /bkit-debug on FAIL", async () => {
    const failed = tree(
      [done("build-run-tests", "2020-01-01T00:10:00Z", { verdict: "FAIL", failures: 2 })],
      planOf(task(1, true)),
    );
    const r = await summarize(failed);
    expect(r.json.verdict).toBe("FAIL");
    expect(r.json.nextStep).toBe("/bkit-debug #682");

    const passed = tree(
      [done("build-run-tests", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
      planOf(task(1, true)),
    );
    withOwnerPlanReview(passed);
    const p = await summarize(passed);
    expect(p.json.verdict).toBe("PASS");
    expect(p.json.nextStep).toBe("/bkit-ship #682");
  });

  it("summary reports the last attempt", async () => {
    const cwd = tree(
      [
        done("build-plan-verify", "2020-01-01T00:10:00Z", {
          verdict: "FAIL",
          failures: 1,
          group: 1,
        }),
        done("build-plan-verify", "2020-01-01T00:20:00Z", {
          verdict: "PASS",
          failures: 0,
          group: 1,
          attempt: 2,
        }),
      ],
      planOf(task(1, true)),
    );
    const r = await summarize(cwd);
    expect(r.json.verdict).not.toBe("FAIL");
    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    const line = md.split("\n").find((l) => l.startsWith("| build-plan-verify"));
    expect(line).toMatch(/\| PASS \| 0 \| 2 \|/);
  });

  it("summary is CONCERNS when a step recorded CONCERNS", async () => {
    const cwd = tree(
      [done("build-plan-verify-holistic", "2020-01-01T00:10:00Z", { verdict: "CONCERNS" })],
      planOf(task(1, true)),
    );
    const r = await summarize(cwd);
    expect(r.json.verdict).toBe("CONCERNS");
    expect(r.json.reasons).toContain("build-plan-verify-holistic CONCERNS");
  });

  it("a design summary carries the organised design's open questions", async () => {
    const cwd = tree([]);
    write(
      cwd,
      `${SREL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "design", at: START }]),
    );
    write(
      cwd,
      `${SREL}/design-v3-organised.md`,
      "# Design\n\n## Risks & Open Questions\n\n- Which store? Recommended: A.\n\n## Suggested Workstreams\n\nNone\n",
    );
    const r = await summarize(cwd, "design");
    expect(r.code).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "design-summary.md"), "utf-8");
    expect(md).toContain("## Open Questions\n\n- Which store? Recommended: A.\n");
  });

  it("ship reads the auto-decision rows of earlier runs in the status file", async () => {
    const cwd = tree([]);
    const choice = (workflow: string, at: string, point: string, extra: object = {}) => ({
      type: "decision-answer",
      workflow,
      at,
      point,
      question: `the ${point} question`,
      chose: `the ${point} choice`,
      reason: "the recommendation",
      why: "ask:false",
      runtime: "LOCAL",
      assumed: false,
      ...extra,
    });
    write(
      cwd,
      `${SREL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "design", at: "2020-01-01T00:00:00Z" },
        choice("design", "2020-01-01T00:01:00Z", "design.grill", {
          artifact: `${SREL}/design-grill-1.md`,
          assumed: true,
        }),
        { type: "workflow-started", workflow: "build", at: "2020-01-02T00:00:00Z" },
        choice("build", "2020-01-02T00:01:00Z", "build.verify", {
          file: `${SREL}/build-decision-1-1.md`,
          q: 1,
          answer: "Fix now — recommended; applied without asking (LOCAL)",
          by: "headless",
        }),
        { type: "workflow-started", workflow: "debug", at: "2020-01-03T00:00:00Z" },
        choice("debug", "2020-01-03T00:01:00Z", "debug.fix"),
        { type: "workflow-started", workflow: "ship", at: "2020-01-04T00:00:00Z" },
      ]),
    );
    const r = await summarize(cwd, "ship");
    expect(r.code).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
    const section = md.split("## Decisions Taken Without You\n")[1]!.split("\n## ")[0]!;
    expect(section).toContain("design.grill");
    expect(section).toContain("build.verify");
    expect(section).toContain("debug.fix");
  });

  it("ship rolls up choice rows written after a resumed ship run started", async () => {
    const cwd = tree([]);
    write(
      cwd,
      `${SREL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "ship", at: "2020-01-04T00:00:00Z" },
        { type: "workflow-started", workflow: "debug", at: "2020-01-05T00:00:00Z" },
        {
          type: "decision-answer",
          workflow: "debug",
          at: "2020-01-05T00:01:00Z",
          point: "debug.fix",
          question: "the debug.fix question",
          chose: "the debug.fix choice",
          reason: "the recommendation",
          why: "ask:false",
          runtime: "LOCAL",
          assumed: false,
        },
      ]),
    );
    const r = await summarize(cwd, "ship");
    expect(r.code).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
    const section = md.split("## Decisions Taken Without You\n")[1]!.split("\n## ")[0]!;
    expect(section).toContain("debug.fix");
  });

  it("ship rolls up the settled-question rows of an earlier plan run", async () => {
    const cwd = tree([]);
    write(
      cwd,
      `${SREL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "plan", at: "2020-01-01T00:00:00Z" },
        {
          type: "decision-answer",
          workflow: "plan",
          at: "2020-01-01T00:01:00Z",
          point: "plan.questions",
          question: "Which format?",
          chose: "A) CSV",
          reason: "matches existing tools",
          why: "settled",
          assumed: false,
          evidence: "src/a.ts:2",
          runtime: "LOCAL",
        },
        { type: "workflow-started", workflow: "ship", at: "2020-01-04T00:00:00Z" },
      ]),
    );
    const r = await summarize(cwd, "ship");
    expect(r.code).toBe(0);
    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
    const section = md.split("## Decisions Taken Without You\n")[1]!.split("\n## ")[0]!;
    expect(section).toContain("plan.questions");
    expect(section).toContain("Which format?");
    expect(section).toContain("settled as A) CSV");
    expect(section).toContain("src/a.ts:2");
  });

  it("refuses a status file with no run of the workflow, and a missing one", async () => {
    const cwd = tree([]);
    expect((await summarize(cwd, "ship")).code).toBe(16);
    fs.rmSync(path.join(cwd, SREL, "status.jsonl"));
    expect((await summarize(cwd)).code).toBe(3);
    expect((await summarize(cwd, "release")).code).toBe(2);
  });

  it("workflows summary marks a build from an unreviewed plan as CONCERNS", async () => {
    const cwd = tree(
      [done("build-run-tests", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
      planOf(task(1, true)),
    );
    const r = await summarize(cwd);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("CONCERNS");
    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
    expect(md).toContain("Built from a plan you haven't reviewed");
  });
});

describe("bkit workflows start — the run's progress link", () => {
  const sessionWith = (cwd: string, name: string, id?: string) => {
    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const dir = path.join(common, "bkit-outbox", "sessions", name);
    fs.mkdirSync(dir, { recursive: true });
    if (id !== undefined) fs.writeFileSync(path.join(dir, "progress-id"), id);
    return dir;
  };

  it("start with --session-dir writes the session's link as progress on the workflow-started row", async () => {
    const cwd = repo();
    const dir = sessionWith(cwd, "20261024T010203Z-0a1b2c3d", "feedfacecafe0001");
    const r = await run(cwd, wf("start", "plan", `--session-dir=${dir}`));
    expect(r.code, r.err).toBe(0);
    const started = rows(statusOf(cwd)).filter((row) => row.type === "workflow-started");
    expect(started).toHaveLength(1);
    expect(started[0]?.progress).toBe(sessionPublication(cwd, dir, "plan")?.invocation);
    expect(started[0]?.progress).toEqual(expect.any(String));
  });

  it("a resumed start with another session keeps the run's first link", async () => {
    const cwd = repo();
    const first = sessionWith(cwd, "20261024T010203Z-0a1b2c3d", "feedfacecafe0001");
    const second = sessionWith(cwd, "20261024T010204Z-0a1b2c3e", "feedfacecafe0002");
    await run(cwd, wf("start", "plan", `--session-dir=${first}`));
    const r = await run(cwd, wf("start", "plan", `--session-dir=${second}`));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ resumed: true });
    const started = rows(statusOf(cwd)).filter((row) => row.type === "workflow-started");
    expect(started).toHaveLength(1);
    expect(started[0]?.progress).toBe(sessionPublication(cwd, first, "plan")?.invocation);
    expect(started[0]?.progress).not.toBe(sessionPublication(cwd, second, "plan")?.invocation);
  });

  it("start with a session folder that holds no progress id writes the row without progress and records association friction", async () => {
    const cwd = repo();
    const dir = sessionWith(cwd, "20261024T010203Z-0a1b2c3d");
    const r = await run(cwd, wf("start", "plan", `--session-dir=${dir}`));
    expect(r.code, r.err).toBe(0);
    const started = rows(statusOf(cwd)).filter((row) => row.type === "workflow-started");
    expect(started).toHaveLength(1);
    expect(started[0]).not.toHaveProperty("progress");
    expect(r.err).toContain("invocation association unavailable");
    const friction = fs.readFileSync(path.join(cwd, ".bkit/friction.jsonl"), "utf-8");
    expect(friction).toContain("comment-association");
  });
});

describe("bkit workflows close — build.planReviewed", () => {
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

  function closablePlanReview(answer: Record<string, unknown>) {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    const decRel = `${REL}/build-decision-1-1.md`;
    write(cwd, decRel, PLAN_DEC_TEXT);
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2020-01-01T00:00:00Z",
          parentSha: base,
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2020-01-01T00:00:10Z",
          file: decRel,
          provenance: 1,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: "2020-01-01T00:00:20Z",
          file: decRel,
          q: 1,
          answer: "A",
          ...answer,
        },
      ]),
    );
    write(cwd, "a.txt", "work\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "work");
    return cwd;
  }

  it("workflows close records build planReviewed false when assumed and true when owner reviewed", async () => {
    const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-close-home-")));
    dirs.push(home);
    vi.stubEnv("HOME", home);
    vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");

    const assumedCwd = closablePlanReview({ by: "headless", assumed: true });
    expect((await run(assumedCwd, wf("close", "build"))).code).toBe(0);
    const assumedOutcome = rows(path.join(assumedCwd, ".bkit/stats.jsonl")).find(
      (x) => x.kind === "outcome",
    );
    expect((assumedOutcome?.build as { planReviewed?: unknown } | undefined)?.planReviewed).toBe(
      false,
    );

    const ownerCwd = closablePlanReview({ by: "owner", assumed: false });
    expect((await run(ownerCwd, wf("close", "build"))).code).toBe(0);
    const ownerOutcome = rows(path.join(ownerCwd, ".bkit/stats.jsonl")).find(
      (x) => x.kind === "outcome",
    );
    expect((ownerOutcome?.build as { planReviewed?: unknown } | undefined)?.planReviewed).toBe(
      true,
    );
  });
});

describe("bkit workflows start & fail — manager escalate limits and Failure Path hand-off", () => {
  const setEscalate = (
    cwd: string,
    workflow: string,
    escalate: { ask: boolean; maxEscalate: number } | undefined,
  ) => {
    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")) as Record<
      string,
      unknown
    >;
    const bkit = (pkg.bkit ?? {}) as Record<string, unknown>;
    const workflows = (bkit.workflows ?? {}) as Record<string, unknown>;
    if (escalate === undefined) {
      delete workflows[workflow];
    } else {
      workflows[workflow] = {
        ...((workflows[workflow] as Record<string, unknown> | undefined) ?? {}),
        escalate,
      };
    }
    bkit.workflows = workflows;
    pkg.bkit = bkit;
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg, null, 2));
  };

  const markManaged = (cwd: string, runId = "manage-1") => {
    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const marker = path.join(common, "bkit-outbox", "manage", runId, "active");
    fs.mkdirSync(path.dirname(marker), { recursive: true });
    fs.writeFileSync(marker, "active\n");
    return marker;
  };

  const appendManagerFix = (cwd: string, workflow: string, episode: string) => {
    fs.appendFileSync(
      statusOf(cwd),
      `${JSON.stringify({
        type: "directed-fix",
        workflow,
        at: new Date().toISOString(),
        by: "manager",
        words: "unstick worker",
        episode,
        step: "build-plan-verify",
        attempt: 2,
        why: "fix",
        commit: "abc1234",
        files: ["src/a.ts"],
        fix: "applied fix",
        resume: "build-plan-verify attempt 3",
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "claude-sonnet-5-5",
        modelAfter: "claude-sonnet-5-5",
        redTest: "src/a.test.ts",
      })}\n`,
    );
  };

  const startedRow = (cwd: string, workflow: string) =>
    rows(statusOf(cwd)).find((r) => r.type === "workflow-started" && r.workflow === workflow);

  const frozenEscalateCap = (frozen: Record<string, unknown> | undefined) =>
    frozen?.maxEscalate ?? frozen?.max;

  it("workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent", async () => {
    const cwd = repo();
    setEscalate(cwd, "build", { ask: true, maxEscalate: 3 });
    const withSetting = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(withSetting.code, withSetting.err).toBe(0);
    const buildStarted = startedRow(cwd, "build");
    const frozen = (buildStarted?.limits as Record<string, Record<string, unknown>> | undefined)?.[
      "build.escalate"
    ];
    expect(frozen).toBeDefined();
    expect(frozen?.ask).toBe(true);
    expect(frozenEscalateCap(frozen)).toBe(3);

    const cwdAbsent = repo();
    setEscalate(cwdAbsent, "plan", undefined);
    const withoutSetting = await run(cwdAbsent, wf("start", "plan", `--month=${M}`));
    expect(withoutSetting.code, withoutSetting.err).toBe(0);
    const planStarted = startedRow(cwdAbsent, "plan");
    const planLimits = planStarted?.limits as Record<string, unknown> | undefined;
    expect(planLimits?.["plan.escalate"]).toBeUndefined();
  });

  it("workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged", async () => {
    // 1. Managed active run with remaining episodes -> exit 8, handoff: "manager", lock + status intact.
    const cwd = repo();
    setEscalate(cwd, "build", { ask: true, maxEscalate: 2 });
    const started = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    const lock = started.json.lock as { token: string; path: string };
    markManaged(cwd);

    const managed = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(managed.code, managed.err).toBe(8);
    expect(managed.json).toMatchObject({
      handoff: "manager",
      used: 0,
      max: 2,
      remaining: 2,
    });
    expect(typeof managed.json.message).toBe("string");
    expect(fs.existsSync(lock.path)).toBe(true);
    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);

    // 2. Managed pre-lock failure (no --token) -> unchanged normal Failure Path (exit 0).
    const preLock = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, "--next-step=/bkit-build 12"),
    );
    expect(preLock.code, preLock.err).toBe(0);

    // 3. Unmanaged active run -> unchanged normal Failure Path (exit 0, lock removed, workflow-failed written).
    const unmanagedCwd = repo();
    setEscalate(unmanagedCwd, "build", { ask: true, maxEscalate: 2 });
    const uStart = await run(unmanagedCwd, wf("start", "build", `--month=${M}`));
    expect(uStart.code, uStart.err).toBe(0);
    const uLock = uStart.json.lock as { token: string; path: string };
    const uFail = await run(
      unmanagedCwd,
      wf("fail", "build", `--month=${M}`, `--token=${uLock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(uFail.code, uFail.err).toBe(0);
    expect(fs.existsSync(uLock.path)).toBe(false);
    expect(rows(statusOf(unmanagedCwd)).some((r) => r.type === "workflow-failed")).toBe(true);
  });

  it("workflows fail stops with handoff owner and question at cap when ask is true", async () => {
    const cwd = repo();
    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
    const started = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    const lock = started.json.lock as { token: string; path: string };
    appendManagerFix(cwd, "build", "ep-1");
    markManaged(cwd);

    const atCap = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(atCap.code, atCap.err).toBe(8);
    expect(atCap.json).toMatchObject({
      handoff: "owner",
      used: 1,
      max: 1,
      remaining: 0,
      ask: true,
    });
    expect(typeof atCap.json.question).toBe("string");
    expect(atCap.json.question.length).toBeGreaterThan(0);
    expect(typeof atCap.json.grantCommand).toBe("string");
    expect(atCap.json.grantCommand).toContain("counters grant");
    expect(atCap.json.grantCommand).toContain("--point=build.escalate");
    expect(fs.existsSync(lock.path)).toBe(true);
    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
  });

  it("workflows fail enters Failure Path when manager declined or cap used up with ask false", async () => {
    // 1. Manager declined (--escalate-declined) enters normal Failure Path even when episodes remain.
    const cwdDeclined = repo();
    setEscalate(cwdDeclined, "build", { ask: true, maxEscalate: 2 });
    const start1 = await run(cwdDeclined, wf("start", "build", `--month=${M}`));
    expect(start1.code, start1.err).toBe(0);
    const lock1 = start1.json.lock as { token: string; path: string };
    markManaged(cwdDeclined);

    const declined = await run(
      cwdDeclined,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${lock1.token}`,
        "--next-step=/bkit-debug 12",
        "--escalate-declined",
      ),
    );
    expect(declined.code, declined.err).toBe(0);
    expect(fs.existsSync(lock1.path)).toBe(false);
    expect(rows(statusOf(cwdDeclined)).some((r) => r.type === "workflow-failed")).toBe(true);

    // 2. Cap used up with ask: false enters normal Failure Path.
    const cwdAskFalse = repo();
    setEscalate(cwdAskFalse, "build", { ask: false, maxEscalate: 1 });
    const start2 = await run(cwdAskFalse, wf("start", "build", `--month=${M}`));
    expect(start2.code, start2.err).toBe(0);
    const lock2 = start2.json.lock as { token: string; path: string };
    appendManagerFix(cwdAskFalse, "build", "ep-1");
    markManaged(cwdAskFalse);

    const exhausted = await run(
      cwdAskFalse,
      wf("fail", "build", `--month=${M}`, `--token=${lock2.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(exhausted.code, exhausted.err).toBe(0);
    expect(fs.existsSync(lock2.path)).toBe(false);
    expect(rows(statusOf(cwdAskFalse)).some((r) => r.type === "workflow-failed")).toBe(true);
  });

  it("workflows fail exits 17 loudly in managed run when escalate setting is missing", async () => {
    const cwd = repo();
    setEscalate(cwd, "build", undefined);
    const started = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    const lock = started.json.lock as { token: string; path: string };
    markManaged(cwd);

    const missing = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(missing.code, missing.err).toBe(17);
    expect(missing.err).toContain("bkit.workflows.build.escalate");
    expect(fs.existsSync(lock.path)).toBe(true);
    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
  });

  it("workflows fail rejects path-traversal --fid before resolving worktree or escalate settings", async () => {
    const cwd = repo();
    setEscalate(cwd, "build", undefined);
    const started = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    const lock = started.json.lock as { token: string; path: string };
    markManaged(cwd);

    // Sibling directory outside the repo that `path.join(root, ".worktrees", "../../<name>")` reaches.
    const outsideName = `outside-${path.basename(cwd)}`;
    const outside = path.join(path.dirname(cwd), outsideName);
    fs.mkdirSync(outside, { recursive: true });
    dirs.push(outside);
    fs.writeFileSync(
      path.join(outside, "package.json"),
      JSON.stringify({
        bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: 9 } } } },
      }),
    );

    const traversal = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=../../${outsideName}`,
      `--file=${statusOf(cwd)}`,
      `--month=${M}`,
      `--token=${lock.token}`,
      "--next-step=/bkit-debug 12",
    ]);
    expect(traversal.code, traversal.err).toBe(2);
    expect(traversal.json).toBeUndefined();
    expect(fs.existsSync(lock.path)).toBe(true);
    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);

    const invalidSlug = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=../escape",
      "--next-step=/bkit-debug 12",
    ]);
    expect(invalidSlug.code, invalidSlug.err).toBe(2);
  });

  it("isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories", () => {
    const cwdEmpty = repo();
    expect(isManagedRun(cwdEmpty)).toBe(false);

    // Symlinked parent directory under bkit-outbox/manage/ containing an active marker.
    const cwdSym = repo();
    const commonSym = git(cwdSym, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const targetDir = path.join(commonSym, "bkit-outbox", "target-run");
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, "active"), "active\n");
    const manageSym = path.join(commonSym, "bkit-outbox", "manage");
    fs.mkdirSync(manageSym, { recursive: true });
    fs.symlinkSync(targetDir, path.join(manageSym, "manage-sym"));
    expect(isManagedRun(cwdSym)).toBe(true);

    // Unreadable manage/<parent> directory (0o000) fails closed without throwing EACCES.
    const cwdPerm = repo();
    const commonPerm = git(cwdPerm, "rev-parse", "--path-format=absolute", "--git-common-dir");
    const managePerm = path.join(commonPerm, "bkit-outbox", "manage");
    const lockedParent = path.join(managePerm, "manage-locked");
    fs.mkdirSync(lockedParent, { recursive: true });
    fs.writeFileSync(path.join(lockedParent, "active"), "active\n");
    fs.chmodSync(lockedParent, 0o000);
    try {
      expect(isManagedRun(cwdPerm)).toBe(true);
    } finally {
      fs.chmodSync(lockedParent, 0o755);
    }

    // Unreadable manage/ directory itself (0o000) also fails closed without throwing EACCES.
    fs.chmodSync(managePerm, 0o000);
    try {
      expect(isManagedRun(cwdPerm)).toBe(true);
    } finally {
      fs.chmodSync(managePerm, 0o755);
    }
  });

  const runCounters = async (cwd: string, argv: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...argv, "--json"], [countersCommand], {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
  };

  it("workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    setEscalate(cwd, "ship", { ask: true, maxEscalate: 2 });
    setEscalate(wt, "ship", { ask: true, maxEscalate: 2 });

    const started = await run(wt, wf("start", "ship", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    expect(started.json.file).toBe(statusOf(wt));
    expect(fs.existsSync(statusOf(cwd))).toBe(false);
    const lock = started.json.lock as { token: string; path: string };

    markManaged(cwd);

    // Invoked from the main checkout without --file, matching bkit-ship.md Failure Path step 1.
    const handoff = await run(
      cwd,
      wf("fail", "ship", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(handoff.code, handoff.err).toBe(8);
    expect(handoff.json).toMatchObject({
      handoff: "manager",
      route: "manager-handoff",
      used: 0,
      max: 2,
      remaining: 2,
    });
    expect(fs.existsSync(lock.path)).toBe(true);
    expect(rows(statusOf(wt)).some((r) => r.type === "workflow-failed")).toBe(false);
  });

  it("workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
    setEscalate(wt, "build", { ask: true, maxEscalate: 1 });

    const started = await run(wt, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    const lock = started.json.lock as { token: string; path: string };
    appendManagerFix(wt, "build", "ep-1");
    markManaged(cwd);

    const atCap = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--file=${statusOf(wt)}`,
        `--month=${M}`,
        `--token=${lock.token}`,
        "--next-step=/bkit-debug 12",
      ),
    );
    expect(atCap.code, atCap.err).toBe(8);
    expect(atCap.json).toMatchObject({
      handoff: "owner",
      route: "ask-owner",
      used: 1,
      max: 1,
      remaining: 0,
    });

    const grantCommand = String(atCap.json.grantCommand);
    const expectedRel = `.worktrees/${FID}/${REL}/status.jsonl`;
    expect(grantCommand).toContain(`--file='${expectedRel}'`);
    expect(grantCommand).not.toContain(cwd);

    // Record owner-pause (escalate) and owner-answer (by=owner) after workflow-started, then execute grantCommand from cwd.
    const tPause = new Date(Date.now() + 2_000).toISOString();
    const tAnswer = new Date(Date.now() + 3_000).toISOString();
    fs.appendFileSync(
      statusOf(wt),
      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: tPause, reason: "escalate" })}\n${JSON.stringify({ type: "owner-answer", workflow: "build", at: tAnswer, by: "owner", answer: "Grant" })}\n`,
    );

    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
    expect(argv[0]).toBe("bkit");
    const granted = await runCounters(cwd, argv.slice(1));
    expect(granted.code, granted.err).toBe(0);
    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
    expect(rows(statusOf(wt))).toContainEqual(
      expect.objectContaining({ type: "allowance-granted", point: "build.escalate" }),
    );
  });

  it("workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
    setEscalate(wt, "build", { ask: true, maxEscalate: 1 });

    // Start the workflow in the main checkout so status.jsonl lives in cwd even though .worktrees/{FID} exists.
    const started = await run(cwd, wf("start", "build", `--month=${M}`));
    expect(started.code, started.err).toBe(0);
    expect(started.json.file).toBe(statusOf(cwd));
    const lock = started.json.lock as { token: string; path: string };
    appendManagerFix(cwd, "build", "ep-1");
    markManaged(cwd);

    const atCap = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
    );
    expect(atCap.code, atCap.err).toBe(8);
    expect(atCap.json).toMatchObject({
      handoff: "owner",
      route: "ask-owner",
      used: 1,
      max: 1,
      remaining: 0,
    });

    const grantCommand = String(atCap.json.grantCommand);
    const question = String(atCap.json.question);
    const expectedRel = `${REL}/status.jsonl`;
    expect(grantCommand).toContain(`--file='${expectedRel}'`);
    expect(grantCommand).not.toContain(cwd);
    expect(grantCommand).not.toContain(path.basename(cwd));
    expect(question).not.toContain(cwd);
    expect(question).not.toContain(path.basename(cwd));

    const tPause = new Date(Date.now() + 2_000).toISOString();
    const tAnswer = new Date(Date.now() + 3_000).toISOString();
    fs.appendFileSync(
      statusOf(cwd),
      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: tPause, reason: "escalate" })}\n${JSON.stringify({ type: "owner-answer", workflow: "build", at: tAnswer, by: "owner", answer: "Grant" })}\n`,
    );

    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
    expect(argv[0]).toBe("bkit");
    const granted = await runCounters(cwd, argv.slice(1));
    expect(granted.code, granted.err).toBe(0);
    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
  });
});

describe("artifactLinks", () => {
  it("leaves out files under build-run-*/", () => {
    const cwd = repo();
    write(cwd, `${REL}/build-summary.md`, "current\n");
    write(cwd, `${REL}/build-run-1/build-summary.md`, "archived\n");
    write(cwd, `${REL}/build-run-1/build-plan-tasks-1-log.md`, "archived\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "docs");
    const links = artifactLinks(cwd, "HEAD", M, FID, "build", "cbartens/bkit");
    expect(links.map((l) => l.path)).toEqual([`${REL}/build-summary.md`]);
    expect(links.some((l) => l.url.includes("build-run-"))).toBe(false);
  });
});
