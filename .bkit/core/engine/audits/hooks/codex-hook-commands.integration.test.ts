// audits/hooks/codex-hook-commands.integration.test.ts — the shell commands in the INSTALLED
// `.codex/hooks.json` find and run their scripts when Codex starts in a subdirectory of the
// repository. Codex runs hook commands in the session's working directory and reads project
// hooks from every `.codex` layer between the project root and that directory, so the root's
// hooks fire there too; the commands resolve the scripts from the git root, falling back to
// the working directory outside a git repository.
//
// A command whose script is missing exits 0 and prints nothing, so each case asserts on the
// hook's stdout, and a control install with the scripts deleted pins the empty output.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { localLimit } from "../../../../../vitest.timeout-budget";

const CLI = path.resolve(".bkit/core/engine/cli.ts");

type HooksJson = {
  hooks: Record<string, { matcher?: string; hooks: { command: string }[] }[]>;
};

let parent: string;
let consumer: string;
let noGit: string;
let control: string;
let hooksJson: HooksJson;

let counter = 0;
function newSession(): string {
  counter += 1;
  return `codex-cmd-${process.pid}-${counter}-${Math.random().toString(36).slice(2)}`;
}

/** The installed `event` command that runs `file` (the first, for a file several groups share). */
function commandFor(event: string, file: string): string {
  const match = (hooksJson.hooks[event] ?? [])
    .flatMap((g) => g.hooks)
    .map((h) => h.command)
    .find((c) => c.includes(file));
  expect(match, `a ${event} command for ${file}`).toBeDefined();
  return match!;
}

function seed(dir: string): void {
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
    "utf-8",
  );
}

beforeAll(() => {
  // A space in the project path checks the quoting.
  parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-cmd-")));
  consumer = path.join(parent, "my project");
  seed(consumer);
  const init = spawnSync("git", ["init", "-q", "-b", "main"], { cwd: consumer, encoding: "utf-8" });
  expect(init.status, init.stderr).toBe(0);
  const install = spawnSync(requireTsx(), [CLI, "install", "--codex", "--tracker=github"], {
    cwd: consumer,
    encoding: "utf-8",
    env: { ...process.env, NODE_NO_WARNINGS: "1" },
    timeout: 90_000,
  });
  expect(install.status, install.stdout + install.stderr).toBe(0);
  hooksJson = JSON.parse(
    fs.readFileSync(path.join(consumer, ".codex", "hooks.json"), "utf-8"),
  ) as HooksJson;

  // The same install in a directory git does not know.
  noGit = path.join(parent, "no git project");
  seed(noGit);
  fs.cpSync(path.join(consumer, ".codex"), path.join(noGit, ".codex"), { recursive: true });

  // The same git install with every hook script deleted.
  control = path.join(parent, "control project");
  seed(control);
  spawnSync("git", ["init", "-q", "-b", "main"], { cwd: control, encoding: "utf-8" });
  fs.cpSync(path.join(consumer, ".codex"), path.join(control, ".codex"), { recursive: true });
  fs.rmSync(path.join(control, ".codex", "hooks"), { recursive: true, force: true });
}, localLimit(180_000));

afterAll(() => {
  if (parent) fs.rmSync(parent, { recursive: true, force: true });
});

/** Run an installed command through `sh -c` in `cwd`, the way Codex runs it, and parse its stdout. */
function runCommand(
  command: string,
  cwd: string,
  payload: object,
): { status: number | null; stdout: string; json: Record<string, unknown> | null } {
  const res = spawnSync("sh", ["-c", command], {
    cwd,
    input: JSON.stringify({ cwd, ...payload }),
    encoding: "utf-8",
    env: {
      ...process.env,
      BKIT_GATEGUARD: undefined,
      BKIT_READGUARD: undefined,
      BKIT_GUARDRAILS: undefined,
      GIT_DIR: undefined,
      GIT_WORK_TREE: undefined,
    },
  });
  const stdout = res.stdout.trim();
  return { status: res.status, stdout, json: stdout ? JSON.parse(stdout) : null };
}

type HookOutput = {
  hookSpecificOutput?: { permissionDecision?: string; additionalContext?: string };
};

const deniedShell = (session: string) => ({
  session_id: session,
  hook_event_name: "PreToolUse",
  tool_name: "Bash",
  tool_input: { command: "rm -rf /" },
});
const sessionStart = (session: string) => ({
  session_id: session,
  hook_event_name: "SessionStart",
  source: "startup",
});

describe("installed Codex hook commands", () => {
  it("guardrails: an always-denied command run from a subdirectory is denied", () => {
    const r = runCommand(
      commandFor("PreToolUse", "bkit-guardrails.cjs"),
      path.join(consumer, "src"),
      deniedShell(newSession()),
    );
    expect(r.status).toBe(0);
    expect((r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision).toBe("deny");
  });

  it("rules: SessionStart run from a subdirectory prints the rules-read advisory", () => {
    const r = runCommand(
      commandFor("SessionStart", "bkit-rules.cjs"),
      path.join(consumer, "src"),
      sessionStart(newSession()),
    );
    expect(r.status).toBe(0);
    expect(r.stdout).toContain(".agents/rules.md");
  });

  it("guardrails: outside a git repository the command run from the project root still finds its script", () => {
    const r = runCommand(
      commandFor("PreToolUse", "bkit-guardrails.cjs"),
      noGit,
      deniedShell(newSession()),
    );
    expect(r.status).toBe(0);
    expect((r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision).toBe("deny");
  });

  it("a subagent's first cat .env is held after the parent's hold", () => {
    // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
    // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json;
    // https://developers.openai.com/codex/hooks, Subagent hooks use the parent session id).
    const command = commandFor("PreToolUse", "bkit-guardrails.cjs");
    const cwd = path.join(consumer, "src");
    const session = newSession();
    const catEnv = {
      session_id: session,
      hook_event_name: "PreToolUse",
      tool_name: "Bash",
      tool_input: { command: "cat .env" },
    };
    const decision = (r: ReturnType<typeof runCommand>) =>
      (r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision;

    const parentFirst = runCommand(command, cwd, catEnv);
    expect(decision(parentFirst), parentFirst.stdout).toBe("deny");

    // The subagent shares the parent's session id: its own first call is still held.
    const subagentFirst = runCommand(command, cwd, { ...catEnv, agent_id: "sub-1" });
    expect(decision(subagentFirst)).toBe("deny");

    // The subagent's identical retry runs; the parent's retry runs too.
    expect(decision(runCommand(command, cwd, { ...catEnv, agent_id: "sub-1" }))).not.toBe("deny");
    expect(decision(runCommand(command, cwd, catEnv))).not.toBe("deny");
  });

  it("the parent's identical retry still runs", () => {
    // The parent carries no `agent_id`: its `cat .env` is held once, its identical retry runs.
    const command = commandFor("PreToolUse", "bkit-guardrails.cjs");
    const cwd = path.join(consumer, "src");
    const catEnv = {
      session_id: newSession(),
      hook_event_name: "PreToolUse",
      tool_name: "Bash",
      tool_input: { command: "cat .env" },
    };
    const decision = (r: ReturnType<typeof runCommand>) =>
      (r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision;

    const first = runCommand(command, cwd, catEnv);
    expect(decision(first), first.stdout).toBe("deny");
    const retry = runCommand(command, cwd, catEnv);
    expect(retry.status).toBe(0);
    expect(decision(retry), retry.stdout).not.toBe("deny");
  });

  it("a subagent retry logs session and agent separately in retries.jsonl", () => {
    const command = commandFor("PreToolUse", "bkit-guardrails.cjs");
    const cwd = path.join(consumer, "src");
    const session = newSession();
    const manageDir = path.join(consumer, ".git", "bkit-outbox", "manage", `run-${session}`);
    fs.mkdirSync(manageDir, { recursive: true });
    fs.writeFileSync(path.join(manageDir, "active"), "{}\n", "utf-8");
    const payload = {
      session_id: session,
      agent_id: "sub-1",
      hook_event_name: "PreToolUse",
      tool_name: "Bash",
      tool_input: { command: "cat .env" },
    };
    const decision = (r: ReturnType<typeof runCommand>) =>
      (r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision;
    try {
      expect(decision(runCommand(command, cwd, payload))).toBe("deny");
      expect(decision(runCommand(command, cwd, payload))).not.toBe("deny");

      const retriesPath = path.join(consumer, ".git", "bkit-outbox", "guard", "retries.jsonl");
      const rows = fs
        .readFileSync(retriesPath, "utf-8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      const match = rows.find((row) => String(row.session).startsWith(session));
      expect(match).toBeDefined();
      expect(match?.session).toBe(session);
      expect(match?.agent).toBe("sub-1");
      expect(match?.host).toBe("codex");

      const inboxPath = path.join(manageDir, "inbox.jsonl");
      const inboxRows = fs
        .readFileSync(inboxPath, "utf-8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      expect(inboxRows[0]?.worker).toBe("sub-1");
    } finally {
      fs.rmSync(manageDir, { recursive: true, force: true });
    }
  });

  it("control: with the scripts missing at the git root every command prints nothing and exits 0", () => {
    const cwd = path.join(control, "src");
    const commands = Object.values(hooksJson.hooks)
      .flat()
      .flatMap((g) => g.hooks)
      .map((h) => h.command);
    expect(commands.length).toBeGreaterThan(0);
    for (const command of commands) {
      const r = runCommand(command, cwd, deniedShell(newSession()));
      expect(r.status, command).toBe(0);
      expect(r.stdout, command).toBe("");
    }
  });
});
