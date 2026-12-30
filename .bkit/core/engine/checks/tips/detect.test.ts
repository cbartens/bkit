import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  claudeSettingsHas,
  claudeSettingsValue,
  codexTopLevelValue,
  codexUnapprovedMcpServers,
  hasJsTestRunner,
  hasLintStagedConfig,
  hasMcpServer,
  hasTestLinter,
  hasUnsharedFriction,
  listAntigravityGlobalMcpServers,
  listMcpServerHeaders,
  listMcpServers,
  missingMcpHosts,
  readsBkitText,
  unlockedMcpServers,
} from "./detect";

let cwd: string;
let auxDir: string;
const write = (rel: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), content);
};
const writeAt = (root: string, rel: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), content);
};
const whenNonRoot = (fn: () => void): void => {
  if (process.getuid?.() === 0) return;
  fn();
};

beforeEach(() => {
  cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-"));
  auxDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-aux-"));
});
afterEach(() => {
  vi.unstubAllEnvs();
  fs.rmSync(cwd, { recursive: true, force: true });
  fs.rmSync(auxDir, { recursive: true, force: true });
});

describe("listMcpServers", () => {
  it("reads every host encoding", () => {
    write(".mcp.json", JSON.stringify({ mcpServers: { github: { url: "https://a" } } }));
    write(".cursor/mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
    write(".opencode/opencode.json", JSON.stringify({ mcp: { vercel: { url: "https://v" } } }));
    write(
      ".codex/config.toml",
      'model = "x"\n[mcp_servers.sentry]\nurl = "https://s"\n[other]\nurl = "https://ignored"\n',
    );
    expect(listMcpServers(cwd)).toEqual([
      { file: ".mcp.json", name: "github", url: "https://a" },
      { file: ".cursor/mcp.json", name: "serena", url: null },
      { file: ".opencode/opencode.json", name: "vercel", url: "https://v" },
      { file: ".codex/config.toml", name: "sentry", url: "https://s" },
    ]);
    expect(hasMcpServer(cwd, "serena")).toBe(true);
    expect(hasMcpServer(cwd, "linear")).toBe(false);
  });

  it("skips malformed JSON instead of throwing", () => {
    write(".mcp.json", "{ not json");
    expect(listMcpServers(cwd)).toEqual([]);
  });

  it("reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers", () => {
    const globalConfig = path.join(auxDir, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({
        mcpServers: {
          "global-stdio": { command: "/bin/bash" },
          "global-server-url": { serverUrl: "https://mcp.sentry.dev/mcp/acme/web" },
          "global-url": { url: "https://mcp.vercel.com/acme/web" },
        },
      }),
    );
    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
    write(
      ".agents/plugins/custom/mcp_config.json",
      JSON.stringify({
        mcpServers: {
          serena: { command: "/bin/bash", args: ["-c", "serena"] },
          github: { serverUrl: "https://api.githubcopilot.com/mcp/" },
          linear: { url: "https://mcp.linear.app/mcp" },
        },
      }),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".agents/plugins/custom/mcp_config.json", name: "serena", url: null },
      {
        file: ".agents/plugins/custom/mcp_config.json",
        name: "github",
        url: "https://api.githubcopilot.com/mcp/",
      },
      {
        file: ".agents/plugins/custom/mcp_config.json",
        name: "linear",
        url: "https://mcp.linear.app/mcp",
      },
    ]);

    const globalEntries = listAntigravityGlobalMcpServers();
    expect(globalEntries).toMatchObject([
      { name: "global-stdio", url: null },
      { name: "global-server-url", url: "https://mcp.sentry.dev/mcp/acme/web" },
      { name: "global-url", url: "https://mcp.vercel.com/acme/web" },
    ]);
    expect(globalEntries[0]?.file).toContain("mcp_config.json");
  });

  it("honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers", () => {
    const fakeHome = path.join(auxDir, "home");
    const explicitPath = path.join(auxDir, "explicit-mcp_config.json");
    writeAt(
      fakeHome,
      ".gemini/config/mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    writeAt(
      auxDir,
      "explicit-mcp_config.json",
      JSON.stringify({ mcpServers: { custom: { serverUrl: "https://example.com/mcp" } } }),
    );
    vi.stubEnv("HOME", fakeHome);
    vi.stubEnv("USERPROFILE", fakeHome);

    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", explicitPath);
    expect(listAntigravityGlobalMcpServers()).toMatchObject([
      { name: "custom", url: "https://example.com/mcp" },
    ]);
    expect(listMcpServers(cwd)).toEqual([]);
    expect(hasMcpServer(cwd, "custom")).toBe(false);

    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    expect(listAntigravityGlobalMcpServers()).toEqual([]);

    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", undefined);
    expect(listAntigravityGlobalMcpServers()).toMatchObject([{ name: "serena", url: null }]);
    expect(listMcpServers(cwd)).toEqual([]);
    expect(hasMcpServer(cwd, "serena")).toBe(false);
  });

  it("skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments", () => {
    const globalConfig = path.join(auxDir, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({
        mcpServers: {
          "disabled-global": { serverUrl: "https://example.com/off", disabled: true },
          "active-global": { serverUrl: "https://example.com/on" },
        },
      }),
    );
    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
    write(
      ".agents/plugins/custom/mcp_config.json",
      JSON.stringify({
        mcpServers: {
          "disabled-ag": { command: "x", disabled: true },
          "active-ag": { command: "x", disabled: false },
        },
      }),
    );
    write(
      ".opencode/opencode.json",
      JSON.stringify({
        mcp: {
          "disabled-oc": { type: "local", command: ["x"], enabled: false },
          "active-oc": { type: "remote", url: "https://example.com/oc", enabled: true },
        },
      }),
    );
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.disabled_leading]",
        "enabled = false",
        'url = "https://example.com/leading"',
        "",
        "[mcp_servers.disabled_trailing]",
        'url = "https://example.com/trailing"',
        'default_tools_approval_mode = "approve"',
        "enabled = false # temporarily disabled",
        "",
        "[mcp_servers.commented_out_disable]",
        'url = "https://example.com/active" # enabled = false inside comment',
        "# enabled = false",
        "enabled = true # inline comment",
        "",
      ].join("\n"),
    );

    const repoEntries = listMcpServers(cwd);
    expect(repoEntries).toHaveLength(3);
    expect(repoEntries).toEqual(
      expect.arrayContaining([
        { file: ".opencode/opencode.json", name: "active-oc", url: "https://example.com/oc" },
        {
          file: ".codex/config.toml",
          name: "commented_out_disable",
          url: "https://example.com/active",
        },
        { file: ".agents/plugins/custom/mcp_config.json", name: "active-ag", url: null },
      ]),
    );
    expect(listAntigravityGlobalMcpServers()).toMatchObject([
      { name: "active-global", url: "https://example.com/on" },
    ]);
  });

  it("skips Antigravity workspace plugins missing plugin.json or setting disabled: true", () => {
    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
    write(
      ".agents/plugins/valid/mcp_config.json",
      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
    );

    write(
      ".agents/plugins/no-manifest/mcp_config.json",
      JSON.stringify({ mcpServers: { missing_manifest: { command: "x" } } }),
    );

    write(".agents/plugins/bad-manifest/plugin.json", "{ malformed");
    write(
      ".agents/plugins/bad-manifest/mcp_config.json",
      JSON.stringify({ mcpServers: { malformed_manifest: { command: "x" } } }),
    );

    write(
      ".agents/plugins/shipped-disabled/plugin.json",
      JSON.stringify({ name: "shipped-disabled", disabled: true }),
    );
    write(
      ".agents/plugins/shipped-disabled/mcp_config.json",
      JSON.stringify({ mcpServers: { disabled_plugin: { command: "x" } } }),
    );

    write(
      ".agents/plugins/enabled-false/plugin.json",
      JSON.stringify({ name: "enabled-false", enabled: false }),
    );
    write(
      ".agents/plugins/enabled-false/mcp_config.json",
      JSON.stringify({ mcpServers: { enabled_false_plugin: { command: "x" } } }),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
    ]);
  });

  it("ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments", () => {
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.serena] # primary local lookup",
        'command = "/bin/bash"',
        "",
        "[mcp_servers.serena.tools.find_symbol]",
        'approval_mode = "approve"',
        'url = "https://should-not-overwrite-serena.example/mcp"',
        "",
        "[mcp_servers.'my-single-quoted'] # single-quoted server key",
        'url = "https://mcp.example.com/single#frag" # trailing comment',
        "",
        '[mcp_servers."my-double-quoted"] # double-quoted server key',
        'url = "https://mcp.example.com/double#frag" # trailing comment',
        "",
        "[mcp_servers.'my-single-quoted'.tools.'run-query']",
        'approval_mode = "prompt"',
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "serena", url: null },
      {
        file: ".codex/config.toml",
        name: "my-single-quoted",
        url: "https://mcp.example.com/single#frag",
      },
      {
        file: ".codex/config.toml",
        name: "my-double-quoted",
        url: "https://mcp.example.com/double#frag",
      },
    ]);
  });

  it("fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml", () => {
    const loopA = path.join(auxDir, "loop-a.json");
    const loopB = path.join(auxDir, "loop-b.json");
    fs.symlinkSync(loopB, loopA);
    fs.symlinkSync(loopA, loopB);

    const repoLoopA = path.join(cwd, ".mcp.json");
    const repoLoopB = path.join(cwd, ".mcp-loop.json");
    fs.symlinkSync(repoLoopB, repoLoopA);
    fs.symlinkSync(repoLoopA, repoLoopB);

    fs.mkdirSync(path.join(cwd, ".codex", "config.toml"), { recursive: true });
    write(
      ".cursor/mcp.json",
      JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp" } } }),
    );
    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
    );

    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
    expect(listAntigravityGlobalMcpServers()).toEqual([]);
    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);

    expect(listMcpServers(cwd)).toEqual([
      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);

    whenNonRoot(() => {
      const unreadableGlobal = path.join(auxDir, "unreadable-global.json");
      writeAt(
        auxDir,
        "unreadable-global.json",
        JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
      );
      write(
        ".opencode/opencode.json",
        JSON.stringify({ mcp: { blocked: { url: "https://mcp.vercel.com" } } }),
      );
      const unreadableRepoConfig = path.join(cwd, ".opencode/opencode.json");
      fs.chmodSync(unreadableGlobal, 0o000);
      fs.chmodSync(unreadableRepoConfig, 0o000);
      try {
        vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
        expect(listAntigravityGlobalMcpServers()).toEqual([]);
        expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
        expect(listMcpServers(cwd)).toEqual([
          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
        ]);
        expect(unlockedMcpServers(cwd)).toEqual([
          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
        ]);
        expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
      } finally {
        fs.chmodSync(unreadableGlobal, 0o644);
        fs.chmodSync(unreadableRepoConfig, 0o644);
      }
    });
  });

  it("fails open when .agents/plugins or a plugin directory is unreadable", () => {
    write(".mcp.json", JSON.stringify({ mcpServers: { claude_ok: { command: "x" } } }));
    write(
      ".agents/plugins/-1870732469773246571/plugin.json",
      JSON.stringify({ name: "marketplace-id" }),
    );
    write(
      ".agents/plugins/-1870732469773246571/mcp_config.json",
      JSON.stringify({ mcpServers: { legacy_id: { command: "x" } } }),
    );
    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
    write(
      ".agents/plugins/valid/mcp_config.json",
      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
    );

    const expectedValid = [
      { file: ".mcp.json", name: "claude_ok", url: null },
      {
        file: ".agents/plugins/-1870732469773246571/mcp_config.json",
        name: "legacy_id",
        url: null,
      },
      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
    ];
    expect(listMcpServers(cwd)).toEqual(expectedValid);

    whenNonRoot(() => {
      write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
      write(
        ".agents/plugins/locked/mcp_config.json",
        JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
      );
      const agentsDir = path.join(cwd, ".agents");
      const pluginsDir = path.join(agentsDir, "plugins");
      const lockedDir = path.join(pluginsDir, "locked");
      try {
        fs.chmodSync(lockedDir, 0o000);
        expect(listMcpServers(cwd)).toEqual(expectedValid);

        fs.chmodSync(lockedDir, 0o755);
        fs.chmodSync(pluginsDir, 0o000);
        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);

        fs.chmodSync(pluginsDir, 0o755);
        fs.chmodSync(agentsDir, 0o000);
        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
      } finally {
        fs.chmodSync(agentsDir, 0o755);
        fs.chmodSync(pluginsDir, 0o755);
        fs.chmodSync(lockedDir, 0o755);
      }
    });
  });
});

describe("listMcpServers — linked files and plugin folder names", () => {
  it("reads a symlinked .mcp.json and a config under a symlinked folder", () => {
    writeAt(
      auxDir,
      "shared-mcp.json",
      JSON.stringify({ mcpServers: { serena: { command: "serena" } } }),
    );
    fs.symlinkSync(path.join(auxDir, "shared-mcp.json"), path.join(cwd, ".mcp.json"));
    writeAt(
      auxDir,
      "cursor-dir/mcp.json",
      JSON.stringify({ mcpServers: { github: { url: "https://a" } } }),
    );
    fs.symlinkSync(path.join(auxDir, "cursor-dir"), path.join(cwd, ".cursor"));

    const servers = listMcpServers(cwd);
    expect(servers).toContainEqual({ file: ".mcp.json", name: "serena", url: null });
    expect(servers).toContainEqual({ file: ".cursor/mcp.json", name: "github", url: "https://a" });
  });

  it("treats a linked config file whose target is missing as absent without crashing", () => {
    fs.symlinkSync(path.join(auxDir, "no-such-mcp.json"), path.join(cwd, ".mcp.json"));
    expect(listMcpServers(cwd)).toEqual([]);
  });

  it("lists a plugin folder whose name has a space or a leading dot", () => {
    for (const dir of ["my plugin", ".hidden"]) {
      write(`.agents/plugins/${dir}/plugin.json`, JSON.stringify({ name: dir }));
      write(
        `.agents/plugins/${dir}/mcp_config.json`,
        JSON.stringify({ mcpServers: { [`srv-${dir.length}`]: { command: "x" } } }),
      );
    }

    const files = listMcpServers(cwd).map((entry) => entry.file);
    expect(files).toContain(".agents/plugins/my plugin/mcp_config.json");
    expect(files).toContain(".agents/plugins/.hidden/mcp_config.json");
  });
});

describe("unlockedMcpServers", () => {
  const servers = (urls: Record<string, string>) =>
    write(
      ".mcp.json",
      JSON.stringify({
        mcpServers: Object.fromEntries(Object.entries(urls).map(([k, url]) => [k, { url }])),
      }),
    );

  it("flags account-wide URLs of lockable services", () => {
    servers({
      sentry: "https://mcp.sentry.dev/mcp",
      supabase: "https://mcp.supabase.com/mcp?read_only=true",
      vercel: "https://mcp.vercel.com",
      github: "https://api.githubcopilot.com/mcp/",
      linear: "https://mcp.linear.app/mcp",
      jira: "https://mcp.atlassian.com/v2/mcp",
    });
    expect(unlockedMcpServers(cwd).map((s) => s.name)).toEqual(["sentry", "supabase", "vercel"]);
  });

  it("passes URLs locked to one project", () => {
    servers({
      sentry: "https://mcp.sentry.dev/mcp/acme/web",
      supabase: "https://mcp.supabase.com/mcp?project_ref=abc&read_only=true",
      vercel: "https://mcp.vercel.com/acme/web",
    });
    expect(unlockedMcpServers(cwd)).toEqual([]);
  });

  it("flags an org-only Sentry URL", () => {
    servers({ sentry: "https://mcp.sentry.dev/mcp/acme" });
    expect(unlockedMcpServers(cwd)).toHaveLength(1);
  });

  it("flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs", () => {
    const globalConfig = path.join(auxDir, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({
        mcpServers: {
          "global-sentry": { serverUrl: "https://mcp.sentry.dev/mcp" },
          "global-vercel": { url: "https://mcp.vercel.com" },
        },
      }),
    );
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.sentry]",
        'url = "https://mcp.sentry.dev/mcp"',
        "[mcp_servers.sentry_locked]",
        'url = "https://mcp.sentry.dev/mcp/acme/web"',
        "",
      ].join("\n"),
    );
    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
    write(
      ".agents/plugins/custom/mcp_config.json",
      JSON.stringify({
        mcpServers: {
          supabase: { serverUrl: "https://mcp.supabase.com/mcp?read_only=true" },
          vercel: { url: "https://mcp.vercel.com" },
          vercel_locked: { serverUrl: "https://mcp.vercel.com/acme/web" },
        },
      }),
    );

    const unlocked = unlockedMcpServers(cwd);
    expect(unlocked).toHaveLength(3);
    expect(unlocked).toEqual(
      expect.arrayContaining([
        { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
        {
          file: ".agents/plugins/custom/mcp_config.json",
          name: "supabase",
          url: "https://mcp.supabase.com/mcp?read_only=true",
        },
        {
          file: ".agents/plugins/custom/mcp_config.json",
          name: "vercel",
          url: "https://mcp.vercel.com",
        },
      ]),
    );
  });
});

describe("missingMcpHosts", () => {
  it("missingMcpHosts reports only installed hosts that lack the server", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".claude/agents/x.md", "");
    write(".codex/agents/bkit-x.toml", "");
    write(".opencode/agents/x.md", "");
    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));

    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
    write(".cursor/mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { serena: { type: "local", command: ["x"], enabled: false } } }),
    );

    const first = missingMcpHosts(cwd, "serena");
    expect(first).toHaveLength(3);
    expect([...first].sort()).toEqual(["antigravity", "codex", "opencode"]);

    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { serena: { type: "local", command: ["x"] } } }),
    );
    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);

    write(".cursor/agents/x.md", "");
    const allFive = missingMcpHosts(cwd, "linear");
    expect(allFive).toHaveLength(5);
    expect([...allFive].sort()).toEqual(["antigravity", "claude", "codex", "cursor", "opencode"]);
  });

  it("missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json", () => {
    const globalConfig = path.join(auxDir, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    write(".claude/agents/x.md", "");
    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));

    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);

    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    expect(missingMcpHosts(cwd, "serena")).toEqual([]);

    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash", disabled: true } } }),
    );
    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);

    write(".agents/plugins/serena-local/plugin.json", JSON.stringify({ name: "serena-local" }));
    write(
      ".agents/plugins/serena-local/mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
  });

  it('missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server', () => {
    const globalConfig = path.join(auxDir, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    writeAt(
      auxDir,
      "mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );

    expect(missingMcpHosts(cwd, "serena")).toEqual(["claude"]);

    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
    expect(missingMcpHosts(cwd, "serena")).toEqual([]);

    const cursorOnlyDir = path.join(auxDir, "cursor-only");
    writeAt(
      cursorOnlyDir,
      ".cursor/mcp.json",
      JSON.stringify({ mcpServers: { serena: { command: "x" } } }),
    );
    expect(missingMcpHosts(cursorOnlyDir, "serena")).toEqual([]);
  });
});

describe("codexUnapprovedMcpServers", () => {
  const writeMcpServersBlock = (servers: string[]) =>
    write(
      ".agents/context.md",
      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${servers.join("\n")}\n<!-- mcp-servers:end -->\n`,
    );

  it('codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"', () => {
    writeMcpServersBlock(["omitted", "auto_mode", "prompt_mode", "writes_mode", "approved"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.omitted]",
        'command = "/bin/bash"',
        "",
        "[mcp_servers.auto_mode]",
        'url = "https://example.com/auto"',
        'default_tools_approval_mode = "auto"',
        "",
        "[mcp_servers.prompt_mode]",
        'url = "https://example.com/prompt"',
        'default_tools_approval_mode = "prompt"',
        "",
        "[mcp_servers.writes_mode]",
        'url = "https://example.com/writes"',
        'default_tools_approval_mode = "writes"',
        "",
        "[mcp_servers.approved]",
        'url = "https://example.com/approved"',
        'default_tools_approval_mode = "approve"',
        "",
      ].join("\n"),
    );

    expect(codexUnapprovedMcpServers(cwd)).toEqual([
      "omitted",
      "auto_mode",
      "prompt_mode",
      "writes_mode",
    ]);
  });

  it('codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it', () => {
    writeMcpServersBlock(["github", "serena"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.serena]",
        'command = "/bin/bash"',
        "default_tools_approval_mode = 'approve'",
        "",
        "[mcp_servers.stripe]",
        'url = "https://mcp.stripe.com"',
        "",
      ].join("\n"),
    );

    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);

    const noContextDir = path.join(auxDir, "no-context");
    writeAt(
      noContextDir,
      ".codex/config.toml",
      '[mcp_servers.github]\nurl = "https://api.githubcopilot.com/mcp/"\n',
    );
    expect(codexUnapprovedMcpServers(noContextDir)).toEqual([]);
  });

  it("names the configured tracker when its Codex mcp_servers table is missing or not approved", () => {
    const tracker = (name: string) =>
      write("package.json", JSON.stringify({ bkit: { tracker: { default: name } } }));
    const table = (name: string, ...lines: string[]) =>
      write(
        ".codex/config.toml",
        [`[mcp_servers.${name}]`, 'url = "https://example.com/mcp"', ...lines, ""].join("\n"),
      );
    const approved = 'default_tools_approval_mode = "approve"';
    writeMcpServersBlock([]);
    tracker("github");

    table("stripe", approved);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
    table("github");
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
    table("github", 'default_tools_approval_mode = "prompt"');
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
    table("github", "enabled = false", approved);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
    table("github", approved);
    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);

    // Listed under mcp-servers as well, the tracker is named once.
    writeMcpServersBlock(["github"]);
    table("github");
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);

    writeMcpServersBlock([]);
    tracker("linear");
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["linear"]);
    tracker("none");
    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
  });

  it("codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers", () => {
    writeMcpServersBlock([
      "subtable_only",
      "commented_out",
      "approved_with_comment",
      "disabled_unapproved",
      "single-quoted",
    ]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.subtable_only]",
        'command = "/bin/bash"',
        "",
        "[mcp_servers.subtable_only.tools.read_file]",
        'default_tools_approval_mode = "approve"',
        'approval_mode = "approve"',
        "",
        "[mcp_servers.commented_out]",
        'command = "/bin/bash"',
        '# default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.approved_with_comment]",
        'command = "/bin/bash"',
        'default_tools_approval_mode = "approve" # unattended mode',
        "",
        "[mcp_servers.disabled_unapproved]",
        'command = "/bin/bash"',
        "enabled = false # disabled server",
        "",
        "[mcp_servers.'single-quoted'] # single-quoted server header",
        'command = "/bin/bash"',
        "",
      ].join("\n"),
    );

    expect(codexUnapprovedMcpServers(cwd)).toEqual([
      "subtable_only",
      "commented_out",
      "single-quoted",
    ]);
  });

  it("tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".codex/agents/bkit-x.toml", "");
    writeMcpServersBlock(["serena", "github"]);

    write(
      ".codex/config.toml",
      [
        'developer_instructions = """',
        'Example snippet with \\"\\"\\" escaped delimiter:',
        "[mcp_servers.serena]",
        'url = "https://mcp.sentry.dev/mcp"',
        'default_tools_approval_mode = "prompt"',
        '"""',
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([]);
    expect(missingMcpHosts(cwd, "serena")).toEqual(["codex"]);
    expect(unlockedMcpServers(cwd)).toEqual([]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);

    write(
      ".codex/config.toml",
      [
        "[mcp_servers.serena]",
        'command = "/bin/bash"',
        "args = [",
        '  "-c",',
        "  '''",
        '  [ -x "$HOME/.local/bin/serena" ]',
        '  exec "$HOME/.local/bin/serena" start-mcp-server',
        "  C:\\tools\\'''",
        "]",
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.github]",
        'description = """',
        'Embedded \\"\\"\\" quotes keep string open:',
        "[other]",
        "enabled = false",
        'url = "https://mcp.sentry.dev/mcp"',
        '"""',
        'url = "https://api.githubcopilot.com/mcp/"',
        'default_tools_approval_mode = "approve"',
        "",
      ].join("\n"),
    );

    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
    expect(unlockedMcpServers(cwd)).toEqual([]);
    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "serena", url: null },
      { file: ".codex/config.toml", name: "github", url: "https://api.githubcopilot.com/mcp/" },
    ]);
  });

  it("parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml", () => {
    writeMcpServersBlock(["sentry", "vercel", "unapproved"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.sentry]",
        "url = '''https://mcp.sentry.dev/mcp'''",
        'default_tools_approval_mode = """approve"""',
        "",
        "[mcp_servers.vercel]",
        'url = """https://mcp.vercel.com""" # trailing comment',
        "default_tools_approval_mode = '''approve''' # trailing comment",
        "",
        "[mcp_servers.unapproved]",
        'url = """https://mcp.sentry.dev/mcp/acme/web"""',
        "default_tools_approval_mode = '''prompt'''",
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
      {
        file: ".codex/config.toml",
        name: "unapproved",
        url: "https://mcp.sentry.dev/mcp/acme/web",
      },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved"]);
  });

  it("decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml", () => {
    writeMcpServersBlock(["sentry", "vercel", "unapproved"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.sentry]",
        'url = """',
        'https://mcp.sentry.dev/mcp"""',
        "default_tools_approval_mode = '''",
        "approve'''",
        "",
        "[mcp_servers.vercel]",
        "url = '''",
        "https://mcp.vercel.com''' # trailing comment",
        'default_tools_approval_mode = """',
        'approve""" # trailing comment',
        "",
        "[mcp_servers.unapproved]",
        'url = """',
        'https://mcp.sentry.dev/mcp/acme/web"""',
        "default_tools_approval_mode = '''",
        "prompt'''",
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
      {
        file: ".codex/config.toml",
        name: "unapproved",
        url: "https://mcp.sentry.dev/mcp/acme/web",
      },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved"]);
  });

  it("tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table", () => {
    writeMcpServersBlock(["sentry", "disabled_after_nested", "unapproved_after_nested"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.sentry]",
        'command = "/bin/bash"',
        "extra = [",
        '  "]",',
        '  ["a", "b"]',
        "]",
        'url = "https://mcp.sentry.dev/mcp"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.disabled_after_nested]",
        "extra = [",
        '  ["x", "y"]',
        "]",
        'url = "https://mcp.vercel.com"',
        "enabled = false",
        "",
        "[mcp_servers.unapproved_after_nested]",
        "extra = [",
        '  ["one", "two"]',
        "]",
        'url = "https://mcp.sentry.dev/mcp/acme/web"',
        'default_tools_approval_mode = "prompt"',
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
      {
        file: ".codex/config.toml",
        name: "unapproved_after_nested",
        url: "https://mcp.sentry.dev/mcp/acme/web",
      },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved_after_nested"]);
  });

  it("parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions", () => {
    writeMcpServersBlock([
      "inline_unapproved",
      "inline_approved",
      "inline_disabled",
      "dotted_srv",
      "qprefix",
      "sq-prefix",
      "qkey",
      "qdisabled",
      "sqdisabled",
    ]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers]",
        'inline_unapproved = { url = "https://mcp.sentry.dev/mcp", default_tools_approval_mode = "prompt" }',
        'inline_approved = { command = "/bin/bash", default_tools_approval_mode = "approve" }',
        'inline_disabled = { url = "https://mcp.vercel.com", enabled = false }',
        'dotted_srv.url = "https://mcp.supabase.com/mcp?read_only=true"',
        'dotted_srv.default_tools_approval_mode = "auto"',
        'dotted_srv.tools.find_symbol.default_tools_approval_mode = "approve"',
        "",
        '["mcp_servers".qprefix]',
        'url = "https://mcp.vercel.com"',
        "",
        "['mcp_servers'.'sq-prefix']",
        "'url' = 'https://mcp.sentry.dev/mcp/acme/web'",
        "'default_tools_approval_mode' = 'approve'",
        "",
        "[mcp_servers.qkey]",
        '"url" = "https://mcp.sentry.dev/mcp"',
        '"default_tools_approval_mode" = "writes"',
        "",
        "[mcp_servers.qdisabled]",
        '"url" = "https://mcp.vercel.com"',
        '"enabled" = false',
        "",
        "[mcp_servers.sqdisabled]",
        "'url' = 'https://mcp.vercel.com'",
        "'enabled' = false",
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "inline_unapproved", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "inline_approved", url: null },
      {
        file: ".codex/config.toml",
        name: "dotted_srv",
        url: "https://mcp.supabase.com/mcp?read_only=true",
      },
      { file: ".codex/config.toml", name: "qprefix", url: "https://mcp.vercel.com" },
      {
        file: ".codex/config.toml",
        name: "sq-prefix",
        url: "https://mcp.sentry.dev/mcp/acme/web",
      },
      { file: ".codex/config.toml", name: "qkey", url: "https://mcp.sentry.dev/mcp" },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "inline_unapproved", url: "https://mcp.sentry.dev/mcp" },
      {
        file: ".codex/config.toml",
        name: "dotted_srv",
        url: "https://mcp.supabase.com/mcp?read_only=true",
      },
      { file: ".codex/config.toml", name: "qprefix", url: "https://mcp.vercel.com" },
      { file: ".codex/config.toml", name: "qkey", url: "https://mcp.sentry.dev/mcp" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual([
      "inline_unapproved",
      "dotted_srv",
      "qprefix",
      "qkey",
    ]);

    writeMcpServersBlock(["top_dotted", "top_inline", "top_disabled"]);
    write(
      ".codex/config.toml",
      [
        'mcp_servers.top_dotted.url = "https://mcp.sentry.dev/mcp"',
        'mcp_servers.top_dotted.default_tools_approval_mode = "prompt"',
        'mcp_servers.top_inline = { url = "https://mcp.vercel.com", default_tools_approval_mode = "approve" }',
        'mcp_servers.top_disabled.url = "https://mcp.supabase.com/mcp?read_only=true"',
        "mcp_servers.top_disabled.enabled = false",
        "",
      ].join("\n"),
    );

    expect(listMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "top_dotted", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "top_inline", url: "https://mcp.vercel.com" },
    ]);
    expect(unlockedMcpServers(cwd)).toEqual([
      { file: ".codex/config.toml", name: "top_dotted", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "top_inline", url: "https://mcp.vercel.com" },
    ]);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["top_dotted"]);
  });

  it("parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets", () => {
    writeMcpServersBlock(["ml_sentry", "u4_sentry", "u8_vercel", "nested_arr"]);
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.ml_sentry]",
        'url = """',
        'https://mcp.sentry.dev/mcp"""',
        'default_tools_approval_mode = """',
        'approve"""',
        "",
        "[mcp_servers.u4_sentry]",
        'url = "https://\\u006dcp.sentry.dev/mcp"',
        'default_tools_approval_mode = "\\u0061pprove"',
        "",
        '[mcp_servers."u8_\\u0076ercel"]',
        'url = "https://mcp.\\U00000076ercel.com"',
        'default_tools_approval_mode = "prompt"',
        "",
        "[mcp_servers.nested_arr]",
        "extra = [",
        '  ["nested"]',
        "]",
        'url = "https://mcp.supabase.com/mcp?read_only=true"',
        'default_tools_approval_mode = "approve"',
        "",
      ].join("\n"),
    );

    const expectedEntries = [
      { file: ".codex/config.toml", name: "ml_sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "u4_sentry", url: "https://mcp.sentry.dev/mcp" },
      { file: ".codex/config.toml", name: "u8_vercel", url: "https://mcp.vercel.com" },
      {
        file: ".codex/config.toml",
        name: "nested_arr",
        url: "https://mcp.supabase.com/mcp?read_only=true",
      },
    ];
    expect(unlockedMcpServers(cwd)).toEqual(expectedEntries);
    expect(listMcpServers(cwd)).toEqual(expectedEntries);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(["u8_vercel"]);
  });
});

describe("claudeSettingsHas", () => {
  it("reads the shared and the personal settings file", () => {
    expect(claudeSettingsHas(cwd, "autoCompactWindow")).toBe(false);
    write(".claude/settings.local.json", JSON.stringify({ autoCompactWindow: 300000 }));
    expect(claudeSettingsHas(cwd, "autoCompactWindow")).toBe(true);
  });

  it("counts an explicit false as set", () => {
    write(".claude/settings.json", JSON.stringify({ disableClaudeAiConnectors: false }));
    expect(claudeSettingsHas(cwd, "disableClaudeAiConnectors")).toBe(true);
  });
});

describe("claudeSettingsValue", () => {
  it("claudeSettingsValue reads shared and local settings with local precedence", () => {
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: false,
      value: undefined,
    });

    // Shared settings only
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 300000 }));
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: true,
      value: 300000,
    });

    // Local overrides shared
    write(".claude/settings.local.json", JSON.stringify({ autoCompactWindow: 250000 }));
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: true,
      value: 250000,
    });

    // Local omits key → falls through to shared
    write(".claude/settings.local.json", JSON.stringify({ otherKey: true }));
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: true,
      value: 300000,
    });

    // Malformed local → falls through to shared
    write(".claude/settings.local.json", "{ not json");
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: true,
      value: 300000,
    });

    // Explicit null is distinct from absent
    write(".claude/settings.local.json", JSON.stringify({ autoCompactWindow: null }));
    expect(claudeSettingsValue(cwd, "autoCompactWindow")).toEqual({
      found: true,
      value: null,
    });
  });
});

describe("codexTopLevelValue", () => {
  it("codexTopLevelValue reads top-level numeric value and ignores table keys", () => {
    expect(codexTopLevelValue(cwd, "model_auto_compact_token_limit")).toEqual({
      found: false,
      raw: "",
      numberValue: null,
    });

    // Plain integer above table
    write(".codex/config.toml", "model_auto_compact_token_limit = 300000\n[mcp_servers.x]\n");
    expect(codexTopLevelValue(cwd, "model_auto_compact_token_limit")).toEqual({
      found: true,
      raw: "300000",
      numberValue: 300000,
    });

    // Commented table header, multiline string with bracketed line, TOML underscore integer, inline comment
    write(
      ".codex/config.toml",
      [
        "# [profiles.commented]",
        'note = """',
        "[not_a_table]",
        '"""',
        "model_auto_compact_token_limit = 300_000 # inline comment",
        "[profiles.x]",
        "model_auto_compact_token_limit = 200_000",
      ].join("\n") + "\n",
    );
    expect(codexTopLevelValue(cwd, "model_auto_compact_token_limit")).toEqual({
      found: true,
      raw: "300_000",
      numberValue: 300000,
    });

    // Non-numeric top-level value
    write(".codex/config.toml", 'model_auto_compact_token_limit = "auto"\n');
    expect(codexTopLevelValue(cwd, "model_auto_compact_token_limit")).toEqual({
      found: true,
      raw: '"auto"',
      numberValue: null,
    });

    // Key only inside a table is ignored
    write(".codex/config.toml", "[profiles.x]\nmodel_auto_compact_token_limit = 300000\n");
    expect(codexTopLevelValue(cwd, "model_auto_compact_token_limit")).toEqual({
      found: false,
      raw: "",
      numberValue: null,
    });
  });
});

describe("hasLintStagedConfig", () => {
  it("accepts a config file or the package.json key", () => {
    expect(hasLintStagedConfig(cwd)).toBe(false);
    write("package.json", JSON.stringify({ "lint-staged": { "*": "prettier -w" } }));
    expect(hasLintStagedConfig(cwd)).toBe(true);
  });

  it("accepts .lintstagedrc.json", () => {
    write(".lintstagedrc.json", "{}");
    expect(hasLintStagedConfig(cwd)).toBe(true);
  });

  it("hasLintStagedConfig is true for every config name lint-staged 17 reads", () => {
    const files = [
      "lint-staged.config.ts",
      ".lintstagedrc.ts",
      ".lintstagedrc.mts",
      ".lintstagedrc.cts",
      "lint-staged.config.mts",
      "lint-staged.config.cts",
    ];
    for (const file of files) {
      fs.rmSync(cwd, { recursive: true, force: true });
      fs.mkdirSync(cwd, { recursive: true });
      write(file, "export default {};\n");
      expect(hasLintStagedConfig(cwd), file).toBe(true);
    }
    for (const file of ["package.yaml", "package.yml"]) {
      fs.rmSync(cwd, { recursive: true, force: true });
      fs.mkdirSync(cwd, { recursive: true });
      write(file, "name: x\nlint-staged:\n  '*': prettier -w\n");
      expect(hasLintStagedConfig(cwd), file).toBe(true);
    }
    fs.rmSync(cwd, { recursive: true, force: true });
    fs.mkdirSync(cwd, { recursive: true });
    write("package.yaml", "name: x\n");
    expect(hasLintStagedConfig(cwd)).toBe(false);
  });
});

describe("hasJsTestRunner", () => {
  it.each([
    ["vitest", "devDependencies"],
    ["jest", "dependencies"],
    ["vitest", "peerDependencies"],
  ])("accepts %s under %s", (runner, field) => {
    expect(hasJsTestRunner(cwd)).toBe(false);
    write("package.json", JSON.stringify({ [field]: { [runner]: "*" } }));
    expect(hasJsTestRunner(cwd)).toBe(true);
  });

  it("rejects other dependencies, including names that merely contain a runner's", () => {
    write(
      "package.json",
      JSON.stringify({ devDependencies: { "jest-dom": "*", "vitest-x": "*" } }),
    );
    expect(hasJsTestRunner(cwd)).toBe(false);
  });
});

describe("hasTestLinter", () => {
  it("is false for a bare repo and for an ESLint config that names no test plugin", () => {
    expect(hasTestLinter(cwd)).toBe(false);
    write("eslint.config.mjs", "export default [{ rules: { semi: 'error' } }];\n");
    expect(hasTestLinter(cwd)).toBe(false);
  });

  it.each([[".oxlintrc.json"], ["oxlint.config.ts"], ["oxlint.config.mjs"]])(
    "accepts the Oxlint config %s",
    (file) => {
      write(file, "");
      expect(hasTestLinter(cwd)).toBe(true);
    },
  );

  it("accepts oxlint as a dependency", () => {
    write("package.json", JSON.stringify({ devDependencies: { oxlint: "^1.0.0" } }));
    expect(hasTestLinter(cwd)).toBe(true);
  });

  it.each([
    ["eslint.config.js", 'import vitest from "@vitest/eslint-plugin";'],
    ["eslint.config.mjs", 'import playwright from "eslint-plugin-playwright";'],
    [".eslintrc.json", '{ "plugins": ["testing-library"] }'],
    [".eslintrc.cjs", 'module.exports = { extends: ["plugin:jest/recommended"] };'],
  ])("accepts the ESLint config %s naming a test plugin", (file, content) => {
    write(file, content);
    expect(hasTestLinter(cwd)).toBe(true);
  });

  it("accepts a package.json eslintConfig naming a test plugin", () => {
    write("package.json", JSON.stringify({ eslintConfig: { plugins: ["vitest"] } }));
    expect(hasTestLinter(cwd)).toBe(true);
  });

  it("rejects a package.json eslintConfig naming none", () => {
    write("package.json", JSON.stringify({ eslintConfig: { extends: "eslint:recommended" } }));
    expect(hasTestLinter(cwd)).toBe(false);
  });
});

describe("readsBkitText", () => {
  it.each([
    [
      ".claude/hooks/bkit-cloud-bootstrap.sh",
      "P=$(\"$BKIT\" context list-blocks 2>/dev/null | jq -r '.provision[]')\n",
    ],
    [
      "scripts/cleanup/bkit-disk-prune.mjs",
      'spawnSync("pnpm", ["-s", "bkit", "worktrees", "remove", `--fid=${fid}`], {});\n',
    ],
    [".github/workflows/ci.yml", "      - run: pnpm bkit repo info | jq -r .bkit\n"],
    [".husky/pre-push", "BASE=$(pnpm -s bkit ci push-base | jq -r .base)\n"],
  ])("finds %s reading bkit output without --json", (file, content) => {
    write(file, content);
    expect(readsBkitText(cwd)).toEqual([file]);
  });

  it.each([
    [
      ".claude/hooks/bkit-cloud-bootstrap.sh",
      "P=$(\"$BKIT\" context list-blocks --json 2>/dev/null | jq -r '.provision[]')\n",
    ],
    [
      "scripts/cleanup/bkit-disk-prune.mjs",
      'spawnSync("pnpm", ["-s", "bkit", "worktrees", "remove", `--fid=${fid}`, "--json"], {});\n',
    ],
    [".husky/pre-push", 'pnpm -s bkit ci min-push "$REFS"\ngh pr list --json number | jq length\n'],
    [
      "scripts/x/node_modules/y.mjs",
      'spawnSync("bkit", ["repo", "info"]); // bkit repo info | jq\n',
    ],
  ])("leaves %s alone", (file, content) => {
    write(file, content);
    expect(readsBkitText(cwd)).toEqual([]);
  });
});

describe("hasUnsharedFriction", () => {
  const friction = (extra: Record<string, unknown> = {}) =>
    JSON.stringify({
      schema: 3,
      ts: 1_700_000_000_000,
      kind: "friction",
      repo: "acme/app",
      bkit: { version: "4.1.4" },
      by: { workflow: "build", step: "build-close-workflow" },
      key: "f1",
      ...extra,
    });

  it("hasUnsharedFriction counts a friction winner with no status", () => {
    write(".bkit/friction.jsonl", `${friction()}\n`);
    expect(hasUnsharedFriction(cwd)).toBe(true);
  });

  it("does not count a friction winner whose newer row is TRIAGED", () => {
    write(
      ".bkit/friction.jsonl",
      `${friction()}\n${friction({ ts: 1_700_000_001_000, status: "TRIAGED" })}\n`,
    );
    expect(hasUnsharedFriction(cwd)).toBe(false);
  });
});

describe("listMcpServerHeaders", () => {
  const HEADER = "X-MCP-Toolsets";

  it("reads the header from .cursor/mcp.json", () => {
    write(
      ".cursor/mcp.json",
      JSON.stringify({
        mcpServers: { github: { url: "https://g", headers: { [HEADER]: "issues,projects" } } },
      }),
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".cursor/mcp.json", value: "issues,projects" },
    ]);
  });

  it("reads the header from .opencode/opencode.json", () => {
    write(
      ".opencode/opencode.json",
      JSON.stringify({
        mcp: { github: { type: "remote", url: "https://g", headers: { [HEADER]: "issues" } } },
      }),
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".opencode/opencode.json", value: "issues" },
    ]);
  });

  it("reads an inline Codex http_headers table", () => {
    write(
      ".codex/config.toml",
      `[mcp_servers.github]\nurl = "https://g"\nhttp_headers = { "${HEADER}" = "issues,projects" }\n`,
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".codex/config.toml", value: "issues,projects" },
    ]);
  });

  it("reads a Codex http_headers sub-table", () => {
    write(
      ".codex/config.toml",
      `[mcp_servers.github]\nurl = "https://g"\n\n[mcp_servers.github.http_headers]\n"${HEADER}" = "issues,projects"\n`,
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".codex/config.toml", value: "issues,projects" },
    ]);
  });

  it("reads an enabled Antigravity plugin and skips a disabled one", () => {
    const mcp = (value: string) =>
      JSON.stringify({
        mcpServers: { github: { serverUrl: "https://g", headers: { [HEADER]: value } } },
      });
    write(".agents/plugins/on/plugin.json", JSON.stringify({ name: "on" }));
    write(".agents/plugins/on/mcp_config.json", mcp("issues,projects"));
    write(".agents/plugins/off/plugin.json", JSON.stringify({ name: "off", disabled: true }));
    write(".agents/plugins/off/mcp_config.json", mcp("hidden"));
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".agents/plugins/on/mcp_config.json", value: "issues,projects" },
    ]);
  });

  it("skips disabled JSON and TOML entries", () => {
    write(
      ".mcp.json",
      JSON.stringify({
        mcpServers: { github: { url: "https://g", disabled: true, headers: { [HEADER]: "a" } } },
      }),
    );
    write(
      ".opencode/opencode.json",
      JSON.stringify({
        mcp: { github: { url: "https://g", enabled: false, headers: { [HEADER]: "b" } } },
      }),
    );
    write(
      ".codex/config.toml",
      `[mcp_servers.github]\nurl = "https://g"\nenabled = false\nhttp_headers = { "${HEADER}" = "c" }\n`,
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([]);
  });

  it("returns only the named header, never an Authorization value", () => {
    write(
      ".cursor/mcp.json",
      JSON.stringify({
        mcpServers: {
          github: {
            url: "https://g",
            headers: { Authorization: "Bearer secret-token", [HEADER]: "issues" },
          },
        },
      }),
    );
    const result = listMcpServerHeaders(cwd, "github", HEADER);
    expect(result).toEqual([{ file: ".cursor/mcp.json", value: "issues" }]);
    expect(JSON.stringify(result)).not.toContain("secret-token");
    expect(listMcpServerHeaders(cwd, "github", "Missing-Header")).toEqual([]);
  });

  it("skips a malformed JSON or TOML config without throwing", () => {
    write(".mcp.json", "{ not json");
    write(".cursor/mcp.json", "[1, 2");
    write(".codex/config.toml", "[mcp_servers.github\nhttp_headers = {");
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { github: { url: "https://g", headers: { [HEADER]: "ok" } } } }),
    );
    expect(() => listMcpServerHeaders(cwd, "github", HEADER)).not.toThrow();
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".opencode/opencode.json", value: "ok" },
    ]);
  });

  it("a Codex http_headers table adds no server and leaves codexUnapprovedMcpServers and missingMcpHosts unchanged", () => {
    const base = `[mcp_servers.github]\nurl = "https://g"\n`;
    write(".codex/config.toml", base);
    const servers = listMcpServers(cwd);
    const unapproved = codexUnapprovedMcpServers(cwd);
    const missing = missingMcpHosts(cwd, "github");

    write(".codex/config.toml", `${base}http_headers = { "${HEADER}" = "issues" }\n`);
    expect(listMcpServers(cwd)).toEqual(servers);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(unapproved);
    expect(missingMcpHosts(cwd, "github")).toEqual(missing);

    write(".codex/config.toml", `${base}\n[mcp_servers.x.http_headers]\n"${HEADER}" = "issues"\n`);
    expect(listMcpServers(cwd)).toEqual(servers);
    expect(listMcpServers(cwd).some((s) => s.name === "x")).toBe(false);
    expect(codexUnapprovedMcpServers(cwd)).toEqual(unapproved);
    expect(missingMcpHosts(cwd, "github")).toEqual(missing);
  });

  it("reads a Codex http_headers sub-table written before its server table", () => {
    write(
      ".codex/config.toml",
      `[mcp_servers.github.http_headers]\n"${HEADER}" = "context,issues"\n\n[mcp_servers.github]\nurl = "https://g"\n`,
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".codex/config.toml", value: "context,issues" },
    ]);
  });

  it("reads a dotted Codex http_headers key written before the server url", () => {
    write(
      ".codex/config.toml",
      `[mcp_servers]\ngithub.http_headers = { "${HEADER}" = "context,issues" }\ngithub.url = "https://g"\n`,
    );
    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
      { file: ".codex/config.toml", value: "context,issues" },
    ]);
  });
});
