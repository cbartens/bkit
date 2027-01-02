import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCoreRoot, getTemplatesRoot } from "../../shared/package-roots";
import { detectContextFetchMissing } from "../before/context-fetch";
import { buildTrackerSetupAdvisory } from "../after/github";
import { buildDepUpdaterSetupAdvisory, detectProjectDocs } from "../after/tools";
import { PROJECT_DOC_TOPICS, projectDocPath } from "../../install/project-docs";
import { COMPLY_PHASES, TIPS_CONTEXTS } from "../../cli";
import { ALL_WORKFLOWS, EVERY_CONTEXT, SETUP_TIPS, type SetupTip } from "./catalogue";
import {
  STAR_TIP_ID,
  collectTips,
  dropTipSilencedAdvisories,
  isTipSilenced,
  orderForWorkflow,
} from "./index";
import type { PreflightFinding } from "../before/index";

const tip = (id: string): SetupTip => SETUP_TIPS.find((t) => t.id === id)!;

/** The advisory ids a tip reuses; none when it reuses none. */
const advisoriesOf = (t: SetupTip): readonly string[] => t.advisories ?? [];

/** The contexts a tip names; none when it names none. */
const workflowsOf = (t: SetupTip): readonly string[] => t.workflows ?? [];

/** Tips that matter in only some contexts: the comms tips, which name every context, are left out. */
const ownTips = (tips: readonly SetupTip[]): SetupTip[] =>
  tips.filter((t) => workflowsOf(t).length < EVERY_CONTEXT.length);

/** Own tips that name `ctx`, in catalogue order. */
const ownTipsFor = (ctx: string): SetupTip[] =>
  ownTips(SETUP_TIPS).filter((t) => workflowsOf(t).includes(ctx));

/** True when `pattern` names an advisory id in `ids`: exactly, or as a prefix when it ends in `*`. */
const matchesAdvisoryId = (pattern: string, ids: readonly string[]): boolean =>
  pattern.endsWith("*")
    ? ids.some((id) => id.startsWith(pattern.slice(0, -1)))
    : ids.includes(pattern);

/** Every `id: "<literal>"` / `` id: `<prefix>${…}` `` an advisory detector emits. */
function advisoryIdsInSource(): string[] {
  const root = path.join(getCoreRoot(), "engine");
  const ids: string[] = [];
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (p !== path.join(root, "checks", "tips")) walk(p);
      } else if (e.name.endsWith(".ts") && !e.name.includes(".test.")) {
        const src = fs.readFileSync(p, "utf-8");
        for (const m of src.matchAll(/\bid: ["`]([a-z0-9-]+)/g)) ids.push(m[1]!);
      }
    }
  };
  walk(path.join(root, "checks"));
  walk(path.join(root, "install"));
  return ids;
}

/** Each `§ Section` in `steps`, paired with the nearest `.bkit/<doc>.md` before it. */
function docPointers(steps: string): Array<{ doc: string; section: string }> {
  const out: Array<{ doc: string; section: string }> = [];
  let doc: string | null = null;
  for (const m of steps.matchAll(/`(\.bkit\/[\w-]+\.md)`|§ (.+?)(?=\.\s|\.$|,|;|\)| and §|$)/g)) {
    if (m[1]) doc = m[1];
    else if (doc) out.push({ doc, section: m[2]!.trim() });
  }
  return out;
}

describe("SETUP_TIPS — catalogue", () => {
  it("every tip carries every text field", () => {
    for (const t of SETUP_TIPS) {
      for (const field of ["id", "title", "line", "why", "ask", "steps"] as const) {
        expect(t[field].trim(), `${t.id}.${field}`).not.toBe("");
      }
    }
  });

  it("ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context", () => {
    expect([...ALL_WORKFLOWS]).toEqual([...COMPLY_PHASES]);
    expect([...EVERY_CONTEXT]).toEqual([...TIPS_CONTEXTS]);
  });

  it("the upgrade tip leads the catalogue and matters in every context", () => {
    expect(SETUP_TIPS[0]?.id).toBe("bkit-upgrade");
    expect([...workflowsOf(tip("bkit-upgrade"))]).toEqual([...EVERY_CONTEXT]);
  });

  it("comms tips matter in every context, and every context has its own tips", () => {
    for (const id of ["tracker", "gh-mcp", "bkit-env", "direnv"]) {
      expect([...workflowsOf(tip(id))], id).toEqual([...EVERY_CONTEXT]);
    }
    for (const ctx of EVERY_CONTEXT) {
      expect(ownTipsFor(ctx).length, ctx).toBeGreaterThan(0);
    }
  });

  it.each([
    ["design", "serena"],
    ["plan", "serena"],
    ["build", "serena"],
    ["debug", "context-fetch"],
    ["ship", "ci-workflow"],
    ["audit", "serena"],
    ["utility", "serena"],
  ] as const)("%s leads with %s once the comms tips are done", (wf, first) => {
    const own = ownTips(orderForWorkflow(SETUP_TIPS, wf));
    expect(own[0]?.id).toBe(first);
  });

  it("audit tips are the code-reading, CI and dependency-safety ones", () => {
    const audit = ownTipsFor("audit").map((t) => t.id);
    expect(audit).toEqual([
      "serena",
      "ci-workflow",
      "graphify",
      "dependabot-renovate",
      "trivy",
      "dependency-audit",
    ]);
  });

  it("every template path an ask names exists", () => {
    for (const t of SETUP_TIPS) {
      for (const m of t.ask.matchAll(/\.bkit\/templates\/([\w./-]*[\w/])/g)) {
        const rel = m[1]!;
        expect(fs.existsSync(path.join(getTemplatesRoot(), rel)), `${t.id}: ${rel}`).toBe(true);
      }
    }
  });

  it("ids are unique and never collide with an advisory id", () => {
    const ids = [...SETUP_TIPS.map((t) => t.id), STAR_TIP_ID];
    expect(new Set(ids).size).toBe(ids.length);
    const advisoryIds = new Set(advisoryIdsInSource());
    for (const id of ids) expect(advisoryIds.has(id), id).toBe(false);
  });

  it("every reused advisory id is one a detector emits", () => {
    const advisoryIds = advisoryIdsInSource();
    for (const t of SETUP_TIPS) {
      for (const pattern of advisoriesOf(t)) {
        expect(matchesAdvisoryId(pattern, advisoryIds), `${t.id} → ${pattern}`).toBe(true);
      }
    }
  });

  it("every docs pointer in steps resolves to a heading", () => {
    for (const t of SETUP_TIPS) {
      const pointers = docPointers(t.steps);
      expect(pointers.length, `${t.id} names no § section`).toBeGreaterThan(0);
      for (const { doc, section } of pointers) {
        const file = path.join(getCoreRoot(), doc);
        expect(fs.existsSync(file), `${t.id}: ${doc}`).toBe(true);
        const headings = fs
          .readFileSync(file, "utf-8")
          .split("\n")
          .filter((l) => /^#{2,4} /.test(l))
          .map((l) => l.replace(/^#+ /, ""));
        expect(
          headings.some((h) => h.startsWith(section)),
          `${t.id}: ${doc} § ${section}`,
        ).toBe(true);
      }
    }
  });
});

describe("SETUP_TIPS — detection", () => {
  let cwd: string;
  const write = (rel: string, content = "") => {
    fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
    fs.writeFileSync(path.join(cwd, rel), content);
  };
  const pkg = (bkit: Record<string, unknown>) => write("package.json", JSON.stringify({ bkit }));

  beforeEach(() => {
    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-catalogue-"));
    fs.mkdirSync(path.join(cwd, ".claude", "agents"), { recursive: true });
  });
  afterEach(() => {
    fs.rmSync(cwd, { recursive: true, force: true });
    vi.unstubAllEnvs();
  });

  it("tracker fires exactly when tracker-setup-none does", () => {
    pkg({});
    expect(buildTrackerSetupAdvisory(cwd)?.id).toBe("tracker-setup-none");
    expect(tip("tracker").fires(cwd)).toBe(true);
    pkg({ tracker: { default: "none" } });
    expect(buildTrackerSetupAdvisory(cwd)).toBeNull();
    expect(tip("tracker").fires(cwd)).toBe(false);
  });

  it.each(["github", "linear", "jira"])("tracker stays quiet once %s is chosen", (tracker) => {
    pkg({ tracker: { default: tracker } });
    expect(buildTrackerSetupAdvisory(cwd)?.id).toBe(`tracker-setup-${tracker}`);
    expect(tip("tracker").fires(cwd)).toBe(false);
  });

  it("gh-mcp fires only for the GitHub tracker", () => {
    pkg({ tracker: { default: "linear" } });
    expect(tip("gh-mcp").fires(cwd)).toBe(false);
    pkg({ tracker: { default: "jira" } });
    expect(tip("gh-mcp").fires(cwd)).toBe(false);
    pkg({ tracker: { default: "github" } });
    expect(tip("gh-mcp").fires(cwd)).toBe(true); // no github server entry
    write(".mcp.json", JSON.stringify({ mcpServers: { github: { url: "https://x" } } }));
    vi.stubEnv("CI", "");
    vi.stubEnv("BKIT_GH_TOKEN", "tok");
    expect(tip("gh-mcp").fires(cwd)).toBe(false);
  });

  it("gh-mcp tip stays quiet for an OpenCode-only github server with the token set", () => {
    pkg({ tracker: { default: "github" } });
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { github: { type: "remote", url: "https://x" } } }),
    );
    vi.stubEnv("CI", "");
    vi.stubEnv("BKIT_GH_TOKEN", "tok");
    expect(tip("gh-mcp").fires(cwd)).toBe(false);
    expect(tip("gh-mcp").steps).toContain(".opencode/opencode.json");
    expect(tip("gh-mcp").steps).toContain(".codex/config.toml");
  });

  it("gh-mcp tip names the Antigravity route, agy mcp add", () => {
    expect(tip("gh-mcp").ask).toContain("agy mcp add");
    expect(tip("gh-mcp").steps).toContain("agy mcp add");
  });

  it("gh-mcp stays quiet about the token inside the pre-push hook's inner run", () => {
    pkg({ tracker: { default: "github" } });
    write(".mcp.json", JSON.stringify({ mcpServers: { github: { url: "https://x" } } }));
    vi.stubEnv("CI", "");
    vi.stubEnv("BKIT_GH_TOKEN", "");
    expect(tip("gh-mcp").fires(cwd)).toBe(true);
    vi.stubEnv("BKIT_PRE_PUSH_LOGGED", "1");
    expect(tip("gh-mcp").fires(cwd)).toBe(false);
  });

  it.each([
    ["github", ["BKIT_GH_TOKEN=x"]],
    ["linear", ["BKIT_GH_TOKEN=x", "BKIT_LINEAR_API_KEY=y"]],
    ["jira", ["BKIT_GH_TOKEN=x", "BKIT_JIRA_API_KEY=y"]],
  ] as const)("bkit-env fires until every token the %s tracker needs is set", (tracker, lines) => {
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    pkg({ tracker: { default: tracker } });
    write(".bkit/.env.example", "BKIT_GH_TOKEN=\n");
    expect(tip("bkit-env").fires(cwd)).toBe(true); // no .bkit/.env
    for (let i = 1; i < lines.length; i++) {
      write(".bkit/.env", `${lines.slice(0, i).join("\n")}\n`);
      expect(tip("bkit-env").fires(cwd), lines[i]).toBe(true);
    }
    write(".bkit/.env", `${lines.join("\n")}\n`);
    expect(tip("bkit-env").fires(cwd)).toBe(false);
  });

  it("issue-forms fires only for the GitHub tracker with no issue template folder", () => {
    pkg({ tracker: { default: "linear" } });
    expect(tip("issue-forms").fires(cwd)).toBe(false);
    pkg({ tracker: { default: "jira" } });
    expect(tip("issue-forms").fires(cwd)).toBe(false);
    pkg({ tracker: { default: "github" } });
    expect(tip("issue-forms").fires(cwd)).toBe(true);
    write(".github/ISSUE_TEMPLATE/bug_report.md");
    expect(tip("issue-forms").fires(cwd)).toBe(false);
  });

  it("direnv stays quiet until .bkit/.env exists", () => {
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    expect(tip("direnv").fires(cwd)).toBe(false);
    write(".bkit/.env", "BKIT_GH_TOKEN=x\n");
    expect(tip("direnv").fires(cwd)).toBe(true); // no .envrc
  });

  it("context-fetch fires exactly when context-fetch-missing does", () => {
    write(".agents/context.md", "<!-- bkit:start -->\n<!-- bkit:end -->\n");
    expect(detectContextFetchMissing(cwd)).not.toBeNull();
    expect(tip("context-fetch").fires(cwd)).toBe(true);
    write(".agents/context.md", "<!-- bkit:end -->\n<!-- context-fetch:none -->\n");
    expect(detectContextFetchMissing(cwd)).toBeNull();
    expect(tip("context-fetch").fires(cwd)).toBe(false);
  });

  it("ignoring context-fetch-missing does not drop a context-fetch-unbounded finding", () => {
    const finding = (id: string): PreflightFinding => ({
      id,
      severity: "advisory",
      detect: "d",
      action: "a",
    });
    pkg({ advisories: { ignore: ["context-fetch-missing"] } });
    const kept = dropTipSilencedAdvisories(
      [finding("context-fetch-missing"), finding("context-fetch-unbounded")],
      cwd,
    );
    expect(kept.map((f) => f.id)).toEqual(["context-fetch-unbounded"]);
    expect(isTipSilenced(tip("context-fetch"), new Set(["context-fetch-unbounded"]))).toBe(false);
  });

  it("bkit-env ask names no worktree remedy, since fires reads the main checkout", () => {
    expect(tip("bkit-env").ask).not.toMatch(/worktree/i);
  });

  it("dependabot-renovate fires exactly when dep-updater-absent does", () => {
    fs.mkdirSync(path.join(cwd, ".github", "workflows"), { recursive: true });
    expect(buildDepUpdaterSetupAdvisory(cwd)?.id).toBe("dep-updater-absent");
    expect(tip("dependabot-renovate").fires(cwd)).toBe(true);
    write(".github/dependabot.yml", "version: 2\n");
    expect(buildDepUpdaterSetupAdvisory(cwd)?.id).toBe("dep-updater-unset");
    expect(tip("dependabot-renovate").fires(cwd)).toBe(false);
    write("package.json", JSON.stringify({ bkit: { dependencies: { updater: "dependabot" } } }));
    expect(buildDepUpdaterSetupAdvisory(cwd)).toBeNull();
    expect(tip("dependabot-renovate").fires(cwd)).toBe(false);
  });

  it("trivy fires once workflows exist and none runs the scan", () => {
    expect(tip("trivy").fires(cwd)).toBe(false);
    write(".github/workflows/bkit-ci.yml", "name: CI\n");
    expect(tip("trivy").fires(cwd)).toBe(true);
    write(
      ".github/workflows/scan.yaml",
      "steps:\n  - uses: docker://ghcr.io/aquasecurity/trivy:0.75.0\n",
    );
    expect(tip("trivy").fires(cwd)).toBe(false);
  });

  it("test-lint stays quiet until the repo lists a JS test runner", () => {
    expect(tip("test-lint").fires(cwd)).toBe(false);
    write("package.json", JSON.stringify({ devDependencies: { prettier: "^3.0.0" } }));
    expect(tip("test-lint").fires(cwd)).toBe(false);
  });

  it.each([
    ["vitest", "devDependencies"],
    ["jest", "dependencies"],
  ])("test-lint fires for %s in %s with no test linter", (runner, field) => {
    write("package.json", JSON.stringify({ [field]: { [runner]: "^1.0.0" } }));
    expect(tip("test-lint").fires(cwd)).toBe(true);
  });

  it.each([
    [".oxlintrc.json", "{}"],
    ["oxlint.config.ts", "export default {};\n"],
    ["eslint.config.js", 'import vitest from "@vitest/eslint-plugin";\nexport default [];\n'],
    [".eslintrc.json", '{ "extends": ["plugin:jest/recommended"] }'],
  ])("test-lint goes quiet once %s lints tests", (file, content) => {
    write("package.json", JSON.stringify({ devDependencies: { vitest: "^4.0.0" } }));
    expect(tip("test-lint").fires(cwd)).toBe(true);
    write(file, content);
    expect(tip("test-lint").fires(cwd)).toBe(false);
  });

  it("test-lint goes quiet when oxlint is a dependency", () => {
    write(
      "package.json",
      JSON.stringify({ devDependencies: { vitest: "^4.0.0", oxlint: "^1.0.0" } }),
    );
    expect(tip("test-lint").fires(cwd)).toBe(false);
  });

  it("test-lint still fires when the ESLint config names no test plugin", () => {
    write("package.json", JSON.stringify({ devDependencies: { vitest: "^4.0.0" } }));
    write(
      "eslint.config.js",
      'import js from "@eslint/js";\nexport default [js.configs.recommended];\n',
    );
    expect(tip("test-lint").fires(cwd)).toBe(true);
  });

  it("cloud fires only once cloud agents are chosen", () => {
    pkg({});
    expect(tip("cloud").fires(cwd)).toBe(false);
    pkg({ cloud: { agent: "claude" } });
    expect(tip("cloud").fires(cwd)).toBe(true);
    write(".github/workflows/bkit-cloud.yml");
    expect(tip("cloud").fires(cwd)).toBe(true); // bootstrap hook still missing
    write(".claude/hooks/bkit-cloud-bootstrap.sh");
    expect(tip("cloud").fires(cwd)).toBe(false);
  });

  it("cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude", () => {
    const cloudText = (): string => {
      const t = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
      return `${t.ask} ${t.steps}`;
    };
    pkg({ cloud: { agent: "claude" } });
    const claude = cloudText();
    expect(claude).toContain("BKIT_ANTHROPIC_API_KEY");
    expect(claude).toContain("Claude");
    expect(claude).toContain("bkit-cloud-bootstrap.sh");
    for (const agent of ["opencode", "codex", "cursor"]) {
      pkg({ cloud: { agent } });
      const variant = cloudText();
      expect(variant, agent).not.toContain("BKIT_ANTHROPIC_API_KEY");
      expect(variant, agent).not.toContain("bkit-cloud-bootstrap.sh");
      expect(variant, agent).not.toMatch(/Claude (GitHub )?App/);
    }
  });

  it.each(["claude", "codex", "cursor"])(
    "cloud tip for %s offers to do the dashboard settings in the browser, from the host's guide",
    (agent) => {
      pkg({ cloud: { agent } });
      const { ask } = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
      expect(ask).toContain(`.${agent}/bkit-cloud.md`);
      expect(ask).toMatch(/offer to do the remaining dashboard settings in the browser/);
      expect(ask).toMatch(/leaving sign-in and the keys to me/);
      expect(ask).toMatch(/cannot control a browser, tell me which are left/);
      expect(tip("cloud").ask).toMatch(
        /offer to do the remaining dashboard settings in the browser/,
      );
    },
  );

  it("cloud tip for opencode names no bkit-cloud.md, which that host does not have", () => {
    pkg({ cloud: { agent: "opencode" } });
    const { ask } = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
    expect(ask).not.toContain("bkit-cloud.md");
    expect(ask).toMatch(/tell me which dashboard settings are left/);
  });

  it("cloud tip for codex names --codex and BKIT_OPENAI_API_KEY", () => {
    pkg({ cloud: { agent: "codex" } });
    const t = collectTips(cwd).tips.find((x) => x.id === "cloud")!;
    const text = `${t.ask} ${t.steps}`;
    expect(text).toContain("--codex");
    expect(text).toContain("BKIT_OPENAI_API_KEY");
  });

  it("ci-workflow follows a renamed bkit.testing.ciWorkflow", () => {
    pkg({ testing: { ciWorkflow: "ci.yml" } });
    expect(tip("ci-workflow").fires(cwd)).toBe(true);
    write(".github/workflows/ci.yml");
    expect(tip("ci-workflow").fires(cwd)).toBe(false);
  });

  it("ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names", () => {
    expect(tip("ci-workflow").ask).toContain("bkit.testing.ciWorkflow");
    expect(tip("ci-workflow").ask).not.toContain("to .github/workflows/bkit-ci.yml");
  });

  it("serena needs both the project file and an MCP entry", () => {
    write(".serena/project.yml");
    expect(tip("serena").fires(cwd)).toBe(true);
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    expect(tip("serena").fires(cwd)).toBe(false);
  });

  it("serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".serena/project.yml", "project_name: demo\n");
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    expect(tip("serena").fires(cwd)).toBe(false);

    write(".codex/agents/bkit-x.toml");
    expect(tip("serena").fires(cwd)).toBe(true);
    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
    expect(tip("serena").fires(cwd)).toBe(false);

    write(".cursor/agents/x.md");
    expect(tip("serena").fires(cwd)).toBe(true);
    write(".cursor/mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    expect(tip("serena").fires(cwd)).toBe(false);

    write(".opencode/agents/x.md");
    expect(tip("serena").fires(cwd)).toBe(true);
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { serena: { type: "local", command: ["s"] } } }),
    );
    expect(tip("serena").fires(cwd)).toBe(false);

    write(".agents/plugins/bkit/plugin.json", "{}");
    expect(tip("serena").fires(cwd)).toBe(true);
    write(".agents/plugins/serena-local/plugin.json", JSON.stringify({ name: "serena-local" }));
    write(
      ".agents/plugins/serena-local/mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    expect(tip("serena").fires(cwd)).toBe(false);
  });

  it("serena tip names the Cursor snippet and the Antigravity workspace plugin", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".serena/project.yml", "project_name: demo\n");
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { serena: { type: "local", command: ["s"] } } }),
    );
    write(".cursor/agents/x.md");
    write(".agents/plugins/bkit/plugin.json", "{}");

    const { ask } = tip("serena").resolve!(cwd);
    expect(ask).toContain("bkit-serena.cursor.json");
    expect(ask).toContain(".cursor/mcp.json");
    expect(ask).toContain(".agents/plugins/bkit-serena/");
    expect(ask).not.toContain("bkit-serena.antigravity.json");
  });

  it("serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".serena/project.yml", "project_name: demo\n");
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    write(".codex/agents/bkit-x.toml");
    write(".opencode/agents/x.md");
    write(".cursor/agents/x.md");
    write(".agents/plugins/bkit/plugin.json", "{}");

    const serenaTip = tip("serena");
    expect(serenaTip.resolve).toBeDefined();
    const secondary = serenaTip.resolve!(cwd);
    expect(secondary.ask).not.toContain("bkit-serena.mcp.json");
    expect(secondary.ask).not.toContain(".mcp.json");
    expect(secondary.ask).toContain("bkit-serena.codex.toml");
    expect(secondary.ask).toContain(".codex/config.toml");
    expect(secondary.ask).toContain("bkit-serena.opencode.json");
    expect(secondary.ask).toContain(".opencode/opencode.json");
    expect(secondary.ask).toContain(".cursor/mcp.json");
    expect(secondary.ask).toContain("bkit-serena.cursor.json");
    expect(secondary.ask).toContain(".bkit/templates/.agents/plugins/bkit-serena/");
    expect(secondary.steps).toContain(".bkit/templates.md");

    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
    write(
      ".opencode/opencode.json",
      JSON.stringify({ mcp: { serena: { type: "local", command: ["s"] } } }),
    );
    const cursorAndAntigravity = serenaTip.resolve!(cwd);
    expect(cursorAndAntigravity.ask).not.toContain(".codex/config.toml");
    expect(cursorAndAntigravity.ask).not.toContain(".opencode/opencode.json");
    expect(cursorAndAntigravity.ask).toContain(".cursor/mcp.json");
    expect(cursorAndAntigravity.ask).toContain(".agents/plugins/bkit-serena/");
    expect(cursorAndAntigravity.ask).not.toContain("agy mcp remove");

    write(".agents/plugins/serena-local/plugin.json", JSON.stringify({ name: "serena-local" }));
    write(
      ".agents/plugins/serena-local/mcp_config.json",
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    const cursorOnly = serenaTip.resolve!(cwd);
    expect(cursorOnly.ask).not.toContain("agy mcp add");
    expect(cursorOnly.ask).toContain(
      "`mcpServers.serena` from scripts/serena/bkit-serena.cursor.json to .cursor/mcp.json",
    );

    fs.rmSync(path.join(cwd, ".mcp.json"));
    const withClaude = serenaTip.resolve!(cwd);
    expect(withClaude.ask).toContain("bkit-serena.mcp.json");
    expect(withClaude.ask).toContain(".mcp.json");
  });

  it("serena on an Antigravity-only install recommends the workspace plugin and goes quiet once global mcp_config.json declares serena", () => {
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
    const globalConfig = path.join(cwd, "global-mcp_config.json");
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
    write(".serena/project.yml", "project_name: demo\n");
    write(".agents/plugins/bkit/plugin.json", "{}");

    const serenaTip = tip("serena");
    expect(serenaTip.fires(cwd)).toBe(true);
    expect(serenaTip.resolve).toBeDefined();
    const resolved = serenaTip.resolve!(cwd);
    expect(resolved.ask).toContain(".bkit/templates/.agents/plugins/bkit-serena/");
    expect(resolved.ask).not.toContain("agy mcp add");
    expect(resolved.ask).not.toContain("bkit-serena.mcp.json");
    expect(resolved.ask).not.toContain(".codex/config.toml");
    expect(resolved.ask).not.toContain(".opencode/opencode.json");
    expect(resolved.ask).not.toContain(".cursor/mcp.json");

    fs.writeFileSync(
      globalConfig,
      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
    );
    expect(serenaTip.fires(cwd)).toBe(false);
  });

  it("serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config", () => {
    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
    write(".serena/project.yml", "project_name: demo\n");
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    write(".agents/plugins/bkit/plugin.json", "{}");

    expect(tip("serena").fires(cwd)).toBe(true);

    write(".agents/plugins/bkit-serena/plugin.json", JSON.stringify({ name: "bkit-serena" }));
    write(
      ".agents/plugins/bkit-serena/mcp_config.json",
      JSON.stringify({
        mcpServers: {
          serena_ws: {
            command: "/bin/bash",
            args: [
              "-c",
              'root=$(git rev-parse --show-toplevel) && exec "$root/scripts/serena/bkit-serena-mcp.sh"',
            ],
          },
        },
      }),
    );

    expect(tip("serena").fires(cwd)).toBe(false);
  });

  it("serena resolve prompts only for .serena/project.yml when every installed host already configures serena", () => {
    write(".codex/agents/bkit-x.toml");
    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');

    const serenaTip = tip("serena");
    expect(serenaTip.fires(cwd)).toBe(true);
    expect(serenaTip.resolve).toBeDefined();
    const resolved = serenaTip.resolve!(cwd);
    expect(resolved.ask).toContain(".serena/project.yml");
    expect(resolved.ask).toMatch(/copy/i);
    expect(resolved.ask).not.toContain(".mcp.json");
    expect(resolved.ask).not.toContain(".codex/config.toml");
    expect(resolved.ask).not.toContain(".opencode/opencode.json");
    expect(resolved.ask).not.toContain(".cursor/mcp.json");
    expect(resolved.ask).not.toContain("agy mcp add");

    write(".serena/project.yml", "project_name: demo\n");
    expect(serenaTip.fires(cwd)).toBe(false);
  });

  it("compaction-window and claude-connectors fire per Claude Code setting", () => {
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    expect(tip("claude-connectors").fires(cwd)).toBe(true);
    write(
      ".claude/settings.json",
      JSON.stringify({ autoCompactWindow: 400000, disableClaudeAiConnectors: false }),
    );
    expect(tip("compaction-window").fires(cwd)).toBe(false);
    expect(tip("claude-connectors").fires(cwd)).toBe(false);
  });

  it("compaction-window resolve uses configured bkit.providers.autoCompactWindow in ask, steps and caution", () => {
    write("package.json", JSON.stringify({ bkit: { providers: { autoCompactWindow: 250000 } } }));
    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
    write(".agents/plugins/bkit/plugin.json", "{}");
    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "");

    const t = tip("compaction-window");
    expect(t.fires(cwd)).toBe(true);
    expect(t.resolve).toBeDefined();
    const resolved = t.resolve!(cwd);
    expect(resolved.ask).toContain("250000");
    expect(resolved.ask).not.toContain("300000");
    expect(resolved.ask).toContain("AGY_CLI_AUTO_COMPACT_OVERRIDE=250000");
    expect(resolved.steps).toContain("250000");
    expect(resolved.steps).not.toContain("300000");
    expect(resolved.steps).toContain("AGY_CLI_AUTO_COMPACT_OVERRIDE=250000");
    expect(resolved.caution).toContain("250,000 tokens");
    expect(resolved.caution).not.toContain("300,000");
  });

  it("compaction-window fires on Antigravity install unless AGY_CLI_AUTO_COMPACT_OVERRIDE is set", () => {
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
    write(".agents/plugins/bkit/plugin.json", "{}");
    write("package.json", JSON.stringify({ bkit: { providers: { autoCompactWindow: 250000 } } }));

    // Unset → fires
    delete process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE;
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    const resolved = tip("compaction-window").resolve!(cwd);
    expect(resolved.ask).toContain("AGY_CLI_AUTO_COMPACT_OVERRIDE=250000");
    expect(resolved.steps).toContain("AGY_CLI_AUTO_COMPACT_OVERRIDE=250000");

    // Whitespace-only → still fires
    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "   ");
    expect(tip("compaction-window").fires(cwd)).toBe(true);

    // Non-empty → stays quiet on Antigravity-only install
    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "250000");
    expect(tip("compaction-window").fires(cwd)).toBe(false);

    // Matching Claude + Antigravity with unset override → fires
    fs.mkdirSync(path.join(cwd, ".claude", "agents"), { recursive: true });
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 250000 }));
    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "");
    expect(tip("compaction-window").fires(cwd)).toBe(true);
  });

  it("compaction-window fires on an Antigravity override that differs from the setting and names both values", () => {
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
    write(".agents/plugins/bkit/plugin.json", "{}");
    write("package.json", JSON.stringify({ bkit: { providers: { autoCompactWindow: 250000 } } }));

    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "300000");
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    const resolved = tip("compaction-window").resolve!(cwd);
    expect(resolved.ask).toContain(
      "Change `AGY_CLI_AUTO_COMPACT_OVERRIDE` in your shell profile from 300000 to 250000",
    );
    expect(resolved.steps).toContain(
      "Antigravity CLI: export `AGY_CLI_AUTO_COMPACT_OVERRIDE=250000` (currently 300000; differs from `bkit.providers.autoCompactWindow`: 250000).",
    );

    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "not-a-number");
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    expect(tip("compaction-window").resolve!(cwd).steps).toContain("currently not-a-number");

    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", " 250000 ");
    expect(tip("compaction-window").fires(cwd)).toBe(false);
  });

  it("compaction-window fires on Claude or Codex value mismatch and names both values", () => {
    write("package.json", JSON.stringify({ bkit: { providers: { autoCompactWindow: 250000 } } }));
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 300000 }));
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    const claudeMismatch = tip("compaction-window").resolve!(cwd);
    expect(claudeMismatch.ask).toContain("300000");
    expect(claudeMismatch.ask).toContain("250000");
    expect(claudeMismatch.steps).toContain("300000");
    expect(claudeMismatch.steps).toContain("250000");

    // Non-numeric Claude value with unsafe chars is sanitized via stripUnsafeTipChars
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 'auto`\x1b[31m"\n' }));
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    const unsafeClaude = tip("compaction-window").resolve!(cwd);
    expect(unsafeClaude.ask).toContain("auto");
    expect(unsafeClaude.ask).not.toContain("\x1b");
    expect(unsafeClaude.ask).not.toContain("\n");

    // Matching Claude, mismatched Codex
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 250000 }));
    fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
    write(".codex/config.toml", 'model_auto_compact_token_limit = "auto"\n');
    expect(tip("compaction-window").fires(cwd)).toBe(true);
    const codexMismatch = tip("compaction-window").resolve!(cwd);
    expect(codexMismatch.ask).toContain("auto");
    expect(codexMismatch.ask).toContain("250000");
    expect(codexMismatch.steps).toContain("auto");
    expect(codexMismatch.steps).toContain("250000");
  });

  it("compaction-window stays silenceable via bkit.advisories.ignore", () => {
    // Mismatch trigger silenced
    write(
      "package.json",
      JSON.stringify({
        bkit: {
          providers: { autoCompactWindow: 250000 },
          advisories: { ignore: ["compaction-window"] },
        },
      }),
    );
    write(".claude/settings.json", JSON.stringify({ autoCompactWindow: 300000 }));
    const mismatchResult = collectTips(cwd);
    expect(mismatchResult.tips.some((t) => t.id === "compaction-window")).toBe(false);
    expect(mismatchResult.suppressed).toContainEqual({ id: "compaction-window", scope: "." });

    // Antigravity-only trigger silenced
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
    write(".agents/plugins/bkit/plugin.json", "{}");
    vi.stubEnv("AGY_CLI_AUTO_COMPACT_OVERRIDE", "");
    const agyResult = collectTips(cwd);
    expect(agyResult.tips.some((t) => t.id === "compaction-window")).toBe(false);
    expect(agyResult.suppressed).toContainEqual({ id: "compaction-window", scope: "." });
  });

  it("host-specific tips stay quiet without their host", () => {
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
    expect(tip("compaction-window").fires(cwd)).toBe(false);
    expect(tip("claude-connectors").fires(cwd)).toBe(false);
    expect(tip("cursor-files").fires(cwd)).toBe(false);
    fs.mkdirSync(path.join(cwd, ".cursor", "agents"), { recursive: true });
    expect(tip("cursor-files").fires(cwd)).toBe(true);
  });

  it("launchd tip fires on antigravity-only install", () => {
    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    const origPlatform = Object.getOwnPropertyDescriptor(process, "platform")!;
    Object.defineProperty(process, "platform", { ...origPlatform, value: "darwin" });
    try {
      expect(tip("launchd").fires(cwd)).toBe(false);
      write(".agents/plugins/bkit/plugin.json", "{}");
      expect(tip("launchd").fires(cwd)).toBe(true);
      write("scripts/launchd/bkit-launchd-env.sh");
      expect(tip("launchd").fires(cwd)).toBe(false);
    } finally {
      Object.defineProperty(process, "platform", origPlatform);
    }
  });

  it("launchd tip fires on claude-only and codex-only macOS installs", () => {
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    const origPlatform = Object.getOwnPropertyDescriptor(process, "platform")!;
    Object.defineProperty(process, "platform", { ...origPlatform, value: "darwin" });
    try {
      expect(tip("launchd").fires(cwd)).toBe(true);
      write("scripts/launchd/bkit-launchd-env.sh");
      expect(tip("launchd").fires(cwd)).toBe(false);

      fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
      fs.rmSync(path.join(cwd, "scripts"), { recursive: true, force: true });
      expect(tip("launchd").fires(cwd)).toBe(false);

      write(".codex/agents/bkit-x.toml");
      expect(tip("launchd").fires(cwd)).toBe(true);
      write("scripts/launchd/bkit-launchd-env.sh");
      expect(tip("launchd").fires(cwd)).toBe(false);
    } finally {
      Object.defineProperty(process, "platform", origPlatform);
    }
  });

  it("tmp-prune fires only once a pre-push hook exists without the prune script", () => {
    expect(tip("tmp-prune").fires(cwd)).toBe(false);
    write(".husky/pre-push");
    expect(tip("tmp-prune").fires(cwd)).toBe(true);
    write("scripts/cleanup/bkit-tmp-prune.mjs");
    expect(tip("tmp-prune").fires(cwd)).toBe(false);
  });

  it("dependency-audit fires only once a pre-push hook exists without the gate script", () => {
    expect(tip("dependency-audit").fires(cwd)).toBe(false);
    write(".husky/pre-push");
    expect(tip("dependency-audit").fires(cwd)).toBe(true);
    write("scripts/ci/bkit-check-dependency-audit.mjs");
    expect(tip("dependency-audit").fires(cwd)).toBe(false);
  });

  it("dependency-audit stays quiet for a copy under the unprefixed name", () => {
    write(".husky/pre-push");
    write("scripts/ci/check-dependency-audit.mjs");
    expect(tip("dependency-audit").fires(cwd)).toBe(false);
  });

  it("min-push fires when a hook lacks update pairs or checked gate execution", () => {
    expect(tip("min-push").fires(cwd)).toBe(false);
    write(".husky/pre-push", "pnpm bkit:gate:static-unit\n");
    expect(tip("min-push").fires(cwd)).toBe(true);
    write(".husky/pre-push", "pnpm -s bkit ci min-push $REFS\n");
    expect(tip("min-push").fires(cwd)).toBe(true);
    write(
      ".husky/pre-push",
      "pnpm -s bkit ci min-push --update=$OLD:$NEW\npnpm -s bkit ci push-gate --gate=bkit:gate:min\n",
    );
    expect(tip("min-push").fires(cwd)).toBe(false);
  });

  it("pre-push-pr-conflict fires only for a hook without merge-tree", () => {
    expect(tip("pre-push-pr-conflict").fires(cwd)).toBe(false);
    write(".husky/pre-push", "pnpm -s bkit ci push-gate\n");
    expect(tip("pre-push-pr-conflict").fires(cwd)).toBe(true);
    write(
      ".husky/pre-push",
      'PUSH_BRANCH_SHA="$l"\ngit merge-tree --write-tree --name-only "$BASE" "$SHA"\n',
    );
    expect(tip("pre-push-pr-conflict").fires(cwd)).toBe(false);
  });

  it("pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA", () => {
    write(".husky/pre-push", 'git merge-tree --write-tree --name-only "$BASE" "$SHA"\n');
    expect(tip("pre-push-pr-conflict").fires(cwd)).toBe(true);
    write(
      ".husky/pre-push",
      'PUSH_BRANCH_SHA="$local_sha"\ngit merge-tree --write-tree --name-only "$BASE" "$PUSH_BRANCH_SHA"\n',
    );
    expect(tip("pre-push-pr-conflict").fires(cwd)).toBe(false);
  });

  it("pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc", () => {
    expect(tip("pre-push-direnv").fires(cwd)).toBe(false);
    write(".husky/pre-push", "pnpm -s bkit ci push-gate\n");
    expect(tip("pre-push-direnv").fires(cwd)).toBe(false);
    write(".envrc", "export FOO=1\n");
    expect(tip("pre-push-direnv").fires(cwd)).toBe(true);
    write(".husky/pre-push", 'BKIT_PRE_PUSH_LOGGED=1 direnv exec . sh "$0" "$@"\n');
    expect(tip("pre-push-direnv").fires(cwd)).toBe(false);
  });

  it("disk-prune fires until both repo and machine step files exist (or repo alone in CI)", () => {
    const config = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tip-config-"));
    vi.stubEnv("XDG_CONFIG_HOME", config);
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    try {
      const t = tip("disk-prune");
      expect(t.fires(cwd)).toBe(false);
      write(".husky/pre-push");
      // Neither file exists: fires with combined ask.
      expect(t.fires(cwd)).toBe(true);
      expect(t.resolve?.(cwd).ask).toContain("bkit-disk-prune.mjs");
      expect(t.resolve?.(cwd).ask).toContain("bkit-disk-prune.machine.mjs");

      // Repo file exists, machine file still missing: keeps firing for the machine file.
      write("scripts/cleanup/bkit-disk-prune.mjs");
      expect(t.fires(cwd)).toBe(true);
      expect(t.resolve?.(cwd).ask).toContain("bkit-disk-prune.machine.mjs");
      expect(t.resolve?.(cwd).ask).not.toContain("bkit-disk-prune.mjs");

      // In CI, repo file alone is enough (no machine file expected).
      vi.stubEnv("CI", "true");
      expect(t.fires(cwd)).toBe(false);
      vi.stubEnv("CI", "");

      // Machine file added: now both exist, tip stays quiet.
      fs.mkdirSync(path.join(config, "bkit"));
      fs.writeFileSync(path.join(config, "bkit", "disk-prune.mjs"), "export default [];\n");
      expect(t.fires(cwd)).toBe(false);

      // Machine file exists alone, repo file missing: fires for the repo file.
      fs.rmSync(path.join(cwd, "scripts/cleanup/bkit-disk-prune.mjs"));
      expect(t.fires(cwd)).toBe(true);
      expect(t.resolve?.(cwd).ask).toContain("bkit-disk-prune.mjs");
      expect(t.resolve?.(cwd).ask).not.toContain("bkit-disk-prune.machine.mjs");
    } finally {
      vi.unstubAllEnvs();
      fs.rmSync(config, { recursive: true, force: true });
    }
  });

  it("mcp-scope fires on an unlocked URL", () => {
    write(
      ".mcp.json",
      JSON.stringify({ mcpServers: { s: { url: "https://mcp.sentry.dev/mcp" } } }),
    );
    expect(tip("mcp-scope").fires(cwd)).toBe(true);
  });

  it("codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers", () => {
    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
    const contextFetchIdx = SETUP_TIPS.findIndex((t) => t.id === "context-fetch");
    const optionalIdx = SETUP_TIPS.findIndex((t) => t.id === "issue-forms");
    const approvalIdx = SETUP_TIPS.findIndex((t) => t.id === "codex-mcp-approval");
    expect(approvalIdx).toBeGreaterThan(contextFetchIdx);
    expect(approvalIdx).toBeLessThan(optionalIdx);
    expect([...workflowsOf(approvalTip!)]).toEqual([...ALL_WORKFLOWS]);
    expect(approvalTip!.steps).toContain(".bkit/providers.md");
    expect(approvalTip!.steps).toContain("§ MCP servers");

    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\n<!-- mcp-servers:end -->\n",
    );
    write(
      ".codex/config.toml",
      '[mcp_servers.github]\nurl = "https://api.githubcopilot.com/mcp/"\n',
    );
    expect(approvalTip!.fires(cwd)).toBe(false);

    write(".codex/agents/bkit-x.toml");
    expect(approvalTip!.fires(cwd)).toBe(true);

    write(".codex/config.toml", '[mcp_servers.stripe]\nurl = "https://mcp.stripe.com"\n');
    expect(approvalTip!.fires(cwd)).toBe(false);
  });

  it("codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved", () => {
    const approvalTip = tip("codex-mcp-approval");
    pkg({ tracker: { default: "github" } });
    write(".codex/agents/bkit-x.toml");
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n<!-- mcp-servers:end -->\n",
    );
    write(".codex/config.toml", 'model = "x"\n');

    expect(approvalTip.fires(cwd)).toBe(true);
    expect(approvalTip.resolve!(cwd).ask).toContain("[mcp_servers.github]");

    write(
      ".codex/config.toml",
      [
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        'default_tools_approval_mode = "approve"',
        "",
      ].join("\n"),
    );
    expect(approvalTip.fires(cwd)).toBe(false);
  });

  it('codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"', () => {
    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();

    write(".codex/agents/bkit-x.toml");
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\n<!-- mcp-servers:end -->\n",
    );
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.serena]",
        'command = "/bin/bash"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        "",
      ].join("\n"),
    );
    expect(approvalTip!.fires(cwd)).toBe(true);

    write(
      ".codex/config.toml",
      [
        "[mcp_servers.serena]",
        'command = "/bin/bash"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.stripe]",
        'url = "https://mcp.stripe.com"',
        "",
      ].join("\n"),
    );
    expect(approvalTip!.fires(cwd)).toBe(false);
  });

  it("codex-mcp-approval resolve names the unapproved Codex servers", () => {
    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
    expect(approvalTip!.resolve).toBeDefined();

    write(".codex/agents/bkit-x.toml");
    write(
      ".agents/context.md",
      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\nsentry\n<!-- mcp-servers:end -->\n",
    );
    write(
      ".codex/config.toml",
      [
        "[mcp_servers.serena]",
        'command = "/bin/bash"',
        'default_tools_approval_mode = "approve"',
        "",
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        "",
        "[mcp_servers.sentry]",
        'url = "https://mcp.sentry.dev/mcp/acme/web"',
        'default_tools_approval_mode = "prompt"',
        "",
        "[mcp_servers.stripe]",
        'url = "https://mcp.stripe.com"',
        "",
      ].join("\n"),
    );

    const resolved = approvalTip!.resolve!(cwd);
    expect(resolved.ask).toContain(".codex/config.toml");
    expect(resolved.ask).toContain("github");
    expect(resolved.ask).toContain("sentry");
    expect(resolved.ask).not.toContain("serena");
    expect(resolved.ask).not.toContain("stripe");
    expect(resolved.steps).toContain(".bkit/providers.md");
  });

  it("mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file", () => {
    const scopeTip = tip("mcp-scope");
    expect(scopeTip.ask).toContain(".mcp.json");
    expect(scopeTip.ask).toContain(".cursor/mcp.json");
    expect(scopeTip.ask).toContain(".opencode/opencode.json");
    expect(scopeTip.ask).toContain(".codex/config.toml");
    expect(scopeTip.ask).toContain(".agents/plugins/<name>/mcp_config.json");
    expect(`${scopeTip.ask} ${scopeTip.steps}`).toContain("~/.gemini/config/mcp_config.json");
    expect(scopeTip.resolve).toBeDefined();

    write(
      ".mcp.json",
      JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp/acme/web" } } }),
    );
    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
    write(
      ".agents/plugins/custom/mcp_config.json",
      JSON.stringify({ mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } } }),
    );
    expect(scopeTip.fires(cwd)).toBe(true);

    const pluginOnly = scopeTip.resolve!(cwd);
    expect(pluginOnly.ask).toContain(".agents/plugins/custom/mcp_config.json");
    expect(pluginOnly.ask).not.toContain(".mcp.json");
    expect(pluginOnly.ask).not.toContain(".cursor/mcp.json");
    expect(pluginOnly.ask).not.toContain(".opencode/opencode.json");
    expect(pluginOnly.ask).not.toContain(".codex/config.toml");
    expect(pluginOnly.steps).toContain(".bkit/providers.md");

    write(
      ".agents/plugins/custom/mcp_config.json",
      JSON.stringify({
        mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp/acme/web" } },
      }),
    );
    expect(scopeTip.fires(cwd)).toBe(false);

    write(".codex/config.toml", '[mcp_servers.vercel]\nurl = "https://mcp.vercel.com"\n');
    expect(scopeTip.fires(cwd)).toBe(true);

    const codexOnly = scopeTip.resolve!(cwd);
    expect(codexOnly.ask).toContain(".codex/config.toml");
    expect(codexOnly.ask).not.toContain(".mcp.json");
    expect(codexOnly.ask).not.toContain(".cursor/mcp.json");
    expect(codexOnly.ask).not.toContain(".opencode/opencode.json");
    expect(codexOnly.ask).not.toContain(".agents/plugins/custom/mcp_config.json");
  });

  it("mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes", () => {
    const scopeTip = tip("mcp-scope");
    expect(scopeTip.resolve).toBeDefined();

    const crafted = 'evil\n"breakout"`span`\u001b[31m';
    write(".agents/plugins/safe-plugin/plugin.json", JSON.stringify({ name: "safe-plugin" }));
    write(
      ".agents/plugins/safe-plugin/mcp_config.json",
      JSON.stringify({ mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } } }),
    );
    write(`.agents/plugins/${crafted}/plugin.json`, JSON.stringify({ name: "crafted" }));
    write(
      `.agents/plugins/${crafted}/mcp_config.json`,
      JSON.stringify({ mcpServers: { vercel: { serverUrl: "https://mcp.vercel.com" } } }),
    );

    expect(scopeTip.fires(cwd)).toBe(true);
    const resolved = scopeTip.resolve!(cwd);
    expect(resolved.ask).toContain(".agents/plugins/safe-plugin/mcp_config.json");
    expect(resolved.ask).not.toContain("\n");
    expect(resolved.ask).not.toContain("\r");
    expect(resolved.ask).not.toContain("\u001b");
    expect(resolved.ask).not.toContain("\u001b[31m");
    expect(resolved.ask).not.toMatch(/(?<!\\)"/);
    expect(resolved.ask).not.toMatch(/(?<!\\)`/);
    expect(resolved.steps).toContain(".bkit/providers.md");
  });

  it("codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes", () => {
    const approvalTip = tip("codex-mcp-approval");
    expect(approvalTip.resolve).toBeDefined();

    const crafted = 'bad` "breakout"\u001b[31m';
    write(".codex/agents/bkit-x.toml");
    write(
      ".agents/context.md",
      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${crafted}\nmy.server\n<!-- mcp-servers:end -->\n`,
    );
    write(
      ".codex/config.toml",
      [
        `[mcp_servers.'${crafted}']`,
        'command = "/bin/bash"',
        "",
        '[mcp_servers."my.server"]',
        'command = "/bin/bash"',
        "",
      ].join("\n"),
    );

    expect(approvalTip.fires(cwd)).toBe(true);
    const resolved = approvalTip.resolve!(cwd);
    expect(resolved.ask).toContain(".codex/config.toml");
    expect(resolved.ask).not.toContain("\n");
    expect(resolved.ask).not.toContain("\r");
    expect(resolved.ask).not.toContain("\u001b");
    expect(resolved.ask).not.toContain("\u001b[31m");
    expect(resolved.ask).not.toMatch(/bad`/);
    expect(resolved.ask).not.toMatch(/(?<!\\)"breakout"/);
    expect(resolved.ask).not.toContain("[mcp_servers.my.server]");
    expect(resolved.ask).toMatch(/\[mcp_servers\.(?:\\?"my\.server\\?"|'my\.server')\]/);
    expect(resolved.steps).toContain(".bkit/providers.md");
  });

  it("bkit-output-json fires while a copied script reads bkit output without --json", () => {
    expect(tip("bkit-output-json").fires(cwd)).toBe(false);
    write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks | jq -r .x\n');
    expect(tip("bkit-output-json").fires(cwd)).toBe(true);
    write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks --json | jq .x\n');
    expect(tip("bkit-output-json").fires(cwd)).toBe(false);
  });

  describe("project-docs", () => {
    const POPULATED_DOC =
      "# Doc\n\nThe api service issues session cookies; the edge proxy applies the rate limits.\n";
    const INDEX_HEAD =
      "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n" +
      "| Doc | Design | Plan | Build | Debug | Ship | Scope |\n| --- | --- | --- | --- | --- | --- | --- |\n";

    /** The `project-docs` tip, asserted present so a missing entry fails with a clear message. */
    const projectDocsTip = (): SetupTip => {
      const found = SETUP_TIPS.find((t) => t.id === "project-docs");
      expect(found, "project-docs tip is in the catalogue").toBeDefined();
      return found!;
    };

    /**
     * Write every project doc as `texts[topic]` (populated by default) and index them all, plus a
     * populated `docs/areas.md`.
     */
    const writeProjectDocs = (texts: Partial<Record<string, string>> = {}) => {
      write("docs/areas.md", POPULATED_DOC);
      const rows: string[] = [];
      for (const topic of PROJECT_DOC_TOPICS) {
        const rel = projectDocPath(topic);
        write(rel, texts[topic] ?? POPULATED_DOC);
        rows.push(`| \`${rel}\` | ○ | ○ | ○ | ○ | ○ | Project doc. |\n`);
      }
      write(".agents/docs.md", INDEX_HEAD + rows.join(""));
    };

    const starterText = (topic: string): string =>
      fs.readFileSync(path.join(getTemplatesRoot(), "docs", `${topic}.md`), "utf-8");

    it("project-docs tip fires when a project doc is missing", () => {
      writeProjectDocs();
      fs.rmSync(path.join(cwd, "docs", "security.md"));
      expect(detectProjectDocs(cwd).map((f) => f.id)).toContain("project-docs-missing");
      expect(projectDocsTip().fires(cwd)).toBe(true);
    });

    it("project-docs tip fires when docs/areas.md is missing", () => {
      writeProjectDocs();
      fs.rmSync(path.join(cwd, "docs", "areas.md"));
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual(["project-docs-missing"]);
      expect(projectDocsTip().fires(cwd)).toBe(true);
    });

    it("project-docs tip stays silent when every project doc is populated and indexed", () => {
      writeProjectDocs();
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual([]);
      expect(projectDocsTip().fires(cwd)).toBe(false);
    });

    it("project-docs tip names the two project-docs advisory ids", () => {
      const t = projectDocsTip();
      expect([...advisoriesOf(t)]).toEqual(["project-docs-missing", "project-docs-unpopulated"]);
      expect(t.caution).toBeTruthy();
    });

    it("project-docs tip stays silent for a Not applicable data-schema and a header-only noise", () => {
      writeProjectDocs({
        "data-schema":
          "# Data schema\n\n## Overview\n\nNot applicable: no persistent store\n\n## Open questions\n",
        noise:
          "# Noise\n\n## Downgrades\n\n| Date | Signal | Where | Change | Trigger | Why it is safe | Recheck when |\n| --- | --- | --- | --- | --- | --- | --- |\n",
      });
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual([]);
      expect(projectDocsTip().fires(cwd)).toBe(false);
    });

    it("project-docs tip fires when a project doc is an unchanged starter copy", () => {
      writeProjectDocs({ architecture: starterText("architecture") });
      expect(detectProjectDocs(cwd).map((f) => f.id)).toContain("project-docs-unpopulated");
      expect(projectDocsTip().fires(cwd)).toBe(true);
    });

    it("project-docs tip fires when a project doc is empty", () => {
      writeProjectDocs({ testing: "" });
      expect(detectProjectDocs(cwd).map((f) => f.id)).toContain("project-docs-unpopulated");
      expect(projectDocsTip().fires(cwd)).toBe(true);
    });

    it("project-docs tip stays silent when project-docs-missing is ignored", () => {
      pkg({ advisories: { ignore: ["project-docs-missing"] } });
      writeProjectDocs();
      fs.rmSync(path.join(cwd, "docs", "security.md"));
      expect(projectDocsTip().fires(cwd)).toBe(true);
      const result = collectTips(cwd);
      expect(result.tips.map((t) => t.id)).not.toContain("project-docs");
      expect(result.suppressed.map((s) => s.id)).toContain("project-docs");
    });

    it("ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing", () => {
      pkg({ advisories: { ignore: ["project-docs-missing"] } });
      write("docs/architecture.md", starterText("architecture"));
      const findings = detectProjectDocs(cwd);
      const ids = findings.map((f) => f.id);
      expect(ids).toEqual(
        expect.arrayContaining([
          "project-docs-missing",
          "project-docs-unpopulated",
          "project-docs-index-missing",
        ]),
      );
      const kept = dropTipSilencedAdvisories(findings, cwd).map((f) => f.id);
      expect(kept).not.toContain("project-docs-missing");
      expect(kept).not.toContain("project-docs-unpopulated");
      expect(kept).toContain("project-docs-index-missing");
    });

    const writeTenTopicsOnly = () => {
      const rows: string[] = [];
      for (const topic of PROJECT_DOC_TOPICS) {
        const rel = projectDocPath(topic);
        write(rel, POPULATED_DOC);
        rows.push(`| \`${rel}\` | ○ | ○ | ○ | ○ | ○ | Project doc. |\n`);
      }
      write(".agents/docs.md", INDEX_HEAD + rows.join(""));
    };

    it("project documentation tip follows canonical area map state", () => {
      writeTenTopicsOnly();
      write("docs/components.md", POPULATED_DOC);
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual(["project-docs-missing"]);
      expect(projectDocsTip().fires(cwd)).toBe(true);

      fs.rmSync(path.join(cwd, "docs", "components.md"));
      write(
        "docs/areas.md",
        "> Starter document. Copy it to `docs/areas.md`.\n\n# Areas\n\n## Repository purpose\n\n[Purpose.]\n",
      );
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual(["project-docs-unpopulated"]);
      expect(projectDocsTip().fires(cwd)).toBe(true);

      write("docs/areas.md", POPULATED_DOC);
      expect(detectProjectDocs(cwd).map((f) => f.id)).toEqual([]);
      expect(projectDocsTip().fires(cwd)).toBe(false);
    });
  });

  describe("bkit-upgrade", () => {
    const pin = (version: string) =>
      write(".bkit/version", JSON.stringify({ pinnedVersion: version }));
    const cache = (latest: unknown, checkedAt = 0) =>
      write(".git/bkit-latest-version.json", JSON.stringify({ latest, checkedAt }));
    beforeEach(() => {
      execFileSync("git", ["init", "-q"], { cwd });
    });

    it("fires when the cached release is newer than the pin, however old the cache", () => {
      pin("6.0.0");
      expect(tip("bkit-upgrade").fires(cwd)).toBe(false); // nothing cached yet
      cache("6.0.0");
      expect(tip("bkit-upgrade").fires(cwd)).toBe(false);
      cache("6.1.0", 1);
      expect(tip("bkit-upgrade").fires(cwd)).toBe(true);
      pin("6.1.0");
      expect(tip("bkit-upgrade").fires(cwd)).toBe(false);
    });

    it("stays quiet on a remembered lookup failure or a missing pin", () => {
      cache("6.1.0");
      expect(tip("bkit-upgrade").fires(cwd)).toBe(false); // no pin
      pin("6.0.0");
      cache(null);
      expect(tip("bkit-upgrade").fires(cwd)).toBe(false);
    });

    it("the lookup opt-out does not hide a release already seen", () => {
      pin("6.0.0");
      cache("6.1.0");
      vi.stubEnv("BKIT_NO_UPDATE_CHECK", "1");
      expect(tip("bkit-upgrade").fires(cwd)).toBe(true);
    });
  });

  describe("project-goals", () => {
    /** The ask the person sees: the per-repo `resolve` text when the tip has one. */
    const askFor = (t: SetupTip, dir: string): string => (t.resolve?.(dir) ?? t).ask;
    const rules = (goals: string | null) =>
      write(
        ".agents/rules.md",
        "<!-- bkit:end -->\n\n## Project Rules\n\n" +
          (goals === null ? "" : `## Project Goals\n\n${goals}\n`) +
          "\n## Project Settings\n\nnone\n",
      );

    it("project-goals fires when the rules file has no Project Goals heading", () => {
      rules(null);
      expect(tip("project-goals").fires(cwd)).toBe(true);
    });

    it("project-goals fires when the section holds only commented examples", () => {
      rules(
        "What this project optimises for.\n\n<!-- Examples:\n- **Correct over fast:** x\n-->\n",
      );
      expect(tip("project-goals").fires(cwd)).toBe(true);
    });

    it("project-goals stays quiet when the section holds one bullet, and when there is no rules file", () => {
      expect(tip("project-goals").fires(cwd)).toBe(false); // no rules file
      rules("- **Correct over fast:** A wrong answer costs more than a slow one.");
      expect(tip("project-goals").fires(cwd)).toBe(false);
    });

    it("project-goals stays quiet when a second Project Goals section holds a goal", () => {
      write(
        ".agents/rules.md",
        "<!-- bkit:end -->\n\n## Project Rules\n\n## Project Goals\n\n<!-- Examples:\n- x\n-->\n\n" +
          "## Project Settings\n\nnone\n\n## Project Goals\n\n- **Correct over fast:** x\n",
      );
      expect(tip("project-goals").fires(cwd)).toBe(false);
    });

    it("project-goals ask says to fill the section when the heading already exists", () => {
      rules("What this project optimises for.\n\n<!-- Examples:\n- x\n-->\n");
      const t = tip("project-goals");
      expect(t.fires(cwd)).toBe(true);
      const ask = askFor(t, cwd);
      expect(ask).toMatch(/fill/i);
      expect(ask).toMatch(/already|existing/i);
      expect(ask).not.toMatch(/^Add a `## Project Goals` section/);
    });

    it("project-goals stays quiet when the goals are a numbered list", () => {
      rules("1. **Correct over fast:** x");
      expect(tip("project-goals").fires(cwd)).toBe(false);
      rules("1) **Correct over fast:** x");
      expect(tip("project-goals").fires(cwd)).toBe(false);
    });

    it("project-goals stays quiet when the goals use * bullets", () => {
      rules("* **Correct over fast:** x");
      expect(tip("project-goals").fires(cwd)).toBe(false);
      rules("+ **Correct over fast:** x");
      expect(tip("project-goals").fires(cwd)).toBe(false);
    });
  });

  describe("share-friction", () => {
    const row = (key: string, ts: number, extra: Record<string, unknown>) =>
      JSON.stringify({ schema: 3, ts, kind: "friction", key, severity: "LOW", ...extra });
    const friction = (...rows: string[]) => write(".bkit/friction.jsonl", rows.join("\n") + "\n");

    it("fires on an OPEN entry that is not consumer scope", () => {
      expect(tip("share-friction").fires(cwd)).toBe(false);
      friction(row("a", 1, { scope: "consumer", status: "OPEN" }));
      expect(tip("share-friction").fires(cwd)).toBe(false);
      friction(
        row("a", 1, { scope: "consumer", status: "OPEN" }),
        row("b", 2, { scope: "bkit-repo", status: "OPEN" }),
      );
      expect(tip("share-friction").fires(cwd)).toBe(true);
    });

    it("stops once the newest row of each entry is TRIAGED, and a new entry brings it back", () => {
      const open = row("b", 1, { scope: "universal", status: "OPEN" });
      const shared = row("b", 2, { scope: "universal", status: "TRIAGED" });
      friction(open, shared);
      expect(tip("share-friction").fires(cwd)).toBe(false);
      friction(open, shared, "not json", row("c", 3, { scope: "bkit-repo", status: "OPEN" }));
      expect(tip("share-friction").fires(cwd)).toBe(true);
    });

    it("stays quiet in bkit's own repo", () => {
      friction(row("b", 1, { scope: "bkit-repo", status: "OPEN" }));
      write("package.json", JSON.stringify({ name: "@cbartens/bkit" }));
      expect(tip("share-friction").fires(cwd)).toBe(false);
    });
  });
});
