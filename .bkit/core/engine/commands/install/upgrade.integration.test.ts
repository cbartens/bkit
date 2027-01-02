// commands/install/upgrade.integration.test.ts — Upgrade conflict detection and consumer preservation.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runUpgrade, updateCanonicalHashesAfterUpgrade, type UpgradeCandidate } from "./upgrade";
import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
import { listStampedFiles } from "../../install/modules/index";
import { buildClaudeShellPermissions } from "../../install/shell-permissions";
import { readInstallingVersion } from "../../shared/package-json";
import { getSharedRoot, getTemplatesRoot } from "../../shared/package-roots";
import { runUpgradeAdvisories } from "./install";
import { RETIRED_SETTINGS_ENTRIES } from "../../install/write";
import { PACKAGE_RUNNER } from "../../shared/package-manager";
import {
  detectMarkerStyle,
  findLineAnchoredMarkers,
  selectMarkers,
} from "../../install/managed-block";
import {
  sha256,
  writeBkitVersion,
  readBkitVersion,
  readManagedVersion,
  managedVersionMarker,
  type BkitVersion,
} from "../../install/version-file";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { localLimit } from "../../../../../vitest.timeout-budget";

let tmpDir: string;
let originalCwd: string;

/** A finished child's stdout then stderr; empty when the child never produced them. */
function combinedOutput(r: { stdout?: string | null; stderr?: string | null }): string {
  return `${r.stdout ?? ""}\n${r.stderr ?? ""}`;
}

/** The first `bkit-*.md` file directly inside `dir`, if any. */
function firstBkitMarkdown(dir: string): string | undefined {
  return fs.readdirSync(dir).find((f) => f.startsWith("bkit-") && f.endsWith(".md"));
}

const FIXTURES_DIR = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../../../../tests/fixtures/heavy-customised-consumer",
);

beforeEach(() => {
  originalCwd = process.cwd();
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-upgrade-integ-"));
  process.chdir(tmpDir);
});

afterEach(() => {
  vi.unstubAllEnvs();
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function seedCursorHooksFromFixture(): void {
  // Place the fixture's cursor-hooks.json at .cursor/hooks.json
  fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
  fs.copyFileSync(
    path.join(FIXTURES_DIR, "cursor-hooks.json"),
    path.join(tmpDir, ".cursor", "hooks.json"),
  );
}

function writeVersionFile(canonicalHashes: Record<string, string> = {}): void {
  const v: BkitVersion = {
    pinnedVersion: "5.0.0",
    canonicalHashes,
    claudeAllowDerived: [],
  };
  writeBkitVersion(path.join(tmpDir, ".bkit", "version"), v);
}

// ---------------------------------------------------------------------------
// Consumer changes conflict with a new template; unchanged files can still upgrade.
// ---------------------------------------------------------------------------

describe("upgrade integration: consumer customizations", () => {
  it("detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)", () => {
    seedCursorHooksFromFixture();

    // The recorded template has no consumer additions.
    const canonicalContent =
      JSON.stringify(
        {
          hooks: {
            SessionStart: [
              {
                matcher: "",
                hooks: [{ type: "command", command: ".cursor/hooks/bkit-preflight.sh" }],
              },
            ],
          },
        },
        null,
        2,
      ) + "\n";

    // Disk content differs from the recorded hash: consumer drift.
    writeVersionFile({ ".cursor/hooks.json": sha256(canonicalContent) });

    // The new template adds another hook event.
    const newTemplateContent =
      JSON.stringify(
        {
          hooks: {
            SessionStart: [
              {
                matcher: "",
                hooks: [{ type: "command", command: ".cursor/hooks/bkit-preflight.sh" }],
              },
            ],
            PostToolUse: [{ matcher: "Edit", hooks: [{ type: "command", command: "echo done" }] }],
          },
        },
        null,
        2,
      ) + "\n";

    const templatePath = path.join(tmpDir, ".bkit-template-hooks.json");
    fs.writeFileSync(templatePath, newTemplateContent, "utf-8");

    const result = runUpgrade([{ relPath: ".cursor/hooks.json", templatePath }], {
      nonInteractive: false,
      dryRun: false,
      cwd: tmpDir,
    });

    // Conflict detected: consumer has failClosed, loop_limit (drift)
    expect(result.conflicts).toHaveLength(1);
    expect(result.conflicts[0]!.relPath).toBe(".cursor/hooks.json");
    expect(result.updated).not.toContain(".cursor/hooks.json");

    // Consumer content NOT overwritten
    const currentContent = fs.readFileSync(path.join(tmpDir, ".cursor", "hooks.json"), "utf-8");
    const currentDoc = JSON.parse(currentContent) as Record<string, unknown>;
    expect(currentDoc.failClosed).toBe(true);
    expect(currentDoc.loop_limit).toBe(5);
  });

  it("does not silently overwrite consumer drift in --non-interactive mode", () => {
    seedCursorHooksFromFixture();

    const canonicalContent = JSON.stringify({ hooks: { SessionStart: [] } }, null, 2) + "\n";
    writeVersionFile({ ".cursor/hooks.json": sha256(canonicalContent) });

    const newTemplateContent =
      JSON.stringify({ hooks: { SessionStart: [], PostToolUse: [] } }, null, 2) + "\n";
    const templatePath = path.join(tmpDir, ".bkit-template-hooks.json");
    fs.writeFileSync(templatePath, newTemplateContent, "utf-8");

    const result = runUpgrade([{ relPath: ".cursor/hooks.json", templatePath }], {
      nonInteractive: true,
      dryRun: false,
      cwd: tmpDir,
    });

    // Must report conflict, not update
    expect(result.conflicts).toHaveLength(1);
    expect(result.updated).toHaveLength(0);

    // Consumer file byte-identical to pre-upgrade (no overwrite)
    const diskContent = fs.readFileSync(path.join(tmpDir, ".cursor", "hooks.json"), "utf-8");
    const fixtureContent = fs.readFileSync(path.join(FIXTURES_DIR, "cursor-hooks.json"), "utf-8");
    expect(diskContent).toBe(fixtureContent);
  });

  it("conflict list has relPath and both content versions for AI-actionable diff", () => {
    seedCursorHooksFromFixture();

    const canonicalContent = JSON.stringify({ hooks: { SessionStart: [] } }, null, 2) + "\n";
    writeVersionFile({ ".cursor/hooks.json": sha256(canonicalContent) });

    const newTemplateContent =
      JSON.stringify({ hooks: { SessionStart: [], PostToolUse: [] } }, null, 2) + "\n";
    const templatePath = path.join(tmpDir, ".bkit-template-hooks.json");
    fs.writeFileSync(templatePath, newTemplateContent, "utf-8");

    const result = runUpgrade([{ relPath: ".cursor/hooks.json", templatePath }], {
      nonInteractive: true,
      dryRun: false,
      cwd: tmpDir,
    });

    expect(result.conflicts).toHaveLength(1);
    const conflict = result.conflicts[0]!;
    expect(conflict.relPath).toBe(".cursor/hooks.json");
    // templateContent: the new bkit template
    expect(conflict.templateContent).toBe(newTemplateContent);
    // diskContent: consumer's modified version
    const fixtureContent = fs.readFileSync(path.join(FIXTURES_DIR, "cursor-hooks.json"), "utf-8");
    expect(conflict.diskContent).toBe(fixtureContent);
  });

  it("upgrades non-conflicting file while preserving conflicting consumer file", () => {
    seedCursorHooksFromFixture();

    const canonicalHooksContent = JSON.stringify({ hooks: { SessionStart: [] } }, null, 2) + "\n";
    const oldAgentContent = "old agent content\n";

    // Two files: .cursor/hooks.json (conflict) + .claude/agents/bkit-test.md (clean update)
    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "agents", "bkit-test.md"),
      oldAgentContent,
      "utf-8",
    );

    writeVersionFile({
      ".cursor/hooks.json": sha256(canonicalHooksContent),
      ".claude/agents/bkit-test.md": sha256(oldAgentContent), // no consumer drift
    });

    const newHooksContent =
      JSON.stringify({ hooks: { SessionStart: [], PostToolUse: [] } }, null, 2) + "\n";
    const newAgentContent = "updated agent content\n";

    const templateHooks = path.join(tmpDir, ".bkit-template-hooks.json");
    const templateAgent = path.join(tmpDir, ".bkit-template-agent.md");
    fs.writeFileSync(templateHooks, newHooksContent, "utf-8");
    fs.writeFileSync(templateAgent, newAgentContent, "utf-8");

    const result = runUpgrade(
      [
        { relPath: ".cursor/hooks.json", templatePath: templateHooks },
        { relPath: ".claude/agents/bkit-test.md", templatePath: templateAgent },
      ],
      { nonInteractive: true, dryRun: false, cwd: tmpDir },
    );

    // Clean update applied
    expect(result.updated).toContain(".claude/agents/bkit-test.md");
    expect(fs.readFileSync(path.join(tmpDir, ".claude", "agents", "bkit-test.md"), "utf-8")).toBe(
      newAgentContent,
    );

    // Conflicting file preserved
    expect(result.conflicts.map((c) => c.relPath)).toContain(".cursor/hooks.json");
    const fixtureContent = fs.readFileSync(path.join(FIXTURES_DIR, "cursor-hooks.json"), "utf-8");
    expect(fs.readFileSync(path.join(tmpDir, ".cursor", "hooks.json"), "utf-8")).toBe(
      fixtureContent,
    );
  });
});

// ---------------------------------------------------------------------------
// `bkit upgrade` does NOT force-create opt-in module files
//
// Updater configs are examples. Upgrade must not create them, and must not
// rewrite a copy the consumer already owns.
// ---------------------------------------------------------------------------

describe("issue #129 §5 — upgrade does not force-create opt-in module files", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  beforeEach(() => {
    fs.mkdirSync(path.join(tmpDir, ".git"));
  });

  function runBkitUpgrade() {
    return spawnSync(requireTsx(), [bkitInstallPath, "upgrade", "--auto-apply"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
  }

  it("does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer", () => {
    // Minimal consumer: package.json + .bkit-version, no opt-in configs present.
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer" }),
      "utf-8",
    );
    writeVersionFile();

    const result = runBkitUpgrade();

    // Opt-in files were never written (skipped at candidate collection).
    expect(fs.existsSync(path.join(tmpDir, ".github", "renovate.json5"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".github", "dependabot.yml"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".bkit", "scripts", "bkit-set-dependabot.sh"))).toBe(
      false,
    );
    expect(fs.existsSync(path.join(tmpDir, "scripts", "graphify", "bkit-graphify.sh"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".graphifyignore"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".serena", "project.yml"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, "docs", "capabilities.md"))).toBe(false);
    // Non-opt-in managed files DID get created — proving the walk ran (not a no-op).
    expect(fs.existsSync(path.join(tmpDir, ".gitignore"))).toBe(true);
    expect(result.status).toBe(0);
  });

  it("install --claude does not write Serena or graphify examples", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer" }),
      "utf-8",
    );
    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
    expect(result.status).toBe(0);
    expect(fs.existsSync(path.join(tmpDir, "scripts", "graphify", "bkit-graphify.sh"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, "scripts", "serena", "bkit-serena-mcp.sh"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".graphifyignore"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".serena", "project.yml"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, "docs", "capabilities.md"))).toBe(false);
    // Project docs are copied from `.bkit/templates/docs/` by the project, never written.
    expect(fs.existsSync(path.join(tmpDir, "docs", "setup.md"))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, ".bkit", "templates", "docs", "setup.md"))).toBe(true);
  });

  it("upgrade does not rewrite a consumer-owned bkit-graphify.sh", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer" }),
      "utf-8",
    );
    writeVersionFile();
    const owned = "#!/usr/bin/env bash\necho owned\n";
    fs.mkdirSync(path.join(tmpDir, "scripts", "graphify"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "scripts", "graphify", "bkit-graphify.sh"), owned, "utf-8");
    fs.mkdirSync(path.join(tmpDir, ".serena"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".serena", "project.yml"), "project_name: owned\n", "utf-8");
    const result = runBkitUpgrade();
    expect(result.status).toBe(0);
    expect(
      fs.readFileSync(path.join(tmpDir, "scripts", "graphify", "bkit-graphify.sh"), "utf-8"),
    ).toBe(owned);
    expect(fs.readFileSync(path.join(tmpDir, ".serena", "project.yml"), "utf-8")).toBe(
      "project_name: owned\n",
    );
  });

  it("does not rewrite a consumer-owned .github/renovate.json5", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "consumer",
        bkit: { dependencies: { updater: "renovate" }, renovateRunner: "self" },
      }),
      "utf-8",
    );
    writeVersionFile();
    fs.mkdirSync(path.join(tmpDir, ".github", "workflows"), { recursive: true });
    const owned = "{ stale: true }\n";
    fs.writeFileSync(path.join(tmpDir, ".github", "renovate.json5"), owned, "utf-8");
    fs.writeFileSync(
      path.join(tmpDir, ".github", "workflows", "bkit-renovate.yml"),
      "name: Renovate (ours)\n",
      "utf-8",
    );

    runBkitUpgrade();

    expect(fs.readFileSync(path.join(tmpDir, ".github", "renovate.json5"), "utf-8")).toBe(owned);
    expect(
      fs.readFileSync(path.join(tmpDir, ".github", "workflows", "bkit-renovate.yml"), "utf-8"),
    ).toBe("name: Renovate (ours)\n");
  });

  it("preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6)", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer" }),
      "utf-8",
    );
    writeVersionFile();

    // A real `bkit upgrade` migrates the legacy wrapper and keeps every other byte of the
    // project's prose. End-to-end, not a unit stub.
    const consumerDoc =
      "<!-- bkit:start -->\n# Testing\n\n> stale bkit guidance to be replaced\n<!-- bkit:end -->\n\n" +
      "## Our project testing notes — MUST SURVIVE\n\n- Custom Vitest + Playwright suite.\n";
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "docs", "testing.md"), consumerDoc, "utf-8");

    runBkitUpgrade();

    const after = fs.readFileSync(path.join(tmpDir, "docs", "testing.md"), "utf-8");
    // Consumer prose after bkit:end is intact.
    expect(after).toContain("## Our project testing notes — MUST SURVIVE");
    expect(after).toContain("Custom Vitest + Playwright suite.");
    // The project owns the whole file: only the old wrapper lines go, the text inside stays.
    expect(after).toContain("stale bkit guidance to be replaced");
    expect(after).not.toContain("bkit:start");
    expect(after).not.toContain("bkit:end");
  });

  it(
    "bkit upgrade prints the adopted marker for a changed starter with a project copy",
    () => {
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer" }),
        "utf-8",
      );
      writeVersionFile();
      // The project's own architecture doc, plus a stale copy of the starter that the upgrade replaces.
      fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "docs", "architecture.md"),
        "# Architecture\n\nThe api service talks to the worker over a queue.\n",
        "utf-8",
      );
      fs.mkdirSync(path.join(tmpDir, ".bkit", "templates", "docs"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".bkit", "templates", "docs", "architecture.md"),
        "# Stale starter\n",
        "utf-8",
      );

      const result = runBkitUpgrade();

      expect(result.status).toBe(0);
      expect(combinedOutput(result)).toContain(
        "changed: .bkit/templates/docs/architecture.md — adopted at docs/architecture.md, review your copy",
      );
    },
    localLimit(180_000),
  );
});

// ---------------------------------------------------------------------------
// .mcp.json / .cursor/mcp.json — bkit owns only its tracker entry under `mcpServers`.
// Install and upgrade both reconcile that one entry (reconcileMcpJson); every other key
// is the consumer's.
// ---------------------------------------------------------------------------

describe("MCP config — install and upgrade own only bkit's tracker entry", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  function setup(): void {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
  }

  it.each(["github", "linear", "jira"])(
    "present, unmodified .mcp.json + .cursor/mcp.json (%s) → same-version upgrade leaves them byte-identical",
    (tracker) => {
      setup();
      expect(runCli(["install", "--claude", "--cursor", `--tracker=${tracker}`]).status).toBe(0);
      const mcpBefore = fs.readFileSync(path.join(tmpDir, ".mcp.json"), "utf-8");
      const cursorMcpBefore = fs.readFileSync(path.join(tmpDir, ".cursor", "mcp.json"), "utf-8");

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status).toBe(0);
      expect(fs.readFileSync(path.join(tmpDir, ".mcp.json"), "utf-8")).toBe(mcpBefore);
      expect(fs.readFileSync(path.join(tmpDir, ".cursor", "mcp.json"), "utf-8")).toBe(
        cursorMcpBefore,
      );
    },
  );

  it.each(["github", "linear", "jira"])(
    "upgrade restores bkit's edited %s entry, keeps a consumer server, and check is then clean",
    (tracker) => {
      setup();
      expect(runCli(["install", "--claude", `--tracker=${tracker}`]).status).toBe(0);
      const mcpPath = path.join(tmpDir, ".mcp.json");
      const installed = JSON.parse(fs.readFileSync(mcpPath, "utf-8")) as {
        mcpServers: Record<string, unknown>;
      };
      const bkitEntry = installed.mcpServers[tracker];
      expect(bkitEntry).toBeDefined();
      const mine = { type: "stdio", command: "my-mcp" };
      fs.writeFileSync(
        mcpPath,
        JSON.stringify(
          { mcpServers: { mine, [tracker]: { type: "http", url: "https://edited.example/" } } },
          null,
          2,
        ) + "\n",
        "utf-8",
      );

      expect(runCli(["check"]).status).toBe(1); // bkit's entry differs → a write is pending

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);
      const after = JSON.parse(fs.readFileSync(mcpPath, "utf-8")) as {
        mcpServers: Record<string, unknown>;
      };
      expect(after.mcpServers).toEqual({ mine, [tracker]: bkitEntry });
      expect(Object.keys(after.mcpServers)).toEqual(["mine", tracker]); // order kept

      const check = runCli(["check"]);
      expect(check.status).toBe(0);
      expect(check.stdout).toContain("0 write(s) would occur");
    },
  );

  it("malformed .mcp.json fails install instead of being overwritten", () => {
    setup();
    fs.writeFileSync(path.join(tmpDir, ".mcp.json"), "{ not json", "utf-8");
    const install = runCli(["install", "--claude", "--tracker=github"]);
    expect(install.status).not.toBe(0);
    expect(fs.readFileSync(path.join(tmpDir, ".mcp.json"), "utf-8")).toBe("{ not json");
  });
});

// ---------------------------------------------------------------------------
// Install writes no template outside .bkit/templates/, upgrade never touches an
// adopted template copy, and refreshes only the managed block of .agents/context.md
// and .agents/skills.md
// ---------------------------------------------------------------------------

describe("#489 — install and upgrade leave the consumer's own files alone", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  // Every template the package ships, at the path a consumer would adopt it to.
  function templatePaths(): string[] {
    const root = getTemplatesRoot();
    return listFilesRecursive(root)
      .map((abs) => remapTemplateDest(path.relative(root, abs)))
      .sort();
  }

  it("an install with every host and cloud lane creates no template outside .bkit/templates/", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const hosts = ["--claude", "--cursor", "--codex", "--opencode=openrouter"];
    // --auto=cursor needs the Linear tracker.
    for (const [lane, tracker] of [
      ["--auto=claude", "--tracker=github"],
      ["--auto=cursor", "--tracker=linear"],
      ["--auto=opencode", "--tracker=github"],
    ] as const) {
      const install = runCli(["install", ...hosts, lane, tracker]);
      expect(install.status, `${lane}\n${install.stdout}\n${install.stderr}`).toBe(0);
    }

    const templates = templatePaths();
    expect(templates.length).toBeGreaterThan(0);
    expect(templates.filter((rel) => fs.existsSync(path.join(tmpDir, rel)))).toEqual([
      path.join("docs", "areas.md"),
    ]);
    const copies = path.join(tmpDir, ".bkit", "templates");
    expect(listFilesRecursive(copies).length).toBe(templates.length);
  });

  it("an adopted copy of every template survives upgrade and check", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--cursor"]).status).toBe(0);

    const owned: Record<string, string> = {};
    for (const rel of templatePaths()) owned[rel] = `consumer's own ${rel}\n`;
    for (const [rel, content] of Object.entries(owned)) {
      fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
      fs.writeFileSync(path.join(tmpDir, rel), content, "utf-8");
    }

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);
    const check = runCli(["check"]);
    expect(check.status, `${check.stdout}\n${check.stderr}`).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");

    for (const [rel, content] of Object.entries(owned)) {
      expect(fs.readFileSync(path.join(tmpDir, rel), "utf-8"), rel).toBe(content);
    }
  });

  it.each([
    [
      path.join(".agents", "context.md"),
      "\n\n## Enabled blocks\n\n<!-- context-fetch:start ours context=web -->\n```bash\necho ours\n```\n<!-- context-fetch:end -->\n",
    ],
    [
      path.join(".agents", "skills.md"),
      "\n\n## Project Skills\n\n| `ours/skills` | ours | ours |\n",
    ],
  ])(
    "check flags a stale %s block; upgrade refreshes it and keeps the consumer's content",
    (rel, consumer) => {
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--claude"]).status).toBe(0);
      const abs = path.join(tmpDir, rel);
      const fresh = fs.readFileSync(abs, "utf-8");
      const end = "<!-- bkit:end -->";
      // The block's own rules may quote the end marker, so the real one is the last.
      const endIdx = fresh.lastIndexOf(end);
      const managed = fresh.slice(0, endIdx + end.length);
      const stale = `${fresh.slice(0, endIdx)}stale rule\n${end}`;
      fs.writeFileSync(abs, stale + consumer, "utf-8");

      const flagged = runCli(["check"]);
      expect(flagged.status, `${flagged.stdout}\n${flagged.stderr}`).toBe(1);
      expect(`${flagged.stdout}\n${flagged.stderr}`).toContain(rel);

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);
      expect(fs.readFileSync(abs, "utf-8")).toBe(managed + consumer);
      const check = runCli(["check"]);
      expect(check.status, `${check.stdout}\n${check.stderr}`).toBe(0);
    },
  );
});

// ---------------------------------------------------------------------------
// Every file bkit writes or refreshes carries the managed-version marker
//
// The inventory is what a real install writes: every file git would track after an
// install with every host and the claude cloud lane, minus JSON (no comment syntax) and
// the template copies (bkit never applies them). Gitignored generated files
// (`.claude/bkit-cloud.md`, `.bkit/advisories.md`) fall out with git's own ignore rules.
// ---------------------------------------------------------------------------

describe("#489 — managed-version marker on every file bkit writes", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    const r = spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });
    return { status: r.status, out: combinedOutput(r) };
  }

  function installEverything(): void {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const hosts = ["--claude", "--cursor", "--codex", "--opencode=openrouter"];
    const install = runCli(["install", ...hosts, "--auto=claude", "--tracker=github"]);
    expect(install.status, install.out).toBe(0);
  }

  // JSON (an object or array document) has no comment syntax, so it carries no marker.
  const isJson = (text: string): boolean => /^\s*[{[]/.test(text);

  // Every non-JSON, non-template file the install left for git to track, without the co-owned
  // `.codex/config.toml`, which carries no marker.
  function writtenFiles(): string[] {
    const r = spawnSync("git", ["ls-files", "--others", "--exclude-standard"], {
      cwd: tmpDir,
      encoding: "utf-8",
    });
    return r.stdout
      .split("\n")
      .filter(Boolean)
      .map((rel) => path.normalize(rel))
      .filter((rel) => !rel.startsWith(path.join(".bkit", "templates") + path.sep))
      .filter((rel) => rel !== path.join("docs", "areas.md"))
      .filter((rel) => rel !== path.join(".codex", "config.toml"))
      .filter((rel) => !isJson(fs.readFileSync(path.join(tmpDir, rel), "utf-8")))
      .sort();
  }

  // The first non-blank line inside the file's bkit block, or "" without a block.
  function firstBlockLine(content: string): string {
    const style = detectMarkerStyle(content);
    if (style === null) return "";
    const start = findLineAnchoredMarkers(content, selectMarkers(style)[0])[0]!;
    return (
      content
        .slice(content.indexOf("\n", start) + 1)
        .split("\n")
        .find((l) => l.trim() !== "") ?? ""
    );
  }

  it("every written file carries a marker at the installing version, and check derives the same set", () => {
    installEverything();
    const version = readInstallingVersion();
    const written = writtenFiles();
    expect(written.length).toBeGreaterThan(0);

    const stamped = new Map(listStampedFiles(tmpDir).map((f) => [f.path, f.scope]));
    const contentOf = (rel: string) => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
    for (const rel of written) expect(readManagedVersion(contentOf(rel)), rel).toBe(version);
    const blockScoped = written.filter((rel) => stamped.get(rel) === "block");
    expect(blockScoped.length).toBeGreaterThan(0);
    for (const rel of blockScoped) {
      expect(readManagedVersion(firstBlockLine(contentOf(rel))), `${rel} block line 1`).toBe(
        version,
      );
    }
    expect(
      [...stamped.keys()].filter((rel) => fs.existsSync(path.join(tmpDir, rel))).sort(),
    ).toEqual(written);
  });

  it("check flags an old marker; upgrade restamps every marker with no conflict; check is then clean", () => {
    installEverything();
    const version = readInstallingVersion();
    const written = writtenFiles();

    // Simulate an install made by an older bkit: every marker reads 5.0.0, and the
    // recorded hashes and pin are what that older bkit wrote.
    const versionFile = path.join(tmpDir, ".bkit", "version");
    const recorded = readBkitVersion(versionFile)!;
    const aged = new Map(
      written.map((rel) => [
        rel,
        fs
          .readFileSync(path.join(tmpDir, rel), "utf-8")
          .replaceAll(`bkit:managed v${version} `, "bkit:managed v5.0.0 "),
      ]),
    );
    for (const [rel, content] of aged) fs.writeFileSync(path.join(tmpDir, rel), content, "utf-8");
    for (const rel of written.filter((r) => r in recorded.canonicalHashes)) {
      recorded.canonicalHashes[rel] = sha256(aged.get(rel)!);
    }
    writeBkitVersion(versionFile, { ...recorded, pinnedVersion: "5.0.0" });

    const stale = runCli(["check"]);
    expect(stale.out).toContain("bkit-managed-stale");
    expect(stale.out).toContain(`${written.length} of ${written.length} bkit-managed file(s)`);
    expect(stale.out).toContain("(v5.0.0)");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, upgrade.out).toBe(0);
    expect(upgrade.out).toContain("conflicts: 0");
    for (const rel of written) {
      expect(readManagedVersion(fs.readFileSync(path.join(tmpDir, rel), "utf-8")), rel).toBe(
        version,
      );
    }

    const check = runCli(["check"]);
    expect(check.out).toContain("0 write(s) would occur");
    expect(check.out).not.toContain("bkit-managed-stale");
  });
});

// ---------------------------------------------------------------------------
// Upgrade does not force-create uninstalled host/tooling modules
//
// claude/cursor/lint are each separately installable. The upgrade template walk is
// gated on sentinel-detected installation: a `--claude`-only consumer gets no
// cursor/lint files on upgrade.
// ---------------------------------------------------------------------------

describe("generated cloud setup docs through install, upgrade, check and uninstall", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it.each([
    ["codex", ".codex/bkit-cloud.md", "https://chatgpt.com/settings/codex-cloud"],
    ["antigravity", ".agents/plugins/bkit/bkit-cloud.md", "**Project Settings** > **Environment**"],
  ])(
    "%s: gitignored at 0600, regenerated by upgrade, clean in check, removed",
    (host, rel, text) => {
      expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      const doc = path.join(tmpDir, rel);

      expect(runCli(["install", `--${host}`, "--tracker=linear"]).status).toBe(0);
      expect(fs.statSync(doc).mode & 0o777).toBe(0o600);
      const ignored = spawnSync("git", ["check-ignore", "-q", rel], { cwd: tmpDir });
      expect(ignored.status).toBe(0);

      fs.rmSync(doc);
      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      expect(fs.statSync(doc).mode & 0o777).toBe(0o600);
      expect(fs.readFileSync(doc, "utf-8")).toContain(text);
      // The shipped source is a template, so an upgrade that reconciled it would leave these.
      expect(fs.readFileSync(doc, "utf-8")).not.toContain("@@CLOUD_");

      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(0);
      expect(check.stdout).toContain("0 write(s) would occur");

      const removed = runCli(["uninstall", `--${host}`, "--yes"]);
      expect(removed.status, combinedOutput(removed)).toBe(0);
      expect(fs.existsSync(doc)).toBe(false);
    },
  );

  it("git ignores every keys file after install, and after an upgrade that adds the lines", () => {
    const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env;
    const git = (...args: string[]) => spawnSync("git", args, { cwd: tmpDir, env });
    expect(git("init", "-q").status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    fs.writeFileSync(path.join(tmpDir, ".envrc"), "dotenv_if_exists .bkit/.env\n");
    fs.mkdirSync(path.join(tmpDir, ".bkit"));
    fs.writeFileSync(path.join(tmpDir, ".bkit/.env"), "BKIT_GH_TOKEN=known-secret\n");
    // The repo's own rules ignore no env file, so only bkit's block can.
    const ignoreFile = path.join(tmpDir, ".gitignore");
    fs.writeFileSync(ignoreFile, "node_modules/\n");
    const dirs = [".claude", ".cursor", ".codex", ".agents/plugins/bkit"];
    const keysFiles = dirs.map((dir) => `${dir}/.env.bkit-cloud`);
    const expectWritten = () => {
      for (const [i, rel] of keysFiles.entries()) {
        const abs = path.join(tmpDir, rel);
        expect(fs.readFileSync(abs, "utf-8"), rel).toContain("BKIT_GH_TOKEN=known-secret");
        expect(fs.statSync(abs).mode & 0o777, rel).toBe(0o600);
        expect(git("check-ignore", "-q", rel).status, rel).toBe(0);
        const guide = fs.readFileSync(path.join(tmpDir, dirs[i]!, "bkit-cloud.md"), "utf-8");
        expect(guide, rel).not.toContain("known-secret");
      }
    };

    const hosts = ["--claude", "--cursor", "--codex", "--antigravity"];
    const install = runCli(["install", ...hosts, "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);
    expectWritten();

    // The repo as an older bkit left it: no line for the keys file, and the keys in the guide.
    const lines = fs.readFileSync(ignoreFile, "utf-8").split("\n");
    const older = lines.filter((line) => !keysFiles.includes(line));
    expect(older).toHaveLength(lines.length - 4);
    fs.writeFileSync(ignoreFile, older.join("\n"));
    for (const [i, rel] of keysFiles.entries()) {
      fs.rmSync(path.join(tmpDir, rel));
      expect(git("check-ignore", "-q", rel).status, rel).toBe(1);
      fs.writeFileSync(
        path.join(tmpDir, dirs[i]!, "bkit-cloud.md"),
        "BKIT_GH_TOKEN=known-secret\n",
      );
    }
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expectWritten();
    expect(combinedOutput(install) + combinedOutput(upgrade)).not.toContain("known-secret");
  });

  it(
    "upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers",
    () => {
      expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--codex"]).status).toBe(0);
      const servers = [
        "[mcp_servers.github]",
        'url = "https://api.githubcopilot.com/mcp/"',
        'bearer_token_env_var = "BKIT_GH_TOKEN"',
        "",
      ].join("\n");
      const config = path.join(tmpDir, ".codex", "config.toml");
      fs.writeFileSync(config, servers, "utf-8");

      const upgrade = runCli(["upgrade", "--auto-apply"]);

      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      const merged = fs.readFileSync(config, "utf-8");
      expect(merged).toContain(servers);
      const root = merged.slice(0, merged.indexOf("\n["));
      expect(root).toContain('default_permissions = "bkit"');
      expect(root).toContain('approval_policy = "on-request"');
      expect(merged).toContain("[permissions.bkit]");
      expect(merged).toContain('extends = ":workspace"');
    },
    localLimit(180_000),
  );

  it(
    "upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents",
    () => {
      expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--claude"]).status).toBe(0);
      const agents = path.join(tmpDir, ".codex", "agents");
      fs.mkdirSync(agents, { recursive: true });
      fs.writeFileSync(path.join(agents, "reviewer.toml"), 'name = "reviewer"\n', "utf-8");
      const config = path.join(tmpDir, ".codex", "config.toml");
      const own = 'approval_policy = "on-request"\ndefault_permissions = ":workspace"\n';
      fs.writeFileSync(config, own, "utf-8");

      const upgrade = runCli(["upgrade", "--auto-apply"]);

      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      expect(fs.readFileSync(config, "utf-8")).toBe(own);
      runCli(["check"]);
      expect(fs.readFileSync(config, "utf-8")).toBe(own);
    },
    localLimit(180_000),
  );

  it("a repo without the Antigravity host gets no Antigravity doc from install or upgrade", () => {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    const pkgPath = path.join(tmpDir, "package.json");
    fs.writeFileSync(
      pkgPath,
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--codex"]).status).toBe(0);
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(fs.existsSync(path.join(tmpDir, ".agents/plugins"))).toBe(false);
    // The environment IDs are optional, so neither command seeds them.
    expect(JSON.parse(fs.readFileSync(pkgPath, "utf-8")).bkit.cloud).not.toHaveProperty(
      "environments",
    );
  });

  it("install and upgrade keep bkit.cloud.environments; a full uninstall removes it", () => {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    const pkgPath = path.join(tmpDir, "package.json");
    const environments = { claude: "env_fake", codex: "codex-fake", cursor: "cursor-fake" };
    fs.writeFileSync(
      pkgPath,
      JSON.stringify({ name: "consumer", bkit: { cloud: { environments } } }, null, 2) + "\n",
      "utf-8",
    );
    const saved = () => JSON.parse(fs.readFileSync(pkgPath, "utf-8")).bkit?.cloud?.environments;

    expect(runCli(["install", "--codex"]).status).toBe(0);
    expect(saved()).toEqual(environments);
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(saved()).toEqual(environments);
    const removed = runCli(["uninstall"]);
    expect(removed.status, combinedOutput(removed)).toBe(0);
    expect(saved()).toBeUndefined();
  });
});

describe("#1053 — upgrade re-records the entry of every rendered output", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("re-records a stale entry for a rendered mirror, doc and allowlist that are already current", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);

    const rendered = [
      ".claude/commands/bkit-build.md",
      ".bkit/templates.md",
      ".bkit/allowlist.json",
    ];
    const versionFile = path.join(tmpDir, ".bkit", "version");
    const recorded = readBkitVersion(versionFile)!;
    for (const rel of rendered) recorded.canonicalHashes[rel] = sha256(`stale ${rel}`);
    recorded.canonicalHashes["package.json"] = sha256("stale package.json");
    writeBkitVersion(versionFile, recorded);

    const onDisk = new Map(rendered.map((rel) => [rel, fs.readFileSync(path.join(tmpDir, rel))]));

    expect(runCli(["upgrade", "--auto-apply"]).status).toBe(0);

    const after = readBkitVersion(versionFile)!.canonicalHashes;
    for (const rel of rendered) {
      expect(fs.readFileSync(path.join(tmpDir, rel)).equals(onDisk.get(rel)!), rel).toBe(true);
      expect(after[rel], rel).toBe(sha256(fs.readFileSync(path.join(tmpDir, rel))));
    }
    // package.json is the owner's: its entry is not a rendered output and is not rewritten.
    expect(after["package.json"]).toBe(sha256("stale package.json"));
  });
});

describe("#255 — upgrade does not force-create uninstalled host/tooling modules", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );

    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);
    // claude files present; uninstalled-module sentinels absent after a claude-only install.
    expect(fs.existsSync(path.join(tmpDir, ".mcp.json"))).toBe(true);
    const uninstalledModuleFiles = [
      ".cursor/mcp.json",
      ".cursor/settings.json",
      ".github/workflows/bkit-ci.yml",
      ".vale.ini",
      ".husky/pre-commit",
      ".codex/hooks/bkit-readguard.cjs",
      ".opencode/plugin/bkit-readguard.js",
      ".agents/plugins/bkit/hooks/bkit-readguard.cjs",
    ];
    for (const f of uninstalledModuleFiles) {
      expect(fs.existsSync(path.join(tmpDir, f))).toBe(false);
    }

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status).toBe(0);

    // Upgrade did NOT force-create files for modules the consumer never installed.
    for (const f of uninstalledModuleFiles) {
      expect(fs.existsSync(path.join(tmpDir, f))).toBe(false);
    }
    // The walk still ran for installed modules + core (proves it isn't a blanket no-op).
    expect(fs.existsSync(path.join(tmpDir, ".gitignore"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".mcp.json"))).toBe(true);

    // No install↔upgrade divergence: check is clean after the upgrade.
    const check = runCli(["check"]);
    expect(check.status).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");
  });

  it("upgrade creates a file a newer release adds to an installed opt-in host (#550)", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(
      runCli(["install", "--codex", "--antigravity", "--opencode=openrouter", "--tracker=github"])
        .status,
    ).toBe(0);
    // An older release's install: the host is there, the newer hook file is not.
    const added = [
      ".codex/hooks/bkit-readguard.cjs",
      ".opencode/plugin/bkit-readguard.js",
      ".agents/plugins/bkit/hooks/bkit-readguard.cjs",
    ];
    for (const f of added) fs.rmSync(path.join(tmpDir, f));
    expect(runCli(["check"]).status).toBe(1);

    expect(runCli(["upgrade", "--auto-apply"]).status).toBe(0);

    for (const f of added) {
      expect(fs.readFileSync(path.join(tmpDir, f), "utf-8")).toContain("bkit ReadGuard");
    }
    const check = runCli(["check"]);
    expect(check.status).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");
  });

  it("upgrade moves a 5.1.0 Antigravity registration into .agents/hooks.json with the current matchers", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--antigravity", "--tracker=github"]).status).toBe(0);
    const hooksJson = path.join(tmpDir, ".agents/hooks.json");
    const oldHooksJson = path.join(tmpDir, ".agents/plugins/bkit/hooks.json");
    fs.rmSync(hooksJson);
    fs.copyFileSync(
      path.resolve(
        path.dirname(new URL(import.meta.url).pathname),
        "../../../../../tests/fixtures/antigravity-5.1.0/hooks.json",
      ),
      oldHooksJson,
    );

    // The dry run and the check name both files and change neither.
    const dryRun = runCli(["upgrade", "--dry-run"]);
    expect(dryRun.status, combinedOutput(dryRun)).toBe(0);
    expect(combinedOutput(dryRun)).toContain(
      "would delete .agents/plugins/bkit/hooks.json, because bkit's hooks are in .agents/hooks.json",
    );
    expect(runCli(["check"]).status).toBe(1);
    expect(fs.existsSync(hooksJson)).toBe(false);
    expect(fs.existsSync(oldHooksJson)).toBe(true);

    expect(runCli(["upgrade", "--auto-apply"]).status).toBe(0);

    const groups = (
      JSON.parse(fs.readFileSync(hooksJson, "utf-8")) as {
        bkit: { PreToolUse: { matcher: string; hooks: { command: string }[] }[] };
      }
    ).bkit.PreToolUse;
    expect(fs.existsSync(oldHooksJson)).toBe(false);
    const guardrails = groups.filter((g) => g.hooks.some((h) => h.command.includes("guardrails")));
    expect(guardrails.map((g) => g.matcher)).toEqual(["view_file|read_file|run_command"]);
    expect(runCli(["check"]).status).toBe(0);
  });

  it("upgrade of a codex-only install leaves a project's own .agents/hooks.json alone", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const hooksJson = path.join(tmpDir, ".agents/hooks.json");
    expect(runCli(["install", "--codex", "--tracker=github"]).status).toBe(0);
    expect(fs.existsSync(hooksJson)).toBe(false);

    const own = '{"mine":{"Stop":[{"type":"command","command":"node scripts/own.cjs"}]}}\n';
    fs.writeFileSync(hooksJson, own, "utf-8");
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(fs.readFileSync(hooksJson, "utf-8")).toBe(own);
    const check = runCli(["check"]);
    expect(check.status, combinedOutput(check)).toBe(0);
    expect(combinedOutput(check)).not.toContain(".agents/hooks.json");
  });

  const OWN_OPENCODE = { $schema: "https://opencode.ai/config.json", theme: "mine" };
  it.each([
    ["GEMINI.md", "# Our own Gemini notes\n"],
    [".agents/hooks.json", '{"mine":{"Stop":[{"type":"command","command":"node own.cjs"}]}}\n'],
    [".codex/hooks.json", '{"hooks":{"Stop":[]}}\n'],
    [".opencode/opencode.json", `${JSON.stringify(OWN_OPENCODE)}\n`],
    [
      ".opencode/opencode.json",
      `${JSON.stringify({ ...OWN_OPENCODE, provider: { openrouter: { options: {} } } })}\n`,
    ],
  ])(
    "upgrade leaves a project's own %s alone while its host is not installed: %s",
    (rel, own) => {
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);
      const file = path.join(tmpDir, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, own, "utf-8");

      const dryRun = runCli(["upgrade", "--dry-run"]);
      expect(dryRun.status, combinedOutput(dryRun)).toBe(0);
      expect(combinedOutput(dryRun)).not.toContain(rel);

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      expect(fs.readFileSync(file, "utf-8")).toBe(own);

      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(0);
      expect(check.stdout).toContain("0 write(s) would occur");
      expect(combinedOutput(check)).not.toContain(`${rel} is missing bkit-owned content`);
    },
    localLimit(180_000),
  );

  it(
    "upgrade merges bkit's hooks into a project's .codex/hooks.json while Codex is installed",
    () => {
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--codex", "--tracker=github"]).status).toBe(0);
      const file = path.join(tmpDir, ".codex/hooks.json");
      fs.writeFileSync(file, '{"hooks":{},"mine":true}\n', "utf-8");

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      const merged = fs.readFileSync(file, "utf-8");
      expect(JSON.parse(merged)).toMatchObject({ mine: true });
      expect(merged).toContain("bkit-gateguard.cjs");
      expect(runCli(["check"]).status).toBe(0);
    },
    localLimit(180_000),
  );

  it(
    "an old bkit block in GEMINI.md without the Antigravity host survives upgrade and passes check on main",
    () => {
      vi.stubEnv("GITHUB_BASE_REF", "main");
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);
      const affected =
        "# Our own Gemini notes\n\n<!-- bkit:start -->\n\n" +
        `${managedVersionMarker("5.0.0")}\n\n- An older bkit line.\n\n<!-- bkit:end -->\n`;
      fs.writeFileSync(path.join(tmpDir, "GEMINI.md"), affected, "utf-8");
      const versionFile = path.join(tmpDir, ".bkit", "version");
      const recorded = readBkitVersion(versionFile)!;
      recorded.canonicalHashes["GEMINI.md"] = sha256(affected);
      writeBkitVersion(versionFile, recorded);

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      expect(fs.readFileSync(path.join(tmpDir, "GEMINI.md"), "utf-8")).toBe(affected);

      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(0);
      expect(combinedOutput(check)).not.toContain("GEMINI.md");
      expect(combinedOutput(check)).not.toContain("bkit-managed-stale");
    },
    localLimit(180_000),
  );

  it("upgrade seeds missing bkit:gate:* names, so check stays clean (#489)", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    const pkgPath = path.join(tmpDir, "package.json");
    fs.writeFileSync(
      pkgPath,
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude"]).status).toBe(0);

    // A consumer missing the gate names, with one custom gate of its own.
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      scripts: Record<string, string>;
    };
    pkg.scripts = { "bkit:gate:static": "ruff check ." };
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);

    const scripts = (
      JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as { scripts: Record<string, string> }
    ).scripts;
    expect(scripts["bkit:gate:static"]).toBe("ruff check .");
    expect(scripts["bkit:gate:static-unit"]).toBe("pnpm bkit:gate:static && pnpm test");
    expect(scripts["bkit:deps:audit"]).toBe("pnpm audit");
    expect(scripts["slop:delta"]).toBeUndefined();
    expect(scripts["bkit:slop:delta"]).toBeUndefined();
    expect(scripts.typecheck).toBeUndefined();

    const check = runCli(["check"]);
    expect(check.status, `${check.stdout}\n${check.stderr}`).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");
  });

  it("slop plugin migration upgrades old bytes, stays idempotent, and preserves customization", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync("package.json", JSON.stringify({ name: "consumer", version: "0.0.0" }));
    const install = runCli(["install", "--claude"]);
    expect(install.status, combinedOutput(install)).toBe(0);
    const plugin = "scripts/slop/bkit-slop-type-suppression.mjs";
    const fixture = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../../../../tests/fixtures/slop-6.0.0/bkit-slop-type-suppression.mjs.txt",
    );
    const oldPlugin = fs.readFileSync(fixture);
    const currentPlugin = fs.readFileSync(path.join(getTemplatesRoot(), plugin));
    expect(fs.existsSync(plugin)).toBe(false);
    fs.mkdirSync(path.dirname(plugin), { recursive: true });
    fs.writeFileSync(plugin, oldPlugin);

    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(fs.readFileSync(plugin)).toEqual(oldPlugin);
    expect(combinedOutput(dry)).toContain(`core: ${plugin} — slop plugin updated`);

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(fs.readFileSync(plugin)).toEqual(currentPlugin);
    expect(readBkitVersion(".bkit/version")?.canonicalHashes[plugin]).toBeUndefined();

    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(fs.readFileSync(plugin)).toEqual(currentPlugin);
    expect(combinedOutput(second)).not.toContain(`core: ${plugin}`);

    const custom = Buffer.concat([oldPlugin, Buffer.from("\n// consumer customization\n")]);
    fs.writeFileSync(plugin, custom);
    const customized = runCli(["upgrade", "--auto-apply"]);
    expect(customized.status, combinedOutput(customized)).toBe(0);
    expect(fs.readFileSync(plugin)).toEqual(custom);
    expect(combinedOutput(customized)).toContain(`.bkit/templates/${plugin}`);
    expect(combinedOutput(customized)).toContain("by hand");
    expect(readBkitVersion(".bkit/version")?.canonicalHashes[plugin]).toBeUndefined();
  });

  it("branded script migration is idempotent and dry-run writes nothing", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    const pkgPath = path.join(tmpDir, "package.json");
    const write = (scripts: Record<string, string>): void =>
      fs.writeFileSync(
        pkgPath,
        JSON.stringify({ name: "consumer", version: "0.0.0", scripts }, null, 2) + "\n",
        "utf-8",
      );
    write({});
    expect(runCli(["install", "--claude"]).status).toBe(0);
    write({
      "lint:prose": "custom-prose-linter",
      "slop:delta": "bash scripts/slop/bkit-slop-delta.sh",
      "graph:check": "bash scripts/graphify/bkit-graphify.sh --check",
    });
    const oldShape = fs.readFileSync(pkgPath, "utf-8");

    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, `${dry.stdout}\n${dry.stderr}`).toBe(0);
    expect(fs.readFileSync(pkgPath, "utf-8")).toBe(oldShape);

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);
    const after = fs.readFileSync(pkgPath, "utf-8");
    const scripts = (JSON.parse(after) as { scripts: Record<string, string> }).scripts;
    expect(scripts["bkit:lint:prose"]).toBe("custom-prose-linter");
    expect(scripts["bkit:slop:delta"]).toBe("bash scripts/slop/bkit-slop-delta.sh");
    expect(scripts["bkit:graph:check"]).toBe("bash scripts/graphify/bkit-graphify.sh --check");
    expect(scripts["lint:prose"]).toBeUndefined();

    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, `${second.stdout}\n${second.stderr}`).toBe(0);
    expect(fs.readFileSync(pkgPath, "utf-8")).toBe(after);
    const check = runCli(["check"]);
    expect(check.stdout).toContain("0 write(s) would occur");
  });

  /** An old-shape consumer: installed, then hooks and CI naming the pre-#748 script names. */
  const OLD_HOOK = "#!/bin/sh\npnpm lint:prose\npnpm slop:delta\n";
  const OLD_CI = "name: CI\njobs:\n  lint:\n    steps:\n      - run: pnpm lint:prose\n";
  function seedOldShapeConsumer(): void {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0", scripts: {} }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude"]).status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify(
        {
          name: "consumer",
          version: "0.0.0",
          scripts: { "lint:prose": "custom-prose-linter", "slop:delta": "custom-slop" },
        },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    fs.mkdirSync(path.join(tmpDir, ".husky"), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, ".github", "workflows"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".husky", "pre-push"), OLD_HOOK, "utf-8");
    fs.writeFileSync(path.join(tmpDir, ".github", "workflows", "bkit-ci.yml"), OLD_CI, "utf-8");
  }
  const HOOK = path.join(".husky", "pre-push");
  const CI = path.join(".github", "workflows", "bkit-ci.yml");

  it("copy-and-own migration second upgrade logs no branded line for the hook and CI file", () => {
    seedOldShapeConsumer();
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);

    const hook = fs.readFileSync(path.join(tmpDir, HOOK), "utf-8");
    const ci = fs.readFileSync(path.join(tmpDir, CI), "utf-8");
    expect(hook).toContain("pnpm bkit:lint:prose");
    expect(hook).toContain("pnpm bkit:slop:delta");
    expect(hook).not.toMatch(/pnpm (lint:prose|slop:delta)/);
    expect(ci).toContain("pnpm bkit:lint:prose");

    const hashes = readBkitVersion(path.join(tmpDir, ".bkit", "version"))!.canonicalHashes;
    expect(Object.keys(hashes)).not.toContain(".husky/pre-push");
    expect(Object.keys(hashes)).not.toContain(".github/workflows/bkit-ci.yml");

    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(fs.readFileSync(path.join(tmpDir, HOOK), "utf-8")).toBe(hook);
    expect(fs.readFileSync(path.join(tmpDir, CI), "utf-8")).toBe(ci);
    expect(combinedOutput(second)).not.toContain("core: .husky/pre-push — branded");
    expect(fs.readFileSync(path.join(tmpDir, HOOK), "utf-8")).not.toMatch(
      /pnpm (lint:prose|slop:delta)/,
    );
    expect(fs.readFileSync(path.join(tmpDir, CI), "utf-8")).not.toMatch(
      /pnpm (lint:prose|slop:delta)/,
    );
    const hashesAfter = readBkitVersion(path.join(tmpDir, ".bkit", "version"))!.canonicalHashes;
    expect(Object.keys(hashesAfter)).not.toContain(".husky/pre-push");
    expect(Object.keys(hashesAfter)).not.toContain(".github/workflows/bkit-ci.yml");
  });

  it("a dry-run hook and CI token migration writes nothing", () => {
    seedOldShapeConsumer();
    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(fs.readFileSync(path.join(tmpDir, HOOK), "utf-8")).toBe(OLD_HOOK);
    expect(fs.readFileSync(path.join(tmpDir, CI), "utf-8")).toBe(OLD_CI);
    const out = combinedOutput(dry);
    expect(out).toContain(".husky/pre-push");
    expect(out).toContain(".github/workflows/bkit-ci.yml");
  });

  /** The shipped pre-#748 content of a CI script, read from the committed v6.0.0 fixtures. */
  function shippedOldCiScript(file: string): string {
    return fs.readFileSync(
      path.join(
        originalCwd,
        ".bkit/core/engine/install/modules/__fixtures__/v6.0.0/scripts/ci",
        `${file}.fixture`,
      ),
      "utf-8",
    );
  }
  const CI_FILES = [
    "check-capstone.mjs",
    "check-capstone.test.mjs",
    "check-dependency-audit.mjs",
    "check-dependency-audit.test.mjs",
    "accepted-advisories.json",
  ];
  function seedOldCiScripts(): void {
    seedOldShapeConsumer();
    const dir = path.join(tmpDir, "scripts", "ci");
    fs.mkdirSync(dir, { recursive: true });
    for (const f of CI_FILES) {
      fs.writeFileSync(
        path.join(dir, f),
        f.endsWith(".json") ? '{"advisories":[]}\n' : shippedOldCiScript(f),
        "utf-8",
      );
    }
    fs.writeFileSync(
      path.join(tmpDir, CI),
      "name: CI\njobs:\n  a:\n    steps:\n      - run: node scripts/ci/check-capstone.mjs\n",
      "utf-8",
    );
  }
  function snapshotTree(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const abs of listFilesRecursive(tmpDir)) {
      const rel = path.relative(tmpDir, abs);
      if (rel.startsWith(".git" + path.sep)) continue;
      if (rel === path.join(".claude", "bkit-cloud.md")) continue;
      out[rel] = fs.readFileSync(abs, "utf-8");
    }
    return out;
  }

  it("a second template-file migration and a dry run leave scripts/ci and the hooks unchanged", () => {
    seedOldCiScripts();
    const before = snapshotTree();
    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(snapshotTree()).toEqual(before);

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    const dir = path.join(tmpDir, "scripts", "ci");
    expect(fs.existsSync(path.join(dir, "check-capstone.mjs"))).toBe(false);
    expect(fs.existsSync(path.join(dir, "bkit-check-capstone.mjs"))).toBe(true);
    expect(fs.existsSync(path.join(dir, "bkit-accepted-advisories.json"))).toBe(true);
    expect(fs.readFileSync(path.join(tmpDir, CI), "utf-8")).toContain(
      "node scripts/ci/bkit-check-capstone.mjs",
    );
    const hashes = Object.keys(
      readBkitVersion(path.join(tmpDir, ".bkit", "version"))!.canonicalHashes,
    );
    expect(hashes.filter((h) => h.startsWith("scripts/ci/"))).toEqual([]);

    const afterFirst = snapshotTree();
    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(snapshotTree()).toEqual(afterFirst);
  });

  /** The shipped pre-#748 content of a template file, read from the committed v6.0.0 fixtures. */
  function shippedAtV6(templateRel: string): string {
    return fs.readFileSync(
      path.join(
        originalCwd,
        ".bkit/core/engine/install/modules/__fixtures__/v6.0.0",
        `${templateRel}.fixture`,
      ),
      "utf-8",
    );
  }
  const WF_FILES = ["bkit-cloud.yml", "bkit-renovate.yml", "bkit-trivy.yml"];
  function seedOldCheckNames(): void {
    seedOldShapeConsumer();
    for (const f of WF_FILES) {
      fs.writeFileSync(
        path.join(tmpDir, ".github", "workflows", f),
        shippedAtV6(`.github/workflows/${f}`),
        "utf-8",
      );
    }
  }

  it("a second check-name migration writes nothing", () => {
    seedOldCheckNames();
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    const trivy = fs.readFileSync(
      path.join(tmpDir, ".github", "workflows", "bkit-trivy.yml"),
      "utf-8",
    );
    expect(trivy).toMatch(/^name: bkit-trivy$/m);
    expect(trivy).toMatch(/^ {2}trivy:\n {4}name: bkit-trivy\n/m);
    const renovate = fs.readFileSync(
      path.join(tmpDir, ".github", "workflows", "bkit-renovate.yml"),
      "utf-8",
    );
    expect(renovate).toMatch(/^name: bkit-renovate$/m);
    const hashes = Object.keys(
      readBkitVersion(path.join(tmpDir, ".bkit", "version"))!.canonicalHashes,
    );
    expect(hashes.filter((h) => WF_FILES.some((f) => h.endsWith(f)))).toEqual([]);

    const afterFirst = snapshotTree();
    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(snapshotTree()).toEqual(afterFirst);
    expect(combinedOutput(second)).not.toContain("Trivy / trivy");
  });

  it("a dry-run check-name migration writes and moves nothing", () => {
    seedOldCheckNames();
    const before = snapshotTree();
    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(snapshotTree()).toEqual(before);
    const trivy = fs.readFileSync(
      path.join(tmpDir, ".github", "workflows", "bkit-trivy.yml"),
      "utf-8",
    );
    expect(trivy).toMatch(/^name: Trivy$/m);
    expect(combinedOutput(dry)).toContain("bkit-trivy.yml");
  });

  it("a second Vale migration and a dry run write nothing", () => {
    seedOldShapeConsumer();
    const house = path.join(tmpDir, ".vale", "styles", "House");
    fs.mkdirSync(house, { recursive: true });
    for (const r of ["Filler", "Hedging", "LLMSlop", "Verbose"]) {
      fs.writeFileSync(
        path.join(house, `${r}.yml`),
        shippedAtV6(`.vale/styles/House/${r}.yml`),
        "utf-8",
      );
    }
    fs.writeFileSync(path.join(tmpDir, ".vale.ini"), shippedAtV6(".vale.ini"), "utf-8");

    const before = snapshotTree();
    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(snapshotTree()).toEqual(before);

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(fs.existsSync(path.join(tmpDir, ".vale", "styles", "Bkit", "Filler.yml"))).toBe(true);
    expect(fs.existsSync(path.join(house, "Filler.yml"))).toBe(false);
    expect(fs.readFileSync(path.join(tmpDir, ".vale.ini"), "utf-8")).toContain("Bkit.Filler = NO");

    const afterFirst = snapshotTree();
    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(snapshotTree()).toEqual(afterFirst);
  });
});

// ---------------------------------------------------------------------------
// Upgrade re-renders ALL installed provider blocks into opencode.json
//
// When multiple providers are installed (e.g. openrouter + ollama), `bkit upgrade`
// re-renders and reconverges EVERY provider's block into opencode.json — not just the
// active one.
// ---------------------------------------------------------------------------

describe("#281 Task 3 — upgrade re-renders all installed provider blocks", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary)", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );

    // Install first provider (ollama) — becomes initial active
    expect(runCli(["install", "--opencode=ollama", "--tracker=github"]).status).toBe(0);

    // Install second provider (openrouter) — becomes the active provider (last installed)
    expect(runCli(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);

    const opencodePath = path.join(tmpDir, ".opencode", "opencode.json");
    expect(fs.existsSync(opencodePath)).toBe(true);

    // Both provider blocks must be present after install
    const afterInstall = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
      provider?: Record<string, unknown>;
    };
    expect(afterInstall.provider!["openrouter"]).toBeDefined();
    expect(afterInstall.provider!["ollama"]).toBeDefined();

    // Simulate template drift for the NON-active (ollama) block:
    // remove its `npm` field so we can verify upgrade reconverges it.
    const drifted = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
      provider?: Record<string, Record<string, unknown>>;
    };
    delete drifted.provider!["ollama"]!["npm"];
    // The active block carries a driver that is not the template's.
    drifted.provider!["openrouter"]!["npm"] = "@ai-sdk/openai-compatible";
    fs.writeFileSync(opencodePath, JSON.stringify(drifted, null, 2) + "\n", "utf-8");

    // Confirm the npm field is gone before upgrade
    const withDrift = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
      provider?: Record<string, Record<string, unknown>>;
    };
    expect(withDrift.provider!["ollama"]!["npm"]).toBeUndefined();

    // Run upgrade — Task 3 should reconverge the ollama block
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status).toBe(0);

    // After upgrade: the ollama block must have its `npm` field restored (re-rendered)
    const afterUpgrade = JSON.parse(fs.readFileSync(opencodePath, "utf-8")) as {
      provider?: Record<string, Record<string, unknown>>;
    };
    expect(afterUpgrade.provider).toBeDefined();
    expect(afterUpgrade.provider!["openrouter"]).toBeDefined();
    expect(afterUpgrade.provider!["ollama"]).toBeDefined();

    // The reconverged ollama block must carry the template-rendered `npm` field
    expect(afterUpgrade.provider!["ollama"]!["npm"]).toBe("@ai-sdk/openai-compatible");

    // The openrouter (active) block gets the template's driver (handled by the candidates walk)
    expect(afterUpgrade.provider!["openrouter"]!["npm"]).toBe("@openrouter/ai-sdk-provider");
  });
});

// ---------------------------------------------------------------------------
// `bkit check` exits 0 (no drift) with multiple providers installed; dry-run parity holds.
// ---------------------------------------------------------------------------

describe("#281 AC — bkit check exits 0 with multiple providers installed", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("bkit check exits 0 after installing two providers (openrouter + ollama)", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );

    // Install both providers
    expect(runCli(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);
    expect(runCli(["install", "--opencode=opencode-go", "--tracker=github"]).status).toBe(0);

    // `bkit check --opencode` must exit 0 (no drift) — both provider blocks are already present
    const check = runCli(["check"]);
    expect(check.status, `bkit check failed:\n${check.stdout}\n${check.stderr}`).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// gateguard.cjs/gateguard.js markered-text upgrade round-trip: detectMarkerStyle
// (install/write.ts) recognises the slash-comment marker style. A real install, then a
// real upgrade.
// ---------------------------------------------------------------------------

describe("#422 — gateguard markered-text upgrade round-trip (site-9 regression)", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );

    const install = runCli(["install", "--claude", "--opencode=opencode-go", "--tracker=github"]);
    expect(install.status, `install failed:\n${install.stdout}\n${install.stderr}`).toBe(0);

    const cjsPath = path.join(tmpDir, ".claude", "hooks", "bkit-gateguard.cjs");
    const jsPath = path.join(tmpDir, ".opencode", "plugin", "bkit-gateguard.js");
    const cjsOriginal = fs.readFileSync(cjsPath, "utf-8");
    const jsOriginal = fs.readFileSync(jsPath, "utf-8");
    expect(cjsOriginal).toContain("// bkit:start");
    expect(jsOriginal).toContain("// bkit:start");

    // Tamper OUTSIDE the block (consumer's own driver code — must survive) AND STALE
    // the INSIDE-block content (must be refreshed back to the shipped template on
    // upgrade). Block-merge is unconditional; the refreshed inside-block content shows
    // `detectMarkerStyle` read the `// bkit:start` template.
    const cjsTampered = cjsOriginal
      .replace(
        /function isGateConfig/,
        "function staleMarkerRegressionProbe() {}\nfunction isGateConfig",
      )
      .concat("\n// consumer's own extra driver logic\n");
    fs.writeFileSync(cjsPath, cjsTampered, "utf-8");
    const jsTampered = jsOriginal
      .replace(
        /function isGateConfig/,
        "function staleMarkerRegressionProbe() {}\nfunction isGateConfig",
      )
      .concat("\n// consumer's own extra driver logic\n");
    fs.writeFileSync(jsPath, jsTampered, "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, `upgrade failed:\n${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);

    const cjsAfter = fs.readFileSync(cjsPath, "utf-8");
    const jsAfter = fs.readFileSync(jsPath, "utf-8");
    // Outside-block tamper survived.
    expect(cjsAfter).toContain("// consumer's own extra driver logic");
    expect(jsAfter).toContain("// consumer's own extra driver logic");
    // Inside-block stale probe was refreshed away — proves the block round-tripped
    // through a real write, not a silent site-9 no-op.
    expect(cjsAfter).not.toContain("staleMarkerRegressionProbe");
    expect(jsAfter).not.toContain("staleMarkerRegressionProbe");
    expect(cjsAfter).toContain("// bkit:start");
    expect(cjsAfter).toContain("// bkit:end");
    expect(jsAfter).toContain("// bkit:start");
    expect(jsAfter).toContain("// bkit:end");

    const check = runCli(["check"]);
    expect(check.status, `check failed:\n${check.stdout}\n${check.stderr}`).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// upgrade-preservation
// ---------------------------------------------------------------------------
// upgrade-preservation
//
// `bkit upgrade` routes markered-text / json files through the SAME tier-aware writers
// the install path uses: markered-text → block-merge (writeTier2), json → deep-merge
// (writeTier2JsonContained). Consumer content outside the managed region (e.g.
// secret-protection rules in `.gitignore`, `mcpServers` in `.claude/settings.json`)
// survives an upgrade, while the bkit block is updated to the new template.
describe("upgrade-preservation", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-upgrade-preserve-"));
    fs.mkdirSync(path.join(tmpDir, ".agents"), { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  function writeAbs(rel: string, content: string): string {
    const abs = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, "utf-8");
    return abs;
  }

  function writeTemplate(name: string, content: string): string {
    const abs = path.join(tmpDir, ".templates", name);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, "utf-8");
    return abs;
  }

  function seedVersion(canonicalHashes: Record<string, string> = {}): void {
    const v: BkitVersion = { pinnedVersion: "5.0.0", canonicalHashes, claudeAllowDerived: [] };
    writeBkitVersion(path.join(tmpDir, ".bkit", "version"), v);
  }

  function upgrade(candidates: UpgradeCandidate[]) {
    return runUpgrade(candidates, { nonInteractive: true, dryRun: false, cwd: tmpDir });
  }

  // ---------------------------------------------------------------------------
  // markered-text — consumer content OUTSIDE the block must never be clobbered
  // ---------------------------------------------------------------------------

  describe("upgrade preserves consumer content outside the bkit block (markered-text)", () => {
    it(".gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)", () => {
      // Consumer installed cleanly under 2.4.0 then never hand-edited the file, so its
      // on-disk content equals the recorded canonical hash.
      const consumer =
        "# Consumer secrets — MUST survive\n" +
        ".env*.local\n" +
        "service-account-*.json\n" +
        "*.csv\n" +
        "\n" +
        "# <!-- bkit:start -->\n" +
        "node_modules/\n" +
        "STALE-bkit-entry/\n" +
        "# <!-- bkit:end -->\n";
      writeAbs(".gitignore", consumer);
      seedVersion({ ".gitignore": sha256(consumer) });

      const templatePath = writeTemplate(
        "gitignore",
        "# <!-- bkit:start -->\nnode_modules/\n.bkit/advisories.md\n# <!-- bkit:end -->\n",
      );

      const result = upgrade([{ relPath: ".gitignore", templatePath, format: "markered-text" }]);

      const after = fs.readFileSync(path.join(tmpDir, ".gitignore"), "utf-8");
      // Consumer content outside the block is intact.
      expect(after).toContain("service-account-*.json");
      expect(after).toContain(".env*.local");
      expect(after).toContain("*.csv");
      // bkit block updated to the new template content.
      expect(after).toContain(".bkit/advisories.md");
      expect(after).not.toContain("STALE-bkit-entry/");
      // Classified as an applied update, never a conflict/skip.
      expect(result.updated).toContain(".gitignore");
      expect(result.conflicts).toHaveLength(0);
    });

    it(".gitattributes — consumer custom attributes outside the block survive", () => {
      const consumer =
        "# Consumer attrs — MUST survive\n*.png binary\n*.lockb -diff\n\n# <!-- bkit:start -->\ndocs/pending.md merge=union\n# <!-- bkit:end -->\n";
      writeAbs(".gitattributes", consumer);
      seedVersion({ ".gitattributes": sha256(consumer) });

      const templatePath = writeTemplate(
        ".gitattributes",
        "# <!-- bkit:start -->\ndocs/pending.md     merge=union\ndocs/knowledge.md   merge=union\n# <!-- bkit:end -->\n",
      );

      upgrade([{ relPath: ".gitattributes", templatePath, format: "markered-text" }]);

      const after = fs.readFileSync(path.join(tmpDir, ".gitattributes"), "utf-8");
      expect(after).toContain("*.png binary");
      expect(after).toContain("*.lockb -diff");
      expect(after).toContain("docs/knowledge.md"); // new block content applied
    });

    it("docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)", () => {
      // docs/*.md are markered but managed as a directory, so they have NO manifest
      // `format`; the consumer's project prose lives after `bkit:end`. `format` is OMITTED
      // here — block-merge kicks in from the template's markers alone.
      const consumer =
        "<!-- bkit:start -->\n# Testing\n\n> bkit canonical guidance (OLD).\n<!-- bkit:end -->\n\n" +
        "## Our project testing notes — MUST survive\n\n" +
        "- We use Vitest + Playwright against a seeded Supabase branch.\n" +
        "- Nightly smoke suite tagged @smoke.\n";
      writeAbs("docs/testing.md", consumer);
      seedVersion({ "docs/testing.md": sha256(consumer) });

      const templatePath = writeTemplate(
        "testing.md",
        "<!-- bkit:start -->\n# Testing\n\n> bkit canonical guidance (NEW — slimmed).\n<!-- bkit:end -->\n",
      );

      const result = upgrade([{ relPath: "docs/testing.md", templatePath }]); // no format

      const after = fs.readFileSync(path.join(tmpDir, "docs/testing.md"), "utf-8");
      // Consumer prose after the end marker is intact.
      expect(after).toContain("## Our project testing notes — MUST survive");
      expect(after).toContain("seeded Supabase branch");
      expect(after).toContain("@smoke");
      // bkit block updated to the new (slimmed) guidance.
      expect(after).toContain("NEW — slimmed");
      expect(after).not.toContain("OLD");
      // Treated as a block-merge, never a whole-file conflict/overwrite.
      expect(result.conflicts).toHaveLength(0);
      expect(result.updated).toContain("docs/testing.md");
    });

    it("dest has NO bkit markers — block is appended at EOF, all consumer content preserved", () => {
      const consumer = "# Pre-existing consumer file, no bkit block\nlogs/\n.env\n";
      writeAbs(".gitignore", consumer);
      seedVersion();

      const templatePath = writeTemplate(
        "gitignore",
        "# <!-- bkit:start -->\nnode_modules/\n# <!-- bkit:end -->\n",
      );

      upgrade([{ relPath: ".gitignore", templatePath, format: "markered-text" }]);

      const after = fs.readFileSync(path.join(tmpDir, ".gitignore"), "utf-8");
      expect(after.startsWith(consumer)).toBe(true); // every original byte kept
      expect(after).toContain("<!-- bkit:start -->");
      expect(after).toContain("node_modules/");
    });
  });

  // ---------------------------------------------------------------------------
  // json — consumer-owned keys must survive the deep-merge
  // ---------------------------------------------------------------------------

  describe("upgrade preserves consumer keys (json deep-merge)", () => {
    it(".claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)", () => {
      const consumer = JSON.stringify(
        {
          mcpServers: { linear: { command: "npx", args: ["-y", "linear-mcp"] } },
          permissions: { allow: ["Read"] },
        },
        null,
        2,
      );
      writeAbs(".claude/settings.json", consumer + "\n");
      seedVersion({ ".claude/settings.json": sha256(consumer + "\n") });

      const templatePath = writeTemplate(
        "settings.json",
        JSON.stringify({ permissions: { allow: ["Bash"] }, bkitManaged: true }, null, 2) + "\n",
      );

      upgrade([{ relPath: ".claude/settings.json", templatePath, format: "json" }]);

      const after = JSON.parse(
        fs.readFileSync(path.join(tmpDir, ".claude/settings.json"), "utf-8"),
      );
      // The consumer's Linear MCP server definition is NOT dropped.
      expect(after.mcpServers?.linear?.command).toBe("npx");
      // bkit-managed key merged in.
      expect(after.bkitManaged).toBe(true);
    });
  });

  // ---------------------------------------------------------------------------
  // canonical hash + idempotency — the merged on-disk content is recorded, so a
  // second upgrade is a clean skip (never re-clobbers, never re-flags as drift).
  // ---------------------------------------------------------------------------

  describe("upgrade is idempotent for block-merge formats", () => {
    it("records the merged on-disk hash and skips on the second run", () => {
      const consumer =
        "# Consumer — keep\n*.csv\n\n# <!-- bkit:start -->\nnode_modules/\n# <!-- bkit:end -->\n";
      writeAbs(".gitignore", consumer);
      seedVersion({ ".gitignore": sha256(consumer) });

      const templatePath = writeTemplate(
        "gitignore",
        "# <!-- bkit:start -->\nnode_modules/\n.bkit/advisories.md\n# <!-- bkit:end -->\n",
      );
      const candidate: UpgradeCandidate = {
        relPath: ".gitignore",
        templatePath,
        format: "markered-text",
      };

      const first = upgrade([candidate]);
      expect(first.updated).toContain(".gitignore");
      updateCanonicalHashesAfterUpgrade(first, { dryRun: false, cwd: tmpDir });

      const merged = fs.readFileSync(path.join(tmpDir, ".gitignore"), "utf-8");
      const recorded = readBkitVersion(path.join(tmpDir, ".bkit", "version"));
      // Hash recorded is of the MERGED disk content, not the template.
      expect(recorded!.canonicalHashes[".gitignore"]).toBe(sha256(merged));

      // Second run: block already current → no write, classified skipped, file untouched.
      const second = upgrade([candidate]);
      expect(second.updated).not.toContain(".gitignore");
      expect(second.skipped).toContain(".gitignore");
      expect(fs.readFileSync(path.join(tmpDir, ".gitignore"), "utf-8")).toBe(merged);
    });
  });

  // ---------------------------------------------------------------------------
  // whole-file (byte-equal) owned files — bkit owns them end-to-end
  // ---------------------------------------------------------------------------

  describe("upgrade of an owned whole-file candidate", () => {
    const REL = ".bkit/owned/bkit-owned.sh";

    it("auto-updates when there is no consumer drift", () => {
      const old = "script v1\n";
      writeAbs(REL, old);
      seedVersion({ [REL]: sha256(old) }); // current == canonical
      const templatePath = writeTemplate("bkit-owned.sh", "script v2\n");

      const result = upgrade([{ relPath: REL, templatePath, format: "byte-equal-text" }]);

      expect(result.updated).toContain(REL);
      expect(fs.readFileSync(path.join(tmpDir, REL), "utf-8")).toBe("script v2\n");
    });

    it("honors contentOverride — writes rendered content, never the raw template", () => {
      const old = "rendered v1\n";
      writeAbs(REL, old);
      seedVersion({ [REL]: sha256(old) });
      const templatePath = writeTemplate("bkit-owned.sh", "@@SENTINEL@@\nraw v2\n");

      const result = upgrade([
        {
          relPath: REL,
          templatePath,
          format: "byte-equal-text",
          contentOverride: "rendered v2\n",
        },
      ]);

      expect(result.updated).toContain(REL);
      const written = fs.readFileSync(path.join(tmpDir, REL), "utf-8");
      expect(written).toBe("rendered v2\n");
      expect(written).not.toContain("@@SENTINEL@@"); // raw template never written
    });
  });

  // ---------------------------------------------------------------------------
  // token substitution on upgrade — upgrade substitutes {{TOKENS}} like install
  // (writeTier1), never writing the literal placeholder.
  // ---------------------------------------------------------------------------

  describe("upgrade substitutes template tokens (#129 §2)", () => {
    it("seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal", () => {
      seedVersion();
      const templatePath = writeTemplate(
        "bkit-owned.sh",
        "#!/usr/bin/env sh\n# guard: dev|{{DEFAULT_BRANCH}}\npnpm lint-staged\n",
      );

      const result = runUpgrade(
        [
          {
            relPath: ".bkit/owned/bkit-owned.sh",
            templatePath,
            format: "byte-equal-text",
          },
        ],
        {
          nonInteractive: true,
          dryRun: false,
          cwd: tmpDir,
          tokens: {
            DEFAULT_BRANCH: "main",
            PROJECT_NAME: "x",
            REPO_SLUG: "acme/x",
          },
        },
      );

      const after = fs.readFileSync(path.join(tmpDir, ".bkit/owned/bkit-owned.sh"), "utf-8");
      expect(after).toContain("dev|main");
      expect(after).not.toContain("{{DEFAULT_BRANCH}}");
      expect(result.updated).toContain(".bkit/owned/bkit-owned.sh"); // written (new)
    });
  });
});

// ---------------------------------------------------------------------------
// upgrade-render
// ---------------------------------------------------------------------------
// upgrade-render
//
// `bkit upgrade` re-renders the bkit-managed OUTPUT files that the template walk
// (runUpgrade over .bkit/templates/) does NOT cover: host agents/commands (source-rendered
// from .bkit/prompts + .bkit/workflows) and the `.bkit/*.md` canonical docs (runBkitDocs).
//
// Strategy (in-test dogfood): spawn the real install + upgrade binaries against a tmpdir
// consumer. getPkgRoot resolves to THIS repo, so install renders the real sources into the
// tmpdir. We then tamper rendered outputs + the prompts.md managed block + add a consumer
// override row, run `upgrade`, and assert: agents/docs restored, managed block refreshed,
// consumer override preserved (markered block-merge survives upgrade).
describe("upgrade-render", () => {
  let tmpDir: string;
  let originalCwd: string;

  const getInstallPath = () =>
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runBkit(args: string[]): { stdout: string; stderr: string; status: number | null } {
    const result = spawnSync(requireTsx(), [getInstallPath(), ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
    return {
      stdout: result.stdout ?? "",
      stderr: result.stderr ?? "",
      status: result.status,
    };
  }

  beforeEach(() => {
    originalCwd = process.cwd();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-upgrade-render-"));
    // Consumer prerequisites: package.json (with a recorded tracker) + a .git marker so the
    // --core preflight blocker is satisfied.
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify(
        {
          name: "upgrade-render-consumer",
          version: "0.0.0",
          devDependencies: {},
          bkit: { tracker: { default: "github" } },
        },
        null,
        2,
      ),
      "utf-8",
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  describe("#251 — bkit upgrade re-renders agents/commands + .bkit docs", () => {
    it(
      "restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides",
      () => {
        // --- Install: core + claude + opencode host (gives .claude/agents, .opencode/agents,
        //     .claude/commands, .opencode/commands, and the .bkit/*.md docs). ---
        const install = runBkit(["install", "--claude", "--opencode=openrouter"]);
        const installCombined = `${install.stdout}\n${install.stderr}`;
        // Sanity: install reached dispatch and produced the rendered outputs.
        expect(installCombined).toMatch(/\[bkit-install\]/);

        const claudeAgentsDir = path.join(tmpDir, ".claude", "agents");
        const opencodeAgentsDir = path.join(tmpDir, ".opencode", "agents");
        const promptsPath = path.join(tmpDir, ".bkit", "prompts.md");
        expect(
          fs.existsSync(claudeAgentsDir),
          `install must render ${claudeAgentsDir}\n${installCombined}`,
        ).toBe(true);
        expect(fs.existsSync(opencodeAgentsDir)).toBe(true);
        expect(fs.existsSync(promptsPath)).toBe(true);

        const claudeAgentFile = firstBkitMarkdown(claudeAgentsDir);
        const opencodeAgentFile = firstBkitMarkdown(opencodeAgentsDir);
        expect(claudeAgentFile, "expected a bkit-* agent in .claude/agents").toBeTruthy();
        expect(opencodeAgentFile, "expected a bkit-* agent in .opencode/agents").toBeTruthy();

        const claudeAgentPath = path.join(claudeAgentsDir, claudeAgentFile!);
        const opencodeAgentPath = path.join(opencodeAgentsDir, opencodeAgentFile!);
        const claudeOriginal = fs.readFileSync(claudeAgentPath, "utf-8");
        const opencodeOriginal = fs.readFileSync(opencodeAgentPath, "utf-8");

        const promptsOriginal = fs.readFileSync(promptsPath, "utf-8");
        expect(promptsOriginal).toContain("bkit:start");
        expect(promptsOriginal).toContain("bkit:end");

        // --- Tamper: rendered agents, the prompts.md managed block, and add a consumer override row. ---
        const AGENT_SENTINEL = "STALE-TAMPERED-AGENT-DO-NOT-KEEP";
        const MANAGED_SENTINEL = "STALE-TAMPERED-MANAGED-BLOCK";
        const OVERRIDE_ROW = "CONSUMER-OVERRIDE-ROW-MUST-SURVIVE";

        fs.writeFileSync(claudeAgentPath, `${AGENT_SENTINEL}\n${claudeOriginal}`, "utf-8");
        fs.writeFileSync(opencodeAgentPath, `${AGENT_SENTINEL}\n${opencodeOriginal}`, "utf-8");

        // Inject a sentinel INSIDE the managed block (right after the start marker) and append a
        // consumer override row AFTER the file's content (below bkit:end).
        const tamperedPrompts =
          promptsOriginal
            .replace(/(<!--\s*bkit:start\s*-->)/, `$1\n${MANAGED_SENTINEL}`)
            .trimEnd() + `\n\n${OVERRIDE_ROW}\n`;
        expect(tamperedPrompts).toContain(MANAGED_SENTINEL); // replace actually landed
        fs.writeFileSync(promptsPath, tamperedPrompts, "utf-8");

        // --- Upgrade: must re-render everything install does. ---
        const upgrade = runBkit(["upgrade", "--auto-apply"]);
        const upgradeCombined = `${upgrade.stdout}\n${upgrade.stderr}`;
        expect(upgradeCombined).toMatch(/\[bkit-upgrade\]/);
        // Summary surfaces the re-render pass.
        expect(upgradeCombined).toMatch(/re-rendered:/);

        // Agents fully restored to their rendered form (tamper gone, byte-identical).
        const claudeAfter = fs.readFileSync(claudeAgentPath, "utf-8");
        const opencodeAfter = fs.readFileSync(opencodeAgentPath, "utf-8");
        expect(claudeAfter).not.toContain(AGENT_SENTINEL);
        expect(claudeAfter).toBe(claudeOriginal);
        expect(opencodeAfter).not.toContain(AGENT_SENTINEL);
        expect(opencodeAfter).toBe(opencodeOriginal);

        // prompts.md: managed block refreshed (sentinel gone) AND consumer override preserved.
        const promptsAfter = fs.readFileSync(promptsPath, "utf-8");
        expect(promptsAfter).not.toContain(MANAGED_SENTINEL);
        expect(promptsAfter).toContain(OVERRIDE_ROW);
      },
      localLimit(180_000),
    );

    it(
      "dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0",
      () => {
        const install = runBkit(["install", "--claude"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);
        const promptsPath = path.join(tmpDir, ".bkit", "prompts.md");
        const dead = `bkit-retired-${"agent"}`;
        const prompts = fs.readFileSync(promptsPath, "utf-8");
        // Line-anchored, as the engine reads it: the managed block quotes the marker inside a
        // table cell, and indexOf would land there and insert into a preset table instead.
        const end = prompts.search(/^<!-- bkit:end -->$/m);
        const sep = prompts.indexOf("| --- | --- | --- |\n", end);
        expect(sep, "installed prompts.md carries an empty Model Overrides table").toBeGreaterThan(
          end,
        );
        const at = sep + "| --- | --- | --- |\n".length;
        fs.writeFileSync(
          promptsPath,
          `${prompts.slice(0, at)}| ${dead} | cursor | some-model |\n${prompts.slice(at)}`,
          "utf-8",
        );
        const upgrade = runBkit(["upgrade", "--auto-apply"]);
        const combined = `${upgrade.stdout}\n${upgrade.stderr}`;
        expect(upgrade.status, combined).toBe(0);
        expect(combined).toContain(dead);
      },
      localLimit(180_000),
    );

    it(
      "rejected override reported: upgrade names an override row whose model ID is not accepted, exit 0",
      () => {
        const install = runBkit(["install", "--claude"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);
        const promptsPath = path.join(tmpDir, ".bkit", "prompts.md");
        const prompts = fs.readFileSync(promptsPath, "utf-8");
        const end = prompts.search(/^<!-- bkit:end -->$/m);
        const sep = prompts.indexOf("| --- | --- | --- |\n", end);
        expect(sep).toBeGreaterThan(end);
        const at = sep + "| --- | --- | --- |\n".length;
        fs.writeFileSync(
          promptsPath,
          `${prompts.slice(0, at)}| bkit-build-plan-verify | cursor | ~bad-model |\n| bkit-gone | cursor | some-model |\n${prompts.slice(at)}`,
          "utf-8",
        );
        const upgrade = runBkit(["upgrade", "--auto-apply"]);
        const combined = `${upgrade.stdout}\n${upgrade.stderr}`;
        expect(upgrade.status, combined).toBe(0);
        expect(combined).toContain("names agents bkit no longer ships: bkit-gone");
        expect(combined).toContain("model ID is not accepted: bkit-build-plan-verify (cursor)");
      },
      localLimit(180_000),
    );

    it.each(["github", "linear", "jira"])(
      "upgrade renders opencode.json with provider/tracker sentinels resolved for %s (no raw @@…@@ leak, #245)",
      (tracker) => {
        // Record the tracker the render reads.
        const pkgPath = path.join(tmpDir, "package.json");
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
          bkit: { tracker: { default: string } };
        };
        pkg.bkit.tracker.default = tracker;
        fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), "utf-8");

        // Install the opencode host (openrouter) — opencode.json is templated with @@OPENCODE_*@@
        // sentinels that renderOpencodeJson resolves on install.
        const install = runBkit(["install", "--opencode=openrouter"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);

        const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
        expect(fs.existsSync(opencodeJsonPath)).toBe(true);
        // Install resolves every sentinel.
        expect(fs.readFileSync(opencodeJsonPath, "utf-8")).not.toContain("@@");

        // Add a consumer-owned key so we also confirm the Tier-2 deep-merge still preserves it.
        const tampered = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as Record<
          string,
          unknown
        >;
        tampered.theme = "consumer-custom-theme";
        fs.writeFileSync(opencodeJsonPath, JSON.stringify(tampered, null, 2) + "\n", "utf-8");

        // Upgrade renders opencode.json the SAME way install does (contentOverride): no literal
        // @@OPENCODE_*@@ sentinel keys.
        const upgrade = runBkit(["upgrade", "--auto-apply"]);
        expect(`${upgrade.stdout}\n${upgrade.stderr}`).toMatch(/\[bkit-upgrade\]/);

        const after = fs.readFileSync(opencodeJsonPath, "utf-8");
        expect(after, "upgrade must not leak raw @@…@@ sentinels into opencode.json").not.toContain(
          "@@",
        );
        const parsed = JSON.parse(after) as {
          provider?: Record<string, unknown>;
          mcp: Record<string, unknown>;
          theme?: string;
        };
        // Provider block intact (openrouter), consumer key preserved by the deep-merge.
        expect(parsed.provider?.openrouter).toBeDefined();
        expect(parsed.theme).toBe("consumer-custom-theme");
        // The tracker sentinel resolved to the recorded tracker's own server.
        expect(Object.keys(parsed.mcp)).toEqual([tracker]);
      },
      180_000,
    );

    it(
      "opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback)",
      () => {
        type OpencodeDoc = {
          provider?: Record<string, { npm?: string; options?: Record<string, unknown> }>;
        };

        // Install the opencode host as the OpenCode Go built-in (apiKey only).
        const install = runBkit(["install", "--opencode=opencode-go"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);

        // (1) opencode.json has a built-in `opencode-go` block — options.apiKey only (no npm/baseURL).
        const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
        expect(fs.existsSync(opencodeJsonPath)).toBe(true);
        const installed = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as OpencodeDoc;
        expect(
          installed.provider?.["opencode-go"],
          "opencode-go gateway seeds an `opencode-go` provider block",
        ).toBeDefined();
        expect(installed.provider?.["opencode-go"]?.npm).toBeUndefined();
        expect(installed.provider?.["opencode-go"]?.options?.baseURL).toBeUndefined();
        expect(installed.provider?.["opencode-go"]?.options?.apiKey).toBe(
          "{env:BKIT_OPENCODE_API_KEY}",
        );

        // (2) The provider is recorded in the manifest — the authoritative upgrade-time detection signal.
        const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
          bkit?: { providers?: { opencode?: { default?: string } } };
        };
        expect(pkg.bkit?.providers?.opencode?.default).toBe("opencode-go");

        // (3) Agents seeded with the opencode-go prefix (opencode-go/…).
        const agentsDir = path.join(tmpDir, ".opencode", "agents");
        const anAgent = fs.readdirSync(agentsDir).find((f) => f.endsWith(".md"));
        expect(anAgent).toBeTruthy();
        const agentBody = fs.readFileSync(path.join(agentsDir, anAgent!), "utf-8");
        expect(agentBody).toMatch(/model:\s*opencode-go\//);

        // (4) Upgrade must re-render opencode.json from the manifest provider — keeping the
        //     `opencode-go` block, NOT falling back to ollama.
        const upgrade = runBkit(["upgrade", "--auto-apply"]);
        expect(`${upgrade.stdout}\n${upgrade.stderr}`).toMatch(/\[bkit-upgrade\]/);
        const after = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as OpencodeDoc;
        expect(after.provider?.["opencode-go"]?.options?.apiKey).toBe(
          "{env:BKIT_OPENCODE_API_KEY}",
        );
        expect(after.provider?.["opencode-go"]?.npm).toBeUndefined();
        expect(
          after.provider?.["ollama"],
          "upgrade must NOT re-render opencode-go as ollama",
        ).toBeUndefined();
      },
      localLimit(180_000),
    );
  });

  describe("#459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file", () => {
    it(
      "a no-op upgrade does not re-record a hand-edited canonical file as bkit's content",
      () => {
        const install = runBkit(["install", "--claude"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);

        // Whole-file managed (Tier 1, no markers) → drift-detected via diffFile.
        const rel = ".bkit/.env.example";
        const abs = path.join(tmpDir, rel);
        const versionPath = path.join(tmpDir, ".bkit", "version");
        const recordedHash = (): string | undefined =>
          (
            JSON.parse(fs.readFileSync(versionPath, "utf-8")) as {
              canonicalHashes: Record<string, string>;
            }
          ).canonicalHashes[rel];

        const before = recordedHash();
        expect(before, `install must record a hash for ${rel}`).toBeTruthy();

        fs.appendFileSync(abs, "// consumer edit\n", "utf-8");

        // The CLI rebuilds the result it hands to the hash refresh — this exercises that seam.
        const upgrade = runBkit(["upgrade"]);
        expect(`${upgrade.stdout}\n${upgrade.stderr}`).toMatch(/\[bkit-upgrade\] Done\./);

        expect(fs.readFileSync(abs, "utf-8")).toContain("// consumer edit");
        expect(recordedHash(), "upgrade must not re-record the consumer's content").toBe(before);
      },
      localLimit(180_000),
    );

    it(
      "re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it",
      () => {
        // Codex: a host whose guardrails hook reads the allowlist without the cursor module.
        expect(runBkit(["install", "--codex"]).status).toBe(0);

        const rel = path.join(".bkit", "allowlist.json");
        const abs = path.join(tmpDir, rel);
        const versionPath = path.join(tmpDir, ".bkit", "version");
        const recordedHash = (): string | undefined =>
          (
            JSON.parse(fs.readFileSync(versionPath, "utf-8")) as {
              canonicalHashes: Record<string, string>;
            }
          ).canonicalHashes[rel];
        expect(recordedHash()).toBe(sha256(fs.readFileSync(abs, "utf-8")));

        fs.appendFileSync(
          path.join(tmpDir, ".agents", "context.md"),
          "\n<!-- allowed-domains:start -->\nexample.com\n<!-- allowed-domains:end -->\n",
        );
        expect(runBkit(["upgrade"]).status).toBe(0);
        expect(fs.readFileSync(abs, "utf-8")).toContain("example.com");
        expect(recordedHash()).toBe(sha256(fs.readFileSync(abs, "utf-8")));

        expect(runBkit(["uninstall"]).status).toBe(0);
        expect(fs.existsSync(abs)).toBe(false);
      },
      localLimit(180_000),
    );

    it(
      "upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json",
      () => {
        expect(runBkit(["install", "--cursor"]).status).toBe(0);
        // What an install up to 5.2.4 left: the cursor copy, recorded in .bkit/version.
        const retired = path.join(".cursor", "allowlist.json");
        const versionPath = path.join(tmpDir, ".bkit", "version");
        fs.copyFileSync(path.join(tmpDir, ".bkit", "allowlist.json"), path.join(tmpDir, retired));
        const version = JSON.parse(fs.readFileSync(versionPath, "utf-8")) as {
          canonicalHashes: Record<string, string>;
        };
        version.canonicalHashes[retired] = sha256(
          fs.readFileSync(path.join(tmpDir, retired), "utf-8"),
        );
        fs.writeFileSync(versionPath, JSON.stringify(version, null, 2) + "\n", "utf-8");

        expect(runBkit(["upgrade"]).status).toBe(0);
        expect(fs.existsSync(path.join(tmpDir, retired))).toBe(false);
        expect(fs.existsSync(path.join(tmpDir, ".bkit", "allowlist.json"))).toBe(true);
        const after = JSON.parse(fs.readFileSync(versionPath, "utf-8")) as {
          canonicalHashes: Record<string, string>;
        };
        expect(after.canonicalHashes[retired]).toBeUndefined();
        expect(runBkit(["check"]).status).toBe(0);
      },
      localLimit(180_000),
    );
  });

  describe("advisories — check and upgrade report what install reports", () => {
    it(
      "surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md",
      () => {
        const advisoriesPath = path.join(tmpDir, ".bkit", "advisories.md");

        const install = runBkit(["install", "--claude"]);
        expect(`${install.stdout}\n${install.stderr}`).toMatch(/\[bkit-install\]/);
        expect(fs.readFileSync(advisoriesPath, "utf-8")).toContain("test-file-script-missing");

        const check = runBkit(["check"]);
        expect(`${check.stdout}\n${check.stderr}`).toContain("test-file-script-missing");
        expect(fs.readFileSync(advisoriesPath, "utf-8")).toContain("test-file-script-missing");

        fs.writeFileSync(advisoriesPath, "STALE-ADVISORIES\n", "utf-8");
        const upgrade = runBkit(["upgrade"]);
        const upgradeCombined = `${upgrade.stdout}\n${upgrade.stderr}`;
        expect(upgrade.status, upgradeCombined).toBe(0);
        expect(upgradeCombined).toContain("test-file-script-missing");
        const after = fs.readFileSync(advisoriesPath, "utf-8");
        expect(after).not.toContain("STALE-ADVISORIES");
        expect(after).toContain("_Mode: upgrade_");
        expect(after).toContain("test-file-script-missing");
      },
      localLimit(180_000),
    );

    it(
      "a dry-run upgrade leaves .bkit/advisories.md alone",
      () => {
        const advisoriesPath = path.join(tmpDir, ".bkit", "advisories.md");
        runBkit(["install", "--claude"]);
        fs.writeFileSync(advisoriesPath, "STALE-ADVISORIES\n", "utf-8");
        const upgrade = runBkit(["upgrade", "--dry-run"]);
        expect(upgrade.status, `${upgrade.stdout}\n${upgrade.stderr}`).toBe(0);
        expect(fs.readFileSync(advisoriesPath, "utf-8")).toBe("STALE-ADVISORIES\n");
      },
      localLimit(180_000),
    );
  });
});

// ---------------------------------------------------------------------------
// Scenario: `bkit upgrade --to=<v>` atomic self-bump (#1) — dry-run preview
// A dry-run bump reports the plan and exits 0 WITHOUT shelling out to pnpm or
// re-rendering (runSelfBump returns before any IO), so this stays offline.
// ---------------------------------------------------------------------------

describe("Scenario: bkit upgrade --to self-bump dry-run (#1)", () => {
  it("previews the bump (pnpm add + re-render) and exits 0 without mutating", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "x", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    writeVersionFile();

    const dir = path.dirname(new URL(import.meta.url).pathname);
    const bkitInstallPath = path.resolve(dir, "../../cli.ts");

    // Target a version far above the installed one so it's always a "bump", never a noop.
    const result = spawnSync(
      requireTsx(),
      [bkitInstallPath, "upgrade", "--to=99.0.0", "--dry-run"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );
    const combined = combinedOutput(result);
    expect(combined, combined).toContain("[dry-run] would bump @cbartens/bkit");
    expect(combined).toContain("99.0.0");
    expect(combined).toContain("pnpm add -D @cbartens/bkit@99.0.0");
    expect(result.status, `expected exit 0, got ${result.status}:\n${combined}`).toBe(0);
    // Dry-run must not have touched the consumer's package.json.
    const pkg = fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8");
    expect(pkg).not.toContain("99.0.0");
  });

  // The same version string from a `file:` tarball is not the published package: --to still
  // runs `pnpm add` so the registry build replaces it.
  it("bumps when --to names the installed version but package.json pins a file: tarball", () => {
    const dir = path.dirname(new URL(import.meta.url).pathname);
    const installed = (
      JSON.parse(fs.readFileSync(path.resolve(dir, "../../../../../package.json"), "utf-8")) as {
        version: string;
      }
    ).version;
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "x",
        devDependencies: { "@cbartens/bkit": `file:../cbartens-bkit-${installed}.tgz` },
      }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    writeVersionFile();

    const result = spawnSync(
      requireTsx(),
      [path.resolve(dir, "../../cli.ts"), "upgrade", `--to=${installed}`, "--dry-run"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );
    const combined = combinedOutput(result);
    expect(combined, combined).toContain(
      `[dry-run] would bump @cbartens/bkit ${installed} (file:../cbartens-bkit-${installed}.tgz) -> ${installed}`,
    );
    expect(combined).toContain(`pnpm add -D @cbartens/bkit@${installed}`);
    expect(combined).not.toContain("already at");
    expect(result.status, `expected exit 0, got ${result.status}:\n${combined}`).toBe(0);
  });

  // In a pnpm workspace root, `pnpm add` refuses without -w (ERR_PNPM_ADDING_TO_ROOT),
  // so the self-bump passes -w. A pnpm-workspace.yaml at cwd is the workspace signal.
  it("passes -w when the consumer is a pnpm workspace root", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "x", devDependencies: {} }),
    );
    fs.writeFileSync(path.join(tmpDir, "pnpm-workspace.yaml"), "packages:\n  - 'apps/*'\n");
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    writeVersionFile();

    const dir = path.dirname(new URL(import.meta.url).pathname);
    const bkitInstallPath = path.resolve(dir, "../../cli.ts");

    const result = spawnSync(
      requireTsx(),
      [bkitInstallPath, "upgrade", "--to=99.0.0", "--dry-run"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );
    const combined = combinedOutput(result);
    expect(combined, combined).toContain("pnpm add -D -w @cbartens/bkit@99.0.0");
    expect(result.status, `expected exit 0, got ${result.status}:\n${combined}`).toBe(0);
  });

  // The self-bump starts PACKAGE_RUNNER twice: `add -D ...` to install the target, then
  // `exec bkit upgrade` to re-render with the new binary. A stub on PATH records both.
  it("starts the package runner for the install and the re-exec", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "x", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    writeVersionFile();
    const stubDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-upgrade-runner-"));
    const stubLog = path.join(stubDir, "calls.log");
    const stub = path.join(stubDir, PACKAGE_RUNNER);
    fs.writeFileSync(stub, `#!/bin/sh\necho "$*" >> "${stubLog}"\nexit 0\n`);
    fs.chmodSync(stub, 0o755);

    const dir = path.dirname(new URL(import.meta.url).pathname);
    const bkitInstallPath = path.resolve(dir, "../../cli.ts");

    try {
      const result = spawnSync(requireTsx(), [bkitInstallPath, "upgrade", "--to=99.0.0"], {
        cwd: tmpDir,
        encoding: "utf-8",
        env: {
          ...process.env,
          NODE_NO_WARNINGS: "1",
          PATH: [stubDir, process.env.PATH].join(path.delimiter),
        },
        timeout: 60_000,
      });
      const combined = combinedOutput(result);
      expect(result.status, `expected exit 0, got ${result.status}:\n${combined}`).toBe(0);
      expect(fs.readFileSync(stubLog, "utf-8").trim().split("\n")).toEqual([
        "add -D @cbartens/bkit@99.0.0",
        "exec bkit upgrade",
      ]);
    } finally {
      fs.rmSync(stubDir, { recursive: true, force: true });
    }
  });

  it("rejects --to=<version> with --latest (mutually exclusive) at exit 1", () => {
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "x" }));
    const dir = path.dirname(new URL(import.meta.url).pathname);
    const bkitInstallPath = path.resolve(dir, "../../cli.ts");
    const result = spawnSync(
      requireTsx(),
      [bkitInstallPath, "upgrade", "--to=4.2.0", "--latest", "--dry-run"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );
    const combined = combinedOutput(result);
    expect(combined, combined).toContain("mutually exclusive");
    expect(result.status).toBe(1);
  });
});

describe("bkit upgrade where it cannot run", () => {
  const cli = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  const INSTALL_FILES = ["package.json", ".git/HEAD", ".bkit/version"] as const;

  /** Run `bkit upgrade` in a folder that holds only `present`; a stub records package bumps. */
  function runIn(present: readonly string[], args: string[]) {
    for (const rel of present) {
      if (rel === ".bkit/version") writeVersionFile();
      else {
        fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
        fs.writeFileSync(path.join(tmpDir, rel), rel === "package.json" ? '{"name":"x"}\n' : "");
      }
    }
    const stubDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-upgrade-stub-"));
    const stubLog = path.join(stubDir, "calls.log");
    fs.writeFileSync(
      path.join(stubDir, PACKAGE_RUNNER),
      `#!/bin/sh\necho "$*" >> "${stubLog}"\nexit 0\n`,
      { mode: 0o755 },
    );
    const before = listFilesRecursive(tmpDir);
    try {
      const r = spawnSync(requireTsx(), [cli, "upgrade", ...args], {
        cwd: tmpDir,
        encoding: "utf-8",
        env: {
          ...process.env,
          NODE_NO_WARNINGS: "1",
          PATH: [stubDir, process.env.PATH].join(path.delimiter),
        },
        timeout: 90_000,
      });
      expect(listFilesRecursive(tmpDir)).toEqual(before);
      expect(fs.existsSync(stubLog)).toBe(false);
      return r;
    } finally {
      fs.rmSync(stubDir, { recursive: true, force: true });
    }
  }

  it.each([
    ["package.json", /package\.json not found/, /npm init -y/],
    [".git/HEAD", /not a git repository/, /git init/],
    [".bkit/version", /bkit is not installed/, /bkit install --claude/],
  ] as const)("without %s it writes nothing, says what to run and exits 1", (gone, why, fix) => {
    const r = runIn(
      INSTALL_FILES.filter((rel) => rel !== gone),
      ["--auto-apply"],
    );
    expect(r.status, combinedOutput(r)).toBe(1);
    expect(r.stderr).toMatch(why);
    expect(r.stderr).toMatch(fix);
    expect(r.stderr).toContain("Nothing was written");
  });

  it("refuses before a self-bump", () => {
    const r = runIn(["package.json", ".git/HEAD"], ["--to=99.0.0"]);
    expect(r.status, combinedOutput(r)).toBe(1);
    expect(r.stderr).toMatch(/bkit is not installed/);
  });

  it("refuses a dry run too", () => {
    const r = runIn(["package.json", ".git/HEAD"], ["--dry-run"]);
    expect(r.status, combinedOutput(r)).toBe(1);
  });

  // Installs older than 3.0.0 kept their version record elsewhere, and a record can get lost.
  it("upgrades an install whose version record is missing", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"));
    fs.writeFileSync(path.join(tmpDir, "package.json"), '{"name":"x"}\n');
    fs.mkdirSync(path.join(tmpDir, ".agents"));
    fs.writeFileSync(
      path.join(tmpDir, ".agents", "rules.md"),
      "<!-- bkit:start -->\nold rules\n<!-- bkit:end -->\n\n## Project Rules\n\nmine\n",
    );
    const r = spawnSync(requireTsx(), [cli, "upgrade", "--auto-apply"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
    expect(r.status, combinedOutput(r)).toBe(0);
    const rules = fs.readFileSync(path.join(tmpDir, ".agents", "rules.md"), "utf-8");
    expect(rules).toContain("### Universal Rules");
    expect(rules).not.toContain("old rules");
    expect(rules).toContain("mine");
  });

  it("the closing report on a blocker says the files are written, never that it aborts", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    process.chdir(tmpDir);
    try {
      await runUpgradeAdvisories();
      const out = log.mock.calls.map((c) => c.join(" ")).join("\n");
      expect(out).toContain("no-package-json");
      expect(out).toContain("files are already written");
      expect(out).not.toContain("aborting");
    } finally {
      process.chdir(originalCwd);
      log.mockRestore();
    }
  });
});

describe("#715 — upgrade retires a 5.2.4 .bkit/lite.md", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        GIT_DIR: path.join(tmpDir, ".git"),
        GIT_WORK_TREE: tmpDir,
      },
      timeout: 90_000,
    });
  }

  it("upgrade from a 5.2.4 lite.md keeps the consumer section", () => {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);
    const own = "### hotfix\n\n```text\nShip the hotfix below.\n```";
    const lite = path.join(tmpDir, ".bkit", "lite.md");
    fs.writeFileSync(
      lite,
      "<!-- bkit:start -->\n\n<!-- bkit:managed v5.2.4 — do not edit; run `bkit upgrade` to refresh -->\n\n# Lite Workflows\n\nbody\n\n<!-- bkit:end -->\n\n## Project Lite Workflows\n\n" +
        own +
        "\n",
      "utf-8",
    );

    expect(runCli(["upgrade", "--auto-apply"]).status).toBe(0);

    const after = fs.readFileSync(lite, "utf-8");
    expect(after).toContain(own);
    expect(after).not.toContain("bkit:start");
    expect(after.split("\n")[0]).toBe("<!-- bkit:retired-lite-stub -->");
    expect(runCli(["check"]).status).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// #864 — a legacy managed project document becomes the project's own
// ---------------------------------------------------------------------------

describe("#864 — upgrade migrates legacy project document ownership", () => {
  const MARKER = "<!-- bkit:managed v5.0.0 — do not edit; run `bkit upgrade` to refresh -->";
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });
  }

  function seedInstalled(): void {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--claude", "--cursor"]);
    expect(install.status, combinedOutput(install)).toBe(0);
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
  }

  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
  const write = (rel: string, text: string): void =>
    fs.writeFileSync(path.join(tmpDir, rel), text, "utf-8");

  function snapshot(): Record<string, string> {
    const out: Record<string, string> = {};
    for (const abs of listFilesRecursive(tmpDir)) {
      const rel = path.relative(tmpDir, abs).split(path.sep).join("/");
      if (rel.startsWith(".git/") || rel.startsWith("node_modules/")) continue;
      out[rel] = fs.readFileSync(abs, "utf-8");
    }
    return out;
  }

  // These two change on every upgrade by design: the cache-bust counter and the `_Mode:` line.
  const CHANGES_EVERY_RUN = new Set([".claude/bkit-cloud.md", ".bkit/advisories.md"]);
  function stableSnapshot(): Record<string, string> {
    return Object.fromEntries(
      Object.entries(snapshot()).filter(([rel]) => !CHANGES_EVERY_RUN.has(rel)),
    );
  }

  it("leaves project docs, the index and the version file unchanged when upgrade runs twice", () => {
    seedInstalled();
    write(
      "docs/testing.md",
      `<!-- bkit:start -->\n${MARKER}\n# Testing\nOur table\n<!-- bkit:end -->\n`,
    );
    const first = runCli(["upgrade", "--auto-apply"]);
    expect(first.status, combinedOutput(first)).toBe(0);
    const settled = stableSnapshot();
    expect(settled["docs/testing.md"]).toBe("# Testing\nOur table\n");
    const again = runCli(["upgrade", "--auto-apply"]);
    expect(again.status, combinedOutput(again)).toBe(0);
    const after = stableSnapshot();
    expect(after["docs/testing.md"]).toBe(settled["docs/testing.md"]);
    expect(after[".agents/docs.md"]).toBe(settled[".agents/docs.md"]);
    expect(after[".bkit/version"]).toBe(settled[".bkit/version"]);
    expect(after).toEqual(settled);
  });

  it("migrates legacy ownership without changing project text or core ownership", () => {
    seedInstalled();
    const pre = "Intro the team wrote above the block\r\n";
    const body = "# Testing\r\n\r\nOur edited tier table\r\n";
    const post = "Footer the team wrote below the block\r\n";
    write(
      "docs/testing.md",
      `${pre}<!-- bkit:start -->\r\n${MARKER}\r\n${body}<!-- bkit:end -->\r\n${post}`,
    );
    // An existing project row for the same path keeps its own scope text.
    const ownRow = "| `docs/testing.md` | ● | ● | ● | ● | ○ | Our own scope wording. |";
    fs.appendFileSync(path.join(tmpDir, ".agents", "docs.md"), `${ownRow}\n`, "utf-8");
    // A second legacy document with no index row at all.
    write("docs/noise.md", `<!-- bkit:start -->\n${MARKER}\n# Noise\n<!-- bkit:end -->\n`);
    const versionBefore = read(".bkit/version");
    const indexBefore = read(".agents/docs.md");
    const managedHead = indexBefore.slice(0, indexBefore.lastIndexOf("<!-- bkit:end -->"));

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(read("docs/testing.md")).toBe(pre + body + post);
    expect(read("docs/noise.md")).toBe("# Noise\n");
    const index = read(".agents/docs.md");
    expect(index.startsWith(managedHead)).toBe(true);
    expect(index.split(ownRow)).toHaveLength(2);
    expect(index.split("| `docs/testing.md` |")).toHaveLength(2);
    expect(index.split("| `docs/noise.md` |")).toHaveLength(2);
    // No retired doc contributes an ownership hash, before or after.
    expect(versionBefore).not.toContain("docs/testing.md");
    expect(read(".bkit/version")).not.toContain("docs/testing.md");
    expect(read(".bkit/version")).not.toContain("docs/noise.md");
    expect(runCli(["check"]).status).toBe(0);

    // A second run changes nothing.
    const settled = stableSnapshot();
    const again = runCli(["upgrade", "--auto-apply"]);
    expect(again.status, combinedOutput(again)).toBe(0);
    expect(stableSnapshot()).toEqual(settled);
  });

  it("preserves ambiguous legacy markers and reports cleanup without blocking check", () => {
    seedInstalled();
    // A start marker with no end marker: ownership cannot be told apart from project text.
    const malformed = `<!-- bkit:start -->\n${MARKER}\n# Security\nOur text, no closing marker.\n`;
    write("docs/security.md", malformed);

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(read("docs/security.md")).toBe(malformed);
    expect(combinedOutput(up)).toContain("docs/security.md");
    // A missing file stays missing.
    expect(fs.existsSync(path.join(tmpDir, "docs", "design.md"))).toBe(false);
    expect(read(".bkit/version")).not.toContain("docs/security.md");

    const check = runCli(["check"]);
    expect(check.status, combinedOutput(check)).toBe(0);
    expect(read("docs/security.md")).toBe(malformed);
    expect(fs.existsSync(path.join(tmpDir, "docs", "design.md"))).toBe(false);
  });

  it("previews project document migration without mutating the checkout", () => {
    seedInstalled();
    write(
      "docs/architecture.md",
      `<!-- bkit:start -->\n${MARKER}\n# Architecture\nOurs.\n<!-- bkit:end -->\n`,
    );
    const before = snapshot();

    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);

    const out = combinedOutput(dry);
    // The preview names the document in a line that says it is being migrated to project ownership.
    expect(out).toMatch(
      /^.*docs\/architecture\.md.*migrat.*$|^.*migrat.*docs\/architecture\.md.*$/im,
    );
    expect(out).toMatch(/^(?=.*docs\/architecture\.md)(?=.*project).*$/im);
    // The preview also announces the project index registration for that path.
    expect(out).toMatch(/^(?=.*docs\/architecture\.md)(?=.*\.agents\/docs\.md).*$/im);
    expect(snapshot()).toEqual(before);
    expect(read("docs/architecture.md")).toContain("<!-- bkit:start -->");
  });
});

describe("#892 — upgrade replaces the old sample config names", () => {
  const cli = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cli, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        GIT_DIR: path.join(tmpDir, ".git"),
        GIT_WORK_TREE: tmpDir,
      },
      timeout: 90_000,
    });
  }

  it("upgrade replaces the old sample config names", () => {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);

    const templates = path.join(tmpDir, ".bkit", "templates");
    fs.writeFileSync(path.join(templates, ".lintstagedrc.json"), "{}\n", "utf-8");
    fs.writeFileSync(path.join(templates, ".prettierignore"), "node_modules/\n", "utf-8");
    fs.rmSync(path.join(templates, "lintstagedrc.example.json"), { force: true });
    fs.rmSync(path.join(templates, "prettierignore.example"), { force: true });

    expect(runCli(["upgrade", "--auto-apply"]).status).toBe(0);

    expect(fs.existsSync(path.join(templates, ".lintstagedrc.json"))).toBe(false);
    expect(fs.existsSync(path.join(templates, ".prettierignore"))).toBe(false);
    expect(fs.existsSync(path.join(templates, "lintstagedrc.example.json"))).toBe(true);
    expect(fs.existsSync(path.join(templates, "prettierignore.example"))).toBe(true);
    expect(runCli(["check"]).status).toBe(0);
  });
});

describe("#892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one", () => {
  const cli = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  const COPY_LINE = "cp .bkit/templates/lintstagedrc.example.json .lintstagedrc.json";
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cli, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        GIT_DIR: path.join(tmpDir, ".git"),
        GIT_WORK_TREE: tmpDir,
      },
      timeout: 90_000,
    });
  }

  /** A consumer holding the old sample, gating format on lint-staged, with lint-staged installed and no root config. */
  function seedNestedSampleConsumer(
    opts: {
      gate?: string;
      devDependencies?: Record<string, string>;
      rootFile?: [string, string];
    } = {},
  ): void {
    expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);

    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify(
        {
          name: "consumer",
          version: "0.0.0",
          scripts: { "bkit:gate:format": opts.gate ?? "pnpm lint-staged" },
          devDependencies: opts.devDependencies ?? { "lint-staged": "^17.0.0" },
        },
        null,
        2,
      ) + "\n",
      "utf-8",
    );
    const templates = path.join(tmpDir, ".bkit", "templates");
    fs.writeFileSync(path.join(templates, ".lintstagedrc.json"), "{}\n", "utf-8");
    fs.rmSync(path.join(templates, "lintstagedrc.example.json"), { force: true });
    fs.rmSync(path.join(tmpDir, ".lintstagedrc.json"), { force: true });
    if (opts.rootFile)
      fs.writeFileSync(path.join(tmpDir, opts.rootFile[0]), opts.rootFile[1], "utf-8");
  }

  it("upgrade writes no root lint-staged config for a consumer that relied on the nested sample", () => {
    seedNestedSampleConsumer();

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(fs.existsSync(path.join(tmpDir, ".lintstagedrc.json"))).toBe(false);
  });

  it("upgrade names the missing root lint-staged config with the copy command", () => {
    seedNestedSampleConsumer();

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(combinedOutput(up)).toContain(
      `[bkit-upgrade] no root lint-staged config — commits will fail. Fix: ${COPY_LINE}`,
    );
    expect(combinedOutput(up).split(COPY_LINE).length - 1).toBe(1);
  });

  it("install names the missing root lint-staged config under its own log prefix", () => {
    seedNestedSampleConsumer();

    const install = runCli(["install", "--claude", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    expect(combinedOutput(install)).toContain(
      `[bkit-install] no root lint-staged config — commits will fail. Fix: ${COPY_LINE}`,
    );
    expect(combinedOutput(install)).not.toContain("bkit upgrade:");
    expect(combinedOutput(install).split(COPY_LINE).length - 1).toBe(1);
  });

  it("check names the missing root lint-staged config under its own log prefix", () => {
    seedNestedSampleConsumer();

    const check = runCli(["check"]);

    expect(combinedOutput(check)).toContain(
      `[bkit-check] no root lint-staged config — commits will fail. Fix: ${COPY_LINE}`,
    );
    expect(combinedOutput(check)).not.toContain("bkit upgrade:");
  });

  it("upgrade --dry-run names the missing root lint-staged config once and writes none", () => {
    seedNestedSampleConsumer();

    const up = runCli(["upgrade", "--dry-run"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(combinedOutput(up).split(COPY_LINE).length - 1).toBe(1);
    expect(fs.existsSync(path.join(tmpDir, ".lintstagedrc.json"))).toBe(false);
  });

  it("upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts", () => {
    seedNestedSampleConsumer({
      rootFile: ["lint-staged.config.ts", "export default { '*': 'prettier -w' };\n"],
    });

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(fs.existsSync(path.join(tmpDir, ".lintstagedrc.json"))).toBe(false);
    expect(combinedOutput(up)).not.toContain(COPY_LINE);
  });

  it("upgrade prints no missing lint-staged config line when lint-staged is not a dependency", () => {
    seedNestedSampleConsumer({ devDependencies: {} });

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(fs.existsSync(path.join(tmpDir, ".lintstagedrc.json"))).toBe(false);
    expect(combinedOutput(up)).not.toContain(COPY_LINE);
  });

  it("upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path", () => {
    seedNestedSampleConsumer({ gate: "pnpm lint-staged --config tools/lint-staged.json" });

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(fs.existsSync(path.join(tmpDir, ".lintstagedrc.json"))).toBe(false);
    expect(combinedOutput(up)).not.toContain(COPY_LINE);
  });
});

describe("#803 — upgrade over legacy OpenCode substring fetch grants", () => {
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--opencode=openrouter"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    // Seed the legacy shape an older bkit wrote.
    const ocPath = path.join(tmpDir, ".opencode", "opencode.json");
    const seeded = JSON.parse(fs.readFileSync(ocPath, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    seeded.permission.bash["curl *github.com*"] = "allow";
    seeded.permission.bash["wget *github.com*"] = "allow";
    fs.writeFileSync(ocPath, JSON.stringify(seeded, null, 2) + "\n", "utf-8");

    const up = runCli(["upgrade", "--auto-apply"]);
    expect(up.status, combinedOutput(up)).toBe(0);

    const out = combinedOutput(up);
    expect(out).toContain("opencode-substring-fetch-grants");
    expect(out).toContain("curl *github.com*");
    expect(out).toContain("wget *github.com*");

    const after = JSON.parse(fs.readFileSync(ocPath, "utf-8")) as {
      permission: { bash: Record<string, string>; webfetch: string };
    };
    // Kept: bkit cannot attribute the entries, so it never removes them.
    expect(after.permission.bash["curl *github.com*"]).toBe("allow");
    expect(after.permission.bash["wget *github.com*"]).toBe("allow");
    // The fetch tool is a plain allow, so no per-domain grant is generated.
    expect(after.permission.webfetch).toBe("allow");
    // No new substring key was generated.
    const substringKeys = Object.keys(after.permission.bash).filter((k) =>
      /^(curl|wget) \*[^*\s]+\*$/.test(k),
    );
    expect(substringKeys.sort()).toEqual(["curl *github.com*", "wget *github.com*"]);
  });
});

describe("#985 — upgrade takes back a retired settings grant", () => {
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }
  const RETIRED = "mcp__claude_ai_Linear__*";
  const SETTINGS = path.join(".claude", "settings.json");

  /** An installed consumer whose settings still hold the retired grant and one of its own. */
  function seedOldShapeSettings(): string {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--claude", "--tracker=github"]).status).toBe(0);
    const file = path.join(tmpDir, SETTINGS);
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as {
      permissions: { allow: string[] };
    };
    doc.permissions.allow.push(RETIRED, "mcp__person__*");
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", "utf-8");
    return file;
  }

  it("upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's", () => {
    const file = seedOldShapeSettings();
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    const allow = (
      JSON.parse(fs.readFileSync(file, "utf-8")) as { permissions: { allow: string[] } }
    ).permissions.allow;
    expect(allow).not.toContain(RETIRED);
    expect(allow).toContain("mcp__person__*");
    const second = runCli(["upgrade", "--auto-apply"]);
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(runCli(["check"]).stdout).toContain("0 write(s) would occur");
  });

  it("upgrade names each retired entry it removed", () => {
    const file = seedOldShapeSettings();
    const save = "mcp__claude_ai_Linear__save_issue";
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as { permissions: { allow: string[] } };
    doc.permissions.allow.push(save);
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", "utf-8");
    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    const out = combinedOutput(upgrade);
    expect(out).toContain(`removed "${RETIRED}" from permissions.allow`);
    expect(out).toContain(`removed "${save}" from permissions.allow`);
  });

  it("install over a retired grant says it removed it and does not ask for bkit upgrade", () => {
    seedOldShapeSettings();
    const install = runCli(["install", "--claude", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);
    const out = combinedOutput(install);
    expect(out).toContain(`removed "${RETIRED}" from permissions.allow`);
    expect(out).not.toContain("Run bkit upgrade to remove a retired entry");
  });

  it("upgrade prints a look-alike once; check and install print none and check exits 0", () => {
    const file = seedOldShapeSettings();
    const like = "mcp__claude_ai_Linear__my_own_tool";
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as { permissions: { allow: string[] } };
    doc.permissions.allow = doc.permissions.allow.filter((e) => e !== RETIRED);
    doc.permissions.allow.push(like);
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", "utf-8");
    const advisoriesFile = path.join(tmpDir, ".bkit", "advisories.md");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(combinedOutput(upgrade).split(like).length - 1).toBe(1);
    expect(fs.readFileSync(advisoriesFile, "utf-8")).not.toContain(like);

    const check = runCli(["check"]);
    expect(check.status, combinedOutput(check)).toBe(0);
    expect(combinedOutput(check)).not.toContain(like);
    expect(fs.readFileSync(advisoriesFile, "utf-8")).not.toContain(like);

    const install = runCli(["install", "--claude", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);
    expect(combinedOutput(install)).not.toContain(like);
    expect(fs.readFileSync(advisoriesFile, "utf-8")).not.toContain(like);
    expect(fs.readFileSync(file, "utf-8")).toContain(like);
  });

  it("upgrade over a contained settings file changes only the retired line", () => {
    const file = seedOldShapeSettings();
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as Record<string, unknown> & {
      permissions: { allow: string[] } & Record<string, unknown>;
    };
    const shipped = doc.permissions.allow.filter((e) => e !== RETIRED);
    const allow = [shipped[1]!, "mcp__own_a__*", RETIRED, shipped[0]!, "mcp__own_b__*"];
    allow.push(...shipped.slice(2));
    const ownOrder: Record<string, unknown> = { ownKey: { a: 1 } };
    for (const key of Object.keys(doc).reverse()) ownOrder[key] = doc[key];
    ownOrder.permissions = { ...doc.permissions, allow };
    const input = JSON.stringify(ownOrder, null, 2) + "\n";
    fs.writeFileSync(file, input, "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    const expected = input
      .split("\n")
      .filter((l) => l.trim() !== `"${RETIRED}",`)
      .join("\n");
    expect(fs.readFileSync(file, "utf-8")).toBe(expected);
  });

  it("upgrade dry run lists the settings update and leaves the retired grant", () => {
    const file = seedOldShapeSettings();
    const before = fs.readFileSync(file, "utf-8");
    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    expect(combinedOutput(dry)).toContain(".claude/settings.json");
    expect(combinedOutput(dry)).toContain(`would remove "${RETIRED}" from permissions.allow`);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
    expect(before).toContain(RETIRED);
  });

  it("upgrade dry run with two OpenCode providers names each retired key once", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    expect(runCli(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);
    expect(runCli(["install", "--opencode=ollama", "--tracker=github"]).status).toBe(0);
    const ocPath = path.join(tmpDir, ".opencode", "opencode.json");
    const doc = JSON.parse(fs.readFileSync(ocPath, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    doc.permission.bash["curl *"] = "ask";
    fs.writeFileSync(ocPath, JSON.stringify(doc, null, 2) + "\n", "utf-8");

    const dry = runCli(["upgrade", "--dry-run"]);
    expect(dry.status, combinedOutput(dry)).toBe(0);
    const named = combinedOutput(dry)
      .split("\n")
      .filter((l) => l.includes("curl *"))
      .filter((l) => l.includes("would remove"));
    expect(named).toHaveLength(1);
  });

  describe("five installed hosts", () => {
    const OWN_HOOK = "node scripts/consumer-audit.cjs";
    const MOVED_RULES = `f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
    const OLD_ANTIGRAVITY_HOOKS = ".agents/plugins/bkit/hooks.json";
    const HOOKS = {
      claude: path.join(".claude", "settings.json"),
      opencode: path.join(".opencode", "opencode.json"),
      antigravity: path.join(".agents", "hooks.json"),
      cursor: path.join(".cursor", "hooks.json"),
      codex: path.join(".codex", "hooks.json"),
    };

    function readJson(rel: string): Record<string, any> {
      return JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")) as Record<string, any>;
    }
    function writeJson(rel: string, doc: unknown): void {
      fs.writeFileSync(path.join(tmpDir, rel), JSON.stringify(doc, null, 2) + "\n", "utf-8");
    }

    /** Every host installed, then one retired entry per host that has a retired list plus the person's own entries. */
    function seedFiveHosts(): void {
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      const install = runCli([
        "install",
        "--claude",
        "--cursor",
        "--codex",
        "--antigravity",
        "--opencode=openrouter",
        "--tracker=github",
      ]);
      expect(install.status, combinedOutput(install)).toBe(0);

      const claude = readJson(HOOKS.claude);
      claude.permissions.allow.push(RETIRED, "mcp__person__*");
      writeJson(HOOKS.claude, claude);

      const opencode = readJson(HOOKS.opencode);
      opencode.permission.bash["curl *"] = "ask";
      opencode.permission.bash["my-custom-tool *"] = "ask";
      writeJson(HOOKS.opencode, opencode);

      writeJson(OLD_ANTIGRAVITY_HOOKS, {
        hooks: {
          PreToolUse: [
            {
              matcher: "write_to_file|replace_file_content|view_file|run_command",
              hooks: [{ type: "command", command: MOVED_RULES, statusMessage: "bkit rules" }],
            },
          ],
        },
      });

      const cursor = readJson(HOOKS.cursor);
      const cursorEvent = Object.keys(cursor.hooks)[0]!;
      cursor.hooks[cursorEvent].push({ command: OWN_HOOK });
      writeJson(HOOKS.cursor, cursor);

      const codex = readJson(HOOKS.codex);
      const codexEvent = Object.keys(codex.hooks)[0]!;
      codex.hooks[codexEvent].push({
        matcher: "Bash",
        hooks: [{ type: "command", command: OWN_HOOK }],
      });
      writeJson(HOOKS.codex, codex);
    }

    it("check over five installed hosts names each file holding a retired entry and exits 1", () => {
      seedFiveHosts();
      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(1);
      const checklist = fs.readFileSync(path.join(tmpDir, ".bkit", "advisories.md"), "utf-8");
      const retired = checklist
        .split(/^## /m)
        .filter((block) => /^\d+\/\d+ \[advisory\] retired-settings-entry\n/.test(block));
      expect(retired).toHaveLength(1);
      const detect = retired[0]!;
      expect(detect).toContain(".claude/settings.json");
      expect(detect).toContain(".opencode/opencode.json");
      expect(detect).not.toContain(".agents/");
      expect(combinedOutput(check)).toContain(`would delete ${OLD_ANTIGRAVITY_HOOKS}`);
      expect(detect).not.toContain(".cursor/hooks.json");
      expect(detect).not.toContain(".codex/hooks.json");
    });

    it("upgrade over five installed hosts removes and names each retired entry and a second check is clean", () => {
      seedFiveHosts();
      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      const out = combinedOutput(upgrade);
      expect(out).toContain(`removed "${RETIRED}" from permissions.allow`);
      expect(
        out
          .split("\n")
          .filter((l) => l.includes("curl *"))
          .filter((l) => l.includes("removed")),
      ).toHaveLength(1);
      expect(out).toContain(`deleted ${OLD_ANTIGRAVITY_HOOKS}`);
      expect(fs.existsSync(path.join(tmpDir, OLD_ANTIGRAVITY_HOOKS))).toBe(false);

      expect(readJson(HOOKS.claude).permissions.allow).not.toContain(RETIRED);
      expect(readJson(HOOKS.claude).permissions.allow).toContain("mcp__person__*");
      const bash = readJson(HOOKS.opencode).permission.bash as Record<string, string>;
      expect(bash["curl *"]).toBeUndefined();
      expect(bash["my-custom-tool *"]).toBe("ask");
      const ag = readJson(HOOKS.antigravity);
      expect(JSON.stringify(ag.bkit.PreToolUse)).not.toContain("bkit-rules.cjs");
      expect(JSON.stringify(ag.bkit.SessionStart)).toContain("bkit-rules.cjs");
      expect(JSON.stringify(readJson(HOOKS.cursor))).toContain(OWN_HOOK);
      expect(JSON.stringify(readJson(HOOKS.codex))).toContain(OWN_HOOK);

      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(0);
      expect(combinedOutput(check)).not.toContain("retired-settings-entry");
    });
  });

  it("upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook", () => {
    const STAND_IN = "node .claude/hooks/bkit-retired-stand-in.cjs";
    const OWN = "node scripts/consumer-audit.cjs";
    const file = seedOldShapeSettings();
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as {
      hooks: { PreToolUse: { matcher?: string; hooks: { type: string; command: string }[] }[] };
    };
    const shippedGroups = doc.hooks.PreToolUse.length;
    doc.hooks.PreToolUse.push(
      {
        matcher: "Bash",
        hooks: [
          { type: "command", command: STAND_IN },
          { type: "command", command: OWN },
        ],
      },
      { matcher: "Read", hooks: [{ type: "command", command: STAND_IN }] },
    );
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", "utf-8");

    const row = {
      file: ".claude/settings.json",
      path: "hooks.PreToolUse",
      value: STAND_IN,
      hook: true,
    };
    Array.prototype.push.call(RETIRED_SETTINGS_ENTRIES, row);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      runUpgrade(
        [
          {
            relPath: ".claude/settings.json",
            templatePath: path.join(getSharedRoot(), ".claude", "settings.json"),
            format: "json",
          },
        ],
        { nonInteractive: true, dryRun: false, cwd: tmpDir },
      );
      const out = [...log.mock.calls, ...warn.mock.calls].map((c) => c.join(" "));
      const removed = out.filter((l) => l.includes(STAND_IN)).filter((l) => l.includes("removed"));
      expect(removed).toHaveLength(1);
      expect(removed[0]).toContain("hooks.PreToolUse");
    } finally {
      log.mockRestore();
      warn.mockRestore();
      const at = RETIRED_SETTINGS_ENTRIES.indexOf(row);
      Array.prototype.splice.call(RETIRED_SETTINGS_ENTRIES, at, 1);
    }

    const after = JSON.parse(fs.readFileSync(file, "utf-8")) as typeof doc;
    expect(JSON.stringify(after.hooks.PreToolUse)).not.toContain(STAND_IN);
    expect(JSON.stringify(after.hooks.PreToolUse)).toContain(OWN);
    expect(after.hooks.PreToolUse.every((g) => g.hooks.length > 0)).toBe(true);
    expect(after.hooks.PreToolUse).toHaveLength(shippedGroups + 1);
  });
});

describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group", () => {
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  function outerDriver(content: string): string {
    const [startMarker, endMarker] = selectMarkers("slash-comment");
    const starts = findLineAnchoredMarkers(content, startMarker);
    const ends = findLineAnchoredMarkers(content, endMarker);
    return content.slice(0, starts[0]!) + content.slice(ends[0]!);
  }

  const STALE_READGUARD_DRIVER =
    "#!/usr/bin/env node\n" +
    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
    "//\n" +
    "// Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other\n" +
    "// Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /\n" +
    "// `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the\n" +
    "// `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.\n" +
    "// When an agent re-reads a line range of a file it already read in this conversation,\n" +
    "// and the file has not changed since, it injects a note so the agent uses the earlier\n" +
    "// output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`\n" +
    "// with a line count.\n" +
    "//\n" +
    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
    "//\n" +
    "// CONTRACT — do not regress:\n" +
    "//   - ADVISORY ONLY: emits `additionalContext`, never blocks.\n" +
    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
    "//   - PER SESSION: Antigravity's payload carries no agent id.\n" +
    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
    "//\n" +
    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
    "//\n" +
    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
    "\n" +
    '"use strict";\n' +
    "\n" +
    "// bkit:end\n" +
    "\n" +
    "function emit(payload) {\n" +
    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
    "}\n" +
    "\n" +
    "try {\n" +
    '  const raw = fs.readFileSync(0, "utf-8");\n' +
    "  if (raw.trim()) {\n" +
    "    const context = bkitReadguard(JSON.parse(raw));\n" +
    '    if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });\n' +
    "  }\n" +
    "} catch {\n" +
    "  process.exitCode = 0; // fail open — never block, never error out\n" +
    "}\n";

  const PRE_1114_RULES_DRIVER =
    "#!/usr/bin/env node\n" +
    "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Google Antigravity).\n" +
    "//\n" +
    "// Antigravity has no session-start event, and its only channel to the model is a `deny`'s\n" +
    "// reason (bkit's `core/hooks/antigravity-hook.js`). So the advisory is delivered by\n" +
    "// denying the FIRST tool call once with the advisory as the reason; the agent's retry of\n" +
    "// the identical call is allowed. The session is never blocked.\n" +
    "//\n" +
    "// bkit generates the advisory text and its once-per-session helper into this hook at\n" +
    "// install (bkit's `core/hooks/session-rules-advisory.js`), the same source as the opencode\n" +
    "// and Codex hooks, plus the shared envelope adapter and `adviseOnce` deny-once delivery.\n" +
    "//\n" +
    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher\n" +
    "// `write_to_file|replace_file_content|view_file|run_command` — the broadest PreToolUse\n" +
    "// matcher, so the session's first call of any kind carries the advisory. See\n" +
    "// .bkit/providers.md § GateGuard.\n" +
    "//\n" +
    "// CONTRACT — do not regress:\n" +
    "//   - ADVISORY, DELIVERED BY ONE BLOCK: the first call of a session is denied with the\n" +
    "//     advisory; the retry is allowed.\n" +
    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
    "//   - ONCE PER SESSION: the rulesReadAdviceOnce() gate is keyed by `conversationId`, state\n" +
    "//     in the OS temp dir, GC'd after 24h. A payload carrying no conversation id falls back\n" +
    "//     to one shared bucket.\n" +
    "//\n" +
    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
    "\n" +
    '"use strict";\n' +
    "\n" +
    "// bkit:end\n" +
    "\n" +
    "function emit(decision) {\n" +
    "  process.stdout.write(JSON.stringify(decision));\n" +
    "}\n" +
    "\n" +
    "try {\n" +
    '  const raw = fs.readFileSync(0, "utf-8");\n' +
    "  if (!raw.trim()) {\n" +
    '    emit({ decision: "allow" });\n' +
    "  } else {\n" +
    "    const p = fromAntigravityPayload(JSON.parse(raw));\n" +
    "    const advisory = rulesReadAdviceOnce(p.session_id);\n" +
    "    emit(\n" +
    "      advisory\n" +
    '        ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)\n' +
    '        : { decision: "allow" },\n' +
    "    );\n" +
    "  }\n" +
    "} catch {\n" +
    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
    "}\n";

  it("migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--antigravity", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    const readguardPath = path.join(tmpDir, ".agents/plugins/bkit/hooks/bkit-readguard.cjs");
    const rulesPath = path.join(tmpDir, ".agents/plugins/bkit/hooks/bkit-rules.cjs");
    const hooksJsonPath = path.join(tmpDir, ".agents/plugins/bkit/hooks.json");

    fs.writeFileSync(
      readguardPath,
      STALE_READGUARD_DRIVER.replace(
        "\n// bkit:end\n",
        "\n// bkit:start\n// old block\n// bkit:end\n",
      ),
      "utf-8",
    );
    fs.writeFileSync(
      rulesPath,
      PRE_1114_RULES_DRIVER.replace(
        "\n// bkit:end\n",
        "\n// bkit:start\n// old block\n// bkit:end\n",
      ),
      "utf-8",
    );
    expect(sha256(outerDriver(fs.readFileSync(readguardPath, "utf-8")))).toBe(
      "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
    );
    expect(sha256(outerDriver(fs.readFileSync(rulesPath, "utf-8")))).toBe(
      "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
    );

    const bkitCmd = (name: string) =>
      `f=hooks/${name}; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
    const pre1114Hooks = {
      hooks: {
        PreToolUse: [
          {
            matcher: "write_to_file|replace_file_content|multi_replace_file_content",
            hooks: [
              {
                type: "command",
                command: bkitCmd("bkit-gateguard.cjs"),
                statusMessage: "bkit GateGuard",
              },
            ],
          },
          {
            matcher: "view_file|run_command",
            hooks: [
              {
                type: "command",
                command: bkitCmd("bkit-guardrails.cjs"),
                statusMessage: "bkit guardrails",
              },
            ],
          },
          {
            matcher: "view_file|run_command",
            hooks: [
              {
                type: "command",
                command: bkitCmd("bkit-readguard.cjs"),
                statusMessage: "bkit ReadGuard",
              },
            ],
          },
          {
            matcher: "write_to_file|replace_file_content|view_file|run_command",
            hooks: [
              { type: "command", command: bkitCmd("bkit-rules.cjs"), statusMessage: "bkit rules" },
            ],
          },
          {
            matcher: "run_command",
            hooks: [{ type: "command", command: "node scripts/consumer-audit.cjs" }],
          },
        ],
      },
    };
    fs.writeFileSync(hooksJsonPath, JSON.stringify(pre1114Hooks, null, 2) + "\n", "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);

    const readguardAfter = fs.readFileSync(readguardPath, "utf-8");
    expect(readguardAfter).not.toContain("hookSpecificOutput");
    expect(readguardAfter).toContain("bkitAntigravityReadguard(JSON.parse(raw))");
    expect(readguardAfter).toContain('emit(result ?? { decision: "allow" })');

    const rulesOuterAfter = outerDriver(fs.readFileSync(rulesPath, "utf-8"));
    expect(rulesOuterAfter).toContain("bkitAntigravityRules(parsed)");
    expect(rulesOuterAfter).not.toContain('adviseOnce("rules"');

    expect(JSON.parse(fs.readFileSync(hooksJsonPath, "utf-8"))).toEqual({
      hooks: {
        PreToolUse: [
          {
            matcher: "run_command",
            hooks: [{ type: "command", command: "node scripts/consumer-audit.cjs" }],
          },
        ],
      },
    });
    const hooksAfter = JSON.parse(
      fs.readFileSync(path.join(tmpDir, ".agents/hooks.json"), "utf-8"),
    ) as { bkit: { SessionStart: unknown[]; PreToolUse: unknown[] } };
    expect(hooksAfter.bkit.SessionStart).toHaveLength(1);
    expect(JSON.stringify(hooksAfter.bkit.SessionStart)).toContain("bkit-rules.cjs");
    expect(JSON.stringify(hooksAfter.bkit.PreToolUse)).not.toContain("bkit-rules.cjs");
    expect(JSON.stringify(hooksAfter.bkit.PreToolUse)).toContain("bkit-gateguard.cjs");
    expect(JSON.stringify(hooksAfter.bkit.PreToolUse)).toContain("bkit-guardrails.cjs");
    expect(JSON.stringify(hooksAfter.bkit.PreToolUse)).toContain("bkit-readguard.cjs");

    const check = runCli(["check"]);
    expect(check.status, combinedOutput(check)).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");
  });

  const HOOKS_DIR = ".agents/plugins/bkit/hooks";
  const withOldBlock = (driver: string): string =>
    driver.replace("\n// bkit:end\n", "\n// bkit:start\n// old block\n// bkit:end\n");
  const v620Fixture = (hook: string): string =>
    fs.readFileSync(
      path.resolve(
        path.dirname(new URL(import.meta.url).pathname),
        `../../../../../tests/fixtures/antigravity-6.2.0/${hook}.txt`,
      ),
      "utf-8",
    );
  /** The 6.4.0 drivers are today's, naming the plugin's own hooks file. */
  const v640Script = (_hook: string, installed: string): string =>
    withOldBlock(outerDriver(installed)).replaceAll(
      "`.agents/hooks.json` (`bkit` entry)",
      "`.agents/plugins/bkit/hooks.json`",
    );
  const v620Script = (hook: string): string =>
    hook === "bkit-rules.cjs" ? withOldBlock(PRE_1114_RULES_DRIVER) : v620Fixture(hook);

  it.each([
    [
      "6.4.0",
      v640Script,
      {
        "bkit-gateguard.cjs": "3391b71399b017caa16d8a8179c96b4c9255f89d1ef5174b999bc2c1afddf4df",
        "bkit-guardrails.cjs": "4e9c8c24be1284a317a176baa29347f70f865933a69821e452c616b843524edc",
        "bkit-readguard.cjs": "eb11daf690187467b48a070948b4b5515a3296febb37d0f800d4c1c6c3dc7a57",
        "bkit-rules.cjs": "81c77856ec0fcdf8ea2c51a362fb633f78fa29e748e61cc38c012ef1d35adec2",
      },
    ],
    [
      "6.2.0",
      v620Script,
      {
        "bkit-gateguard.cjs": "42c687c7f91e47b110dd657abed89a45d987f4b8e31edea27bb5c849e0db3776",
        "bkit-guardrails.cjs": "bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524",
        "bkit-readguard.cjs": "a8923b16f703bbdf103024a572a64b2ed086e1aa3421d4af46c4e1a6eab8bcad",
        "bkit-rules.cjs": "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
      },
    ],
  ] as const)(
    "a %s Antigravity install, upgraded and then uninstalled, leaves no bkit script behind",
    (_release, oldScript, driverHashes) => {
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      const install = runCli(["install", "--antigravity", "--tracker=github"]);
      expect(install.status, combinedOutput(install)).toBe(0);

      const hooksJson = path.join(tmpDir, ".agents/hooks.json");
      const { bkit } = JSON.parse(fs.readFileSync(hooksJson, "utf-8")) as { bkit: unknown };
      fs.writeFileSync(
        path.join(tmpDir, ".agents/plugins/bkit/hooks.json"),
        JSON.stringify({ hooks: bkit }, null, 2) + "\n",
        "utf-8",
      );
      fs.rmSync(hooksJson);
      for (const [hook, hash] of Object.entries(driverHashes)) {
        const file = path.join(tmpDir, HOOKS_DIR, hook);
        fs.writeFileSync(file, oldScript(hook, fs.readFileSync(file, "utf-8")), "utf-8");
        expect(sha256(outerDriver(fs.readFileSync(file, "utf-8"))), hook).toBe(hash);
      }

      const upgrade = runCli(["upgrade", "--auto-apply"]);
      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
      const uninstall = runCli(["uninstall", "--antigravity"]);
      expect(uninstall.status, combinedOutput(uninstall)).toBe(0);

      const left = Object.keys(driverHashes).filter((hook) =>
        fs.existsSync(path.join(tmpDir, HOOKS_DIR, hook)),
      );
      expect(left, combinedOutput(uninstall)).toEqual([]);
      expect(fs.existsSync(path.join(tmpDir, HOOKS_DIR))).toBe(false);
      expect(fs.existsSync(path.join(tmpDir, ".agents/plugins/bkit/hooks.json"))).toBe(false);
      const check = runCli(["check"]);
      expect(check.status, combinedOutput(check)).toBe(0);
    },
  );

  it("upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers", () => {
    const LEGACY_CODEX_RULES =
      "#!/usr/bin/env node\n" +
      "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Codex CLI).\n" +
      "//\n" +
      "// Codex's hook contract is the same family as Claude Code's — same stdin envelope\n" +
      "// (`tool_name`, `tool_input`, `session_id`, `cwd`), same stdout shape\n" +
      "// (`hookSpecificOutput` with `additionalContext`). bkit generates the advisory text and\n" +
      "// its once-per-session helper into it at install (bkit's\n" +
      "// `core/hooks/session-rules-advisory.js`), the same source as the opencode and\n" +
      "// Antigravity hooks.\n" +
      "//\n" +
      "// Codex has no session-start event, so the advisory rides the FIRST tool call instead:\n" +
      "// the hook writes it as `additionalContext` once per session, and every later call writes\n" +
      "// nothing. `additionalContext` is advisory only — no call is ever blocked.\n" +
      "//\n" +
      "// REGISTRATION: `.codex/hooks.json`, two single-value `PreToolUse` groups — `apply_patch`\n" +
      "// and `Bash`, the shape every shipped Codex matcher uses (alternation is not verified on\n" +
      "// that host). Codex loads project-local hooks only once the project `.codex/` layer is\n" +
      "// TRUSTED — until then this does not run. See .bkit/providers.md § GateGuard.\n" +
      "//\n" +
      "// CONTRACT — do not regress:\n" +
      "//   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.\n" +
      "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
      "//   - ONCE PER SESSION: dedup is by `session_id`, state in the OS temp dir, GC'd after\n" +
      "//     24h. Codex reports the parent's session_id inside a subagent and no agent id, so a\n" +
      "//     subagent can miss an advisory its parent already consumed — the same limit\n" +
      "//     GateGuard records. A payload carrying no session id falls back to one shared bucket.\n" +
      "//\n" +
      "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
      "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
      "\n" +
      '"use strict";\n' +
      "\n" +
      "// bkit:start\n" +
      "// old block\n" +
      "// bkit:end\n" +
      "\n" +
      "function emit(payload) {\n" +
      "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
      "}\n" +
      "\n" +
      "try {\n" +
      '  const raw = fs.readFileSync(0, "utf-8");\n' +
      "  if (raw.trim()) {\n" +
      "    const advisory = rulesReadAdviceOnce(JSON.parse(raw).session_id);\n" +
      '    if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });\n' +
      "  }\n" +
      "} catch {\n" +
      "  process.exitCode = 0; // fail open — never block, never error out\n" +
      "}\n";

    const LEGACY_OPENCODE_RULES =
      "// bkit-rules.js — bkit rules-read advisory plugin for opencode.\n" +
      "//\n" +
      "// Fires on opencode's tool hooks. On the FIRST tool call of a session it appends the\n" +
      "// rules-read advisory to the tool result, so the model is told to read `.agents/rules.md`\n" +
      "// before any other action; every later call appends nothing.\n" +
      "//\n" +
      "// CONTRACT — do not regress:\n" +
      "//   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —\n" +
      "//     never blocks. stderr is NOT a model channel on 2.0's detached server.\n" +
      "//   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.\n" +
      "//   - ONCE PER SESSION: dedup is by sessionID, state in the OS temp dir, GC'd after 24h.\n" +
      "//     A subagent runs in its own session, so it gets its own advisory; a payload carrying\n" +
      "//     no session id falls back to one shared bucket. The token is spent only once the call\n" +
      "//     is known to carry the advisory, so a call whose result never arrived leaves it for\n" +
      "//     the next call instead of losing the nudge for the whole session.\n" +
      "//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first tool\n" +
      "//     call's result instead.\n" +
      "//\n" +
      "// The advisory text and its once-per-session helper are generated at install from bkit's\n" +
      "// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity\n" +
      "// hooks.\n" +
      "//\n" +
      "// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on\n" +
      "// every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no\n" +
      "// stderr write, no throw — so it composes with your own checks in the exported plugin\n" +
      "// that follows the managed block.\n" +
      "\n" +
      "// bkit:start\n" +
      "// old block\n" +
      "// bkit:end\n" +
      "\n" +
      "// ---------------------------------------------------------------------------\n" +
      "// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as\n" +
      "// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+\n" +
      '// calls `server()` and uses `"tool.execute.after"`. Both call the shared\n' +
      "// rulesReadAdviceOnce() above, so once-per-session behaviour is identical across the two.\n" +
      "// The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists\n" +
      "// on 2.0, and importing it would break the module load on 1.x.\n" +
      "// ---------------------------------------------------------------------------\n" +
      "\n" +
      "/** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */\n" +
      "async function bkitRulesAfterV1(hookInput, output) {\n" +
      "  try {\n" +
      "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
      "    // cannot carry it must leave the token for the next call.\n" +
      '    if (!output || typeof output !== "object") return;\n' +
      "    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);\n" +
      "    if (!advisory) return;\n" +
      '    const existing = typeof output.output === "string" ? output.output : "";\n' +
      "    output.output = existing.length > 0 ? `${existing}\\n\\n${advisory}` : advisory;\n" +
      "  } catch {\n" +
      "    // fail-open: never let an advisory error reach the host\n" +
      "  }\n" +
      "}\n" +
      "\n" +
      "/** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */\n" +
      "async function bkitRulesAfterV2(event) {\n" +
      "  try {\n" +
      "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
      "    // cannot carry it must leave the token for the next call.\n" +
      '    if (!event || event.status !== "completed" || !event.result) return;\n' +
      "    const advisory = rulesReadAdviceOnce(event?.sessionID);\n" +
      "    if (!advisory) return;\n" +
      "    const content = Array.isArray(event.result.content) ? event.result.content : [];\n" +
      '    event.result.content = [...content, { type: "text", text: advisory }];\n' +
      "  } catch {\n" +
      "    // fail-open: never let an advisory error reach the host\n" +
      "  }\n" +
      "}\n" +
      "\n" +
      "const bkitRulesPlugin = {\n" +
      '  id: "bkit-rules",\n' +
      "  async setup(ctx) {\n" +
      '    await ctx.tool.hook("execute.after", bkitRulesAfterV2);\n' +
      "  },\n" +
      "  async server() {\n" +
      '    return { "tool.execute.after": bkitRulesAfterV1 };\n' +
      "  },\n" +
      "};\n" +
      "\n" +
      "export default bkitRulesPlugin;\n";

    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--codex", "--opencode=openrouter", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    const codexRulesPath = path.join(tmpDir, ".codex/hooks/bkit-rules.cjs");
    const codexHooksJsonPath = path.join(tmpDir, ".codex/hooks.json");
    const opencodeRulesPath = path.join(tmpDir, ".opencode/plugin/bkit-rules.js");

    fs.writeFileSync(codexRulesPath, LEGACY_CODEX_RULES, "utf-8");
    fs.writeFileSync(opencodeRulesPath, LEGACY_OPENCODE_RULES, "utf-8");

    const legacyCodexHooks = {
      hooks: {
        PreToolUse: [
          {
            matcher: "apply_patch",
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-gateguard.cjs && node .codex/hooks/bkit-gateguard.cjs || true",
                statusMessage: "bkit GateGuard",
              },
            ],
          },
          {
            matcher: "Bash",
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-guardrails.cjs && node .codex/hooks/bkit-guardrails.cjs || true",
                statusMessage: "bkit guardrails",
              },
            ],
          },
          {
            matcher: "Bash",
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-readguard.cjs && node .codex/hooks/bkit-readguard.cjs || true",
                statusMessage: "bkit ReadGuard",
              },
            ],
          },
          {
            matcher: "apply_patch",
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
                statusMessage: "bkit rules",
              },
            ],
          },
          {
            matcher: "Bash",
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
                statusMessage: "bkit rules",
              },
            ],
          },
        ],
        PreCompact: [
          {
            hooks: [
              {
                type: "command",
                command:
                  "test -f .codex/hooks/bkit-readguard.cjs && node .codex/hooks/bkit-readguard.cjs || true",
                statusMessage: "bkit ReadGuard",
              },
            ],
          },
        ],
      },
    };
    fs.writeFileSync(codexHooksJsonPath, JSON.stringify(legacyCodexHooks, null, 2) + "\n", "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);

    const hooksAfter = JSON.parse(fs.readFileSync(codexHooksJsonPath, "utf-8")) as {
      hooks: Record<string, unknown>;
    };
    expect(Array.isArray(hooksAfter.hooks.SessionStart)).toBe(true);
    expect(JSON.stringify(hooksAfter.hooks.SessionStart)).toContain(".codex/hooks/bkit-rules.cjs");

    const codexOuterAfter = outerDriver(fs.readFileSync(codexRulesPath, "utf-8"));
    expect(codexOuterAfter).toContain('"compact"');
    expect(codexOuterAfter).toContain('"SessionStart"');

    const opencodeOuterAfter = outerDriver(fs.readFileSync(opencodeRulesPath, "utf-8"));
    expect(opencodeOuterAfter).toContain('"session.compacted"');
    expect(opencodeOuterAfter).toContain('"session.compaction.ended"');

    const repeatUpgrade = runCli(["upgrade", "--auto-apply"]);
    expect(repeatUpgrade.status, combinedOutput(repeatUpgrade)).toBe(0);

    const check = runCli(["check"]);
    expect(check.status, combinedOutput(check)).toBe(0);
    expect(check.stdout).toContain("0 write(s) would occur");

    // Customised legacy drivers below `// bkit:end` are preserved with a manual wiring warning.
    fs.writeFileSync(codexRulesPath, `${LEGACY_CODEX_RULES}// consumer custom line\n`, "utf-8");
    fs.writeFileSync(
      opencodeRulesPath,
      `${LEGACY_OPENCODE_RULES}// consumer custom line\n`,
      "utf-8",
    );

    const customUpgrade = runCli(["upgrade", "--auto-apply"]);
    expect(customUpgrade.status, combinedOutput(customUpgrade)).toBe(0);
    expect(fs.readFileSync(codexRulesPath, "utf-8")).toContain("// consumer custom line");
    expect(fs.readFileSync(opencodeRulesPath, "utf-8")).toContain("// consumer custom line");
    const out = combinedOutput(customUpgrade);
    expect(out).toContain("your driver below `// bkit:end`");
    expect(out).toContain(".codex/hooks/bkit-rules.cjs");
    expect(out).toContain(".opencode/plugin/bkit-rules.js");
  });
});

describe("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver", () => {
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  function outerDriver(content: string): string {
    const [startMarker, endMarker] = selectMarkers("slash-comment");
    const starts = findLineAnchoredMarkers(content, startMarker);
    const ends = findLineAnchoredMarkers(content, endMarker);
    return content.slice(0, starts[0]!) + content.slice(ends[0]!);
  }

  const V620_CLAUDE_GUARDRAILS_DRIVER =
    "#!/usr/bin/env node\n" +
    "// bkit-guardrails.cjs — bkit shell deny tier and advisories (Claude Code).\n" +
    "//\n" +
    "// Twin of `.cursor/hooks/bkit-guardrails.cjs` and `.codex/hooks/bkit-guardrails.cjs`: bkit\n" +
    "// generates the same shell parser and deny tier into all of them at install (bkit's\n" +
    "// `core/hooks/guardrails-shell.js` and `guardrails-deny.js`). Wired from\n" +
    "// `.claude/settings.json` → PreToolUse, matcher `Bash`.\n" +
    "//\n" +
    "// SCOPE — the shell checks a command-PREFIX permission table cannot express:\n" +
    "//\n" +
    "//   1. DENY TIER. A git force push, `rm -rf` of a filesystem root and `chmod -R 777 /`\n" +
    "//      are refused, read through wrappers (`env -u FOO`, `timeout 30`) that a prefix\n" +
    "//      pattern cannot see past, and not refused when they only appear inside quotes.\n" +
    "//   2. URL HOSTS. `Bash(curl:*)` matches a prefix, never a URL host. This hook flags a\n" +
    "//      curl / wget whose URL host is off the network allowlist.\n" +
    "//   3. SHELL-AS-EDIT-CHANNEL. `sed -i` and redirection into a source file bypass every\n" +
    "//      pre-edit gate (GateGuard only sees Edit/Write/MultiEdit). Detection parses the\n" +
    "//      target path.\n" +
    "//\n" +
    '// REFUSES THE DENY TIER ONLY — it prints `permissionDecision: "deny"` and exits 0 (the\n' +
    "// `.claude/settings.json` registration ends in `|| true`, which swallows a non-zero exit).\n" +
    "// It NEVER asks: the URL-host and edit checks are `additionalContext` advice.\n" +
    "//\n" +
    "// CONTRACT — do not regress:\n" +
    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
    '//   - DENY IS REAL: the deny tier returns `{ verdict: "deny" }` and the driver blocks.\n' +
    "//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin\n" +
    "//     read, no stdout write. Add your own gates in the driver below the block.\n" +
    "//\n" +
    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
    "// `bkit install` / `bkit upgrade`.\n" +
    "\n" +
    '"use strict";\n' +
    "\n" +
    "// bkit:end\n" +
    "\n" +
    "// --- Driver (yours to extend) ----------------------------------------------\n" +
    "//\n" +
    "// Fold in your own checks here: call bkitGuardrails(payload), combine with your own\n" +
    "// result, and call emit() exactly once. Keep the single-emit rule — two writers on one\n" +
    "// stdout produce an unparseable blob and Claude Code ignores the whole thing.\n" +
    "\n" +
    "function emit(payload) {\n" +
    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
    "}\n" +
    "\n" +
    "try {\n" +
    '  const raw = fs.readFileSync(0, "utf-8");\n' +
    "  if (raw.trim()) {\n" +
    "    const result = bkitGuardrails(JSON.parse(raw));\n" +
    "    if (result) {\n" +
    "      emit(\n" +
    '        result.verdict === "deny"\n' +
    "          ? {\n" +
    '              hookEventName: "PreToolUse",\n' +
    '              permissionDecision: "deny",\n' +
    "              permissionDecisionReason: result.reason,\n" +
    "            }\n" +
    '          : { hookEventName: "PreToolUse", additionalContext: result.context },\n' +
    "      );\n" +
    "    }\n" +
    "  }\n" +
    "} catch {\n" +
    "  process.exitCode = 0; // fail open — never block, never error out\n" +
    "}\n";

  function seedLegacyShellEntriesAndDriver(): {
    claudeSettingsPath: string;
    opencodeJsonPath: string;
    claudeGuardrailsPath: string;
  } {
    const claudeSettingsPath = path.join(tmpDir, ".claude", "settings.json");
    const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    const claudeGuardrailsPath = path.join(tmpDir, ".claude", "hooks", "bkit-guardrails.cjs");

    const claudeDoc = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8")) as {
      permissions: { deny: string[]; ask: string[]; allow: string[] };
    };
    claudeDoc.permissions.deny = [
      ...claudeDoc.permissions.deny.filter((entry) => entry !== "Bash(rm -rf ~/*)"),
      "Bash(rm -rf ~/*)",
      "Bash(my-custom-tool *)",
    ];
    claudeDoc.permissions.allow = [
      ...claudeDoc.permissions.allow,
      "Bash(git push --force-with-lease:*)",
    ];
    claudeDoc.permissions.ask = [
      ...listRows(claudeDoc.permissions.ask),
      "Bash(git reset --hard:*)",
      "Bash(git stash drop:*)",
      "Bash(brew install:*)",
      "Read(./.env)",
      "Bash(my-custom-tool *)",
    ];
    fs.writeFileSync(claudeSettingsPath, JSON.stringify(claudeDoc, null, 2) + "\n", "utf-8");

    const opencodeDoc = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    opencodeDoc.permission.bash["rm -rf ~/*"] = "deny";
    opencodeDoc.permission.bash["my-custom-tool *"] = "ask";
    fs.writeFileSync(opencodeJsonPath, JSON.stringify(opencodeDoc, null, 2) + "\n", "utf-8");

    fs.writeFileSync(
      claudeGuardrailsPath,
      V620_CLAUDE_GUARDRAILS_DRIVER.replace(
        "\n// bkit:end\n",
        "\n// bkit:start\n// old v6.2.0 block\n// bkit:end\n",
      ),
      "utf-8",
    );
    return { claudeSettingsPath, opencodeJsonPath, claudeGuardrailsPath };
  }

  function runClaudeGuardrailsHook(hookPath: string, command: string): string {
    const res = spawnSync("node", [hookPath], {
      cwd: tmpDir,
      input: JSON.stringify({
        tool_name: "Bash",
        tool_input: { command },
        session_id: "upgrade-v620-check",
      }),
      encoding: "utf-8",
    });
    const parsed = JSON.parse(res.stdout.trim()) as {
      hookSpecificOutput: { permissionDecision: string };
    };
    return parsed.hookSpecificOutput.permissionDecision;
  }

  /** The rows of an optional rule list: an absent list holds none. */
  function listRows(list: readonly string[] | undefined): string[] {
    return [list].flat().filter((row): row is string => typeof row === "string");
  }

  function generatedBashEntries(entries: string[]): string[] {
    return entries.filter(
      (entry) => entry.startsWith("Bash(") && entry !== "Bash(my-custom-tool *)",
    );
  }

  it("#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--claude", "--opencode=openrouter", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    const { claudeSettingsPath, opencodeJsonPath, claudeGuardrailsPath } =
      seedLegacyShellEntriesAndDriver();
    expect(sha256(outerDriver(fs.readFileSync(claudeGuardrailsPath, "utf-8")))).toBe(
      "e53df0b2169709f9598e32bf669285565fa1b0d972f5e9f0872360261ecc4a2c",
    );

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);

    const claudeAfter = JSON.parse(fs.readFileSync(claudeSettingsPath, "utf-8")) as {
      permissions: { deny: string[]; ask: string[]; allow: string[] };
    };
    expect(claudeAfter.permissions.allow).not.toContain("Bash(git push --force-with-lease:*)");
    expect(claudeAfter.permissions.deny).not.toContain("Bash(rm -rf ~/*)");
    expect(claudeAfter.permissions.deny.filter((e) => e === "Bash(rm -rf ~/)")).toHaveLength(1);
    expect(claudeAfter.permissions.deny).toContain("Bash(my-custom-tool *)");
    expect(generatedBashEntries(claudeAfter.permissions.deny).length).toBeGreaterThan(0);
    const asksAfter = listRows(claudeAfter.permissions.ask);
    expect(generatedBashEntries(asksAfter)).toEqual(buildClaudeShellPermissions().ask);
    expect(asksAfter).not.toContain("Read(./.env)");
    expect(asksAfter).toContain("Bash(my-custom-tool *)");

    const opencodeAfter = JSON.parse(fs.readFileSync(opencodeJsonPath, "utf-8")) as {
      permission: { bash: Record<string, string> };
    };
    expect(opencodeAfter.permission.bash["rm -rf ~/*"]).toBeUndefined();
    expect(opencodeAfter.permission.bash["rm -rf ~/"]).toBe("deny");
    expect(opencodeAfter.permission.bash["my-custom-tool *"]).toBe("ask");
    expect(opencodeAfter.permission.bash["git push --force-with-lease*"]).toBe("deny");

    expect(runClaudeGuardrailsHook(claudeGuardrailsPath, "env -u FOO git reset --hard")).toBe(
      "deny",
    );
  });
});

describe("#1143 — upgrade leaves a consumer's local ask rows in place", () => {
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
  function runCli(args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 90_000,
    });
  }

  it("#1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = runCli(["install", "--claude", "--opencode=openrouter", "--tracker=github"]);
    expect(install.status, combinedOutput(install)).toBe(0);

    const localSettings = path.join(tmpDir, ".claude", "settings.local.json");
    const localBody =
      JSON.stringify(
        {
          permissions: {
            allow: ["Bash(ls:*)"],
            ask: ["Bash(git reset:*)", "Bash(vercel deploy:*)", "WebFetch(domain:example.org)"],
          },
        },
        null,
        2,
      ) + "\n";
    fs.writeFileSync(localSettings, localBody, "utf-8");
    const codexRules = path.join(tmpDir, ".codex", "rules", "local.rules");
    const codexBody = 'prefix_rule(pattern=["vercel", "deploy"], decision="prompt")\n';
    fs.mkdirSync(path.dirname(codexRules), { recursive: true });
    fs.writeFileSync(codexRules, codexBody, "utf-8");

    const upgrade = runCli(["upgrade", "--auto-apply"]);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);

    expect(fs.readFileSync(localSettings, "utf-8")).toBe(localBody);
    expect(fs.readFileSync(codexRules, "utf-8")).toBe(codexBody);
    const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
      bkit?: Record<string, unknown>;
    };
    expect(pkg.bkit?.["guard"]).toBeUndefined();
    expect(combinedOutput(upgrade)).not.toContain("bkit.guard");
  });
});

describe("#1079 — tracker adoption offer across connected and disconnected install/upgrade", () => {
  const bkitInstallPath = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );
  const ADOPTION_SENTENCE =
    'Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.';

  function normalizeQuotes(text: string): string {
    return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  }

  function makeGhSpy(): { env: NodeJS.ProcessEnv; calls: () => string[] } {
    const binDir = path.join(tmpDir, ".test-bin");
    const logFile = path.join(binDir, "gh-calls.log");
    fs.mkdirSync(binDir, { recursive: true });
    fs.writeFileSync(
      path.join(binDir, "gh"),
      `#!/bin/sh\nprintf '%s\\n' "$*" >> ${JSON.stringify(logFile)}\nexit 0\n`,
      { mode: 0o755 },
    );
    return {
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        PATH: `${binDir}:${process.env.PATH ?? ""}`,
      },
      calls: () => {
        if (!fs.existsSync(logFile)) return [];
        const raw = fs.readFileSync(logFile, "utf-8").split("\n");
        const out: string[] = [];
        for (const c of raw) {
          if (c && c !== "api repos/{owner}/{repo}/branches/main/protection") out.push(c);
        }
        return out;
      },
    };
  }

  function runCliWithEnv(args: string[], env: NodeJS.ProcessEnv) {
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env,
      timeout: 90_000,
    });
  }

  it("connected install and upgrade offer the exact tracker adoption sentence", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const localForm = "# consumer-customised change form\nname: Custom change\n";
    fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-change.yml"),
      localForm,
      "utf-8",
    );
    const spy = makeGhSpy();

    const install = runCliWithEnv(["install", "--claude", "--tracker=github"], spy.env);
    expect(install.status, combinedOutput(install)).toBe(0);
    expect(normalizeQuotes(combinedOutput(install))).toContain(ADOPTION_SENTENCE);

    const rulesPath = path.join(tmpDir, ".agents", "rules.md");
    const rulesAfterInstall = fs.readFileSync(rulesPath, "utf-8");
    const customTail =
      "\n\n## Project Rules\n\n### Universal Rules\n\n#### Workflows & Process\n\nKeep our custom local workflow note.\n";
    const endMarker = "<!-- bkit:end -->";
    const endIdx = rulesAfterInstall.lastIndexOf(endMarker);
    fs.writeFileSync(
      rulesPath,
      rulesAfterInstall.slice(0, endIdx + endMarker.length) + customTail,
      "utf-8",
    );

    const upgrade = runCliWithEnv(["upgrade", "--auto-apply"], spy.env);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(normalizeQuotes(combinedOutput(upgrade))).toContain(ADOPTION_SENTENCE);

    const rulesAfterUpgrade = fs.readFileSync(rulesPath, "utf-8");
    expect(
      rulesAfterUpgrade.slice(rulesAfterUpgrade.lastIndexOf(endMarker) + endMarker.length),
    ).toBe(customTail);
    expect(
      fs.readFileSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-change.yml"), "utf-8"),
    ).toBe(localForm);
    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"))).toBe(
      false,
    );
    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-task.yml"))).toBe(
      false,
    );
    expect(spy.calls()).toEqual([]);
  });

  it("disconnected install and upgrade expose the self-contained guide without tracker setup calls", () => {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const spy = makeGhSpy();

    const install = runCliWithEnv(["install", "--claude"], spy.env);
    expect(install.status, combinedOutput(install)).toBe(0);
    expect(normalizeQuotes(combinedOutput(install))).not.toContain(ADOPTION_SENTENCE);

    const trackersAfterInstall = fs.readFileSync(
      path.join(tmpDir, ".bkit", "trackers.md"),
      "utf-8",
    );
    expect(trackersAfterInstall).toContain("Set up the tracker");
    expect(trackersAfterInstall).toContain("How to organise work in the tracker");
    expect(trackersAfterInstall).toContain(".bkit/templates/tracker/bkit-tracker-guide.md");
    const guideCopy = fs.readFileSync(
      path.join(tmpDir, ".bkit", "templates", "tracker", "bkit-tracker-guide.md"),
      "utf-8",
    );
    expect(guideCopy).toContain("## Before changing the tracker");
    expect(guideCopy).toContain("## Issue hierarchy at a glance");

    const upgrade = runCliWithEnv(["upgrade", "--auto-apply"], spy.env);
    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
    expect(normalizeQuotes(combinedOutput(upgrade))).not.toContain(ADOPTION_SENTENCE);

    const trackersAfterUpgrade = fs.readFileSync(
      path.join(tmpDir, ".bkit", "trackers.md"),
      "utf-8",
    );
    expect(trackersAfterUpgrade).toContain("Set up the tracker");
    expect(trackersAfterUpgrade).toContain("How to organise work in the tracker");
    expect(spy.calls()).toEqual([]);
  });
});

describe("#1079 — area map migration and preservation across install and upgrade", () => {
  const bkitCliEntry = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../cli.ts",
  );

  function makeIsolatedConsumer(prefix: string): {
    dir: string;
    env: NodeJS.ProcessEnv;
    ghCalls: () => string[];
  } {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
    fs.mkdirSync(path.join(dir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const binDir = path.join(dir, ".test-bin");
    const logFile = path.join(binDir, "gh-calls.log");
    fs.mkdirSync(binDir, { recursive: true });
    fs.writeFileSync(
      path.join(binDir, "gh"),
      `#!/bin/sh\nprintf '%s\\n' "$*" >> ${JSON.stringify(logFile)}\nexit 0\n`,
      { mode: 0o755 },
    );
    return {
      dir,
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        PATH: `${binDir}:${process.env.PATH ?? ""}`,
      },
      ghCalls: () => {
        if (!fs.existsSync(logFile)) return [];
        const lines = fs.readFileSync(logFile, "utf-8").split("\n");
        return lines.filter(
          (line) => line !== "" && line !== "api repos/{owner}/{repo}/branches/main/protection",
        );
      },
    };
  }

  function runConsumerCli(dir: string, env: NodeJS.ProcessEnv, args: string[]) {
    return spawnSync(requireTsx(), [bkitCliEntry, ...args], {
      cwd: dir,
      encoding: "utf-8",
      env,
      timeout: 90_000,
    });
  }

  function writeConsumerFile(dir: string, rel: string, content: string): void {
    const abs = path.join(dir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, "utf-8");
  }

  function countOccurrences(text: string, needle: string): number {
    return needle === "" ? 0 : text.split(needle).length - 1;
  }

  function snapshotRepoBytes(dir: string): Record<string, string> {
    const out: Record<string, string> = {};
    const walk = (sub: string): void => {
      for (const ent of fs.readdirSync(path.join(dir, sub), { withFileTypes: true })) {
        if (ent.name === ".git" || ent.name === ".test-bin") continue;
        const rel = sub === "" ? ent.name : `${sub}/${ent.name}`;
        // Gitignored cloud setup doc increments `# cache-bust` on every upgrade by design (#2515).
        if (rel === ".claude/bkit-cloud.md") continue;
        if (ent.isDirectory()) walk(rel);
        else if (ent.isFile()) out[rel] = fs.readFileSync(path.join(dir, rel), "utf-8");
      }
    };
    walk("");
    return out;
  }

  function runAllFourShapes() {
    const oldConsumer = makeIsolatedConsumer("bkit-map-old-");
    const newConsumer = makeIsolatedConsumer("bkit-map-new-");
    const bothConsumer = makeIsolatedConsumer("bkit-map-both-");
    const freshConsumer = makeIsolatedConsumer("bkit-map-fresh-");
    try {
      writeConsumerFile(
        oldConsumer.dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nOld-only responsibility map.\n\n## Identity\n\nAuth boundary.\n",
      );
      writeConsumerFile(
        oldConsumer.dir,
        "docs/architecture.md",
        "# Architecture\n\nSee [identity](components.md#identity).\n",
      );
      const oldInstall = runConsumerCli(oldConsumer.dir, oldConsumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);
      const oldUpgrade = runConsumerCli(oldConsumer.dir, oldConsumer.env, [
        "upgrade",
        "--auto-apply",
      ]);

      const customNewMap =
        "# Areas\n\n## Repository purpose\n\nCustom new-only area map.\n\n## Billing\n\nLedger.\n";
      writeConsumerFile(newConsumer.dir, "docs/areas.md", customNewMap);
      const newInstall = runConsumerCli(newConsumer.dir, newConsumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);
      const newUpgrade = runConsumerCli(newConsumer.dir, newConsumer.env, [
        "upgrade",
        "--auto-apply",
      ]);

      writeConsumerFile(
        bothConsumer.dir,
        "docs/areas.md",
        "# Areas\n\n## Repository purpose\n\nShared purpose.\n\n## Identity\n\nAuth boundary.\n",
      );
      writeConsumerFile(
        bothConsumer.dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nShared purpose.\n\n## Billing\n\nInvoices boundary.\n",
      );
      const bothInstall = runConsumerCli(bothConsumer.dir, bothConsumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);
      const bothUpgrade = runConsumerCli(bothConsumer.dir, bothConsumer.env, [
        "upgrade",
        "--auto-apply",
      ]);

      const freshInstall = runConsumerCli(freshConsumer.dir, freshConsumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);

      return {
        oldStatus: [oldInstall.status, oldUpgrade.status],
        oldAreas: fs.existsSync(path.join(oldConsumer.dir, "docs/areas.md"))
          ? fs.readFileSync(path.join(oldConsumer.dir, "docs/areas.md"), "utf-8")
          : "",
        oldLegacyExists: fs.existsSync(path.join(oldConsumer.dir, "docs/components.md")),
        oldArch: fs.readFileSync(path.join(oldConsumer.dir, "docs/architecture.md"), "utf-8"),
        oldIndex: fs.readFileSync(path.join(oldConsumer.dir, ".agents/docs.md"), "utf-8"),
        customNewMap,
        newStatus: [newInstall.status, newUpgrade.status],
        newAreas: fs.readFileSync(path.join(newConsumer.dir, "docs/areas.md"), "utf-8"),
        newIndex: fs.readFileSync(path.join(newConsumer.dir, ".agents/docs.md"), "utf-8"),
        bothStatus: [bothInstall.status, bothUpgrade.status],
        bothAreas: fs.readFileSync(path.join(bothConsumer.dir, "docs/areas.md"), "utf-8"),
        bothLegacyExists: fs.existsSync(path.join(bothConsumer.dir, "docs/components.md")),
        freshStatus: freshInstall.status,
        freshAreasExists: fs.existsSync(path.join(freshConsumer.dir, "docs/areas.md")),
        freshAreas: fs.existsSync(path.join(freshConsumer.dir, "docs/areas.md"))
          ? fs.readFileSync(path.join(freshConsumer.dir, "docs/areas.md"), "utf-8")
          : "",
        freshIndex: fs.readFileSync(path.join(freshConsumer.dir, ".agents/docs.md"), "utf-8"),
      };
    } finally {
      fs.rmSync(oldConsumer.dir, { recursive: true, force: true });
      fs.rmSync(newConsumer.dir, { recursive: true, force: true });
      fs.rmSync(bothConsumer.dir, { recursive: true, force: true });
      fs.rmSync(freshConsumer.dir, { recursive: true, force: true });
    }
  }

  it("install and upgrade converge old new both and fresh map shapes", () => {
    const res = runAllFourShapes();
    expect(res.oldStatus).toEqual([0, 0]);
    expect(res.oldLegacyExists).toBe(false);
    expect(res.oldAreas).toContain("Old-only responsibility map.");
    expect(res.oldAreas).toContain("Auth boundary.");
    expect(res.oldArch).toContain("areas.md#identity");
    expect(res.oldArch).not.toContain("components.md");
    expect(countOccurrences(res.oldIndex, "| `docs/areas.md` |")).toBe(1);
    expect(res.oldIndex).not.toContain("docs/components.md");

    expect(res.newStatus).toEqual([0, 0]);
    expect(res.newAreas).toBe(res.customNewMap);
    expect(countOccurrences(res.newIndex, "| `docs/areas.md` |")).toBe(1);

    expect(res.bothStatus).toEqual([0, 0]);
    expect(res.bothLegacyExists).toBe(false);
    expect(res.bothAreas).toContain("Auth boundary.");
    expect(res.bothAreas).toContain("Invoices boundary.");

    expect(res.freshStatus).toBe(0);
    expect(res.freshAreasExists).toBe(true);
    expect(res.freshAreas).toContain("# Areas");
    expect(res.freshAreas).toContain("## Repository purpose");
    expect(countOccurrences(res.freshIndex, "| `docs/areas.md` |")).toBe(1);
  });

  function runTrackerNoneAndDeclinedScenarios() {
    const noneConsumer = makeIsolatedConsumer("bkit-map-tracker-none-");
    const declinedConsumer = makeIsolatedConsumer("bkit-map-declined-");
    try {
      writeConsumerFile(
        noneConsumer.dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nNo-tracker responsibility map.\n",
      );
      const noneInstall = runConsumerCli(noneConsumer.dir, noneConsumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);
      const noneUpgrade = runConsumerCli(noneConsumer.dir, noneConsumer.env, [
        "upgrade",
        "--auto-apply",
      ]);

      writeConsumerFile(
        declinedConsumer.dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nConnected consumer declining tracker adoption.\n",
      );
      const declinedInstall = runConsumerCli(declinedConsumer.dir, declinedConsumer.env, [
        "install",
        "--claude",
        "--tracker=github",
      ]);
      const declinedUpgrade = runConsumerCli(declinedConsumer.dir, declinedConsumer.env, [
        "upgrade",
        "--auto-apply",
      ]);
      const rulesText = fs.readFileSync(
        path.join(declinedConsumer.dir, ".agents/rules.md"),
        "utf-8",
      );
      const rulesTail = rulesText.slice(rulesText.lastIndexOf("<!-- bkit:end -->"));

      return {
        noneStatus: [noneInstall.status, noneUpgrade.status],
        noneAreas: fs.existsSync(path.join(noneConsumer.dir, "docs/areas.md"))
          ? fs.readFileSync(path.join(noneConsumer.dir, "docs/areas.md"), "utf-8")
          : "",
        noneOldExists: fs.existsSync(path.join(noneConsumer.dir, "docs/components.md")),
        noneCalls: noneConsumer.ghCalls(),
        declinedStatus: [declinedInstall.status, declinedUpgrade.status],
        declinedAreas: fs.existsSync(path.join(declinedConsumer.dir, "docs/areas.md"))
          ? fs.readFileSync(path.join(declinedConsumer.dir, "docs/areas.md"), "utf-8")
          : "",
        declinedOldExists: fs.existsSync(path.join(declinedConsumer.dir, "docs/components.md")),
        declinedRulesTail: rulesTail,
        declinedCalls: declinedConsumer.ghCalls(),
      };
    } finally {
      fs.rmSync(noneConsumer.dir, { recursive: true, force: true });
      fs.rmSync(declinedConsumer.dir, { recursive: true, force: true });
    }
  }

  it("area migration runs with no tracker and with adoption declined", () => {
    const res = runTrackerNoneAndDeclinedScenarios();
    expect(res.noneStatus).toEqual([0, 0]);
    expect(res.noneOldExists).toBe(false);
    expect(res.noneAreas).toContain("No-tracker responsibility map.");
    expect(res.noneCalls).toEqual([]);

    expect(res.declinedStatus).toEqual([0, 0]);
    expect(res.declinedOldExists).toBe(false);
    expect(res.declinedAreas).toContain("Connected consumer declining tracker adoption.");
    expect(res.declinedRulesTail).not.toContain("How to organise work in the tracker");
    expect(res.declinedCalls).toEqual([]);
  });

  it("customised local guides forms and project rules survive upgrade", () => {
    const consumer = makeIsolatedConsumer("bkit-custom-survive-");
    try {
      const install = runConsumerCli(consumer.dir, consumer.env, [
        "install",
        "--claude",
        "--tracker=github",
      ]);
      expect(install.status, combinedOutput(install)).toBe(0);

      const rulesPath = path.join(consumer.dir, ".agents/rules.md");
      const rulesBefore = fs.readFileSync(rulesPath, "utf-8");
      const endMarker = "<!-- bkit:end -->";
      const customRulesTail =
        "\n\n## Project Rules\n\n### Universal Rules\n\n#### Workflows & Process\n\n" +
        "Before creating, moving, prioritising or closing a tracker issue, apply [#42 — How to organise work in the tracker](https://github.com/acme/consumer/issues/42).\n" +
        "- Keep custom release sign-off rule.\n";
      fs.writeFileSync(
        rulesPath,
        rulesBefore.slice(0, rulesBefore.lastIndexOf(endMarker) + endMarker.length) +
          customRulesTail,
        "utf-8",
      );

      const customLegacyChangeForm = "# local change form\nname: Custom legacy change\n";
      const customFeatureForm = "# local feature form\nname: Custom adopted feature\n";
      writeConsumerFile(
        consumer.dir,
        ".github/ISSUE_TEMPLATE/bkit-change.yml",
        customLegacyChangeForm,
      );
      writeConsumerFile(consumer.dir, ".github/ISSUE_TEMPLATE/bkit-feature.yml", customFeatureForm);

      const customAreaMap =
        "# Areas\n\n## Repository purpose\n\nConsumer-authored area boundaries and evidence.\n";
      writeConsumerFile(consumer.dir, "docs/areas.md", customAreaMap);

      const docsIndexPath = path.join(consumer.dir, ".agents/docs.md");
      const docsIndexBefore = fs.readFileSync(docsIndexPath, "utf-8");
      const docsTableHead =
        "\n\n## Project Documents\n\n| Doc | Design | Plan | Build | Debug | Ship | Scope |\n" +
        "| --- | --- | --- | --- | --- | --- | --- |\n" +
        "| `docs/runbook.md` | ○ | ○ | ○ | ○ | ○ | Local operator runbook. |\n";
      fs.writeFileSync(
        docsIndexPath,
        docsIndexBefore.slice(0, docsIndexBefore.lastIndexOf(endMarker) + endMarker.length) +
          docsTableHead,
        "utf-8",
      );
      writeConsumerFile(consumer.dir, "docs/runbook.md", "# Runbook\n\nOps steps.\n");

      writeConsumerFile(
        consumer.dir,
        ".bkit/templates/tracker/bkit-tracker-guide.md",
        "> [!CAUTION]\n> **Purpose:** Old shipped guide template.\n",
      );
      writeConsumerFile(
        consumer.dir,
        ".bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml",
        "name: Old shipped change starter\n",
      );
      writeConsumerFile(
        consumer.dir,
        ".bkit/templates/docs/areas.md",
        "> Starter document.\n\n# Areas\n\nOld starter bytes.\n",
      );

      const upgrade = runConsumerCli(consumer.dir, consumer.env, ["upgrade", "--auto-apply"]);
      const out = combinedOutput(upgrade);
      expect(upgrade.status, out).toBe(0);
      expect(consumer.ghCalls()).toEqual([]);

      const rulesAfter = fs.readFileSync(rulesPath, "utf-8");
      expect(rulesAfter.slice(rulesAfter.lastIndexOf(endMarker) + endMarker.length)).toBe(
        customRulesTail,
      );
      expect(
        fs.readFileSync(path.join(consumer.dir, ".github/ISSUE_TEMPLATE/bkit-change.yml"), "utf-8"),
      ).toBe(customLegacyChangeForm);
      expect(
        fs.readFileSync(
          path.join(consumer.dir, ".github/ISSUE_TEMPLATE/bkit-feature.yml"),
          "utf-8",
        ),
      ).toBe(customFeatureForm);
      expect(fs.existsSync(path.join(consumer.dir, ".github/ISSUE_TEMPLATE/bkit-task.yml"))).toBe(
        false,
      );
      expect(fs.readFileSync(path.join(consumer.dir, "docs/areas.md"), "utf-8")).toBe(
        customAreaMap,
      );

      const docsIndexAfter = fs.readFileSync(docsIndexPath, "utf-8");
      expect(docsIndexAfter).toContain("`docs/runbook.md`");
      expect(countOccurrences(docsIndexAfter, "| `docs/areas.md` |")).toBe(1);

      expect(out).toContain("  changed: .bkit/templates/tracker/bkit-tracker-guide.md");
      expect(out).toContain("bkit-task.yml");
      expect(out).toContain("adopted at docs/areas.md, review your copy");
    } finally {
      fs.rmSync(consumer.dir, { recursive: true, force: true });
    }
  });

  it("resolved migration repeats with identical repository bytes", () => {
    const consumer = makeIsolatedConsumer("bkit-repeat-bytes-");
    try {
      writeConsumerFile(
        consumer.dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nIdempotent migration check.\n",
      );
      writeConsumerFile(
        consumer.dir,
        "docs/architecture.md",
        "# Architecture\n\nResponsibilities live in [map](components.md).\n",
      );
      const install = runConsumerCli(consumer.dir, consumer.env, [
        "install",
        "--claude",
        "--tracker=none",
      ]);
      expect(install.status, combinedOutput(install)).toBe(0);

      const firstUpgrade = runConsumerCli(consumer.dir, consumer.env, ["upgrade", "--auto-apply"]);
      expect(firstUpgrade.status, combinedOutput(firstUpgrade)).toBe(0);
      expect(fs.existsSync(path.join(consumer.dir, "docs/areas.md"))).toBe(true);
      expect(fs.existsSync(path.join(consumer.dir, "docs/components.md"))).toBe(false);

      const beforeRepeat = snapshotRepoBytes(consumer.dir);
      const repeatUpgrade = runConsumerCli(consumer.dir, consumer.env, ["upgrade", "--auto-apply"]);
      expect(repeatUpgrade.status, combinedOutput(repeatUpgrade)).toBe(0);
      expect(snapshotRepoBytes(consumer.dir)).toEqual(beforeRepeat);
    } finally {
      fs.rmSync(consumer.dir, { recursive: true, force: true });
    }
  });
});
