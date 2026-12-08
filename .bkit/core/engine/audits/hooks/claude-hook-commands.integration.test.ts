// audits/hooks/claude-hook-commands.integration.test.ts — the shell commands in the INSTALLED
// `.claude/settings.json` find and run their scripts when Claude Code starts the hook in a
// subdirectory of the project, which it does after an agent `cd`s there: hooks run in the
// current directory, with `CLAUDE_PROJECT_DIR` set to the project root.
//
// A command whose script is missing exits 0 and prints nothing, so the exit code alone proves
// nothing. Each case asserts on the hook's stdout, and a control install with the scripts
// deleted pins the empty output.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { localLimit } from "../../../../../vitest.timeout-budget";

const CLI = path.resolve(".bkit/core/engine/cli.ts");

type Settings = {
  hooks: Record<string, { matcher?: string; hooks: { command: string }[] }[]>;
};

let parent: string;
let consumer: string;
let control: string;
let settings: Settings;

let counter = 0;
function newSession(): string {
  counter += 1;
  return `claude-cmd-${process.pid}-${counter}-${Math.random().toString(36).slice(2)}`;
}

/** The one installed command for `event` that runs `file`. */
function commandFor(event: string, file: string): string {
  const matches = (settings.hooks[event] ?? [])
    .flatMap((g) => g.hooks)
    .map((h) => h.command)
    .filter((c) => c.includes(file));
  expect(matches, `exactly one ${event} command for ${file}`).toHaveLength(1);
  return matches[0];
}

function git(cwd: string, args: string[]): void {
  const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
  expect(r.status, `git ${args.join(" ")}: ${r.stderr}`).toBe(0);
}

beforeAll(() => {
  // A space in the project path checks the quoting of `$CLAUDE_PROJECT_DIR`.
  parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-cmd-")));
  consumer = path.join(parent, "my project");
  fs.mkdirSync(path.join(consumer, "src"), { recursive: true });
  fs.writeFileSync(
    path.join(consumer, "package.json"),
    JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
    "utf-8",
  );
  fs.writeFileSync(path.join(consumer, "src", "index.ts"), "export const x = 1;\n", "utf-8");
  git(consumer, ["init", "-q", "-b", "main"]);
  const install = spawnSync(requireTsx(), [CLI, "install", "--claude", "--tracker=github"], {
    cwd: consumer,
    encoding: "utf-8",
    env: { ...process.env, NODE_NO_WARNINGS: "1" },
    timeout: 90_000,
  });
  expect(install.status, install.stderr).toBe(0);
  settings = JSON.parse(
    fs.readFileSync(path.join(consumer, ".claude", "settings.json"), "utf-8"),
  ) as Settings;

  // The same install with every hook script deleted.
  control = path.join(parent, "control project");
  fs.mkdirSync(path.join(control, "src"), { recursive: true });
  fs.cpSync(path.join(consumer, ".claude"), path.join(control, ".claude"), { recursive: true });
  fs.rmSync(path.join(control, ".claude", "hooks"), { recursive: true, force: true });
}, localLimit(120_000));

afterAll(() => {
  if (parent) fs.rmSync(parent, { recursive: true, force: true });
});

/** Run an installed command through `sh -c` in `cwd`, the way Claude Code runs it, and parse its stdout. */
function runCommand(
  command: string,
  project: string,
  cwd: string,
  payload: object,
): { status: number | null; stdout: string; json: Record<string, unknown> | null } {
  const res = spawnSync("sh", ["-c", command], {
    cwd,
    input: JSON.stringify({ cwd, ...payload }),
    encoding: "utf-8",
    env: {
      ...process.env,
      CLAUDE_PROJECT_DIR: project,
      BKIT_GATEGUARD: undefined,
      BKIT_READGUARD: undefined,
      BKIT_GUARDRAILS: undefined,
      LINEAR_ISSUE_ID: undefined,
      GITHUB_ISSUE_ID: undefined,
    },
  });
  const stdout = res.stdout.trim();
  return { status: res.status, stdout, json: stdout ? JSON.parse(stdout) : null };
}

type HookOutput = {
  hookSpecificOutput?: {
    permissionDecision?: string;
    permissionDecisionReason?: string;
    additionalContext?: string;
  };
};

const pushMain = (session: string) => ({
  session_id: session,
  hook_event_name: "PreToolUse",
  tool_name: "Bash",
  tool_input: { command: "git push origin main" },
});
const newFileEdit = (session: string) => ({
  session_id: session,
  hook_event_name: "PreToolUse",
  tool_name: "Write",
  tool_input: { file_path: path.join(consumer, "src", `brand-new-${++counter}.ts`), content: "" },
});
const readFile = (session: string) => ({
  session_id: session,
  hook_event_name: "PreToolUse",
  tool_name: "Read",
  tool_input: { file_path: path.join(consumer, "package.json") },
});

describe("installed Claude hook commands", () => {
  const sub = () => path.join(consumer, "src");

  it("guardrails: a production push run from a subdirectory still gets its verdict", () => {
    const r = runCommand(
      commandFor("PreToolUse", "bkit-guardrails.cjs"),
      consumer,
      sub(),
      pushMain(newSession()),
    );
    expect(r.status).toBe(0);
    expect((r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision).toBe("ask");
  });

  it("gateguard: a new-file write run from a subdirectory gets the one-time advisory", () => {
    const r = runCommand(
      commandFor("PreToolUse", "bkit-gateguard.cjs"),
      consumer,
      sub(),
      newFileEdit(newSession()),
    );
    expect(r.status).toBe(0);
    expect(JSON.stringify(r.json)).toContain("[bkit GateGuard]");
  });

  it("readguard: the identical repeat read run from a subdirectory gets the repeat-read note", () => {
    const command = commandFor("PreToolUse", "bkit-readguard.cjs");
    const session = newSession();
    const first = runCommand(command, consumer, sub(), readFile(session));
    expect(first.stdout).toBe("");
    const repeat = runCommand(command, consumer, sub(), readFile(session));
    expect(repeat.status).toBe(0);
    expect((repeat.json as HookOutput | null)?.hookSpecificOutput?.additionalContext).toContain(
      "package.json",
    );
  });

  it("preflight: SessionStart run from a subdirectory prints the rules-read advisory", () => {
    const r = runCommand(commandFor("SessionStart", "bkit-preflight.sh"), consumer, sub(), {
      session_id: newSession(),
      hook_event_name: "SessionStart",
      source: "startup",
    });
    expect(r.status).toBe(0);
    expect(JSON.stringify(r.json)).toContain(".agents/rules.md");
  });

  it("every bkit hook command reaches its script through CLAUDE_PROJECT_DIR", () => {
    const commands = Object.values(settings.hooks)
      .flat()
      .flatMap((g) => g.hooks)
      .map((h) => h.command)
      .filter((c) => /bkit-[a-z-]+\.(?:cjs|sh)/.test(c));
    expect(commands.length).toBeGreaterThan(0);
    for (const c of commands) {
      expect(c, c).toContain('"$CLAUDE_PROJECT_DIR"/.claude/hooks/');
      expect(c, c).not.toMatch(/(?<!"\/)\.claude\/hooks\//);
    }
  });

  it("control: with the scripts missing at the project root every guarded command prints nothing and exits 0", () => {
    const cwd = path.join(control, "src");
    const cases: [string, string, object][] = [
      ["PreToolUse", "bkit-guardrails.cjs", pushMain(newSession())],
      ["PreToolUse", "bkit-gateguard.cjs", newFileEdit(newSession())],
      ["PreToolUse", "bkit-readguard.cjs", readFile(newSession())],
      [
        "PreCompact",
        "bkit-readguard.cjs",
        { session_id: newSession(), hook_event_name: "PreCompact" },
      ],
      [
        "SessionStart",
        "bkit-cloud-bootstrap.sh",
        { session_id: newSession(), hook_event_name: "SessionStart" },
      ],
    ];
    for (const [event, file, payload] of cases) {
      const r = runCommand(commandFor(event, file), control, cwd, payload);
      expect(r.status, `${event} ${file}`).toBe(0);
      expect(r.stdout, `${event} ${file}`).toBe("");
    }
  });
});
