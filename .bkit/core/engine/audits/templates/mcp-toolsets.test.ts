// audits/templates/mcp-toolsets.test.ts
//
// Asserts the `github` MCP server's `X-MCP-Toolsets` header includes `actions` (the
// CI/Actions + artifact-download MCP fallback map the gh->MCP fallback lane uses) in
// both the live `.mcp.json` and the shipped `.bkit/shared/.mcp.json`, and that the
// two agree through the real render path (`buildMcpJson`): bkit owns only the tracker
// entry of `.mcp.json`, rendered tracker-filtered, so the live copy omits the `linear`
// and `jira` blocks the raw template carries.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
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
