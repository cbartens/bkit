// commands/install/doctor.test.ts — Unit tests for `bkit status` and `bkit doctor`.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";
import { formatOpencodeModelPins, readOpencodeModelPins, runDoctor, runStatus } from "./doctor";

const { execSync, execFileSync, spawnSync } = vi.hoisted(() => ({
  execSync: vi.fn(),
  execFileSync: vi.fn(),
  spawnSync: vi.fn(),
}));

vi.mock("node:child_process", () => ({ execSync, execFileSync, spawnSync }));

describe("runStatus — read-only host/provider status", () => {
  let cwd: string;
  let logSpy: MockInstance<typeof console.log>;
  beforeEach(() => {
    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-status-"));
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });
  afterEach(() => {
    logSpy.mockRestore();
    fs.rmSync(cwd, { recursive: true, force: true });
  });
  const out = () => logSpy.mock.calls.map((c) => String(c[0])).join("\n");

  it("reports every host absent for an empty dir", () => {
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("claude:  absent");
    expect(out()).toContain("cursor:  absent");
    // Codex presence is probed in the cwd argument, never process.cwd().
    expect(out()).toContain("codex:   absent");
    expect(out()).toMatch(/opencode: absent/);
    expect(out()).toContain("Installed hosts: none");
  });

  it("reports residual OpenCode runtime files as absent", () => {
    fs.mkdirSync(path.join(cwd, ".opencode/node_modules"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".opencode/package.json"), "{}");
    fs.writeFileSync(path.join(cwd, ".opencode/bun.lock"), "runtime");
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("opencode: absent");
    expect(out()).toContain("Installed hosts: none");
  });

  it("reports installed hosts, the claude model from settings, and a multi-provider opencode line", () => {
    fs.mkdirSync(path.join(cwd, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, ".claude", "settings.json"),
      JSON.stringify({ model: "claude-opus-4-8" }),
      "utf-8",
    );
    fs.mkdirSync(path.join(cwd, ".cursor"), { recursive: true });
    fs.mkdirSync(path.join(cwd, ".opencode/agents"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, ".opencode", "opencode.json"),
      JSON.stringify({ model: "openrouter/foo" }),
      "utf-8",
    );
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        bkit: { providers: { opencode: { installed: ["openrouter", "openrouter"] } } },
      }),
      "utf-8",
    );
    runStatus(cwd, "[bkit]");
    const o = out();
    expect(o).toContain("claude:  INSTALLED");
    expect(o).toContain("claude-opus-4-8");
    expect(o).toContain("cursor:  INSTALLED");
    expect(o).toContain("opencode: INSTALLED");
    expect(o).toContain("providers:"); // plural label for >1 provider
    expect(o).toContain("(active)");
    expect(o).toContain("Installed hosts: claude, cursor, opencode");
  });

  it("surfaces a parse-error for a malformed opencode.json", () => {
    fs.mkdirSync(path.join(cwd, ".opencode/agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".opencode", "opencode.json"), "{ bad", "utf-8");
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("opencode.json: parse-error");
  });

  const writeAgent = (name: string, model: string | null): void => {
    const dir = path.join(cwd, ".opencode", "agents");
    fs.mkdirSync(dir, { recursive: true });
    const modelLine = model === null ? "" : `model: ${model}\n`;
    fs.writeFileSync(
      path.join(dir, name),
      `---\nmode: subagent\nname: ${name}\n${modelLine}---\n\nBody.\n`,
      "utf-8",
    );
  };

  it("reports the per-agent model pins rendered into .opencode/agents/", () => {
    writeAgent("bkit-a.md", "openrouter/deepseek/deepseek-v4.1-flash");
    writeAgent("bkit-b.md", "openrouter/deepseek/deepseek-v4.1-flash");
    writeAgent("bkit-c.md", "openrouter/moonshotai/kimi-k3");
    writeAgent("bkit-d.md", null);
    fs.writeFileSync(path.join(cwd, ".opencode", "opencode.json"), "{}", "utf-8");
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        bkit: { providers: { opencode: { default: "openrouter", installed: ["openrouter"] } } },
      }),
      "utf-8",
    );
    runStatus(cwd, "[bkit]");
    const o = out();
    expect(o).toContain(
      "opencode: INSTALLED  (provider: openrouter / models: openrouter/deepseek/deepseek-v4.1-flash (2 agents), openrouter/moonshotai/kimi-k3 (1 agent))",
    );
    expect(o).not.toContain("unknown");
  });

  it("names the single pin, and opencode.json's own default model when set", () => {
    writeAgent("bkit-a.md", "opencode-go/kimi-k3");
    fs.writeFileSync(
      path.join(cwd, ".opencode", "opencode.json"),
      JSON.stringify({ model: "opencode-go/glm-5.3" }),
      "utf-8",
    );
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("model: opencode-go/kimi-k3; default model: opencode-go/glm-5.3");
  });

  it("says no pin is rendered when .opencode/agents/ carries none", () => {
    fs.mkdirSync(path.join(cwd, ".opencode/agents"), { recursive: true });
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("model: none pinned in .opencode/agents/");
  });

  const writeAntigravityAgent = (name: string, model: string | null): void => {
    const dir = path.join(cwd, ".agents", "plugins", "bkit", "agents");
    fs.mkdirSync(dir, { recursive: true });
    const modelLine = model === null ? "" : `model: ${model}\n`;
    fs.writeFileSync(
      path.join(dir, name),
      `---\nname: ${name.replace(/\.md$/, "")}\n${modelLine}effort: medium\n---\n\nBody.\n`,
      "utf-8",
    );
  };

  it("runStatus summarizes antigravity google model pins", () => {
    writeAntigravityAgent("bkit-a.md", "gemini-4-carbon");
    writeAntigravityAgent("bkit-b.md", "gemini-4-carbon");
    writeAntigravityAgent("bkit-c.md", "gemini-4-neon");
    writeAntigravityAgent("bkit-d.md", null);
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "antigravity: INSTALLED  (provider: google / models: gemini-4-carbon (2 agents), gemini-4-neon (1 agent))",
    );

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), {
      recursive: true,
      force: true,
    });
    writeAntigravityAgent("bkit-only.md", "gemini-4-carbon");
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("antigravity: INSTALLED  (provider: google / model: gemini-4-carbon)");

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), {
      recursive: true,
      force: true,
    });
    fs.mkdirSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), { recursive: true });
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
    );
  });

  it("runStatus skips non-file md entries and non-directory agents path without crashing", () => {
    const agentsDir = path.join(cwd, ".agents", "plugins", "bkit", "agents");

    // 1. .md subdirectory alongside a readable .md file (avoids EISDIR)
    writeAntigravityAgent("bkit-a.md", "gemini-4-carbon");
    fs.mkdirSync(path.join(agentsDir, "subdir.md"), { recursive: true });
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("antigravity: INSTALLED  (provider: google / model: gemini-4-carbon)");

    // 2. Dangling .md symlink alongside readable .md files (avoids ENOENT)
    logSpy.mockClear();
    fs.rmSync(path.join(agentsDir, "subdir.md"), { recursive: true, force: true });
    writeAntigravityAgent("bkit-b.md", "gemini-4-neon");
    fs.symlinkSync(path.join(cwd, "missing-target.md"), path.join(agentsDir, "dangling.md"));
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "antigravity: INSTALLED  (provider: google / models: gemini-4-carbon (1 agent), gemini-4-neon (1 agent))",
    );

    // 3. .agents/plugins/bkit/agents is a regular file instead of a directory (avoids ENOTDIR)
    logSpy.mockClear();
    fs.rmSync(agentsDir, { recursive: true, force: true });
    fs.writeFileSync(
      path.join(cwd, ".agents", "plugins", "bkit", "plugin.json"),
      '{"name":"bkit"}',
      "utf-8",
    );
    fs.writeFileSync(agentsDir, "not a directory\n", "utf-8");
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
    );
  });
});

describe("readOpencodeModelPins / formatOpencodeModelPins", () => {
  it("groups pins by model, most-used first, ties by id", () => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-pins-"));
    try {
      const dir = path.join(cwd, ".opencode", "agents");
      fs.mkdirSync(dir, { recursive: true });
      const pin = (f: string, m: string) =>
        fs.writeFileSync(path.join(dir, f), `---\nmodel: ${m}\n---\n`, "utf-8");
      pin("a.md", "p/z");
      pin("b.md", "p/y");
      pin("c.md", "p/y");
      pin("d.md", "p/x");
      fs.writeFileSync(path.join(dir, "notes.txt"), "model: p/ignored\n", "utf-8");
      const pins = readOpencodeModelPins(cwd);
      expect(pins).toEqual([
        { model: "p/y", agents: 2 },
        { model: "p/x", agents: 1 },
        { model: "p/z", agents: 1 },
      ]);
      expect(formatOpencodeModelPins(pins)).toBe(
        "models: p/y (2 agents), p/x (1 agent), p/z (1 agent)",
      );
    } finally {
      fs.rmSync(cwd, { recursive: true, force: true });
    }
  });

  it("returns [] when .opencode/agents/ is absent", () => {
    expect(readOpencodeModelPins(path.join(os.tmpdir(), "bkit-no-such-dir-xyz"))).toEqual([]);
  });
});

describe("runDoctor — antigravity host diagnostics", () => {
  let originalCwd: string;
  let cwd: string;
  let logSpy: MockInstance<typeof console.log>;

  beforeEach(() => {
    originalCwd = process.cwd();
    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-doctor-"));
    process.chdir(cwd);
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: "test-pkg" }), "utf-8");
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    execFileSync.mockImplementation(() => {
      throw new Error("gh unavailable");
    });
    spawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
  });

  afterEach(() => {
    logSpy.mockRestore();
    process.chdir(originalCwd);
    fs.rmSync(cwd, { recursive: true, force: true });
    execSync.mockReset();
    execFileSync.mockReset();
    spawnSync.mockReset();
  });

  const out = () => logSpy.mock.calls.map((c) => String(c[0])).join("\n");

  const mockWhichAgy = (foundPath: string | null): void => {
    spawnSync.mockImplementation((cmd: string, args?: readonly string[]) => {
      if (foundPath !== null && cmd === "which" && args?.[0] === "agy") {
        return { status: 0, stdout: `${foundPath}\n`, stderr: "" };
      }
      return { status: 1, stdout: "", stderr: "" };
    });
  };

  it("runDoctor prints antigravity host diagnostics when antigravity is installed", async () => {
    await runDoctor(new Set(), null);
    expect(out()).not.toContain("--- antigravity host diagnostics ---");

    logSpy.mockClear();
    fs.mkdirSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, ".agents", "plugins", "bkit", "hooks.json"),
      '{"hooks":{}}',
      "utf-8",
    );
    mockWhichAgy("/usr/local/bin/agy");
    await runDoctor(new Set(), null);
    const foundOut = out();
    expect(foundOut).toContain("--- antigravity host diagnostics ---");
    expect(foundOut).toContain("agy binary: FOUND (/usr/local/bin/agy)");
    expect(foundOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bPRESENT\b/);

    logSpy.mockClear();
    fs.unlinkSync(path.join(cwd, ".agents", "plugins", "bkit", "hooks.json"));
    mockWhichAgy(null);
    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
    const missingOut = out();
    expect(missingOut).toContain("--- antigravity host diagnostics ---");
    expect(missingOut).toContain("agy binary: NOT FOUND");
    expect(missingOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bABSENT\b/);

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".agents"), { recursive: true, force: true });
    await expect(runDoctor(new Set(["antigravity"]), null)).resolves.toBeUndefined();
    const flagOut = out();
    expect(flagOut).toContain("--- antigravity host diagnostics ---");
    expect(flagOut).toContain("agy binary: NOT FOUND");
    expect(flagOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bABSENT\b/);
  });
});
