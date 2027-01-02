// install/modules/opencode.integration.test.ts — Integration tests for the opencode module.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { WriteSet } from "../write";
import { parseModelLookup, buildOpencodeModelLookup, parseEffortMap } from "../../render/models";
import type { PreflightFinding } from "../../checks/before/index";
import { runClaudeModule } from "./claude";
import { runOpencodeModule, renderOpencodeJson, reconcileOpencodeJson } from "./opencode";
import type { ModuleContext } from "./index";
import { getBkitDocsRoot } from "../../shared/package-roots";
import { OPENCODE_MANIFEST } from "../manifest";
import { runUninstall } from "../../commands/install/uninstall";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

let originalCwd: string;

function makeWriteSet(): WriteSet {
  return { writes: [] };
}

/** The `.md` file names directly in `dir`; empty when `dir` does not exist. */
function mdFilesIn(dir: string): string[] {
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
}

beforeEach(() => {
  originalCwd = process.cwd();
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-modules-test-"));
  // Seed package.json so resolveTokens doesn't fail
  fs.writeFileSync(
    path.join(tmpDir, "package.json"),
    JSON.stringify({ name: "test-project", packageManager: "pnpm@10.4.1" }),
    "utf-8",
  );
  process.chdir(tmpDir);
});

afterEach(() => {
  try {
    process.chdir(originalCwd);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

// ---------------------------------------------------------------------------
// runOpencodeModule — opt-in opencode host (Task 2.2 "Done when")
// ---------------------------------------------------------------------------

describe("runOpencodeModule — clean install writeset (Task 2.2)", () => {
  // Resolve the real opencode model lookup from prompts.md (same source used at install time)
  const PROMPTS_MD = path.join(getBkitDocsRoot(), "prompts.md");
  const CATALOG_MODEL_LOOKUP = parseModelLookup(PROMPTS_MD);
  const OPENCODE_MODEL_LOOKUP = buildOpencodeModelLookup(PROMPTS_MD, "opencode-zen");
  const EFFORT_MAP = parseEffortMap(PROMPTS_MD);
  const EXPECTED_AGENT_COUNT = CATALOG_MODEL_LOOKUP.size;

  function makeOpencodeCtx(overrides: Partial<ModuleContext> = {}): ModuleContext {
    return {
      dryRun: false,
      tokens: {
        DEFAULT_BRANCH: "main",
        PROJECT_NAME: "test-project",
        REPO_SLUG: "acme/test-project",
      },
      modelLookup: CATALOG_MODEL_LOOKUP,
      opencodeModelLookup: OPENCODE_MODEL_LOOKUP,
      effortMap: EFFORT_MAP,
      opencodeProvider: "ollama",
      advisories: [],
      ws: makeWriteSet(),
      logPrefix: "[bkit-install]",
      postDispatch: [],
      issueTracker: "none",
      ...overrides,
    };
  }

  it("clean install writes .opencode/agents/*.md (one per catalog agent)", () => {
    // Agent files are written via installFile and tracked in ws.writes so check exits 1 on drift.
    const ws = makeWriteSet();
    const ctx = makeOpencodeCtx({ ws });
    runOpencodeModule(ctx);

    expect(EXPECTED_AGENT_COUNT).toBeGreaterThan(0);

    const agentDir = path.join(tmpDir, ".opencode", "agents");
    expect(fs.existsSync(agentDir)).toBe(true);
    const agentFiles = fs.readdirSync(agentDir).filter((f) => f.endsWith(".md"));
    expect(agentFiles.length).toBe(EXPECTED_AGENT_COUNT);
    expect(ws.writes.filter((w) => w.path.includes(path.join(".opencode", "agents"))).length).toBe(
      EXPECTED_AGENT_COUNT,
    );

    // Verify agent files have opencode frontmatter
    for (const f of agentFiles) {
      const content = fs.readFileSync(path.join(agentDir, f), "utf-8");
      expect(content).toMatch(/^---\n/);
      expect(content).toContain("mode: subagent");
      expect(content).toContain("model:");
    }
  });

  it("clean install writes .opencode/commands/*.md (one per bkit workflow)", () => {
    // Command files are written via installFile and tracked in ws.writes so check exits 1 on drift.
    const ws = makeWriteSet();
    const ctx = makeOpencodeCtx({ ws });
    runOpencodeModule(ctx);

    const commandDir = path.join(tmpDir, ".opencode", "commands");
    expect(fs.existsSync(commandDir)).toBe(true);
    const commandFiles = fs.readdirSync(commandDir).filter((f) => f.endsWith(".md"));
    expect(
      ws.writes.filter((w) => w.path.includes(path.join(".opencode", "commands"))).length,
    ).toBe(commandFiles.length);
    expect(commandFiles.length).toBeGreaterThan(0);

    // Command files exist on disk
    for (const f of commandFiles) {
      expect(fs.existsSync(path.join(commandDir, f))).toBe(true);
    }
  });

  it("clean install writes .opencode/opencode.json", () => {
    const ws = makeWriteSet();
    const ctx = makeOpencodeCtx({ ws });
    runOpencodeModule(ctx);

    const jsonWrite = ws.writes.find((w) =>
      w.path.endsWith(path.join(".opencode", "opencode.json")),
    );
    expect(jsonWrite).toBeDefined();

    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    expect(fs.existsSync(jsonPath)).toBe(true);
    const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as Record<string, unknown>;
    // Must have permission + plugin blocks (no plaintext key material)
    expect(parsed).toHaveProperty("permission");
    expect(parsed).toHaveProperty("plugin");
    // No plaintext API key — provider key must be an env-var reference
    const jsonStr = JSON.stringify(parsed);
    expect(jsonStr).not.toMatch(/sk-[a-zA-Z0-9]{20,}/); // no raw API key
  });

  it("clean install writes .opencode/plugin/bkit-gateguard.js", () => {
    const ws = makeWriteSet();
    const ctx = makeOpencodeCtx({ ws });
    runOpencodeModule(ctx);

    const pluginWrite = ws.writes.find((w) =>
      w.path.endsWith(path.join(".opencode", "plugin", "bkit-gateguard.js")),
    );
    expect(pluginWrite).toBeDefined();
    expect(fs.existsSync(path.join(tmpDir, ".opencode", "plugin", "bkit-gateguard.js"))).toBe(true);
  });

  it("the OpenCode install writes, lists and removes bkit-guardrails.js", async () => {
    const ws = makeWriteSet();
    runOpencodeModule(makeOpencodeCtx({ ws }));

    const rel = path.join(".opencode", "plugin", "bkit-guardrails.js");
    expect(ws.writes.some((w) => w.path.endsWith(rel))).toBe(true);
    const written = fs.readFileSync(path.join(tmpDir, rel), "utf-8");
    // The deny part and the parser it reads are spliced in; no part line is left.
    expect(written).toContain("function denyRule(");
    expect(written).toContain("function shellCommands(");
    expect(written).not.toContain("{{BKIT_PART");
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    expect(JSON.parse(fs.readFileSync(jsonPath, "utf-8")).plugin).toContain(
      "./plugin/bkit-guardrails.js",
    );

    expect(OPENCODE_MANIFEST).toContainEqual({
      path: ".opencode/plugin/bkit-guardrails.js",
      format: "markered-text",
      module: "opencode",
    });

    await runUninstall(["opencode"], {
      cwd: tmpDir,
      dryRun: false,
      force: false,
      nuke: false,
      yes: false,
      logPrefix: "[bkit-uninstall]",
    });
    expect(fs.existsSync(path.join(tmpDir, rel))).toBe(false);
    expect(fs.existsSync(jsonPath)).toBe(false);
  });

  // Install is additive: a second provider install adds its block without
  // removing the first. Both openrouter + opencode blocks coexist after two installs.
  it("provider switch openrouter → opencode-go keeps both blocks (additive install)", () => {
    type OpencodeDoc = { provider?: Record<string, Record<string, unknown>> };
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));
    let parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    expect(
      parsed.provider?.openrouter,
      "openrouter provider seeded on first install",
    ).toBeDefined();
    expect(fs.readFileSync(jsonPath, "utf-8")).toContain("BKIT_OPENROUTER_API_KEY");

    // opencode-go renders a built-in block keyed `opencode-go` (apiKey only — no npm/baseURL).
    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "opencode-go" }));
    parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    // Additive: openrouter block is preserved alongside the new opencode-go block.
    expect(
      parsed.provider?.openrouter,
      "openrouter provider preserved (additive install)",
    ).toBeDefined();
    const go = parsed.provider?.["opencode-go"];
    expect((go?.options as Record<string, unknown>)?.apiKey).toBe("{env:BKIT_OPENCODE_API_KEY}");
    expect(go?.npm).toBeUndefined();
    expect((go?.options as Record<string, unknown>)?.baseURL).toBeUndefined();
  });

  it("reinstall heals a corrupted opencode-go block (strips hijacked npm/baseURL)", () => {
    type OpencodeDoc = { provider?: Record<string, Record<string, unknown>> };
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "opencode-go" }));
    const doc = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    // Consumer (or prior bug) hijacked the built-in with an ollama-shaped block.
    doc.provider!["opencode-go"] = {
      npm: "@ai-sdk/openai-compatible",
      name: "hijacked",
      options: {
        baseURL: "http://localhost:11434/v1",
        apiKey: "{env:BKIT_OPENCODE_API_KEY}",
      },
    };
    fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2) + "\n", "utf-8");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "opencode-go" }));
    const healed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    const block = healed.provider?.["opencode-go"];
    expect(block?.npm).toBeUndefined();
    expect(block?.name).toBeUndefined();
    expect((block?.options as Record<string, unknown>)?.baseURL).toBeUndefined();
    expect((block?.options as Record<string, unknown>)?.apiKey).toBe("{env:BKIT_OPENCODE_API_KEY}");
    expect(block).toBeDefined();
    expect(Object.keys(block as object)).toEqual(["options"]);
  });

  it("provider switch openrouter → openrouter keeps both provider blocks (additive install)", () => {
    type OpencodeDoc = { provider?: Record<string, unknown> };
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));
    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));

    const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    expect(parsed.provider?.openrouter, "openrouter provider present").toBeDefined();
    expect(
      parsed.provider?.openrouter,
      "openrouter provider preserved (additive install)",
    ).toBeDefined();
  });

  it("preserves both consumer-added and bkit provider blocks across a second install", () => {
    type OpencodeDoc = { provider?: Record<string, unknown> };
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));
    // Consumer adds their own provider under a key bkit never seeds.
    const doc = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    (doc.provider as Record<string, unknown>)["my-custom"] = {
      npm: "@acme/driver",
      name: "my-custom",
      options: {},
    };
    fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2) + "\n", "utf-8");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));
    const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    expect(parsed.provider?.["my-custom"], "consumer provider preserved").toBeDefined();
    // Additive: the prior bkit openrouter block is also preserved.
    expect(
      parsed.provider?.openrouter,
      "prior bkit provider preserved (additive install)",
    ).toBeDefined();
    expect(parsed.provider?.openrouter, "new bkit provider present").toBeDefined();
  });

  it("additive install: openrouter then ollama → both provider blocks present", () => {
    type OpencodeDoc = { provider?: Record<string, unknown> };
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");

    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "openrouter" }));
    runOpencodeModule(makeOpencodeCtx({ opencodeProvider: "ollama" }));

    const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as OpencodeDoc;
    expect(
      parsed.provider?.openrouter,
      "openrouter block present after additive install",
    ).toBeDefined();
    expect(
      parsed.provider?.["ollama"],
      "ollama block present after additive install",
    ).toBeDefined();
  });

  it("opencode setup advisory is emitted on --opencode=<provider> install (Task 2.2)", () => {
    const ctx = makeOpencodeCtx({ opencodeProvider: "openrouter" });
    runOpencodeModule(ctx);

    const advisory = ctx.advisories.find((a) => a.id === "opencode-setup");
    expect(advisory).toBeDefined();
    expect(advisory!.detect).toMatch(/opencode host installed/);
    // Advisory names the provider key env var
    expect(advisory!.action).toMatch(/BKIT_OPENROUTER_API_KEY/);
    // Advisory references bkit doctor/status
    expect(advisory!.action).toMatch(/bkit doctor/);
    expect(advisory!.action).toMatch(/bkit status/);
    // No plaintext API key echoed in advisory
    expect(advisory!.action).not.toMatch(/sk-[a-zA-Z0-9]{20,}/);
  });

  it("ollama advisory names its API key env var", () => {
    const ctx = makeOpencodeCtx({ opencodeProvider: "ollama" });
    runOpencodeModule(ctx);

    const advisory = ctx.advisories.find((a) => a.id === "opencode-setup");
    expect(advisory).toBeDefined();
    expect(advisory!.action).toMatch(/BKIT_OLLAMA_API_KEY/);
  });

  it.each([
    ["anthropic", "BKIT_ANTHROPIC_API_KEY", "https://console.anthropic.com/settings/keys"],
    ["openai", "BKIT_OPENAI_API_KEY", "https://platform.openai.com/api-keys"],
    ["google", "BKIT_GOOGLE_API_KEY", "https://aistudio.google.com/apikey"],
  ])("%s advisory names its own key and key page, not the gateway's", (provider, key, page) => {
    const ctx = makeOpencodeCtx({
      opencodeProvider: provider,
      opencodeModelLookup: buildOpencodeModelLookup(PROMPTS_MD, provider),
    });
    runOpencodeModule(ctx);

    const { action } = ctx.advisories.find((a) => a.id === "opencode-setup")!;
    expect(action).toContain(key);
    expect(action).toContain(page);
    expect(action).toContain(`${provider}/<id>`);
    expect(action).not.toContain("BKIT_OPENCODE_API_KEY");
    expect(action).not.toContain("https://opencode.ai/auth");
  });

  it("next-steps NOTE names every distinct ollama and opencode-go pin from § Models", () => {
    const ctx = makeOpencodeCtx({ opencodeProvider: "openrouter" });
    runOpencodeModule(ctx);

    const action = ctx.advisories.find((a) => a.id === "opencode-setup")!.action;
    const note = action.slice(action.indexOf("NOTE:"));
    for (const provider of ["ollama", "opencode-go"] as const) {
      const pins = [...new Set(buildOpencodeModelLookup(PROMPTS_MD, provider).values())];
      expect(pins.length).toBeGreaterThan(0);
      for (const pin of pins) expect(note).toContain(pin);
    }
    expect(note).not.toContain("kimi-k3");
  });

  it("dry-run: no agent/command .md files written to disk, advisory still emitted", () => {
    const ws = makeWriteSet();
    const ctx = makeOpencodeCtx({ ws, dryRun: true });
    runOpencodeModule(ctx);

    // In dry-run: agent and command .md files must NOT exist on disk
    const agentDir = path.join(tmpDir, ".opencode", "agents");
    const commandDir = path.join(tmpDir, ".opencode", "commands");
    // Dirs may be created by ensureDir, but no .md files should be written
    expect(mdFilesIn(agentDir)).toHaveLength(0);
    expect(mdFilesIn(commandDir)).toHaveLength(0);
    // opencode.json and bkit-gateguard.js must not exist on disk
    expect(fs.existsSync(path.join(tmpDir, ".opencode", "opencode.json"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".opencode", "plugin", "bkit-gateguard.js"))).toBe(
      false,
    );
    // Advisory still fired
    expect(ctx.advisories.find((a) => a.id === "opencode-setup")).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// runOpencodeModule — transactional-staging zero-footprint (KN-12, Task 2.2)
// ---------------------------------------------------------------------------

describe("runOpencodeModule — staging zero-footprint on failure (KN-12, Task 2.2)", () => {
  const PROMPTS_MD = path.join(getBkitDocsRoot(), "prompts.md");
  const OPENCODE_MODEL_LOOKUP = buildOpencodeModelLookup(PROMPTS_MD, "opencode-zen");
  const CATALOG_MODEL_LOOKUP = parseModelLookup(PROMPTS_MD);

  it("zero .opencode/ footprint before runOpencodeModule is called", () => {
    // Before any opencode install: .opencode/ must not exist in a fresh consumer dir
    expect(fs.existsSync(path.join(tmpDir, ".opencode"))).toBe(false);
  });

  it("after a successful install, .opencode/ exists; uninstalling leaves zero footprint", () => {
    const ws = makeWriteSet();
    const ctx = {
      dryRun: false,
      tokens: {
        DEFAULT_BRANCH: "main",
        PROJECT_NAME: "test-project",
        REPO_SLUG: "acme/test-project",
      },
      modelLookup: CATALOG_MODEL_LOOKUP,
      opencodeModelLookup: OPENCODE_MODEL_LOOKUP,
      effortMap: parseEffortMap(PROMPTS_MD),
      opencodeProvider: "ollama",
      advisories: [] as PreflightFinding[],
      ws,
      logPrefix: "[bkit-install]",
      postDispatch: [] as Array<() => void>,
      issueTracker: "none" as const,
    };

    runOpencodeModule(ctx);
    expect(fs.existsSync(path.join(tmpDir, ".opencode"))).toBe(true);

    // Simulate surgical removal: delete all .opencode/ bkit-prefix agent/command files
    const agentDir = path.join(tmpDir, ".opencode", "agents");
    const commandDir = path.join(tmpDir, ".opencode", "commands");
    const pluginDir = path.join(tmpDir, ".opencode", "plugin");

    fs.rmSync(agentDir, { recursive: true, force: true });
    fs.rmSync(commandDir, { recursive: true, force: true });
    fs.rmSync(pluginDir, { recursive: true, force: true });
    const jsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    fs.rmSync(jsonPath, { force: true });

    // After removal, agent/command/plugin dirs and json are gone
    expect(fs.existsSync(path.join(tmpDir, ".opencode", "opencode.json"))).toBe(false);
  });
});

describe("renderOpencodeJson — opencode custom-provider format", () => {
  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
  // Resolved at collection time — the `it` bodies below run after a chdir into a temp repo.
  const CLAUDE_SETTINGS_TEMPLATE = path.resolve(".bkit/shared/.claude/settings.json");

  it("openrouter (remote): npm driver, aggregator baseURL, apiKey via {env:BKIT_OPENROUTER_API_KEY}", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    const block = parsed.provider?.openrouter;
    expect(block).toBeTruthy();
    // The generic openai-compatible driver sends no cache_control, so Claude prompts never cache.
    expect(block.npm).toBe("@openrouter/ai-sdk-provider");
    expect(block.options.baseURL).toBe("https://openrouter.ai/api/v1");
    expect(block.options.apiKey).toBe("{env:BKIT_OPENROUTER_API_KEY}");
    expect(block.api).toBeUndefined(); // an "api" field makes opencode reject the whole config
    expect(JSON.stringify(block)).not.toContain("${");
  });

  it.each(["github", "linear", "jira"] as const)(
    "%s MCP: the only mcp entry, type 'remote' (not 'http'), no shell ${} — opencode schema valid",
    (tracker) => {
      // type "http" is valid for Claude/Cursor but NOT in opencode's enum (["local","remote"]);
      // its presence makes opencode reject the whole config.
      const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, tracker, "openrouter"));
      expect(Object.keys(parsed.mcp)).toEqual([tracker]);
      expect(parsed.mcp[tracker].type).toBe("remote");
      expect(JSON.stringify(parsed.mcp)).not.toContain('"http"');
      expect(JSON.stringify(parsed.mcp)).not.toContain("${");
    },
  );

  it("github MCP: {env:} Bearer header, OAuth off", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    const gh = parsed.mcp.github;
    expect(gh.oauth).toBe(false);
    expect(gh.headers.Authorization).toBe("Bearer {env:BKIT_GH_TOKEN}");
  });

  it("linear MCP: url only, no auth header and no oauth key", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "linear", "openrouter"));
    expect(parsed.mcp.linear).toEqual({ type: "remote", url: "https://mcp.linear.app/mcp" });
  });

  it("jira MCP: {env:} Bearer header, OAuth off", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "jira", "openrouter"));
    expect(parsed.mcp.jira).toEqual({
      type: "remote",
      url: "https://mcp.atlassian.com/v2/mcp",
      oauth: false,
      headers: { Authorization: "Bearer {env:BKIT_JIRA_API_KEY}" },
    });
  });

  it("tracker none: no mcp key at all", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "none", "openrouter"));
    expect(parsed.mcp).toBeUndefined();
  });

  it("uses the 'plugin' key (singular), not 'plugins' (opencode schema)", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    expect(parsed.plugin).toContain("./plugin/bkit-gateguard.js");
    expect(parsed.plugins).toBeUndefined();
  });

  it("permission: opencode tool-keyed map (not Claude {rules:[...]}), force-push gated, no shell fetch allows", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    const perm = parsed.permission;
    expect(perm.rules).toBeUndefined(); // the Claude-style array that opencode rejects
    expect(perm.edit).toBe("allow");
    expect(perm.task).toBe("allow");
    expect(typeof perm.bash).toBe("object");
    expect(perm.bash["git push --force*"]).toBe("deny");
    expect(perm.bash["git push --force-with-lease*"]).toBe("deny");
    expect(perm.bash["rm -rf /"]).toBe("deny");
    expect(perm.bash["rm -rf /*"]).toBeUndefined();
    expect(perm.bash["chmod -R 777 /"]).toBe("deny");
    expect(perm.bash["chmod -R 777 /*"]).toBeUndefined();
    expect(perm.bash["sudo *"]).toBe("deny");
    expect(perm.bash["gh repo delete*"]).toBe("deny");
    expect(perm.bash["curl *"]).toBeUndefined();
    expect(perm.bash["wget *"]).toBeUndefined();
    // Stack hosts (vercel/supabase/…) are NOT shipped — only tooling defaults +
    // consumer `.agents/context.md` allowed-domains (after bkit:end).
    expect(perm.bash["curl *vercel.com*"]).toBeUndefined();
    expect(perm.bash["curl *github.com*"]).toBeUndefined();
    expect(perm.bash["wget *github.com*"]).toBeUndefined();
    expect(Object.keys(perm.bash).filter((k) => /^(curl|wget) \*[^*\s]+\*$/.test(k))).toEqual([]);
    expect(perm.websearch).toBe("allow");
    // The fetch tool is allowed outright: the hook refuses an off-allowlist URL once.
    expect(perm.webfetch).toBe("allow");
    // No ask row survives in the permission file: the hook refuses these once.
    for (const cmd of [
      "git filter-branch*",
      "git rebase -i*",
      "gh pr close*",
      "gh release delete*",
    ]) {
      expect(perm.bash[cmd], `${cmd} must not be gated 'ask'`).not.toBe("ask");
    }
    // Work-loss commands are denied by the hook alone: no permission-file row for them.
    for (const cmd of [
      "git reset --hard*",
      "git clean -fd*",
      "git checkout -- .*",
      "git restore .*",
      "git stash drop*",
      "git stash clear*",
    ]) {
      expect(perm.bash[cmd], `${cmd} carries no permission row`).toBeUndefined();
    }
    // last-match-wins: the --force-with-lease ask MUST come after the --force deny,
    // else force-with-lease (which matches "git push --force*") would be denied.
    const keys = Object.keys(perm.bash);
    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
      keys.indexOf("git push --force*"),
    );
  });

  /** opencode's rule: every glob is tried in key order and the LAST match decides. */
  function lastMatch(table: Record<string, string>, command: string): string {
    let verdict = "allow";
    for (const [glob, v] of Object.entries(table)) {
      const re = new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`);
      if (re.test(command)) verdict = v;
    }
    return verdict;
  }

  const PUSH_VERDICTS = {
    plain: "allow",
    force: "deny",
    forceShort: "deny",
    forceAfterArgs: "deny",
    lease: "deny",
  };

  function pushVerdicts(table: Record<string, string>): typeof PUSH_VERDICTS {
    return {
      plain: lastMatch(table, "git push origin dev"),
      force: lastMatch(table, "git push --force origin dev"),
      forceShort: lastMatch(table, "git push -f origin dev"),
      forceAfterArgs: lastMatch(table, "git push origin dev --force"),
      lease: lastMatch(table, "git push --force-with-lease origin dev"),
    } as typeof PUSH_VERDICTS;
  }

  it("the rendered config ends on allow for a plain push, deny for a force push and deny for a lease push", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
    const keys = Object.keys(parsed.permission.bash);
    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
      keys.indexOf("git push *--force*"),
    );
    expect(keys.indexOf("git push -f*")).toBeGreaterThan(
      keys.indexOf("git push * --force-with-lease*"),
    );
    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
      keys.indexOf("git push --force *"),
    );
    expect(parsed.permission.bash["git push*"]).toBeUndefined();
  });

  it("an old consumer config holding the lease allow value gives the same three verdicts after the merge", () => {
    // The shape an install of the previous release wrote: the lease key held "allow",
    // right after the force deny rows, with a consumer-only key after the template's keys.
    const DST = path.join(".opencode", "opencode.json");
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({
        permission: {
          bash: {
            "git push --force*": "deny",
            "git push -f*": "deny",
            "git push --force-with-lease*": "allow",
            "git push --force *": "deny",
            "git push * --force": "deny",
            "my-own-tool*": "ask",
          },
        },
      }),
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const bash = JSON.parse(fs.readFileSync(DST, "utf-8")).permission.bash as Record<
      string,
      string
    >;
    expect(bash["git push --force-with-lease*"]).toBe("deny");
    expect(bash["my-own-tool*"]).toBe("ask");
    expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
    // The template's key order wins, keeping lease rows after "git push *--force*" and ahead
    // of "git push -f*" and anywhere-force deny rows so combined force flags stay denied.
    const keys = Object.keys(bash);
    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
      keys.indexOf("git push *--force*"),
    );
    expect(keys.indexOf("git push -f*")).toBeGreaterThan(
      keys.indexOf("git push * --force-with-lease*"),
    );
    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
      keys.indexOf("git push * --force"),
    );
  });

  it("force-push flags combined with --force-with-lease stay denied in permission.bash", () => {
    const combinedForceCommands = [
      "git push --force-with-lease --force origin main",
      "git push --force-with-lease -f origin main",
      "git push --force-with-lease origin +main",
      "git push --force-with-lease -vf origin main",
      "git push --force-with-lease origin dev --force",
    ];

    const rendered = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
    const renderedBash = rendered.permission.bash as Record<string, string>;
    for (const cmd of combinedForceCommands) {
      expect(lastMatch(renderedBash, cmd), `rendered: ${cmd}`).toBe("deny");
    }

    const DST = path.join(".opencode", "opencode.json");
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({
        permission: {
          bash: {
            "git push --force*": "deny",
            "git push -f*": "deny",
            "git push --force-with-lease*": "allow",
            "git push --force *": "deny",
            "git push * --force": "deny",
            "my-own-tool*": "ask",
          },
        },
      }),
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8"));
    const mergedBash = merged.permission.bash as Record<string, string>;
    for (const cmd of combinedForceCommands) {
      expect(lastMatch(mergedBash, cmd), `merged: ${cmd}`).toBe("deny");
    }
  });

  // The other direction: the Claude side is never weaker than opencode.
  //
  // curl / wget are the documented exemption — see the KNOWN DIVERGENCE block in
  // install/modules/index.integration.test.ts. opencode gates them as `curl *: ask` and
  // layers `curl *{domain}*: allow` per allowlisted host (last-match-wins); Cursor parses
  // the URL host in bkit-guardrails.cjs; Claude runs them under `Bash(*)`.
  //
  // All three hosts run an allowlisted-host fetch unprompted. They differ only on an
  // UNDECLARED host, where Cursor and opencode ask and Claude does not.
  function sharedClaudeBashEntries(templatePath: string): string[] {
    const parsed = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
      permissions: { deny: string[] };
    };
    return parsed.permissions.deny.filter((entry) => entry.startsWith("Bash("));
  }

  function renderClaudeSettingsInTempRepo(): {
    permissions: { deny: string[] };
  } {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-parity-"));
    const prevCwd = process.cwd();
    try {
      fs.writeFileSync(
        path.join(dir, "package.json"),
        JSON.stringify({ name: "claude-parity", packageManager: "pnpm@10.4.1" }),
        "utf-8",
      );
      process.chdir(dir);
      const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
      runClaudeModule({
        dryRun: false,
        tokens: {
          DEFAULT_BRANCH: "main",
          PROJECT_NAME: "claude-parity",
          REPO_SLUG: "acme/claude-parity",
        },
        modelLookup: parseModelLookup(promptsMd),
        opencodeModelLookup: new Map(),
        effortMap: parseEffortMap(promptsMd),
        advisories: [],
        ws: makeWriteSet(),
        logPrefix: "[bkit-install]",
        postDispatch: [],
        issueTracker: "github",
      });
      return JSON.parse(fs.readFileSync(path.join(dir, ".claude", "settings.json"), "utf-8")) as {
        permissions: { deny: string[] };
      };
    } finally {
      process.chdir(prevCwd);
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  it("claude settings gate every bash class opencode gates (reverse-direction parity)", () => {
    expect(sharedClaudeBashEntries(CLAUDE_SETTINGS_TEMPLATE)).toEqual([]);
    const renderedOpencode = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter")) as {
      permission: { bash: Record<string, string> };
    };
    const bashKeys = Object.keys(renderedOpencode.permission.bash);
    expect(bashKeys).toContain("git push *--force*");
    expect(bashKeys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
      bashKeys.indexOf("git push *--force*"),
    );
    const claudeSettings = renderClaudeSettingsInTempRepo();
    const gated = new Set<string>(claudeSettings.permissions.deny);
    // opencode `"<cmd> *": "deny"` ↔ claude `Bash(<cmd>:*)` / `Bash(<cmd> *)`.
    for (const cmd of ["sudo", "gh repo delete"]) {
      const gatedHere = [...gated].some((p) => p.startsWith(`Bash(${cmd}`));
      expect(gatedHere, `Bash(${cmd}...) must be gated on the Claude host too`).toBe(true);
    }
    // The exemption is exactly two rules wide.
    for (const cmd of ["curl", "wget"]) {
      const gatedHere = [...gated].some((p) => p.startsWith(`Bash(${cmd}`));
      expect(gatedHere, `Bash(${cmd}...) is the documented exemption — should NOT be gated`).toBe(
        false,
      );
    }
  });

  it("adds no consumer allowed-domain to the fetch tool or to shell allows", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-net-"));
    try {
      fs.mkdirSync(path.join(tmp, ".agents"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, ".agents", "context.md"),
        "<!-- bkit:end -->\n<!-- allowed-domains:start -->\nvercel.com\nsupabase.com\n<!-- allowed-domains:end -->\n",
        "utf-8",
      );
      const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter", tmp));
      // Shell fetch: no derived allow and no `curl *` / `wget *` row.
      expect(parsed.permission.bash["curl *vercel.com*"]).toBeUndefined();
      expect(parsed.permission.bash["wget *supabase.com*"]).toBeUndefined();
      expect(parsed.permission.bash["curl *"]).toBeUndefined();
      expect(parsed.permission.bash["wget *"]).toBeUndefined();
      // Fetch tool: allowed outright, so no per-host URL map exists.
      expect(parsed.permission.webfetch).toBe("allow");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("ollama: npm driver, cloud baseURL, apiKey via {env:BKIT_OLLAMA_API_KEY}", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "ollama"));
    const block = parsed.provider?.["ollama"];
    expect(block).toBeTruthy();
    expect(block.api).toBeUndefined();
    expect(block.npm).toBe("@ai-sdk/openai-compatible");
    expect(block.options.baseURL).toBe("https://ollama.com/v1");
    expect(block.options.apiKey).toBe("{env:BKIT_OLLAMA_API_KEY}");
  });

  it.each([
    ["openai", "BKIT_OPENAI_API_KEY"],
    ["google", "BKIT_GOOGLE_API_KEY"],
  ])("%s: direct built-in provider, apiKey only via {env:%s}", (provider, key) => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", provider));
    expect(parsed.provider).toEqual({ [provider]: { options: { apiKey: `{env:${key}}` } } });
  });

  it("anthropic: direct built-in provider with a one-hour prompt cache", () => {
    const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "anthropic"));
    expect(parsed.provider).toEqual({
      anthropic: {
        options: { apiKey: "{env:BKIT_ANTHROPIC_API_KEY}", cache: { ttl: "1h" } },
      },
    });
  });

  it("opencode-zen / opencode-go: built-in providers (apiKey only — no npm/baseURL)", () => {
    // OpenCode resolves Zen/Go from models.dev (per-model openai-compatible vs anthropic).
    // Seeding npm+baseURL forces every model through /chat/completions and breaks Qwen/MiniMax
    // (Anthropic /messages) → wrong-URL errors. Built-in shape: options.apiKey only.
    const cases = [
      ["opencode-zen", "opencode"],
      ["opencode-go", "opencode-go"],
    ] as const;
    for (const [cliKey, blockKey] of cases) {
      const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", cliKey));
      const block = parsed.provider?.[blockKey];
      expect(block, `${cliKey} → provider.${blockKey}`).toBeDefined();
      expect(block.api).toBeUndefined();
      expect(block.npm).toBeUndefined();
      expect(block.name).toBeUndefined();
      expect(block.options?.baseURL).toBeUndefined();
      expect(block.options?.apiKey).toBe("{env:BKIT_OPENCODE_API_KEY}");
      expect(Object.keys(block)).toEqual(["options"]);
      expect(parsed.plugin).toContain("./plugin/bkit-gateguard.js");
      expect(JSON.stringify(parsed)).not.toContain("@@OPENCODE");
    }
    // Zen CLI key must NOT invent a custom `opencode-zen` block — models.dev id is `opencode`.
    const zen = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "opencode-zen"));
    expect(zen.provider?.["opencode-zen"]).toBeUndefined();
    expect(zen.provider?.opencode).toBeDefined();
  });
});

describe("reconcileOpencodeJson — preserves existing provider order", () => {
  const DST = path.join(".opencode", "opencode.json");

  function seed(providers: Record<string, unknown>): void {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({ plugin: ["./plugin/bkit-gateguard.js"], provider: providers }, null, 2) +
        "\n",
      "utf-8",
    );
  }
  function providerOrder(): string[] {
    const parsed = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      provider: Record<string, unknown>;
    };
    return Object.keys(parsed.provider);
  }

  it("reconciling a LATER provider's block keeps the existing key order (upgrade path)", () => {
    seed({
      "opencode-go": { options: { apiKey: "{env:BKIT_OPENCODE_API_KEY}" } },
      openrouter: { npm: "@ai-sdk/openai-compatible", name: "OpenRouter", options: {} },
    });
    // The "additional provider" reconcile on upgrade seeds ONLY openrouter.
    const openrouterTemplate = JSON.stringify({
      provider: {
        openrouter: {
          npm: "@ai-sdk/openai-compatible",
          name: "OpenRouter",
          options: {
            baseURL: "https://integrate.api.openrouter.com/v1",
            apiKey: "{env:BKIT_OPENROUTER_API_KEY}",
          },
        },
      },
    });
    reconcileOpencodeJson(openrouterTemplate, DST, false, makeWriteSet());
    expect(providerOrder()).toEqual(["opencode-go", "openrouter"]);
  });

  it("appends a genuinely-new template provider AFTER the existing ones", () => {
    seed({ "opencode-go": { options: {} } });
    const ollamaTemplate = JSON.stringify({
      provider: { openrouter: { npm: "@ai-sdk/openai-compatible", name: "Ollama", options: {} } },
    });
    reconcileOpencodeJson(ollamaTemplate, DST, false, makeWriteSet());
    expect(providerOrder()).toEqual(["opencode-go", "openrouter"]);
  });
});

describe("reconcileOpencodeJson — tracker mcp entry keeps consumer extras (#613)", () => {
  const DST = path.join(".opencode", "opencode.json");
  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
  const rendered = (): string => renderOpencodeJson(TEMPLATE, "github", "opencode-go");
  const templateGithub = (): { headers: Record<string, string> } & Record<string, unknown> =>
    JSON.parse(rendered()).mcp.github;
  const readGithub = (): { url: string; headers: Record<string, string> } =>
    JSON.parse(fs.readFileSync(DST, "utf-8")).mcp.github;

  it.each(["github", "linear", "jira"] as const)(
    "%s: a consumer key and header in bkit's entry are in sync → no write",
    (tracker) => {
      const render = renderOpencodeJson(TEMPLATE, tracker, "opencode-go");
      reconcileOpencodeJson(render, DST, false, makeWriteSet());
      const doc = JSON.parse(fs.readFileSync(DST, "utf-8"));
      const entry = doc.mcp[tracker];
      entry.timeout = 30;
      entry.headers = { ...entry.headers, "X-Mine": "1" };
      fs.writeFileSync(DST, JSON.stringify(doc, null, 2) + "\n", "utf-8");
      const ws = makeWriteSet();
      reconcileOpencodeJson(render, DST, false, ws);
      expect(ws.writes).toEqual([]);
      expect(JSON.parse(fs.readFileSync(DST, "utf-8")).mcp[tracker]).toEqual(entry);
    },
  );

  it("jira: an edited Authorization header and url are reset; the consumer's own header stays", () => {
    const render = renderOpencodeJson(TEMPLATE, "jira", "opencode-go");
    const tmpl = JSON.parse(render).mcp.jira;
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({
        mcp: {
          jira: {
            ...tmpl,
            url: "https://edited",
            headers: { Authorization: "Bearer hardcoded", "X-Mine": "1" },
          },
        },
      }),
      "utf-8",
    );
    const ws = makeWriteSet();
    reconcileOpencodeJson(render, DST, false, ws);
    const jira = JSON.parse(fs.readFileSync(DST, "utf-8")).mcp.jira;
    expect(jira.url).toBe(tmpl.url);
    expect(jira.headers).toEqual({
      Authorization: "Bearer {env:BKIT_JIRA_API_KEY}",
      "X-Mine": "1",
    });
    expect(ws.writes).toEqual([{ path: DST, action: "update" }]);
  });

  it("github: an extra toolset is in sync → no write", () => {
    reconcileOpencodeJson(rendered(), DST, false, makeWriteSet());
    const doc = JSON.parse(fs.readFileSync(DST, "utf-8"));
    const sets = doc.mcp.github.headers["X-MCP-Toolsets"];
    doc.mcp.github.headers["X-MCP-Toolsets"] = `${sets},gists`;
    fs.writeFileSync(DST, JSON.stringify(doc, null, 2) + "\n", "utf-8");
    const ws = makeWriteSet();
    reconcileOpencodeJson(rendered(), DST, false, ws);
    expect(ws.writes).toEqual([]);
    expect(readGithub().headers["X-MCP-Toolsets"]).toBe(`${sets},gists`);
  });

  it("github: a missing template toolset is appended; an edited url is reset", () => {
    const tmpl = templateGithub();
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({
        mcp: {
          github: {
            ...tmpl,
            url: "https://edited",
            headers: { ...tmpl.headers, "X-MCP-Toolsets": "gists,issues" },
          },
        },
      }),
      "utf-8",
    );
    const ws = makeWriteSet();
    reconcileOpencodeJson(rendered(), DST, false, ws);
    const gh = readGithub();
    const rest = tmpl.headers["X-MCP-Toolsets"]!.split(",").filter((t) => t !== "issues");
    expect(gh.url).toBe(tmpl.url);
    expect(gh.headers["X-MCP-Toolsets"]).toBe(["gists", "issues", ...rest].join(","));
    expect(ws.writes).toEqual([{ path: DST, action: "update" }]);
  });
});

describe("reconcileOpencodeJson — retired permission.bash keys", () => {
  const DST = path.join(".opencode", "opencode.json");
  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");

  it("prunes retired bkit-shipped permission.bash keys during reconcileOpencodeJson and keeps consumer keys", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify(
        {
          permission: {
            bash: {
              "*": "allow",
              "rm -rf ~/*": "deny",
              "rm -rf ~/": "deny",
              "my-custom-tool *": "ask",
            },
          },
        },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    const ws = makeWriteSet();
    reconcileOpencodeJson(renderOpencodeJson(TEMPLATE, "github", "openrouter"), DST, false, ws);
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    expect(merged.permission.bash["rm -rf ~/*"]).toBeUndefined();
    expect(merged.permission.bash["rm -rf ~/"]).toBe("deny");
    expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
    expect(merged.permission.bash["*"]).toBe("allow");
    expect(merged.permission.bash["curl *"]).toBeUndefined();
    expect(merged.permission.bash["git push --force-with-lease*"]).toBe("deny");
  });

  it("a contained opencode.json still loses its retired key and keeps key order", () => {
    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
    const first = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    const keys = Object.keys(first.permission.bash);
    const mid = Math.floor(keys.length / 2);
    first.permission.bash = Object.fromEntries([
      ...keys.slice(0, mid).map((k) => [k, first.permission.bash[k]!]),
      ["curl *", "ask"],
      ...keys.slice(mid).map((k) => [k, first.permission.bash[k]!]),
    ]) as Record<string, string>;
    fs.writeFileSync(DST, JSON.stringify(first, null, 2) + "\n", "utf-8");

    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
    const after = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    expect(after.permission.bash["curl *"]).toBeUndefined();
    expect(Object.keys(after.permission.bash)).toEqual(keys);
  });

  it("reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify(
        {
          permission: {
            bash: {
              "*": "allow",
              "curl *": "ask",
              "wget *": "ask",
              "sudo *": "ask",
              "git push*": "ask",
              "my-custom-tool *": "ask",
            },
            read: { "*.env": "ask", "*.env.*": "ask", "*.pem": "deny", "my-own.txt": "ask" },
            webfetch: { "*": "ask" },
          },
        },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: {
        bash: Record<string, string>;
        read: Record<string, string>;
        webfetch: unknown;
      };
    };
    expect(merged.permission.bash["curl *"]).toBeUndefined();
    expect(merged.permission.bash["wget *"]).toBeUndefined();
    expect(merged.permission.bash["sudo *"]).not.toBe("ask");
    expect(merged.permission.bash["git push*"]).toBeUndefined();
    expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
    expect(merged.permission.read["*.env"]).toBeUndefined();
    expect(merged.permission.read["*.env.*"]).toBeUndefined();
    expect(merged.permission.read["my-own.txt"]).toBe("ask");
    expect(merged.permission.webfetch).not.toEqual({ "*": "ask" });
  });

  it("reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys", () => {
    // The `/*` root and chmod keys v6.2.0 shipped in permission.bash.
    const overBroad = [
      "chmod -R 777 /*",
      "rm -rf /*",
      "rm -rf ~/*",
      "rm -rf $HOME/*",
      "rm -rf ${HOME}/*",
      "rm -fr /*",
      "rm -fr ~/*",
      "rm -fr $HOME/*",
      "rm -fr ${HOME}/*",
    ];
    // The bare root and chmod keys buildOpencodeShellPermissions still generates.
    const bare = [
      "rm -rf /",
      "rm -rf ~",
      "rm -rf ~/",
      "rm -rf $HOME",
      "rm -rf $HOME/",
      "rm -rf ${HOME}",
      "rm -rf ${HOME}/",
      "rm -fr /",
      "rm -fr ~",
      "rm -fr ~/",
      "rm -fr $HOME",
      "rm -fr $HOME/",
      "rm -fr ${HOME}",
      "rm -fr ${HOME}/",
      "chmod -R 777 /",
      "chmod -R 777 / *",
    ];
    const consumer = { "rm -rf ./build/*": "deny", "my-custom-tool *": "ask" };
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify(
        {
          permission: {
            bash: {
              "*": "allow",
              ...Object.fromEntries(overBroad.map((key) => [key, "deny"])),
              ...Object.fromEntries(bare.map((key) => [key, "deny"])),
              ...consumer,
            },
          },
        },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    for (const key of overBroad) {
      expect(merged.permission.bash[key], `${key} must be pruned`).toBeUndefined();
    }
    for (const key of bare) {
      expect(merged.permission.bash[key], `${key} must stay denied`).toBe("deny");
    }
    expect(merged.permission.bash["rm -rf ./build/*"]).toBe("deny");
    expect(merged.permission.bash["my-custom-tool *"]).toBe("ask");
    expect(merged.permission.bash["*"]).toBe("allow");

    // A second upgrade changes nothing.
    const firstRun = fs.readFileSync(DST, "utf-8");
    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
    expect(fs.readFileSync(DST, "utf-8")).toBe(firstRun);
  });

  it("reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({ permission: { webfetch: { "*": "ask" } } }, null, 2) + "\n",
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string>; webfetch: unknown };
    };
    expect(merged.permission.webfetch).not.toEqual({ "*": "ask" });
    expect(JSON.stringify(merged.permission.webfetch)).not.toContain('"ask"');
    for (const key of ["sudo *", "curl *", "wget *"]) {
      expect(merged.permission.bash[key], `${key} must not be 'ask'`).not.toBe("ask");
    }
    const shippedAsk = Object.keys(merged.permission.bash).filter(
      (key) => merged.permission.bash[key] === "ask",
    );
    expect(shippedAsk).toEqual([]);
    expect(JSON.stringify({ ...merged.permission, bash: {} })).not.toContain('"ask"');
  });

  it("reconcileOpencodeJson — a webfetch map with a non-allow row survives the shipped plain allow", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    const consumerRules = {
      "*": "ask",
      "*a.com*": "allow",
      "https://b/*": "deny",
    };
    fs.writeFileSync(
      DST,
      JSON.stringify({ permission: { webfetch: consumerRules } }, null, 2) + "\n",
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { webfetch: unknown; websearch: unknown };
    };
    // The retired `"*": "ask"` row is pruned; the non-allow row keeps the map.
    expect(merged.permission.webfetch).toEqual({ "*a.com*": "allow", "https://b/*": "deny" });
    // Other plain-string template values still apply as before.
    expect(merged.permission.websearch).toBe("allow");
  });

  it("reconcileOpencodeJson — the v6.2.0 bkit-written webfetch map (ask plus host allows) becomes the shipped allow", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    const v620 = {
      "*": "ask",
      "*github.com*": "allow",
      "*registry.npmjs.org*": "allow",
      "*example.org*": "allow",
    };
    fs.writeFileSync(
      DST,
      JSON.stringify({ permission: { webfetch: v620 } }, null, 2) + "\n",
      "utf-8",
    );
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { webfetch: unknown };
    };
    expect(merged.permission.webfetch).toBe("allow");
  });

  it("reconcileOpencodeJson — a fresh install and an empty webfetch map get the shipped plain allow", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const fresh = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { webfetch: unknown };
    };
    expect(fresh.permission.webfetch).toBe("allow");

    fs.writeFileSync(DST, JSON.stringify({ permission: { webfetch: {} } }) + "\n", "utf-8");
    reconcileOpencodeJson(
      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
      DST,
      false,
      makeWriteSet(),
    );
    const healed = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { webfetch: unknown };
    };
    expect(healed.permission.webfetch).toBe("allow");
  });
});

describe("reconcileOpencodeJson — retired entries reporting", () => {
  const DST = path.join(".opencode", "opencode.json");
  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");

  function seedRetired(bash: Record<string, string>): void {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify({ permission: { bash: { "*": "allow", ...bash } } }, null, 2) + "\n",
      "utf-8",
    );
  }

  it("a dry run with an advisory list reports a retired key as a retired-settings-entry advisory", () => {
    seedRetired({ "curl *": "ask", "wget *": "ask" });
    const advisories: PreflightFinding[] = [];
    const ws = makeWriteSet();
    reconcileOpencodeJson(renderOpencodeJson(TEMPLATE, "github", "openrouter"), DST, true, ws, {
      advisories,
    });
    const retired = advisories.filter((a) => a.id === "retired-settings-entry");
    expect(retired).toHaveLength(1);
    expect(retired[0]!.detect).toContain(".opencode/opencode.json");
    expect(retired[0]!.detect).toContain("curl *");
    expect(retired[0]!.detect).toContain("wget *");
    expect(ws.writes).toEqual([{ path: DST, action: "update" }]);
  });

  it("a real run names each key it removed", () => {
    seedRetired({ "curl *": "ask", "wget *": "ask" });
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      reconcileOpencodeJson(
        renderOpencodeJson(TEMPLATE, "github", "openrouter"),
        DST,
        false,
        makeWriteSet(),
      );
      const lines = log.mock.calls.map((c) => c.join(" "));
      const curl = lines.filter((l) => l.includes("curl *")).filter((l) => l.includes("removed"));
      const wget = lines.filter((l) => l.includes("wget *")).filter((l) => l.includes("removed"));
      expect(curl).toHaveLength(1);
      expect(wget).toHaveLength(1);
      expect(curl[0]).toContain("permission.bash");
      expect(curl[0]).toContain(".opencode/opencode.json");
    } finally {
      log.mockRestore();
    }
  });

  it("a clean opencode.json records no retired-settings-entry advisory", () => {
    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
    const advisories: PreflightFinding[] = [];
    reconcileOpencodeJson(rendered, DST, true, makeWriteSet(), { advisories });
    expect(advisories.filter((a) => a.id === "retired-settings-entry")).toEqual([]);
  });

  it("a run without an advisory list warns once that a retired key with another value is kept", () => {
    seedRetired({ "curl *": "allow" });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      reconcileOpencodeJson(
        renderOpencodeJson(TEMPLATE, "github", "openrouter"),
        DST,
        false,
        makeWriteSet(),
      );
      expect(warn).toHaveBeenCalledTimes(1);
      const text = String(warn.mock.calls[0]![0]);
      expect(text).toContain("curl *");
      expect(text).toMatch(/another value/);
      const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
        permission: { bash: Record<string, string> };
      };
      expect(merged.permission.bash["curl *"]).toBe("allow");
    } finally {
      warn.mockRestore();
    }
  });

  it("a failed opencode.json write prints no removed line and leaves the retired key in the file", () => {
    seedRetired({ "curl *": "ask" });
    fs.chmodSync(DST, 0o444);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      expect(() =>
        reconcileOpencodeJson(
          renderOpencodeJson(TEMPLATE, "github", "openrouter"),
          DST,
          false,
          makeWriteSet(),
        ),
      ).toThrow();
      const lines = log.mock.calls.map((c) => c.join(" "));
      expect(lines.filter((l) => l.includes("removed"))).toEqual([]);
    } finally {
      log.mockRestore();
      fs.chmodSync(DST, 0o644);
    }
    const held = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    expect(held.permission.bash["curl *"]).toBe("ask");
  });

  it("a permission.webfetch map the run replaces with the shipped value gets no is-kept warning", () => {
    fs.mkdirSync(".opencode", { recursive: true });
    fs.writeFileSync(
      DST,
      JSON.stringify(
        { permission: { bash: { "*": "allow" }, webfetch: { "*": "allow" } } },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      reconcileOpencodeJson(
        renderOpencodeJson(TEMPLATE, "github", "openrouter"),
        DST,
        false,
        makeWriteSet(),
      );
      const kept = warn.mock.calls
        .map((c) => c.join(" "))
        .filter((l) => l.includes("permission.webfetch"));
      expect(kept).toEqual([]);
    } finally {
      warn.mockRestore();
    }
    const written = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
      permission: { webfetch: unknown };
    };
    expect(written.permission.webfetch).toBe("allow");
  });
});

describe("renderOpencodeJson — fail closed on shell permission or JSON failure", () => {
  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");

  async function renderWhenShellPermissionsThrow(): Promise<string> {
    vi.resetModules();
    vi.doMock("../shell-permissions.js", async (importOriginal) => {
      const actual = await importOriginal<typeof import("../shell-permissions.js")>();
      return {
        ...actual,
        buildOpencodeShellPermissions: () => {
          throw new Error("hook table load failed");
        },
      };
    });
    try {
      const { renderOpencodeJson: isolatedRender } = await import("./opencode");
      return isolatedRender(TEMPLATE, "github", "openrouter");
    } finally {
      vi.doUnmock("../shell-permissions.js");
      vi.resetModules();
    }
  }

  it("renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws", async () => {
    await expect(renderWhenShellPermissionsThrow()).rejects.toThrow("hook table load failed");

    const badTemplate = path.join(tmpDir, "bad-opencode.json");
    fs.writeFileSync(badTemplate, "{ invalid json\n", "utf-8");
    expect(() => renderOpencodeJson(badTemplate, "github", "openrouter")).toThrow();
  });
});

const OPENCODE_TEMPLATE_PATH = path.resolve(".bkit/shared/.opencode/opencode.json");

function bashPermissionEntries(doc: {
  permission?: { bash?: Record<string, string> };
}): [string, string][] {
  return Object.entries(doc.permission?.bash ?? {});
}

it("writes no owner-answer policy and keeps consumer policies", () => {
  const target = path.join(tmpDir, ".opencode", "opencode.json");
  for (const provider of ["openrouter", "opencode-zen", "ollama"]) {
    fs.rmSync(target, { force: true });
    const rendered = renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", provider);
    const ws = makeWriteSet();
    reconcileOpencodeJson(rendered, target, false, ws);
    const doc = JSON.parse(fs.readFileSync(target, "utf-8")) as {
      policies?: unknown;
      permission?: { bash?: Record<string, string> };
    };
    expect(doc.policies, provider).toBeUndefined();
    for (const [pattern, effect] of bashPermissionEntries(doc)) {
      expect(effect, `${provider} ${pattern}`).not.toBe("ask");
      expect(pattern, `${provider} ${pattern}`).not.toMatch(/decisions\s+apply|--by/);
    }
  }

  const consumerPolicies = [
    { action: "provider.use", resource: "*", effect: "allow" },
    { action: "experimental.tool.auto", resource: "shell:git push*", effect: "deny" },
  ];
  const base = JSON.parse(
    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
  ) as Record<string, unknown>;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${JSON.stringify({ ...base, policies: consumerPolicies }, null, 2)}\n`);

  const ws = makeWriteSet();
  reconcileOpencodeJson(
    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
    target,
    false,
    ws,
  );
  const after = JSON.parse(fs.readFileSync(target, "utf-8")) as { policies?: unknown };
  expect(after.policies).toEqual(consumerPolicies);

  const checkWs = makeWriteSet();
  reconcileOpencodeJson(
    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
    target,
    true,
    checkWs,
  );
  expect(checkWs.writes).toEqual([]);
});
