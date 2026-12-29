// audits/templates/mcp-toolsets.test.ts
//
// Asserts the `github` MCP server's `X-MCP-Toolsets` header includes `actions` (the
// CI/Actions + artifact-download MCP fallback map the gh->MCP fallback lane uses) in
// both the live `.mcp.json` and the shipped `.bkit/shared/.mcp.json`, and that the
// two agree through the real render path (`buildMcpJson`): bkit owns only the tracker
// entry of `.mcp.json`, rendered tracker-filtered, so the live copy omits the `linear`
// and `jira` blocks the raw template carries.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import {
  codexUnapprovedMcpServers,
  listAntigravityGlobalMcpServers,
  listMcpServers,
  missingMcpHosts,
} from "../../checks/tips/detect.js";
import { buildMcpJson } from "../../install/modules/claude.js";
import { getPkgRoot } from "../../shared/package-roots.js";

const pkgRoot = getPkgRoot();
const LIVE_MCP_JSON = path.join(pkgRoot, ".mcp.json");
const TEMPLATE_MCP_JSON = path.join(pkgRoot, ".bkit", "shared", ".mcp.json");

/** The comma-separated `X-MCP-Toolsets` entries of the github server in an .mcp.json file. */
function githubToolsets(file: string): string[] {
  const parsed = JSON.parse(fs.readFileSync(file, "utf-8")) as {
    mcpServers: { github?: { headers?: Record<string, string> } };
  };
  return (parsed.mcpServers.github?.headers?.["X-MCP-Toolsets"] ?? "").split(",");
}

describe("bkit-mcp-toolsets — actions toolset (#341 C1)", () => {
  it("both .mcp.json and the template exist", () => {
    expect(fs.existsSync(LIVE_MCP_JSON), `Missing: ${LIVE_MCP_JSON}`).toBe(true);
    expect(fs.existsSync(TEMPLATE_MCP_JSON), `Missing: ${TEMPLATE_MCP_JSON}`).toBe(true);
  });

  it("template's github X-MCP-Toolsets includes actions", () => {
    expect(githubToolsets(TEMPLATE_MCP_JSON)).toContain("actions");
  });

  it("live .mcp.json github X-MCP-Toolsets includes actions", () => {
    expect(githubToolsets(LIVE_MCP_JSON)).toContain("actions");
  });

  // Per server: the live file may also carry consumer-added servers (bkit wires
  // Serena from its copy-and-own template), which the seed never flags.
  it("every server the github-tracker render seeds is identical in live .mcp.json (buildMcpJson)", () => {
    type McpFile = { mcpServers: Record<string, unknown> };
    const rendered = JSON.parse(buildMcpJson(TEMPLATE_MCP_JSON, "github")) as McpFile;
    const live = JSON.parse(fs.readFileSync(LIVE_MCP_JSON, "utf-8")) as McpFile;
    expect(Object.keys(rendered.mcpServers)).not.toHaveLength(0);
    for (const [name, server] of Object.entries(rendered.mcpServers)) {
      expect(live.mcpServers[name], `live .mcp.json server ${name}`).toEqual(server);
    }
  });
});

const CURSOR_TEMPLATE_MCP_JSON = path.join(pkgRoot, ".bkit", "shared", ".cursor", "mcp.json");

describe("tracker-filtered render", () => {
  it.each(["github", "linear", "jira"] as const)(
    "%s writes only its own server, for Claude and Cursor",
    (tracker) => {
      for (const template of [TEMPLATE_MCP_JSON, CURSOR_TEMPLATE_MCP_JSON]) {
        const rendered = JSON.parse(buildMcpJson(template, tracker)) as {
          mcpServers: Record<string, unknown>;
        };
        expect(Object.keys(rendered.mcpServers), template).toEqual([tracker]);
      }
    },
  );

  it("none writes no server", () => {
    for (const template of [TEMPLATE_MCP_JSON, CURSOR_TEMPLATE_MCP_JSON]) {
      expect(JSON.parse(buildMcpJson(template, "none"))).toEqual({ mcpServers: {} });
    }
  });
});

describe("jira tracker render", () => {
  it("writes only the jira server, Bearer-authenticated, identically for Claude and Cursor", () => {
    const expected = {
      mcpServers: {
        jira: {
          type: "http",
          url: "https://mcp.atlassian.com/v2/mcp",
          headers: { Authorization: "Bearer ${BKIT_JIRA_API_KEY}" },
        },
      },
    };
    expect(JSON.parse(buildMcpJson(TEMPLATE_MCP_JSON, "jira"))).toEqual(expected);
    expect(JSON.parse(buildMcpJson(CURSOR_TEMPLATE_MCP_JSON, "jira"))).toEqual(expected);
  });
});

const CORE_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "core", ".bkit", "providers.md");
const MIRROR_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "providers.md");

function mcpAsymmetrySection(file: string): string {
  const content = fs.readFileSync(file, "utf-8");
  const heading = "### MCP config asymmetry — GitHub tracker";
  const start = content.indexOf(heading);
  if (start === -1) return "";
  const rest = content.slice(start + heading.length);
  const nextHeading = rest.search(/\n#{2,3}\s/);
  return nextHeading === -1
    ? content.slice(start)
    : content.slice(start, start + heading.length + nextHeading);
}

describe("antigravity github MCP setup docs", () => {
  it("antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope", () => {
    const coreSection = mcpAsymmetrySection(CORE_PROVIDERS_MD);
    const mirrorSection = mcpAsymmetrySection(MIRROR_PROVIDERS_MD);
    const sections: Array<[string, string]> = [
      [".bkit/core/.bkit/providers.md", coreSection],
      [".bkit/providers.md", mirrorSection],
    ];

    for (const [label, section] of sections) {
      expect(section, `${label} missing MCP config asymmetry section`).not.toBe("");
      expect(section, label).toMatch(/prefer/i);
      expect(section, label).toMatch(/Marketplace plugin account sign-in/i);
      expect(section, label).toMatch(/Authorization:\s*Bearer\s*\$\{BKIT_GH_TOKEN:\?/);
      expect(section, label).not.toMatch(/Authorization:\s*Bearer\s*\$BKIT_GH_TOKEN\b/);
      expect(section, label).not.toMatch(/Authorization:\s*Bearer\s*\$\{BKIT_GH_TOKEN\}/);
      expect(section, label).toContain("chmod 600 ~/.gemini/config/mcp_config.json");
      expect(section, label).toMatch(/\bargv\b/);
      expect(section, label).toMatch(/plaintext/i);
      expect(section, label).toMatch(/workspace/i);
      expect(section, label).toMatch(/untrusted/i);
      expect(section, label).toMatch(/rotat/i);
      expect(section, label).toContain("agy mcp remove github");
    }

    expect(mirrorSection).toBe(coreSection);
  });
});

describe("multi-host repository MCP parity", () => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-mcp-parity-"));
  afterEach(() => vi.unstubAllEnvs());
  afterAll(() => fs.rmSync(scratch, { recursive: true, force: true }));

  it("live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers", () => {
    const codexToml = fs.readFileSync(path.join(pkgRoot, ".codex", "config.toml"), "utf-8");
    expect(codexUnapprovedMcpServers(pkgRoot)).toEqual([]);
    expect(codexToml).toContain("scripts/serena/bkit-serena-mcp.sh");
    expect(codexToml).toMatch(/X-MCP-Toolsets[\s\S]*actions/);

    const repoServers = listMcpServers(pkgRoot);
    expect(repoServers).toEqual(
      expect.arrayContaining([
        { file: ".codex/config.toml", name: "serena", url: null },
        {
          file: ".codex/config.toml",
          name: "github",
          url: "https://api.githubcopilot.com/mcp/",
        },
      ]),
    );

    const globalConfig = path.join(scratch, "absent-global.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    expect(listAntigravityGlobalMcpServers()).toEqual([]);

    expect(repoServers).toContainEqual({
      file: ".agents/plugins/bkit-serena/mcp_config.json",
      name: "serena_ws",
      url: null,
    });
    const workspacePlugin = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, ".agents/plugins/bkit-serena/mcp_config.json"), "utf-8"),
    ) as { mcpServers: Record<string, { command: string; args: string[] }> };
    const canonicalPlugin = JSON.parse(
      fs.readFileSync(
        path.join(pkgRoot, ".bkit/templates/.agents/plugins/bkit-serena/mcp_config.json"),
        "utf-8",
      ),
    ) as { mcpServers: Record<string, { command: string; args: string[] }> };
    expect(Object.keys(workspacePlugin.mcpServers)).toEqual(["serena_ws"]);
    expect(workspacePlugin.mcpServers.serena_ws).toEqual(canonicalPlugin.mcpServers.serena);
    expect(canonicalPlugin.mcpServers.serena).toBeDefined();
    expect(missingMcpHosts(pkgRoot, "serena_ws")).not.toContain("antigravity");
    expect(missingMcpHosts(pkgRoot, "serena")).toContain("antigravity");
    expect(fs.existsSync(globalConfig)).toBe(false);

    const consumer = fs.mkdtempSync(path.join(scratch, "consumer-"));
    fs.mkdirSync(path.join(consumer, ".claude", "agents"), { recursive: true });
    fs.mkdirSync(path.join(consumer, ".codex", "agents"), { recursive: true });
    fs.mkdirSync(path.join(consumer, ".opencode", "agents"), { recursive: true });
    fs.mkdirSync(path.join(consumer, ".agents", "plugins", "bkit"), { recursive: true });
    fs.writeFileSync(
      path.join(consumer, ".agents", "plugins", "bkit", "plugin.json"),
      '{"name":"bkit"}\n',
      "utf-8",
    );
    fs.writeFileSync(
      path.join(consumer, ".agents", "context.md"),
      "<!-- bkit:start -->\n<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
      "utf-8",
    );
    fs.copyFileSync(
      path.join(pkgRoot, "scripts", "serena", "bkit-serena.mcp.json"),
      path.join(consumer, ".mcp.json"),
    );
    fs.copyFileSync(
      path.join(pkgRoot, "scripts", "serena", "bkit-serena.codex.toml"),
      path.join(consumer, ".codex", "config.toml"),
    );
    fs.copyFileSync(
      path.join(pkgRoot, "scripts", "serena", "bkit-serena.opencode.json"),
      path.join(consumer, ".opencode", "opencode.json"),
    );
    expect(missingMcpHosts(consumer, "serena")).toContain("antigravity");
    const plugin = ".agents/plugins/bkit-serena";
    fs.cpSync(path.join(pkgRoot, ".bkit/templates", plugin), path.join(consumer, plugin), {
      recursive: true,
    });

    expect(listMcpServers(consumer)).toEqual([
      { file: ".mcp.json", name: "serena", url: null },
      { file: ".opencode/opencode.json", name: "serena", url: null },
      { file: ".codex/config.toml", name: "serena", url: null },
      { file: `${plugin}/mcp_config.json`, name: "serena", url: null },
    ]);
    expect(fs.existsSync(globalConfig)).toBe(false);
    expect(missingMcpHosts(consumer, "serena")).toEqual([]);
    expect(codexUnapprovedMcpServers(consumer)).toEqual([]);

    const registered = path.join(consumer, plugin, "mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", registered);
    expect(listAntigravityGlobalMcpServers()).toEqual([
      { file: registered, name: "serena", url: null },
    ]);
    expect(missingMcpHosts(pkgRoot, "serena")).toEqual([]);
  });

  it("live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command", () => {
    const rawLive = fs.readFileSync(path.join(pkgRoot, ".opencode", "opencode.json"), "utf-8");
    const live = JSON.parse(rawLive) as {
      mcp: {
        github: { headers: Record<string, string> };
        serena: { type: string; command: string[] };
      };
    };

    expect(live.mcp.serena.type).toBe("local");
    expect(live.mcp.serena.command[0]).toBe("/bin/bash");
    expect(live.mcp.serena.command[1]).toBe("-c");
    expect(live.mcp.serena.command.join(" ")).toContain("scripts/serena/bkit-serena-mcp.sh");
    expect(rawLive).toBe(`${JSON.stringify(JSON.parse(rawLive), null, 2)}\n`);
    expect(live.mcp.github.headers["X-MCP-Toolsets"]?.split(",")).toContain("actions");

    const snippet = JSON.parse(
      fs.readFileSync(
        path.join(pkgRoot, ".bkit", "templates", "scripts", "serena", "bkit-serena.opencode.json"),
        "utf-8",
      ),
    ) as { mcp: { serena: { type: string; command: string[] } } };
    expect(live.mcp.serena).toEqual(snippet.mcp.serena);
  });

  it("Antigravity Serena ships as a workspace plugin", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    const templateDir = path.join(
      pkgRoot,
      ".bkit",
      "templates",
      ".agents",
      "plugins",
      "bkit-serena",
    );
    const manifest = JSON.parse(
      fs.readFileSync(path.join(templateDir, "plugin.json"), "utf-8"),
    ) as {
      name: string;
      description?: string;
    };
    expect(manifest.name).toBe("bkit-serena");
    expect(manifest.description?.length).toBeGreaterThan(0);

    const rawConfig = fs.readFileSync(path.join(templateDir, "mcp_config.json"), "utf-8");
    expect(rawConfig, "Antigravity plugin configs do not expand ${...} variables").not.toContain(
      "${",
    );
    expect(rawConfig).toContain("bkit-serena-mcp.sh");

    const consumer = fs.mkdtempSync(path.join(scratch, "plugin-consumer-"));
    const pluginDir = path.join(consumer, ".agents", "plugins", "bkit-serena");
    fs.mkdirSync(pluginDir, { recursive: true });
    fs.copyFileSync(path.join(templateDir, "plugin.json"), path.join(pluginDir, "plugin.json"));
    fs.copyFileSync(
      path.join(templateDir, "mcp_config.json"),
      path.join(pluginDir, "mcp_config.json"),
    );
    fs.mkdirSync(path.join(consumer, ".agents", "plugins", "bkit"), { recursive: true });
    fs.writeFileSync(
      path.join(consumer, ".agents", "plugins", "bkit", "plugin.json"),
      '{"name":"bkit"}\n',
      "utf-8",
    );
    fs.writeFileSync(
      path.join(consumer, ".agents", "context.md"),
      "<!-- bkit:start -->\n<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
      "utf-8",
    );

    expect(listMcpServers(consumer)).toEqual([
      { file: ".agents/plugins/bkit-serena/mcp_config.json", name: "serena", url: null },
    ]);
    expect(listAntigravityGlobalMcpServers()).toEqual([]);
    expect(missingMcpHosts(consumer, "serena")).toEqual([]);
  });

  it("live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command", () => {
    const live = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, ".cursor", "mcp.json"), "utf-8"),
    ) as { mcpServers: { serena: { command: string; args: string[] } } };
    const snippet = JSON.parse(
      fs.readFileSync(
        path.join(pkgRoot, ".bkit", "templates", "scripts", "serena", "bkit-serena.cursor.json"),
        "utf-8",
      ),
    ) as { mcpServers: { serena: { command: string; args: string[] } } };

    expect(live.mcpServers.serena.command).toBe("/bin/bash");
    expect(live.mcpServers.serena.args.join(" ")).toContain("scripts/serena/bkit-serena-mcp.sh");
    expect(live.mcpServers.serena.args.join(" ")).not.toContain("start-mcp-server");
    expect(live.mcpServers.serena).toEqual(snippet.mcpServers.serena);
  });
});
