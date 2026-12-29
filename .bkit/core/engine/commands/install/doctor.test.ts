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

  const writeMdAgent = (agentsRelDir: string, name: string, model: string | null): void => {
    const dir = path.join(cwd, agentsRelDir);
    fs.mkdirSync(dir, { recursive: true });
    const modelLine = model === null ? "" : `model: ${model}\n`;
    fs.writeFileSync(
      path.join(dir, name),
      `---\nname: ${name.replace(/\.md$/, "")}\ndescription: Test agent.\n${modelLine}effort: high\n---\n\nBody.\n`,
      "utf-8",
    );
  };

  it("runStatus summarizes claude agent model pins", () => {
    fs.mkdirSync(path.join(cwd, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, ".claude", "settings.json"),
      JSON.stringify({ model: "claude-opus-4-8" }),
      "utf-8",
    );
    writeMdAgent(".claude/agents", "bkit-a.md", "claude-opus-5-5");
    writeMdAgent(".claude/agents", "bkit-b.md", "claude-opus-5-5");
    writeMdAgent(".claude/agents", "bkit-c.md", "claude-sonnet-5");
    writeMdAgent(".claude/agents", "bkit-d.md", null);
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; models: claude-opus-5-5 (2 agents), claude-sonnet-5 (1 agent))",
    );

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".claude", "agents"), { recursive: true, force: true });
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "claude:  INSTALLED  (provider: anthropic / claude-opus-4-8; model: none pinned in .claude/agents/)",
    );
  });

  it("runStatus summarizes cursor agent model pins", () => {
    writeMdAgent(".cursor/agents", "bkit-a.md", "cursor-grok-4.5-high");
    writeMdAgent(".cursor/agents", "bkit-b.md", "cursor-grok-4.5-high");
    writeMdAgent(".cursor/agents", "bkit-c.md", "cursor-composer-2");
    writeMdAgent(".cursor/agents", "bkit-d.md", null);
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "cursor:  INSTALLED  (provider: cursor / models: cursor-grok-4.5-high (2 agents), cursor-composer-2 (1 agent))",
    );

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".cursor", "agents"), { recursive: true, force: true });
    writeMdAgent(".cursor/agents", "bkit-only.md", "cursor-grok-4.5-high");
    runStatus(cwd, "[bkit]");
    expect(out()).toContain("cursor:  INSTALLED  (provider: cursor / model: cursor-grok-4.5-high)");
  });

  const writeTomlAgent = (name: string, model: string | null): void => {
    const dir = path.join(cwd, ".codex", "agents");
    fs.mkdirSync(dir, { recursive: true });
    const modelLine = model === null ? "" : `model = "${model}"\n`;
    fs.writeFileSync(
      path.join(dir, name),
      `# <!-- bkit:managed -->\nname = "${name.replace(/\.toml$/, "")}"\ndescription = "Test agent."\n${modelLine}model_reasoning_effort = "high"\ndeveloper_instructions = """\n**Role:** Test agent.\n\nmodel = "ignored-model"\n"""\n`,
      "utf-8",
    );
  };

  it("runStatus summarizes codex agent model pins from toml", () => {
    const dir = path.join(cwd, ".codex", "agents");
    writeTomlAgent("bkit-a.toml", "gpt-6.2-sol");
    writeTomlAgent("bkit-b.toml", "gpt-6.2-sol");
    writeTomlAgent("bkit-c.toml", "gpt-6.1-mini");
    // Only the `developer_instructions` text names a model here: no pin to count.
    writeTomlAgent("bkit-d.toml", null);
    // A frontmatter-style `.md` file in the Codex agents dir is not a Codex agent.
    fs.writeFileSync(path.join(dir, "notes.md"), "---\nmodel: md-ignored\n---\n", "utf-8");
    runStatus(cwd, "[bkit]");
    const o = out();
    expect(o).toContain(
      "codex:   INSTALLED  (provider: openai / models: gpt-6.2-sol (2 agents), gpt-6.1-mini (1 agent))",
    );
    expect(o).not.toContain("ignored-model");
    expect(o).not.toContain("md-ignored");

    logSpy.mockClear();
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    writeTomlAgent("bkit-d.toml", null);
    runStatus(cwd, "[bkit]");
    expect(out()).toContain(
      "codex:   INSTALLED  (provider: openai / model: none pinned in .codex/agents/)",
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

describe("runDoctor — .bkit/.env keys", () => {
  let originalCwd: string;
  let cwd: string;
  let logSpy: MockInstance<typeof console.log>;

  beforeEach(() => {
    originalCwd = process.cwd();
    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-doctor-env-"));
    process.chdir(cwd);
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: "test-pkg" }), "utf-8");
    fs.mkdirSync(path.join(cwd, ".bkit"));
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

  const doctorOutput = async (env: string): Promise<string> => {
    fs.writeFileSync(path.join(cwd, ".bkit", ".env"), env, "utf-8");
    await runDoctor(new Set(), null);
    return logSpy.mock.calls.map((c) => String(c[0])).join("\n");
  };

  it("names a key whose quote never closes, never its value", async () => {
    const out = await doctorOutput('BKIT_TEST_OPEN="s3cret\n');
    expect(out).toMatch(/quote[^\n]*BKIT_TEST_OPEN/);
    expect(out).not.toContain("s3cret");
    expect(out).not.toContain("GUI-isolation");
  });

  it("does not count a comment in place of a value as a set key", async () => {
    const out = await doctorOutput("BKIT_TEST_BLANK= # fill in\nBKIT_TEST_SET=x # note\n");
    expect(out).toContain("BKIT_TEST_SET");
    expect(out).not.toContain("BKIT_TEST_BLANK");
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

  const mockWhich = (found: Readonly<Record<string, string>>): void => {
    spawnSync.mockImplementation((cmd: string, args?: readonly string[]) => {
      const name = args?.[0];
      if (cmd === "which" && name !== undefined && Object.hasOwn(found, name)) {
        return { status: 0, stdout: `${found[name]}\n`, stderr: "" };
      }
      return { status: 1, stdout: "", stderr: "" };
    });
  };

  it("runDoctor prints claude host diagnostics when claude is installed", async () => {
    await runDoctor(new Set(), null);
    expect(out()).not.toContain("--- claude host diagnostics ---");

    logSpy.mockClear();
    fs.mkdirSync(path.join(cwd, ".claude", "agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".claude", "settings.json"), "{}", "utf-8");
    mockWhich({ claude: "/usr/local/bin/claude" });
    await runDoctor(new Set(), null);
    const foundOut = out();
    expect(foundOut).toContain("--- claude host diagnostics ---");
    expect(foundOut).toContain("claude binary: FOUND (/usr/local/bin/claude)");
    expect(foundOut).toContain(".claude/settings.json: PRESENT");

    logSpy.mockClear();
    fs.unlinkSync(path.join(cwd, ".claude", "settings.json"));
    mockWhich({});
    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
    const missingOut = out();
    expect(missingOut).toContain("--- claude host diagnostics ---");
    expect(missingOut).toContain("claude binary: NOT FOUND");
    expect(missingOut).toContain(".claude/settings.json: ABSENT (run: bkit install --claude)");

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
    await expect(runDoctor(new Set(["claude"]), null)).resolves.toBeUndefined();
    const flagOut = out();
    expect(flagOut).toContain("--- claude host diagnostics ---");
    expect(flagOut).toContain("claude binary: NOT FOUND");
    expect(flagOut).toContain(".claude/settings.json: ABSENT (run: bkit install --claude)");
  });

  it("runDoctor prints codex host diagnostics when codex is installed", async () => {
    await runDoctor(new Set(), null);
    expect(out()).not.toContain("--- codex host diagnostics ---");

    logSpy.mockClear();
    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".codex", "hooks.json"), '{"hooks":{}}', "utf-8");
    mockWhich({ codex: "/usr/local/bin/codex" });
    await runDoctor(new Set(), null);
    const hooksOnlyOut = out();
    expect(hooksOnlyOut).toContain("--- codex host diagnostics ---");
    expect(hooksOnlyOut).toContain("codex binary: FOUND (/usr/local/bin/codex)");
    expect(hooksOnlyOut).toContain(".codex/hooks.json: PRESENT");
    expect(hooksOnlyOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");

    logSpy.mockClear();
    fs.unlinkSync(path.join(cwd, ".codex", "hooks.json"));
    fs.writeFileSync(path.join(cwd, ".codex", "config.toml"), 'model = "gpt-6.2-sol"\n', "utf-8");
    mockWhich({});
    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
    const configOnlyOut = out();
    expect(configOnlyOut).toContain("--- codex host diagnostics ---");
    expect(configOnlyOut).toContain("codex binary: NOT FOUND");
    expect(configOnlyOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
    await expect(runDoctor(new Set(["codex"]), null)).resolves.toBeUndefined();
    const flagOut = out();
    expect(flagOut).toContain("--- codex host diagnostics ---");
    expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
    expect(flagOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
  });

  it("runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml", async () => {
    // A correct Codex install: bkit writes .codex/agents/ and .codex/hooks.json, never
    // .codex/config.toml, so the doctor must not send the user to `bkit install --codex` for it.
    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".codex", "hooks.json"), '{"hooks":{}}', "utf-8");
    mockWhich({ codex: "/usr/local/bin/codex" });
    await runDoctor(new Set(), null);
    const installedOut = out();
    expect(installedOut).toContain("--- codex host diagnostics ---");
    expect(installedOut).toContain(".codex/hooks.json: PRESENT");
    expect(installedOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
    expect(installedOut).not.toMatch(/\.codex\/config\.toml[^\n]*bkit install --codex/);

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
    mockWhich({});
    await runDoctor(new Set(["codex"]), null);
    const flagOut = out();
    expect(flagOut).toContain("--- codex host diagnostics ---");
    expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
    expect(flagOut).not.toMatch(/\.codex\/config\.toml[^\n]*bkit install --codex/);
  });

  it("runDoctor prints cursor host diagnostics when cursor is installed", async () => {
    await runDoctor(new Set(), null);
    expect(out()).not.toContain("--- cursor host diagnostics ---");

    logSpy.mockClear();
    fs.mkdirSync(path.join(cwd, ".cursor", "agents"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".cursor", "hooks.json"), '{"hooks":{}}', "utf-8");
    mockWhich({ agent: "/usr/local/bin/agent" });
    await runDoctor(new Set(), null);
    const agentOut = out();
    expect(agentOut).toContain("--- cursor host diagnostics ---");
    // Two separate lines: `cursor-agent binary: ...` must not satisfy the `agent binary:` check.
    expect(agentOut).toMatch(/^\[bkit-doctor\] cursor-agent binary: NOT FOUND/m);
    expect(agentOut).toMatch(/^\[bkit-doctor\] agent binary: FOUND \(\/usr\/local\/bin\/agent\)$/m);
    expect(agentOut).toContain(".cursor/hooks.json: PRESENT");

    logSpy.mockClear();
    fs.unlinkSync(path.join(cwd, ".cursor", "hooks.json"));
    mockWhich({ "cursor-agent": "/usr/local/bin/cursor-agent" });
    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
    const cursorAgentOut = out();
    expect(cursorAgentOut).toMatch(
      /^\[bkit-doctor\] cursor-agent binary: FOUND \(\/usr\/local\/bin\/cursor-agent\)$/m,
    );
    expect(cursorAgentOut).toMatch(/^\[bkit-doctor\] agent binary: NOT FOUND/m);
    expect(cursorAgentOut).toContain(".cursor/hooks.json: ABSENT (run: bkit install --cursor)");

    logSpy.mockClear();
    fs.rmSync(path.join(cwd, ".cursor"), { recursive: true, force: true });
    await expect(runDoctor(new Set(["cursor"]), null)).resolves.toBeUndefined();
    const flagOut = out();
    expect(flagOut).toContain("--- cursor host diagnostics ---");
    expect(flagOut).toContain(".cursor/hooks.json: ABSENT (run: bkit install --cursor)");
  });
});
