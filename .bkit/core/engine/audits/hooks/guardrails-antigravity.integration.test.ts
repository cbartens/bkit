// audits/hooks/guardrails-antigravity.integration.test.ts — Antigravity shell and secret-read
// gates on the host's live-verified contract: stdin `{ conversationId, toolCall: { name:
// "run_command" | "view_file", args: { CommandLine, Cwd } | { AbsolutePath } } }`, stdout
// `{ decision, reason }`. Runs the hook as install generates it (shared parts spliced in).
import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { afterAll, describe, expect, it } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";
import { writeNetworkAllowlist } from "../../install/network-allowlist";
import { readTemplate } from "../../render/parts";

const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-antigravity-"));
afterAll(() => fs.rmSync(GENERATED, { recursive: true, force: true }));
const HOOK = path.join(GENERATED, "guardrails.cjs");
fs.writeFileSync(
  HOOK,
  readTemplate(path.resolve(".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs")),
);

let counter = 0;
function newConversation(): string {
  counter += 1;
  return `gr-ag-${process.pid}-${counter}-${Math.random().toString(36).slice(2)}`;
}

function run(
  command: string,
  conversationId = newConversation(),
  tool = "run_command",
): { decision?: string; reason?: string } {
  const res = spawnSync("node", [HOOK], {
    input: JSON.stringify({
      conversationId,
      toolCall: { name: tool, args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" } },
      workspacePaths: [GENERATED],
    }),
    encoding: "utf-8",
  });
  expect(res.status).toBe(0);
  return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
}

function view(
  file: string,
  conversationId = newConversation(),
  tool: "view_file" | "read_file" = "view_file",
): { decision?: string; reason?: string } {
  const args =
    tool === "read_file"
      ? { Path: file, toolAction: "Reading" }
      : { AbsolutePath: file, toolAction: "Viewing" };
  const res = spawnSync("node", [HOOK], {
    input: JSON.stringify({
      conversationId,
      toolCall: { name: tool, args },
      workspacePaths: [GENERATED],
    }),
    encoding: "utf-8",
  });
  expect(res.status).toBe(0);
  return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
}

describe("antigravity hooks.json — guardrails registration", () => {
  it("registers bkit-guardrails.cjs on view_file, read_file and run_command", () => {
    const hooks = JSON.parse(
      fs.readFileSync(path.resolve(".bkit/shared/.agents/plugins/bkit/hooks.json"), "utf-8"),
    ) as { hooks: { PreToolUse: { matcher: string; hooks: { command: string }[] }[] } };
    const groups = hooks.hooks.PreToolUse.filter((g) =>
      g.hooks.some((h) => h.command.includes("bkit-guardrails.cjs")),
    );
    expect(groups.map((g) => g.matcher)).toEqual(["view_file|read_file|run_command"]);
  });
});

describe("antigravity guardrails.cjs — secret-file reads (view_file + read_file)", () => {
  for (const tool of ["view_file", "read_file"] as const) {
    describe(tool, () => {
      it("denies private-key material every time", () => {
        const conversation = newConversation();
        const pem = path.join(GENERATED, "certs", "server.pem");
        expect(view(pem, conversation, tool).decision).toBe("deny");
        expect(view(pem, conversation, tool).decision).toBe("deny");
        expect(view(pem, newConversation(), tool).reason).toContain("private-key material");
        expect(
          view(path.join(GENERATED, "certs", "client.p12"), newConversation(), tool).decision,
        ).toBe("deny");
        expect(
          view(path.join(os.homedir(), ".ssh", "id_rsa"), newConversation(), tool).decision,
        ).toBe("deny");
      });

      it("refuses env / secrets files once, then lets the identical retry run", () => {
        for (const file of [".env", ".bkit/.env", ".env.local"]) {
          const conversation = newConversation();
          const first = view(path.join(GENERATED, file), conversation, tool);
          expect({ file, decision: first.decision }).toEqual({ file, decision: "deny" });
          expect(first.reason).toContain("secrets");
          const retry = view(path.join(GENERATED, file), conversation, tool);
          expect({ file, decision: retry.decision }).toEqual({ file, decision: "allow" });
        }
      });

      it("the identical .env retry passes guardrails and ReadGuard", () => {
        // Both hooks see every call: the refusal must leave nothing ReadGuard reads as a repeat.
        const readguard = path.join(GENERATED, "readguard.cjs");
        fs.writeFileSync(
          readguard,
          readTemplate(path.resolve(".bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs")),
        );
        const dir = fs.mkdtempSync(path.join(GENERATED, "rg-env-"));
        const envFile = path.join(dir, ".env");
        fs.writeFileSync(
          envFile,
          Array.from({ length: 50 }, (_, i) => `K${i}=v`).join("\n") + "\n",
        );
        const conversation = newConversation();
        const args = { Path: envFile, AbsolutePath: envFile, StartLine: 1, EndLine: 20 };
        const both = () => {
          const input = JSON.stringify({
            conversationId: conversation,
            toolCall: { name: tool, args },
            workspacePaths: [dir],
          });
          const call = (hook: string) => {
            const res = spawnSync("node", [hook], { input, encoding: "utf-8" });
            expect(res.status).toBe(0);
            return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
          };
          return { guardrails: call(HOOK), readguard: call(readguard) };
        };
        const first = both();
        expect(first.guardrails.decision).toBe("deny");
        const retry = both();
        expect(retry.guardrails.decision).toBe("allow");
        expect(retry.readguard).toEqual({ decision: "allow" });
      });

      it("allows ordinary files and the documented .env.example", () => {
        expect(view(path.join(GENERATED, "src", "index.ts"), newConversation(), tool)).toEqual({
          decision: "allow",
        });
        expect(view(path.join(GENERATED, ".env.example"), newConversation(), tool)).toEqual({
          decision: "allow",
        });
      });
    });
  }
});

describe("antigravity guardrails.cjs — Antigravity contract", () => {
  it("denies the deny tier every time", () => {
    const conversation = newConversation();
    expect(run("git push --force origin main", conversation).decision).toBe("deny");
    expect(run("git push --force origin main", conversation).decision).toBe("deny");
    expect(run("rm -rf /").reason).toContain("Blocked by bkit Antigravity guardrails");
  });

  it("denies the production tier every time, with the advice to use a host that can prompt", () => {
    const conversation = newConversation();
    for (const command of ["gh release delete v1.0.0", "gh pr merge 12 --squash"]) {
      for (const attempt of [1, 2]) {
        const r = run(command, conversation);
        expect(r.decision, `${command} #${attempt}`).toBe("deny");
        expect(r.reason).toContain("Blocked by bkit Antigravity guardrails");
        expect(r.reason).toContain("direct Claude Code or Cursor chat");
      }
    }
  });

  it("refuses a recoverable git command once; the identical retry passes", () => {
    const conversation = newConversation();
    const first = run("git reset HEAD~1", conversation);
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("(git reset)");
    expect(first.reason).toContain("Git, CI & Merges");
    expect(first.reason).toContain("Repeat the same call to proceed.");
    expect(run("git reset HEAD~1", conversation)).toEqual({ decision: "allow" });
  });

  it("refuses a shell read of a secret file once", () => {
    const r = run("cat .bkit/.env");
    expect(r.decision).toBe("deny");
    expect(r.reason).toContain("reads .bkit/.env");
    expect(r.reason).toContain("Repeat the same call to proceed.");
  });

  it("the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard", () => {
    const readguard = path.join(GENERATED, "readguard-multi.cjs");
    fs.writeFileSync(
      readguard,
      readTemplate(path.resolve(".bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs")),
    );
    const dir = fs.mkdtempSync(path.join(GENERATED, "rg-multi-env-"));
    const body = Array.from({ length: 50 }, (_, i) => `K${i}=v`).join("\n") + "\n";
    fs.writeFileSync(path.join(dir, ".env.example"), body);
    fs.writeFileSync(path.join(dir, ".env"), body);
    const conversation = newConversation();
    const both = () => {
      const input = JSON.stringify({
        conversationId: conversation,
        toolCall: {
          name: "run_command",
          args: { CommandLine: "cat .env.example .env", Cwd: dir, toolAction: "Run" },
        },
        workspacePaths: [dir],
      });
      const call = (hook: string) => {
        const res = spawnSync("node", [hook], { input, encoding: "utf-8" });
        expect(res.status).toBe(0);
        return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
      };
      return { guardrails: call(HOOK), readguard: call(readguard) };
    };
    const first = both();
    expect(first.guardrails.decision).toBe("deny");
    expect(first.readguard).toEqual({ decision: "allow" });
    const retry = both();
    expect(retry.guardrails.decision).toBe("allow");
    expect(retry.readguard).toEqual({ decision: "allow" });
  });

  it("delivers an advisory tier by denying once; the identical retry passes", () => {
    const conversation = newConversation();
    const first = run("sed -i '' 's/a/b/' src/index.ts", conversation);
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("edits files through the shell");
    expect(first.reason).toContain("Repeat the same call to proceed.");
    expect(run("sed -i '' 's/a/b/' src/index.ts", conversation)).toEqual({ decision: "allow" });
  });

  it("preserves stronger shell decisions and compound advice", () => {
    // A stronger decision is never downgraded by edit context beside it.
    const hard = run("git reset --hard HEAD~1 && sed -i s/a/b/ src/a.ts");
    expect(hard.decision).toBe("deny");
    expect(hard.reason).toContain("git reset --hard");
    expect(hard.reason).not.toContain("Repeat the same call to proceed.");
    expect(run("git push --force origin main; echo x > src/a.ts").decision).toBe("deny");
    const secret = run("cat .env > src/copy.ts");
    expect(secret.decision).toBe("deny");
    expect(secret.reason).toContain("secrets");

    // An allowed fetch cannot hide a following edit: both the notice and the edit
    // advice are delivered once, and the identical retry passes.
    const conversation = newConversation();
    const allowedFetch = "curl -s https://api.github.com/x > src/out.json";
    const first = run(allowedFetch, conversation);
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("edits files through the shell");
    expect(first.reason).toContain("src/out.json");
    expect(run(allowedFetch, conversation)).toEqual({ decision: "allow" });

    // A fetch off the allowlist beside an edit carries both notices.
    const both = run("curl https://evil.example/x > src/out2.json");
    expect(both.decision).toBe("deny");
    expect(both.reason).toContain("outbound fetch");
    expect(both.reason).toContain("edits files through the shell");
    expect(both.reason).toContain("src/out2.json");

    // Quiet sinks stay quiet, even beside an allowed fetch.
    expect(run("curl -s https://api.github.com/x > /dev/null")).toEqual({ decision: "allow" });
    expect(run("curl -s https://api.github.com/x > /tmp/response.log")).toEqual({
      decision: "allow",
    });
  });

  it("Antigravity does not hold node dist/cli.js --version", () => {
    expect(run("node dist/cli.js --version")).toEqual({ decision: "allow" });
    expect(run("python3 tools/gen.py")).toEqual({ decision: "allow" });
  });

  it("allows ordinary commands and other tools", () => {
    expect(run("pnpm test")).toEqual({ decision: "allow" });
    expect(run("rm -rf /", newConversation(), "view_file")).toEqual({ decision: "allow" });
  });

  it("fails open on malformed stdin", () => {
    const res = spawnSync("node", [HOOK], { input: "{not json", encoding: "utf-8" });
    expect(res.status).toBe(0);
    expect(JSON.parse(res.stdout)).toEqual({ decision: "allow" });
  });
});

describe("antigravity guardrails.cjs — network allowlist from the plugin dir", () => {
  // Antigravity runs plugin hooks with cwd set to the plugin dir, so the hook locates
  // the repo's `.bkit/allowlist.json` from the payload, then by walking up to `.git`.
  const REPO = path.join(GENERATED, "repo");
  const PLUGIN_DIR = path.join(REPO, ".agents", "plugins", "bkit");
  const PLUGIN_HOOK = path.join(PLUGIN_DIR, "hooks", "bkit-guardrails.cjs");
  fs.mkdirSync(path.dirname(PLUGIN_HOOK), { recursive: true });
  fs.mkdirSync(path.join(REPO, ".git"));
  fs.copyFileSync(HOOK, PLUGIN_HOOK);
  writeNetworkAllowlist(REPO, false, { writes: [] }, "[test]");
  const ALLOWED = "curl -fsSL https://api.github.com/repos/x/y";

  function fetchDecision(cwd: string, command: string, payload: object): string | undefined {
    const res = spawnSync("node", [PLUGIN_HOOK], {
      cwd,
      input: JSON.stringify({
        conversationId: newConversation(),
        toolCall: { name: "run_command", args: { CommandLine: command } },
        ...payload,
      }),
      encoding: "utf-8",
    });
    expect(res.status).toBe(0);
    return (JSON.parse(res.stdout.trim()) as { decision?: string }).decision;
  }

  it("allows an allowlisted host when the hook runs in the plugin dir", () => {
    expect(fetchDecision(PLUGIN_DIR, ALLOWED, { workspacePaths: [REPO] })).toBe("allow");
    // No workspacePaths: the walk up from the plugin dir reaches the repo root.
    expect(fetchDecision(PLUGIN_DIR, ALLOWED, {})).toBe("allow");
  });

  it("allows an allowlisted host from the payload's workspace when cwd is outside the repo", () => {
    expect(fetchDecision(os.tmpdir(), ALLOWED, { workspacePaths: [REPO] })).toBe("allow");
  });

  it("still blocks an undeclared host once with the fetch advisory", () => {
    expect(
      fetchDecision(PLUGIN_DIR, "curl https://evil.example/x", { workspacePaths: [REPO] }),
    ).toBe("deny");
  });
});

describe("antigravity gateguard — multi-replace, shell targets and retry transport", () => {
  const GATE = path.join(GENERATED, "gateguard.cjs");
  fs.writeFileSync(
    GATE,
    readTemplate(path.resolve(".bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs")),
  );
  const UID = process.getuid!();

  function edit(
    name: string,
    target: string,
    conversationId: string,
    env: Record<string, string | undefined> = {},
  ): { decision?: string; reason?: string } {
    const res = spawnSync("node", [GATE], {
      input: JSON.stringify({
        conversationId,
        toolCall: {
          name,
          args: {
            TargetFile: target,
            ReplacementChunks: [{ TargetContent: "a", ReplacementContent: "b" }],
            toolAction: "Editing file",
          },
        },
        workspacePaths: [GENERATED],
      }),
      encoding: "utf-8",
      env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
    });
    expect(res.status).toBe(0);
    return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
  }

  it("routes Antigravity multi-replace and shell targets", () => {
    // Matcher and payload agree.
    const hooks = JSON.parse(
      fs.readFileSync(path.resolve(".bkit/shared/.agents/plugins/bkit/hooks.json"), "utf-8"),
    ) as { hooks: { PreToolUse: { matcher: string; hooks: { command: string }[] }[] } };
    const gate = hooks.hooks.PreToolUse.find((g) =>
      g.hooks.some((h) => h.command.includes("bkit-gateguard.cjs")),
    );
    expect(String(gate?.matcher).split("|")).toEqual(
      expect.arrayContaining([
        "write_to_file",
        "replace_file_content",
        "multi_replace_file_content",
        "write_file",
        "edit_file",
      ]),
    );

    // App 2.0 write_file (new file via Path) gets the reuse checklist; edit_file (Path) gets the edit checklist.
    const app2Conv = newConversation();
    const newPath = path.join(GENERATED, "src", `app2-new-${++counter}.ts`);
    const writeRes = spawnSync("node", [GATE], {
      input: JSON.stringify({
        conversationId: app2Conv,
        toolCall: { name: "write_file", args: { Path: newPath, Content: "export const x = 1;\n" } },
        workspacePaths: [GENERATED],
      }),
      encoding: "utf-8",
      env: { ...process.env, BKIT_GATEGUARD: undefined },
    });
    expect(writeRes.status).toBe(0);
    const writeJson = JSON.parse(writeRes.stdout.trim()) as { decision?: string; reason?: string };
    expect(writeJson.decision).toBe("deny");
    expect(writeJson.reason).toContain("[bkit GateGuard]");
    expect(writeJson.reason).toContain("New file `");

    const editPath = path.join(GENERATED, "src", "app2-edit.ts");
    const editRes = spawnSync("node", [GATE], {
      input: JSON.stringify({
        conversationId: app2Conv,
        toolCall: { name: "edit_file", args: { Path: editPath, Target: "a", Replacement: "b" } },
        workspacePaths: [GENERATED],
      }),
      encoding: "utf-8",
      env: { ...process.env, BKIT_GATEGUARD: undefined },
    });
    expect(editRes.status).toBe(0);
    const editJson = JSON.parse(editRes.stdout.trim()) as { decision?: string; reason?: string };
    expect(editJson.decision).toBe("deny");
    expect(editJson.reason).toContain("First edit to");
    expect(editJson.reason).toContain("app2-edit.ts");
    expect(editJson.reason).not.toContain("New file `");

    // A multi-replace keeps its target: deny once with the checklist, identical retry passes.
    const conversation = newConversation();
    const target = path.join(GENERATED, "src", "multi.ts");
    const first = edit("multi_replace_file_content", target, conversation);
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("multi.ts");
    expect(first.reason).toContain("First edit to");
    expect(first.reason).toContain("Repeat the same call to proceed.");
    expect(edit("multi_replace_file_content", target, conversation)).toEqual({ decision: "allow" });

    // A shell edit of an exact target gets the per-file checklist inside the same deny-once
    // transport, and its acknowledgement silences the edit tool for that file.
    const shellConversation = newConversation();
    const shell = run("sed -i s/a/b/ docs/shell-ag.md", shellConversation);
    expect(shell.decision).toBe("deny");
    expect(shell.reason).toContain("edits files through the shell");
    expect(shell.reason).toContain("First edit to");
    expect(shell.reason).toContain("Which Sections Apply");
    expect(run("sed -i s/a/b/ docs/shell-ag.md", shellConversation)).toEqual({
      decision: "allow",
    });
    expect(
      edit("replace_file_content", path.join(GENERATED, "docs", "shell-ag.md"), shellConversation),
    ).toEqual({ decision: "allow" });

    // Neither retry store keeps raw command or path text.
    const store = path.join(os.tmpdir(), `bkit-antigravity-retry-${UID}`);
    const stored = fs
      .readdirSync(store)
      .filter((f) => f.includes(shellConversation))
      .map((f) => fs.readFileSync(path.join(store, f), "utf-8"));
    for (const text of stored) {
      expect(text).not.toContain("sed -i");
      expect(text).not.toContain("shell-ag.md");
    }
  });

  it("leaves Antigravity targets eligible when retry transport cannot deliver", () => {
    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(retryDir, { mode: 0o555 });
    const env = { TMPDIR: tmp };
    const conversation = newConversation();
    const target = path.join(GENERATED, "src", "undeliverable.ts");

    // The retry store cannot be written: the established fail-open bare allow, twice.
    expect(edit("replace_file_content", target, conversation, env)).toEqual({ decision: "allow" });
    expect(edit("replace_file_content", target, conversation, env)).toEqual({ decision: "allow" });

    // Nothing was delivered, so nothing was acknowledged: once the store works, the
    // target still gets its deny-once checklist.
    fs.chmodSync(retryDir, 0o755);
    const later = edit("replace_file_content", target, conversation, env);
    expect(later.decision).toBe("deny");
    expect(later.reason).toContain("undeliverable.ts");
    expect(later.reason).toContain("First edit to");
    expect(edit("replace_file_content", target, conversation, env)).toEqual({ decision: "allow" });
  });

  function runShell(
    command: string,
    conversationId: string,
    env: Record<string, string | undefined> = {},
  ): { decision?: string; reason?: string } {
    const res = spawnSync("node", [HOOK], {
      input: JSON.stringify({
        conversationId,
        toolCall: {
          name: "run_command",
          args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
        },
        workspacePaths: [GENERATED],
      }),
      encoding: "utf-8",
      env: { ...process.env, ...env },
    });
    expect(res.status).toBe(0);
    return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
  }

  function runHookPayload(
    hook: string,
    payload: Record<string, unknown>,
    processCwd = os.tmpdir(),
  ): { decision?: string; reason?: string } {
    const res = spawnSync("node", [hook], {
      cwd: processCwd,
      input: JSON.stringify(payload),
      encoding: "utf-8",
      env: { ...process.env, BKIT_GATEGUARD: undefined },
    });
    expect(res.status).toBe(0);
    return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
  }

  it("allows parallel adviseOnce retries without ping-ponging", () => {
    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-parallel-"));
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    const env = { TMPDIR: tmp };

    // Three parallel calls held by adviseOnce pass on retry in any order, consuming only
    // their matched digest and removing the retry file when empty.
    const conv = newConversation();
    const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
    const cmd1 = "sed -i '' 's/a/b/' src/parallel-one.ts";
    const cmd2 = "sed -i '' 's/a/b/' src/parallel-two.ts";
    const cmd3 = "curl https://evil.example/parallel-secret-token";
    expect(runShell(cmd1, conv, env).decision).toBe("deny");
    expect(runShell(cmd2, conv, env).decision).toBe("deny");
    expect(runShell(cmd3, conv, env).decision).toBe("deny");

    const rawAfterThree = fs.readFileSync(retryFile, "utf-8");
    expect(runShell(cmd1, conv, env)).toEqual({ decision: "allow" });
    expect(rawAfterThree).not.toContain("parallel-one.ts");
    expect(rawAfterThree).not.toContain("parallel-two.ts");
    expect(rawAfterThree).not.toContain("sed -i");
    expect(rawAfterThree).not.toContain("evil.example");
    expect(rawAfterThree).not.toContain("parallel-secret-token");
    const digestsAfterThree = JSON.parse(rawAfterThree) as string[];
    expect(Array.isArray(digestsAfterThree)).toBe(true);
    expect(digestsAfterThree).toHaveLength(3);
    for (const d of digestsAfterThree) expect(d).toMatch(/^[0-9a-f]{64}$/);

    expect(JSON.parse(fs.readFileSync(retryFile, "utf-8"))).toHaveLength(2);
    expect(runShell(cmd3, conv, env)).toEqual({ decision: "allow" });
    expect(JSON.parse(fs.readFileSync(retryFile, "utf-8"))).toHaveLength(1);
    expect(runShell(cmd2, conv, env)).toEqual({ decision: "allow" });
    expect(fs.existsSync(retryFile)).toBe(false);
    expect(runShell(cmd1, conv, env).decision).toBe("deny");

    // Store is capped at 32 SHA-256 hex digests with no cleartext paths or commands.
    const capConv = newConversation();
    const capFile = path.join(retryDir, `guardrails.${capConv}.json`);
    for (let i = 1; i <= 35; i += 1) {
      expect(runShell(`sed -i '' 's/a/b/' src/cap-${i}.ts`, capConv, env).decision).toBe("deny");
    }
    const capRaw = fs.readFileSync(capFile, "utf-8");
    expect(capRaw).not.toContain("cap-");
    expect(capRaw).not.toContain("sed -i");
    const capDigests = JSON.parse(capRaw) as string[];
    expect(Array.isArray(capDigests)).toBe(true);
    expect(capDigests).toHaveLength(32);
    for (const d of capDigests) expect(d).toMatch(/^[0-9a-f]{64}$/);
    expect(runShell("sed -i '' 's/a/b/' src/cap-35.ts", capConv, env)).toEqual({
      decision: "allow",
    });
    expect(runShell("sed -i '' 's/a/b/' src/cap-4.ts", capConv, env)).toEqual({
      decision: "allow",
    });
    expect(runShell("sed -i '' 's/a/b/' src/cap-1.ts", capConv, env).decision).toBe("deny");

    // Legacy plain-hex single-digest retry file passes on retry and is removed when consumed.
    const legacyConv = newConversation();
    const legacyFile = path.join(retryDir, `guardrails.${legacyConv}.json`);
    const legacyCmd = "sed -i '' 's/a/b/' src/legacy.ts";
    const legacySig = JSON.stringify([
      "run_command",
      [
        ["CommandLine", legacyCmd],
        ["Cwd", GENERATED],
      ],
    ]);
    const legacyDigest = crypto.createHash("sha256").update(legacySig).digest("hex");
    fs.mkdirSync(retryDir, { recursive: true });
    fs.writeFileSync(legacyFile, legacyDigest, "utf-8");
    expect(runShell(legacyCmd, legacyConv, env)).toEqual({ decision: "allow" });
    expect(fs.existsSync(legacyFile)).toBe(false);

    // Corrupt JSON fails open instead of blocking or acknowledging undelivered advice.
    const corruptConv = newConversation();
    fs.writeFileSync(path.join(retryDir, `guardrails.${corruptConv}.json`), "{not-json", "utf-8");
    expect(runShell("sed -i '' 's/a/b/' src/corrupt.ts", corruptConv, env)).toEqual({
      decision: "allow",
    });
    const corruptGateConv = newConversation();
    fs.writeFileSync(
      path.join(retryDir, `gateguard.${corruptGateConv}.json`),
      "{not-json",
      "utf-8",
    );
    expect(
      edit(
        "replace_file_content",
        path.join(GENERATED, "src", "corrupt-gate.ts"),
        corruptGateConv,
        env,
      ),
    ).toEqual({ decision: "allow" });
  });

  it("uses top-level payload.cwd when args.Cwd is absent", () => {
    const wsRoot = path.join(GENERATED, "cwd-ws");
    const payloadDir = path.join(wsRoot, "wt-payload");
    const argsDir = path.join(wsRoot, "wt-args");
    fs.mkdirSync(payloadDir, { recursive: true });
    fs.mkdirSync(argsDir, { recursive: true });
    fs.writeFileSync(path.join(payloadDir, "existing.ts"), "export const v = 1;\n", "utf-8");
    const cmd = "sed -i '' 's/a/b/' target.ts";

    // Absent args.Cwd uses top-level payload.cwd rather than workspacePaths[0].
    const fromPayloadCwd = runHookPayload(HOOK, {
      conversationId: newConversation(),
      cwd: payloadDir,
      toolCall: { name: "run_command", args: { CommandLine: cmd } },
      workspacePaths: [wsRoot],
    });
    expect(fromPayloadCwd.decision).toBe("deny");
    expect(fromPayloadCwd.reason).toContain('targets: "wt-payload/target.ts"');

    // Empty args.Cwd also falls back to top-level payload.cwd.
    const fromEmptyArgsCwd = runHookPayload(HOOK, {
      conversationId: newConversation(),
      cwd: payloadDir,
      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: "" } },
      workspacePaths: [wsRoot],
    });
    expect(fromEmptyArgsCwd.decision).toBe("deny");
    expect(fromEmptyArgsCwd.reason).toContain('targets: "wt-payload/target.ts"');

    // Non-empty args.Cwd takes precedence over top-level payload.cwd and workspacePaths[0].
    const fromArgsCwd = runHookPayload(HOOK, {
      conversationId: newConversation(),
      cwd: payloadDir,
      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: argsDir } },
      workspacePaths: [wsRoot],
    });
    expect(fromArgsCwd.decision).toBe("deny");
    expect(fromArgsCwd.reason).toContain('targets: "wt-args/target.ts"');

    // Absent or empty args.Cwd and payload.cwd fall back to workspacePaths[0].
    const fromWorkspaceOnMissing = runHookPayload(HOOK, {
      conversationId: newConversation(),
      toolCall: { name: "run_command", args: { CommandLine: cmd } },
      workspacePaths: [wsRoot],
    });
    expect(fromWorkspaceOnMissing.decision).toBe("deny");
    expect(fromWorkspaceOnMissing.reason).toContain('targets: "target.ts"');

    const fromWorkspaceOnEmpty = runHookPayload(HOOK, {
      conversationId: newConversation(),
      cwd: "",
      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: "" } },
      workspacePaths: [wsRoot],
    });
    expect(fromWorkspaceOnEmpty.decision).toBe("deny");
    expect(fromWorkspaceOnEmpty.reason).toContain('targets: "target.ts"');

    // GateGuard write_file (no args.Cwd field) resolves relative Path against payload.cwd.
    const gateWrite = runHookPayload(GATE, {
      conversationId: newConversation(),
      cwd: payloadDir,
      toolCall: {
        name: "write_file",
        args: { Path: "existing.ts", Content: "export const v = 2;\n" },
      },
      workspacePaths: [wsRoot],
    });
    expect(gateWrite.decision).toBe("deny");
    expect(gateWrite.reason).toContain("First edit to");
    expect(gateWrite.reason).not.toContain("New file");
  });

  function spawnShellAsync(
    command: string,
    conversationId: string,
    env: Record<string, string | undefined> = {},
  ): Promise<{ decision?: string; reason?: string }> {
    return new Promise((resolve, reject) => {
      const child = spawn("node", [HOOK], {
        stdio: ["pipe", "pipe", "pipe"],
        env: { ...process.env, ...env },
      });
      let stdout = "";
      let stderr = "";
      child.stdout.setEncoding("utf-8");
      child.stderr.setEncoding("utf-8");
      child.stdout.on("data", (chunk: string) => {
        stdout += chunk;
      });
      child.stderr.on("data", (chunk: string) => {
        stderr += chunk;
      });
      child.on("error", reject);
      child.on("close", (code) => {
        if (code !== 0) {
          reject(new Error(`hook exited ${String(code)}: ${stderr}`));
          return;
        }
        resolve(JSON.parse(stdout.trim()) as { decision?: string; reason?: string });
      });
      child.stdin.end(
        JSON.stringify({
          conversationId,
          toolCall: {
            name: "run_command",
            args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
          },
          workspacePaths: [GENERATED],
        }),
      );
    });
  }

  it("persists and consumes all digests when parallel hook processes run concurrently", async () => {
    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-concurrent-"));
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    const env = { TMPDIR: tmp };

    for (let round = 0; round < 3; round += 1) {
      const conv = newConversation();
      const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
      const commands = Array.from(
        { length: 8 },
        (_, i) => `curl https://evil.example/concurrent-${round}-${i}`,
      );

      const held = await Promise.all(commands.map((cmd) => spawnShellAsync(cmd, conv, env)));
      expect(held.map((r) => r.decision)).toEqual(commands.map(() => "deny"));
      for (const r of held) expect(r.reason).toContain("outbound fetch");

      const rawHeld = fs.readFileSync(retryFile, "utf-8");
      expect(rawHeld).not.toContain("evil.example");
      expect(rawHeld).not.toContain("concurrent-");
      const heldDigests = JSON.parse(rawHeld) as string[];
      expect(Array.isArray(heldDigests)).toBe(true);
      for (const d of heldDigests) expect(d).toMatch(/^[0-9a-f]{64}$/);
      expect(new Set(heldDigests).size).toBe(commands.length);

      const retries = await Promise.all(commands.map((cmd) => spawnShellAsync(cmd, conv, env)));
      expect(retries).toEqual(commands.map(() => ({ decision: "allow" })));
      expect(fs.existsSync(retryFile)).toBe(false);
    }
  });

  it("recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file", () => {
    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-recover-schema-"));
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(retryDir, { recursive: true });
    const env = { TMPDIR: tmp };

    for (const invalid of ["{not-json", "{}", '["not-a-digest"]']) {
      const conv = newConversation();
      const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
      const cmd = `sed -i '' 's/a/b/' src/recover-gr-${++counter}.ts`;
      fs.writeFileSync(retryFile, invalid, "utf-8");

      // The affected call fails open without acknowledging undelivered targets.
      expect(runShell(cmd, conv, env)).toEqual({ decision: "allow" });

      // Subsequent call in the same conversation recovers and delivers the deny-once advisory.
      const recovered = runShell(cmd, conv, env);
      expect(recovered.decision).toBe("deny");
      expect(recovered.reason).toContain("edits files through the shell");
      expect(recovered.reason).toContain("Repeat the same call to proceed.");
      expect(runShell(cmd, conv, env)).toEqual({ decision: "allow" });
      expect(fs.existsSync(retryFile)).toBe(false);

      const gateConv = newConversation();
      const gateRetryFile = path.join(retryDir, `gateguard.${gateConv}.json`);
      const target = path.join(GENERATED, "src", `recover-gate-${++counter}.ts`);
      fs.writeFileSync(gateRetryFile, invalid, "utf-8");

      expect(edit("replace_file_content", target, gateConv, env)).toEqual({ decision: "allow" });
      const gateRecovered = edit("replace_file_content", target, gateConv, env);
      expect(gateRecovered.decision).toBe("deny");
      expect(gateRecovered.reason).toContain("First edit to");
      expect(gateRecovered.reason).toContain(path.basename(target));
      expect(edit("replace_file_content", target, gateConv, env)).toEqual({ decision: "allow" });
      expect(fs.existsSync(gateRetryFile)).toBe(false);
    }
  });

  it("recovers adviseOnce advisories after a corrupt retry file fails open once", () => {
    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-recover-advisories-"));
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(retryDir, { recursive: true });
    const env = { TMPDIR: tmp };
    const tornJson = `["${"a".repeat(64)}"]}`;

    // Non-allowlisted outbound-fetch advisory recovers after torn/corrupt retry file fails open once.
    const fetchConv = newConversation();
    const fetchRetryFile = path.join(retryDir, `guardrails.${fetchConv}.json`);
    fs.writeFileSync(fetchRetryFile, tornJson, "utf-8");

    expect(runShell("curl https://evil.example/first-fetch", fetchConv, env)).toEqual({
      decision: "allow",
    });
    const secondFetch = runShell("curl https://evil.example/second-fetch", fetchConv, env);
    expect(secondFetch.decision).toBe("deny");
    expect(secondFetch.reason).toContain("outbound fetch");
    expect(fs.statSync(fetchRetryFile).mode & 0o777).toBe(0o600);
    expect(runShell("curl https://evil.example/second-fetch", fetchConv, env)).toEqual({
      decision: "allow",
    });
    expect(fs.readdirSync(retryDir).filter((f) => f.includes(fetchConv))).toEqual([]);

    // Quality-gate config advisory recovers after torn/corrupt retry file fails open once.
    const gateConv = newConversation();
    const gateRetryFile = path.join(retryDir, `gateguard.${gateConv}.json`);
    const tsconfigPath = path.join(GENERATED, `tsconfig.task7-${++counter}.json`);
    fs.writeFileSync(gateRetryFile, tornJson, "utf-8");

    expect(edit("replace_file_content", tsconfigPath, gateConv, env)).toEqual({
      decision: "allow",
    });
    const secondGate = edit("replace_file_content", tsconfigPath, gateConv, env);
    expect(secondGate.decision).toBe("deny");
    expect(secondGate.reason).toContain("quality-gate config");
    expect(secondGate.reason).toContain(path.basename(tsconfigPath));
    expect(fs.statSync(gateRetryFile).mode & 0o777).toBe(0o600);
    expect(edit("replace_file_content", tsconfigPath, gateConv, env)).toEqual({
      decision: "allow",
    });
    expect(fs.readdirSync(retryDir).filter((f) => f.includes(gateConv))).toEqual([]);
  });

  it("fails open within timeout when a retry lock cannot be broken", () => {
    const HOOK_TIMEOUT_MS = localLimit(2_000);
    const staleSec = (Date.now() - 5000) / 1000;

    function runTimed(
      hookPath: string,
      payload: Record<string, unknown>,
      env: Record<string, string | undefined>,
    ): { decision?: string; reason?: string } {
      const res = spawnSync("node", [hookPath], {
        input: JSON.stringify(payload),
        encoding: "utf-8",
        timeout: HOOK_TIMEOUT_MS,
        env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
      });
      expect(res.error).toBeUndefined();
      expect(res.status).toBe(0);
      return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
    }

    function shellPayload(conversationId: string, command: string): Record<string, unknown> {
      return {
        conversationId,
        toolCall: {
          name: "run_command",
          args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
        },
        workspacePaths: [GENERATED],
      };
    }

    function gatePayload(conversationId: string, target: string): Record<string, unknown> {
      return {
        conversationId,
        toolCall: {
          name: "replace_file_content",
          args: {
            TargetFile: target,
            ReplacementChunks: [{ TargetContent: "a", ReplacementContent: "b" }],
            toolAction: "Editing file",
          },
        },
        workspacePaths: [GENERATED],
      };
    }

    // 1. Existing .lock (stale or fresh) inside a read-only 0o555 retry directory fails open
    // cleanly within timeout for both guardrails and gateguard, without acknowledging targets.
    const roTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-lock-ro-"));
    const roRetryDir = path.join(roTmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(roRetryDir, { recursive: true });
    const roEnv = { TMPDIR: roTmp };

    const roGrConv = newConversation();
    const roGrCmd = `sed -i '' 's/a/b/' src/ro-lock-gr-${++counter}.ts`;
    const roGrLock = path.join(roRetryDir, `guardrails.${roGrConv}.json.lock`);
    fs.writeFileSync(roGrLock, "", "utf-8");
    fs.utimesSync(roGrLock, staleSec, staleSec);

    const roFreshConv = newConversation();
    const roFreshCmd = `curl https://evil.example/ro-fresh-${++counter}`;
    const roFreshLock = path.join(roRetryDir, `guardrails.${roFreshConv}.json.lock`);
    fs.writeFileSync(roFreshLock, "", "utf-8");

    const roGateConv = newConversation();
    const roGateTarget = path.join(GENERATED, "src", `ro-lock-gate-${++counter}.ts`);
    const roGateLock = path.join(roRetryDir, `gateguard.${roGateConv}.json.lock`);
    fs.writeFileSync(roGateLock, "", "utf-8");
    fs.utimesSync(roGateLock, staleSec, staleSec);

    fs.chmodSync(roRetryDir, 0o555);
    try {
      expect(runTimed(HOOK, shellPayload(roGrConv, roGrCmd), roEnv)).toEqual({ decision: "allow" });
      expect(runTimed(HOOK, shellPayload(roFreshConv, roFreshCmd), roEnv)).toEqual({
        decision: "allow",
      });
      expect(runTimed(GATE, gatePayload(roGateConv, roGateTarget), roEnv)).toEqual({
        decision: "allow",
      });
    } finally {
      fs.chmodSync(roRetryDir, 0o700);
    }

    fs.rmSync(roGrLock, { force: true });
    fs.rmSync(roGateLock, { force: true });
    expect(runTimed(HOOK, shellPayload(roGrConv, roGrCmd), roEnv).decision).toBe("deny");
    expect(runTimed(GATE, gatePayload(roGateConv, roGateTarget), roEnv).decision).toBe("deny");

    // 2. Stale directory at .lock or .lock.break cannot be unlinked by agBreakStaleLock and
    // must still honor the lock deadline and fail open within timeout.
    const dirTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-lock-dir-"));
    const dirRetryDir = path.join(dirTmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(dirRetryDir, { recursive: true });
    const dirEnv = { TMPDIR: dirTmp };

    const dirGrConv = newConversation();
    const dirGrCmd = `sed -i '' 's/a/b/' src/dir-lock-gr-${++counter}.ts`;
    const dirGrLock = path.join(dirRetryDir, `guardrails.${dirGrConv}.json.lock`);
    fs.mkdirSync(dirGrLock);
    fs.utimesSync(dirGrLock, staleSec, staleSec);
    expect(runTimed(HOOK, shellPayload(dirGrConv, dirGrCmd), dirEnv)).toEqual({
      decision: "allow",
    });

    const dirGateConv = newConversation();
    const dirGateTarget = path.join(GENERATED, "src", `dir-lock-gate-${++counter}.ts`);
    const dirGateLock = path.join(dirRetryDir, `gateguard.${dirGateConv}.json.lock`);
    fs.mkdirSync(dirGateLock);
    fs.utimesSync(dirGateLock, staleSec, staleSec);
    expect(runTimed(GATE, gatePayload(dirGateConv, dirGateTarget), dirEnv)).toEqual({
      decision: "allow",
    });

    const brkConv = newConversation();
    const brkCmd = `curl https://evil.example/dir-break-${++counter}`;
    const brkLock = path.join(dirRetryDir, `guardrails.${brkConv}.json.lock`);
    const brkDir = `${brkLock}.break`;
    fs.writeFileSync(brkLock, "", "utf-8");
    fs.utimesSync(brkLock, staleSec, staleSec);
    fs.mkdirSync(brkDir);
    fs.utimesSync(brkDir, staleSec, staleSec);
    expect(runTimed(HOOK, shellPayload(brkConv, brkCmd), dirEnv)).toEqual({ decision: "allow" });
  });

  it("preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard", () => {
    const gateTemplate = fs.readFileSync(GATE, "utf-8");
    const marker = "// bkit:end";
    const markerIdx = gateTemplate.indexOf(marker);
    expect(markerIdx).toBeGreaterThan(0);
    const managedBlock = gateTemplate.slice(0, markerIdx + marker.length);

    const passThroughDriver = path.join(GENERATED, "gateguard-driver-passthrough.cjs");
    fs.writeFileSync(
      passThroughDriver,
      `${managedBlock}\nconst raw = JSON.parse(fs.readFileSync(0, "utf-8"));\nconst p = fromAntigravityPayload(raw);\nconst result = bkitGateguard(p);\nprocess.stdout.write(JSON.stringify(result ?? { decision: "allow" }));\n`,
      "utf-8",
    );

    const rawAfterNormalizeDriver = path.join(GENERATED, "gateguard-driver-raw.cjs");
    fs.writeFileSync(
      rawAfterNormalizeDriver,
      `${managedBlock}\nconst raw = JSON.parse(fs.readFileSync(0, "utf-8"));\nfromAntigravityPayload(raw);\nconst result = bkitGateguard(raw);\nprocess.stdout.write(JSON.stringify(result ?? { decision: "allow" }));\n`,
      "utf-8",
    );

    function runDriver(
      driverPath: string,
      conversationId: string,
      target: string,
      env: Record<string, string | undefined>,
    ): { decision?: string; reason?: string } {
      const res = spawnSync("node", [driverPath], {
        input: JSON.stringify({
          conversationId,
          toolCall: {
            name: "edit_file",
            args: { Path: target, Target: "a", Replacement: "b", toolAction: "Editing file" },
          },
          workspacePaths: [GENERATED],
        }),
        encoding: "utf-8",
        env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
      });
      expect(res.status).toBe(0);
      return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
    }

    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-driver-norm-"));
    const gateStateDir = path.join(tmp, `bkit-gateguard-${UID}`);
    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
    fs.mkdirSync(gateStateDir, { mode: 0o555 });
    const env = { TMPDIR: tmp };

    try {
      for (const driverPath of [passThroughDriver, rawAfterNormalizeDriver]) {
        const conv = newConversation();
        const target = path.join(GENERATED, "src", `driver-norm-${++counter}.ts`);
        const retryFile = path.join(retryDir, `gateguard.${conv}.json`);

        const first = runDriver(driverPath, conv, target, env);
        expect(first.decision).toBe("deny");
        expect(first.reason).toContain("[bkit GateGuard]");
        expect(first.reason).toContain(path.basename(target));
        expect(fs.existsSync(retryFile)).toBe(true);

        const digests = JSON.parse(fs.readFileSync(retryFile, "utf-8")) as string[];
        expect(digests).toHaveLength(1);
        expect(digests[0]).toMatch(/^[0-9a-f]{64}$/);

        expect(runDriver(driverPath, conv, target, env)).toEqual({ decision: "allow" });
        expect(fs.existsSync(retryFile)).toBe(false);
      }
    } finally {
      fs.chmodSync(gateStateDir, 0o700);
    }

    // Across separate turns in one process, the per-turn dedup resets once the microtask runs
    // so a later non-held call still cleans up any leftover gateguard retry digest.
    const multiTurnDriver = path.join(GENERATED, "gateguard-driver-multiturn.cjs");
    fs.writeFileSync(
      multiTurnDriver,
      `${managedBlock}\n(async () => {\n  const raw = JSON.parse(fs.readFileSync(0, "utf-8"));\n  const first = bkitGateguard(fromAntigravityPayload(raw));\n  await Promise.resolve();\n  const afterFirst = fs.existsSync(process.env.EXPECTED_RETRY_FILE);\n  const second = bkitGateguard(fromAntigravityPayload(raw));\n  await Promise.resolve();\n  const afterSecond = fs.existsSync(process.env.EXPECTED_RETRY_FILE);\n  process.stdout.write(JSON.stringify({ first: first?.decision ?? null, afterFirst, second, afterSecond }));\n})();\n`,
      "utf-8",
    );

    const writableTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-driver-turns-"));
    const turnConv = newConversation();
    const turnTarget = path.join(GENERATED, "src", `driver-turns-${++counter}.ts`);
    const turnRetryFile = path.join(
      writableTmp,
      `bkit-antigravity-retry-${UID}`,
      `gateguard.${turnConv}.json`,
    );
    const turnRes = spawnSync("node", [multiTurnDriver], {
      input: JSON.stringify({
        conversationId: turnConv,
        toolCall: {
          name: "edit_file",
          args: { Path: turnTarget, Target: "a", Replacement: "b", toolAction: "Editing file" },
        },
        workspacePaths: [GENERATED],
      }),
      encoding: "utf-8",
      env: {
        ...process.env,
        BKIT_GATEGUARD: undefined,
        TMPDIR: writableTmp,
        EXPECTED_RETRY_FILE: turnRetryFile,
      },
    });
    expect(turnRes.status).toBe(0);
    expect(JSON.parse(turnRes.stdout.trim())).toEqual({
      first: "deny",
      afterFirst: true,
      second: null,
      afterSecond: false,
    });
  });

  it("read_file on uppercase .SSH glob is hard-denied", () => {
    const conv = newConversation();
    const first = view("/Users/alice/.SSH/*", conv, "read_file");
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("private-key material");
    const second = view("/Users/alice/.SSH/*", conv, "read_file");
    expect(second.decision).toBe("deny");
    expect(view("/Users/alice/.SSH/*.pub", newConversation(), "read_file")).toEqual({
      decision: "allow",
    });
  });

  it("guardrails hard-denies shell reads of uppercase .ssh wildcards", () => {
    const conv = newConversation();
    const first = run("cat ~/.SSH/*", conv);
    expect(first.decision).toBe("deny");
    expect(first.reason).toContain("private-key");
    const second = run("cat ~/.SSH/*", conv);
    expect(second.decision).toBe("deny");
  });
});
