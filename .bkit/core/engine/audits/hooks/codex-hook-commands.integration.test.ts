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
