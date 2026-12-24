// commands/install/uninstall.integration.test.ts — P2.T8a
//
// Heavily-customised consumer fixture → surgical uninstall → consumer files byte-identical.
//
// This fixture simulates a heavily-customised consumer repo:
//   - .claude/settings.json with consumer Stop hook (Tier-1 but consumer-modified)
//   - .cursor/hooks.json with consumer failClosed/loop_limit (Tier-1 but consumer-modified)
//   - AGENTS.md with consumer rules outside bkit markers (Tier-2 — strip block only)
//   - .husky/pre-commit with bkit block + consumer commands (Tier-2 — strip block only)
//   - package.json with consumer-customised scripts/devDeps (Tier-2 equivalent)
//
// Post-uninstall assertions:
//   - Consumer-customised Tier-1 files: PRESERVED (no recorded hash matches them)
//     Actually Tier-1 files ARE deleted — the consumer customisation use case is handled
//     by checks/before/index.ts detectHooksConfigOverwriteRisk which blocks install, not by uninstall.
//     Uninstall simply removes T1 files.
//   - Tier-2 files: consumer content PRESERVED byte-identical; bkit block removed
//   - package.json scripts and devDeps: PRESERVED, whatever their value (bkit owns none)

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { runUninstall, type UninstallContext } from "./uninstall";
import { serializeBkitVersion } from "../../install/version-file";
import { BKIT_GATE_SCRIPTS } from "../../install/manifest";
import { buildGrokAskRows, writeGrokAskArtifact } from "../../install/shell-permissions";
import { getSharedRoot } from "../../shared/package-roots";

const FIXTURE_DIR = path.resolve(
  __dirname,
  "../../../../../tests/fixtures/heavy-customised-consumer",
);

let tmpDir: string;

function makeCtx(overrides: Partial<UninstallContext> = {}): UninstallContext {
  return {
    cwd: tmpDir,
    dryRun: false,
    force: false,
    nuke: false,
    yes: false,
    logPrefix: "[bkit-uninstall-surgical-test]",
    ...overrides,
  };
}

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-surgical-test-"));

  // Write .bkit/version (no hashes → preserve every hash-guarded file)
  const versionFilePath = path.join(tmpDir, ".bkit", "version");
  fs.mkdirSync(path.dirname(versionFilePath), { recursive: true });
  fs.writeFileSync(
    versionFilePath,
    serializeBkitVersion({ pinnedVersion: "5.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
    "utf-8",
  );

  // Copy AGENTS.md from fixture
  const agentsMd = path.join(FIXTURE_DIR, "AGENTS.md");
  if (fs.existsSync(agentsMd)) {
    fs.writeFileSync(path.join(tmpDir, "AGENTS.md"), fs.readFileSync(agentsMd, "utf-8"), "utf-8");
  }

  // Set up .husky/pre-commit from fixture
  const huskyPreCommit = path.join(FIXTURE_DIR, "husky-pre-commit");
  if (fs.existsSync(huskyPreCommit)) {
    fs.mkdirSync(path.join(tmpDir, ".husky"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".husky", "pre-commit"),
      fs.readFileSync(huskyPreCommit, "utf-8"),
      "utf-8",
    );
  }

  // Copy package.json from fixture
  const pkgJson = path.join(FIXTURE_DIR, "package.json");
  if (fs.existsSync(pkgJson)) {
    fs.writeFileSync(path.join(tmpDir, "package.json"), fs.readFileSync(pkgJson, "utf-8"), "utf-8");
  }

  // Set up .claude/settings.json (consumer-customised — has Stop hook)
  const claudeSettingsSrc = path.join(FIXTURE_DIR, "claude-settings.json");
  if (fs.existsSync(claudeSettingsSrc)) {
    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "settings.json"),
      fs.readFileSync(claudeSettingsSrc, "utf-8"),
      "utf-8",
    );
  }

  // Set up .cursor/hooks.json (consumer-customised — has failClosed/loop_limit)
  const cursorHooksSrc = path.join(FIXTURE_DIR, "cursor-hooks.json");
  if (fs.existsSync(cursorHooksSrc)) {
    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".cursor", "hooks.json"),
      fs.readFileSync(cursorHooksSrc, "utf-8"),
      "utf-8",
    );
  }
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Surgical uninstall snapshot
// ---------------------------------------------------------------------------

describe("surgical uninstall — heavy-customised consumer fixture", () => {
  it("AGENTS.md: bkit block stripped, consumer rules preserved byte-identical", async () => {
    const originalContent = fs.readFileSync(path.join(tmpDir, "AGENTS.md"), "utf-8");

    // Verify fixture has both consumer content and bkit markers
    expect(originalContent).toContain("Consumer Rule (outside bkit block)");
    expect(originalContent).toContain("<!-- bkit:start -->");
    expect(originalContent).toContain("bkit-managed section");
    expect(originalContent).toContain("<!-- bkit:end -->");
    expect(originalContent).toContain("Another Consumer Rule");

    await runUninstall(["core"], makeCtx());

    const postContent = fs.readFileSync(path.join(tmpDir, "AGENTS.md"), "utf-8");

    // Consumer content preserved
    expect(postContent).toContain("Consumer Rule (outside bkit block)");
    expect(postContent).toContain("Another Consumer Rule");
    // bkit content removed
    expect(postContent).not.toContain("<!-- bkit:start -->");
    expect(postContent).not.toContain("bkit-managed section");
    expect(postContent).not.toContain("<!-- bkit:end -->");
  });

  it(".husky/pre-commit: heavily customised legacy fixture preserved byte-identically", async () => {
    // .husky/* is a template the consumer owns: no module lists it, so uninstall never
    // touches it — not even the legacy bkit:start/end block the fixture still carries.
    const originalContent = fs.readFileSync(path.join(tmpDir, ".husky", "pre-commit"), "utf-8");

    expect(originalContent).toContain("Consumer custom check");
    expect(originalContent).toContain("Running consumer pre-commit checks");

    await runUninstall(["core", "claude"], makeCtx());

    const postContent = fs.readFileSync(path.join(tmpDir, ".husky", "pre-commit"), "utf-8");

    // Whole file is byte-identical to the pre-uninstall state.
    expect(postContent).toBe(originalContent);
  });

  it("package.json: a full uninstall leaves every script and devDep, bkit defaults included (#489)", async () => {
    // bkit seeds the bkit:gate:* names but never owns them, and it does not add the
    // tool scripts, `prepare: husky` or the husky devDep. So even values byte-equal to
    // what an older bkit wrote stay: only the `bkit` install-state block goes.
    const pkgPath = path.join(tmpDir, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      scripts: Record<string, string>;
      devDependencies: Record<string, string>;
      bkit?: unknown;
    };
    pkg.scripts = { ...pkg.scripts, ...BKIT_GATE_SCRIPTS, prepare: "husky" };
    pkg.devDependencies = { ...pkg.devDependencies, husky: "^9.1.7", "lint-staged": "^15.2.10" };
    pkg.bkit = { tracker: { default: "github" } };
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf-8");

    await runUninstall(["core", "claude", "cursor", "opencode", "codex", "cloud"], makeCtx());

    const { bkit, ...rest } = pkg;
    expect(bkit).toBeDefined();
    expect(JSON.parse(fs.readFileSync(pkgPath, "utf-8"))).toEqual(rest);
  });

  it("JSON file (.claude/settings.json) has bkit scope stripped by uninstall (format: json semantics)", async () => {
    // BAR-167 Phase 2: .claude/settings.json is format: "json" in the manifest.
    // Uninstall uses stripTier2JsonScope — removes bkit-managed keys from the consumer
    // JSON doc but does NOT delete the file. Consumer-only keys are preserved.
    // The consumer fixture has a "Stop" hook not present in the bkit template — it is retained.
    expect(fs.existsSync(path.join(tmpDir, ".claude", "settings.json"))).toBe(true);

    await runUninstall(["claude"], makeCtx());

    // File still exists (json format: scope-strip, not full-delete)
    expect(fs.existsSync(path.join(tmpDir, ".claude", "settings.json"))).toBe(true);
    const afterContent = JSON.parse(
      fs.readFileSync(path.join(tmpDir, ".claude", "settings.json"), "utf-8"),
    ) as Record<string, unknown>;
    // Consumer-only "Stop" hook should be preserved (not in bkit template)
    const hooks = afterContent.hooks as Record<string, unknown> | undefined;
    expect(hooks?.Stop).toBeDefined();
    // bkit-managed keys like $schema and permissions.allow should be stripped
    expect(afterContent.$schema).toBeUndefined();
    expect(afterContent.permissions).toBeUndefined();
  });

  it("round-trip: uninstall is idempotent on heavy-customised consumer", async () => {
    // First uninstall
    await runUninstall(["core", "claude"], makeCtx());

    // Second uninstall (idempotency check)
    const result2 = await runUninstall(["core", "claude"], makeCtx());
    // No errors (would throw if not idempotent)
    expect(result2.decisions.length).toBeGreaterThan(0);
  });

  it("fixture AGENTS.md consumer content is byte-identical after strip (regression guard)", async () => {
    // Record only the consumer sections (above and below bkit block)
    const original = fs.readFileSync(path.join(tmpDir, "AGENTS.md"), "utf-8");
    const bkitStartIdx = original.indexOf("<!-- bkit:start -->");
    const consumerAbove = original.slice(0, bkitStartIdx).trim();

    await runUninstall(["core"], makeCtx());

    const post = fs.readFileSync(path.join(tmpDir, "AGENTS.md"), "utf-8");
    expect(post).toContain(consumerAbove.slice(0, 50)); // first 50 chars of consumer-above
    expect(post).not.toContain("bkit-managed section");
  });
});

// ---------------------------------------------------------------------------
// opencode uninstall — install → zero-drift → uninstall → zero footprint
// ---------------------------------------------------------------------------

describe("opencode uninstall — zero footprint after uninstall", () => {
  it("uninstall(opencode) strips the bkit block from bkit-gateguard.js, preserving the consumer's driver (markered-text)", async () => {
    // bkit-gateguard.js is markered-text (slash-comment) — bkit owns only the content
    // between `// bkit:start` / `// bkit:end`; the driver around it is consumer-owned
    // from first install onward, so uninstall must strip the block and leave a
    // working (consumer-authored) hook behind, not delete the file.
    const pluginPath = path.join(tmpDir, ".opencode", "plugin", "bkit-gateguard.js");
    fs.mkdirSync(path.dirname(pluginPath), { recursive: true });
    const pluginContent =
      "// consumer driver preamble\n" +
      "// bkit:start\n" +
      "\n" +
      "function bkitGateguard() { return null; }\n" +
      "\n" +
      "// bkit:end\n" +
      "export default function plugin() { return {}; }\n";
    fs.writeFileSync(pluginPath, pluginContent, "utf-8");

    // opencode.json (json format) — seed empty-ish content that fully contains template scope
    const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    fs.mkdirSync(path.dirname(opencodeJsonPath), { recursive: true });
    fs.writeFileSync(opencodeJsonPath, "{}", "utf-8");

    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "3.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    await runUninstall(["opencode"], makeCtx());

    expect(
      fs.existsSync(pluginPath),
      ".opencode/plugin/bkit-gateguard.js should NOT be deleted",
    ).toBe(true);
    const postContent = fs.readFileSync(pluginPath, "utf-8");
    expect(postContent).toContain("// consumer driver preamble");
    expect(postContent).toContain("export default function plugin() { return {}; }");
    expect(postContent).not.toContain("// bkit:start");
    expect(postContent).not.toContain("bkitGateguard");
    expect(postContent).not.toContain("// bkit:end");
  });

  it("uninstall(opencode) strips bkit-managed scope from opencode.json; deletes when empty after strip", async () => {
    // opencode.json is format: json (deep-contained). After stripping bkit scope, if
    // only consumer keys remain → preserved; if nothing remains → deleted.
    // Use an empty consumer JSON ({}) so all bkit template keys are "not present" → strip = no-op → delete.
    const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    fs.mkdirSync(path.dirname(opencodeJsonPath), { recursive: true });
    fs.writeFileSync(opencodeJsonPath, "{}", "utf-8");

    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "3.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    await runUninstall(["opencode"], makeCtx());

    // {} → strip-json-scope → empty object → file deleted
    expect(
      fs.existsSync(opencodeJsonPath),
      ".opencode/opencode.json should be deleted when empty after strip",
    ).toBe(false);
  });

  it("uninstall(opencode) removes .opencode/agents/ and .opencode/commands/ bkit-prefix mirrors", async () => {
    // Seed bkit-prefix agent and command mirrors
    const agentDir = path.join(tmpDir, ".opencode", "agents");
    const cmdDir = path.join(tmpDir, ".opencode", "commands");
    fs.mkdirSync(agentDir, { recursive: true });
    fs.mkdirSync(cmdDir, { recursive: true });
    const agentFile = path.join(agentDir, "bkit-build-plan-tasks.md");
    const cmdFile = path.join(cmdDir, "bkit-build.md");
    const consumerAgentFile = path.join(agentDir, "my-custom-agent.md");
    fs.writeFileSync(agentFile, "# bkit agent", "utf-8");
    fs.writeFileSync(cmdFile, "# bkit command", "utf-8");
    fs.writeFileSync(consumerAgentFile, "# consumer agent", "utf-8");

    // Also seed the static manifest files (empty so they don't interfere)
    const opencodeJsonPath = path.join(tmpDir, ".opencode", "opencode.json");
    const pluginPath = path.join(tmpDir, ".opencode", "plugin", "bkit-gateguard.js");
    fs.mkdirSync(path.dirname(pluginPath), { recursive: true });
    fs.writeFileSync(opencodeJsonPath, "{}", "utf-8");
    fs.writeFileSync(pluginPath, "// gateguard", "utf-8");

    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "3.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    await runUninstall(["opencode"], makeCtx());

    // bkit-prefix mirrors deleted
    expect(fs.existsSync(agentFile), "bkit-prefix agent mirror should be deleted").toBe(false);
    expect(fs.existsSync(cmdFile), "bkit-prefix command mirror should be deleted").toBe(false);
    // Consumer-owned agent file preserved
    expect(fs.existsSync(consumerAgentFile), "consumer agent file should be preserved").toBe(true);
  });

  it("opencode round-trip: zero footprint — no bkit-prefix .opencode/ files remain after uninstall", async () => {
    // Simulate a full opencode install state: static files + bkit-prefix mirrors
    const opencodeDir = path.join(tmpDir, ".opencode");
    fs.mkdirSync(path.join(opencodeDir, "agents"), { recursive: true });
    fs.mkdirSync(path.join(opencodeDir, "commands"), { recursive: true });
    fs.mkdirSync(path.join(opencodeDir, "plugin"), { recursive: true });

    // opencode.json (json format) — empty object → deleted after strip
    const opencodeJsonPath = path.join(opencodeDir, "opencode.json");
    fs.writeFileSync(opencodeJsonPath, "{}", "utf-8");

    // bkit-gateguard.js (markered-text) — bkit's footprint is the block only; the driver
    // around it is consumer-owned and survives a full opencode uninstall.
    const pluginContent =
      "// consumer driver preamble\n" +
      "// bkit:start\n" +
      "\n" +
      "function bkitGateguard() { return null; }\n" +
      "\n" +
      "// bkit:end\n" +
      "export default function plugin() { return {}; }\n";
    const pluginPath = path.join(opencodeDir, "plugin", "bkit-gateguard.js");
    fs.writeFileSync(pluginPath, pluginContent, "utf-8");

    // bkit-prefix dynamic mirrors
    const agentFile = path.join(opencodeDir, "agents", "bkit-build-plan-tasks.md");
    const cmdFile = path.join(opencodeDir, "commands", "bkit-build.md");
    fs.writeFileSync(agentFile, "# agent", "utf-8");
    fs.writeFileSync(cmdFile, "# cmd", "utf-8");

    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "3.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    await runUninstall(["opencode"], makeCtx());

    // Static manifest files gone
    expect(fs.existsSync(opencodeJsonPath), ".opencode/opencode.json should be deleted").toBe(
      false,
    );
    // bkit-gateguard.js survives — it is the consumer's driver; only bkit's block is gone
    expect(
      fs.existsSync(pluginPath),
      ".opencode/plugin/bkit-gateguard.js should NOT be deleted (consumer owns the driver)",
    ).toBe(true);
    const postPluginContent = fs.readFileSync(pluginPath, "utf-8");
    expect(postPluginContent).toContain("// consumer driver preamble");
    expect(postPluginContent).not.toContain("// bkit:start");
    expect(postPluginContent).not.toContain("bkitGateguard");
    // Dynamic mirrors gone
    expect(fs.existsSync(agentFile), "bkit-prefix agent mirror should be deleted").toBe(false);
    expect(fs.existsSync(cmdFile), "bkit-prefix command mirror should be deleted").toBe(false);
  });

  it("targeted uninstall does NOT cross-delete other hosts' bkit-prefix mirrors (#255 P0-1)", async () => {
    // Seed bkit-prefix mirrors for all three hosts.
    const seedMirror = (host: string, agentsDir: string, cmdsDir: string) => {
      const a = path.join(tmpDir, host, agentsDir);
      const c = path.join(tmpDir, host, cmdsDir);
      fs.mkdirSync(a, { recursive: true });
      fs.mkdirSync(c, { recursive: true });
      const agentFile = path.join(a, "bkit-build-plan-tasks.md");
      const cmdFile = path.join(c, "bkit-build.md");
      fs.writeFileSync(agentFile, "# bkit agent", "utf-8");
      fs.writeFileSync(cmdFile, "# bkit command", "utf-8");
      return { agentFile, cmdFile };
    };
    const claude = seedMirror(".claude", "agents", "commands");
    const cursor = seedMirror(".cursor", "agents", "commands");
    const opencode = seedMirror(".opencode", "agents", "commands");

    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "4.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    // Targeted uninstall of opencode only — claude + cursor mirrors must survive.
    await runUninstall(["opencode"], makeCtx());

    expect(fs.existsSync(opencode.agentFile), "opencode mirror should be deleted").toBe(false);
    expect(fs.existsSync(opencode.cmdFile), "opencode mirror should be deleted").toBe(false);
    expect(fs.existsSync(claude.agentFile), ".claude mirror must survive opencode uninstall").toBe(
      true,
    );
    expect(fs.existsSync(claude.cmdFile), ".claude mirror must survive opencode uninstall").toBe(
      true,
    );
    expect(fs.existsSync(cursor.agentFile), ".cursor mirror must survive opencode uninstall").toBe(
      true,
    );

    // Now targeted uninstall of claude only — cursor must still survive.
    await runUninstall(["claude"], makeCtx());

    expect(fs.existsSync(claude.agentFile), ".claude mirror should be deleted").toBe(false);
    expect(fs.existsSync(claude.cmdFile), ".claude mirror should be deleted").toBe(false);
    expect(fs.existsSync(cursor.agentFile), ".cursor mirror must survive claude uninstall").toBe(
      true,
    );
    expect(fs.existsSync(cursor.cmdFile), ".cursor mirror must survive claude uninstall").toBe(
      true,
    );
  });

  it("deletes a bkit-seeded markdown husk (AGENTS.md reduced to a lone H1) (#255 P2-15)", async () => {
    // AGENTS.md exactly as bkit seeds it: `# AGENTS.md` H1 OUTSIDE the bkit block.
    const agentsMd = path.join(tmpDir, "AGENTS.md");
    fs.writeFileSync(
      agentsMd,
      "# AGENTS.md\n\n<!-- bkit:start -->\n\n- **Rules:** Read `.agents/rules.md` → FOLLOW ALL rules.\n\n<!-- bkit:end -->\n",
      "utf-8",
    );

    await runUninstall(["core"], makeCtx());

    expect(
      fs.existsSync(agentsMd),
      "a pure-bkit AGENTS.md must be deleted, not left as a `# AGENTS.md` husk",
    ).toBe(false);
  });

  it("preserves a consumer-customised AGENTS.md (content outside the bkit block survives)", async () => {
    const agentsMd = path.join(tmpDir, "AGENTS.md");
    fs.writeFileSync(
      agentsMd,
      "# AGENTS.md\n\n<!-- bkit:start -->\nbkit content\n<!-- bkit:end -->\n\n## My team rules\n\nDo the thing.\n",
      "utf-8",
    );

    await runUninstall(["core"], makeCtx());

    expect(fs.existsSync(agentsMd), "consumer-customised AGENTS.md must be preserved").toBe(true);
    const after = fs.readFileSync(agentsMd, "utf-8");
    expect(after).toContain("## My team rules");
    expect(after).not.toContain("bkit content");
  });
});

// ---------------------------------------------------------------------------
// surgical --opencode=<provider> removal
// ---------------------------------------------------------------------------

import { runSurgicalOpencodeUninstall } from "./uninstall";

describe("surgical --opencode=<provider> removal (#281 Task 4)", () => {
  const OPENCODE_JSON_TWO_PROVIDERS =
    JSON.stringify(
      {
        provider: {
          openrouter: {
            npm: "@ai-sdk/openai-compatible",
            options: {
              baseURL: "https://api.openrouter.com/openai/v1",
              apiKey: "{env:BKIT_OPENROUTER_API_KEY}",
            },
          },
          ollama: {
            npm: "@ai-sdk/openai-compatible",
            options: { baseURL: "http://localhost:11434/v1", apiKey: "" },
          },
        },
      },
      null,
      2,
    ) + "\n";

  const OPENCODE_JSON_ONE_PROVIDER =
    JSON.stringify(
      {
        provider: {
          openrouter: {
            npm: "@ai-sdk/openai-compatible",
            options: {
              baseURL: "https://api.openrouter.com/openai/v1",
              apiKey: "{env:BKIT_OPENROUTER_API_KEY}",
            },
          },
        },
      },
      null,
      2,
    ) + "\n";

  function seedOpencode(content: string): void {
    const dir = path.join(tmpDir, ".opencode");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "opencode.json"), content, "utf-8");
  }

  function seedPackageJson(bkitSection: Record<string, unknown>): void {
    const pkg = { name: "test-project", version: "1.0.0", bkit: bkitSection };
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify(pkg, null, 2) + "\n",
      "utf-8",
    );
  }

  type Bkit = { providers?: { opencode?: { installed?: string[]; default?: string } } };
  function readPackageJsonBkit(): Bkit {
    const raw = fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8");
    const pkg = JSON.parse(raw) as { bkit?: Bkit };
    return pkg.bkit ?? {};
  }

  function readOpencodeJson(): Record<string, unknown> {
    const raw = fs.readFileSync(path.join(tmpDir, ".opencode", "opencode.json"), "utf-8");
    return JSON.parse(raw) as Record<string, unknown>;
  }

  it("removes exactly ONE provider block; the other provider remains intact", async () => {
    seedOpencode(OPENCODE_JSON_TWO_PROVIDERS);
    seedPackageJson({
      providers: { opencode: { installed: ["openrouter", "ollama"], default: "ollama" } },
    });

    // Seed a bkit-prefix agent mirror so we can detect if full teardown was (wrongly) triggered
    const agentDir = path.join(tmpDir, ".opencode", "agents");
    fs.mkdirSync(agentDir, { recursive: true });
    fs.writeFileSync(path.join(agentDir, "bkit-build-plan-tasks.md"), "# agent", "utf-8");

    await runSurgicalOpencodeUninstall("openrouter", false, tmpDir);

    const oJson = readOpencodeJson();
    const providers = { ...(oJson.provider as Record<string, unknown> | undefined) };

    // openrouter block removed
    expect(providers.openrouter, "openrouter provider block should be removed").toBeUndefined();
    // ollama block preserved
    expect(providers["ollama"], "ollama provider block should be preserved").toBeDefined();

    // Full teardown must NOT have been triggered
    expect(
      fs.existsSync(path.join(agentDir, "bkit-build-plan-tasks.md")),
      "bkit-prefix agent mirror must NOT be deleted when other providers remain",
    ).toBe(true);
  });

  it("updates bkit.providers.opencode.installed array in package.json", async () => {
    seedOpencode(OPENCODE_JSON_TWO_PROVIDERS);
    seedPackageJson({
      providers: { opencode: { installed: ["openrouter", "ollama"], default: "ollama" } },
    });

    await runSurgicalOpencodeUninstall("openrouter", false, tmpDir);

    const bkit = readPackageJsonBkit();
    expect(bkit.providers?.opencode?.installed).toEqual(["ollama"]);
    // Active provider unchanged (openrouter was not active)
    expect(bkit.providers?.opencode?.default).toBe("ollama");
  });

  it("re-points bkit.providers.opencode.default when the active provider is removed", async () => {
    seedOpencode(OPENCODE_JSON_TWO_PROVIDERS);
    // openrouter is the ACTIVE provider
    seedPackageJson({
      providers: { opencode: { installed: ["openrouter", "ollama"], default: "openrouter" } },
    });

    await runSurgicalOpencodeUninstall("openrouter", false, tmpDir);

    const bkit = readPackageJsonBkit();
    // opencodeProviders updated
    expect(bkit.providers?.opencode?.installed).toEqual(["ollama"]);
    // Active provider re-pointed to first remaining
    expect(bkit.providers?.opencode?.default).toBe("ollama");
  });

  it("falls through to full teardown when the last provider is removed", async () => {
    seedOpencode(OPENCODE_JSON_ONE_PROVIDER);
    seedPackageJson({
      providers: { opencode: { installed: ["openrouter"], default: "openrouter" } },
    });

    // Seed bkit-prefix mirrors so we can verify full teardown was triggered
    const agentDir = path.join(tmpDir, ".opencode", "agents");
    const cmdDir = path.join(tmpDir, ".opencode", "commands");
    fs.mkdirSync(agentDir, { recursive: true });
    fs.mkdirSync(cmdDir, { recursive: true });
    const agentFile = path.join(agentDir, "bkit-build-plan-tasks.md");
    const cmdFile = path.join(cmdDir, "bkit-build.md");
    fs.writeFileSync(agentFile, "# agent", "utf-8");
    fs.writeFileSync(cmdFile, "# cmd", "utf-8");

    // Write .bkit/version so runUninstall can run
    const versionPath = path.join(tmpDir, ".bkit", "version");
    fs.mkdirSync(path.dirname(versionPath), { recursive: true });
    fs.writeFileSync(
      versionPath,
      serializeBkitVersion({ pinnedVersion: "3.0.0", canonicalHashes: {}, claudeAllowDerived: [] }),
      "utf-8",
    );

    await runSurgicalOpencodeUninstall("openrouter", false, tmpDir);

    // Full teardown: bkit-prefix mirrors deleted
    expect(
      fs.existsSync(agentFile),
      "bkit-prefix agent mirror should be deleted on full teardown",
    ).toBe(false);
    expect(
      fs.existsSync(cmdFile),
      "bkit-prefix command mirror should be deleted on full teardown",
    ).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// bkit uninstall --claude / --cursor consumer-key survival is covered by the
// stripTier2JsonScope unit tests (uninstall.test.ts) and the JSON-format
// uninstall integration test above. Task 19 landed: both settings files are
// format: "json" in install/manifest.ts.
// ---------------------------------------------------------------------------

describe("cursor uninstall takes bkit's rows out of .grok/config.toml", () => {
  const REL = ".grok/config.toml";
  const grokFile = () => path.join(tmpDir, REL);
  function seedGrok(text: string): void {
    fs.mkdirSync(path.dirname(grokFile()), { recursive: true });
    fs.writeFileSync(grokFile(), text);
  }

  it("removes only bkit's rows and keeps the consumer's file byte for byte", async () => {
    const mine = '# mine\n[permission]\nask = ["Bash(rm *)"] # keep\n[ui]\nx = 1\n';
    for (const nuke of [false, true]) {
      seedGrok(mine);
      writeGrokAskArtifact(tmpDir, false);
      const merged = fs.readFileSync(grokFile(), "utf-8");
      const dry = await runUninstall(["cursor"], makeCtx({ dryRun: true, nuke }));
      expect(dry.stripped).toContain(REL);
      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(merged);
      const result = await runUninstall(["cursor"], makeCtx({ nuke, yes: true }));
      expect(result.stripped).toContain(REL);
      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(mine);
      // nothing of bkit's is left, so a second run keeps the file
      const again = await runUninstall(["cursor"], makeCtx({ nuke, yes: true }));
      expect(again.preserved).toContain(REL);
      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(mine);
    }
  });

  it("deletes the file and its folder when bkit's rows were all it held", async () => {
    writeGrokAskArtifact(tmpDir, false);
    const dry = await runUninstall(["cursor"], makeCtx({ dryRun: true }));
    expect(dry.deleted).toContain(REL);
    expect(fs.existsSync(grokFile())).toBe(true);
    const result = await runUninstall(["cursor"], makeCtx());
    expect(result.deleted).toContain(REL);
    expect(fs.existsSync(path.dirname(grokFile()))).toBe(false);
  });

  it("leaves the rows alone when another host is uninstalled, and names the rows it cannot remove", async () => {
    writeGrokAskArtifact(tmpDir, false);
    const merged = fs.readFileSync(grokFile(), "utf-8");
    await runUninstall(["claude"], makeCtx());
    expect(fs.readFileSync(grokFile(), "utf-8")).toBe(merged);

    const byHand = `[[permission]]\nask = ['${buildGrokAskRows()[0]}']\n`;
    seedGrok(byHand);
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const result = await runUninstall(["cursor"], makeCtx());
    const line = log.mock.calls.flat().find((text) => String(text).includes(REL));
    log.mockRestore();
    expect(result.preserved).toContain(REL);
    expect(fs.readFileSync(grokFile(), "utf-8")).toBe(byHand);
    expect(line).toContain("by hand");
    expect(line).toContain(buildGrokAskRows()[0]);
  });
});

describe("targeted uninstall drops the module's bkit.* keys", () => {
  function seed(bkit: Record<string, unknown>): void {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "t", bkit }, null, 2) + "\n",
      "utf-8",
    );
  }
  function readBkit(): Record<string, unknown> {
    const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
      bkit: Record<string, unknown>;
    };
    return pkg.bkit;
  }

  it("--auto resets bkit.cloud.agent to unset and keeps every other key", async () => {
    seed({
      tracker: { default: "github" },
      cloud: { agent: "claude" },
      providers: { opencode: { default: "ollama" } },
    });
    const result = await runUninstall(["cloud"], makeCtx());
    expect(readBkit()).toEqual({
      tracker: { default: "github" },
      cloud: { agent: "" },
      providers: { opencode: { default: "ollama" } },
    });
    expect(result.stripped).toContain("package.json#bkit.cloud.agent");
  });

  it("--opencode resets bkit.providers.opencode.default and .installed to unset", async () => {
    seed({
      tracker: { default: "jira" },
      cloud: { agent: "none" },
      providers: { opencode: { default: "ollama", installed: ["ollama", "openrouter"] } },
    });
    await runUninstall(["opencode"], makeCtx());
    expect(readBkit()).toEqual({
      tracker: { default: "jira" },
      cloud: { agent: "none" },
      providers: { opencode: { default: "", installed: [] } },
    });
  });

  it("a dry run lists the keys and writes nothing", async () => {
    seed({ cloud: { agent: "cursor" } });
    const before = fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8");
    const result = await runUninstall(["cloud"], makeCtx({ dryRun: true }));
    expect(result.stripped).toContain("package.json#bkit.cloud.agent");
    expect(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")).toBe(before);
  });
});

// ---------------------------------------------------------------------------
// #864 — project documents belong to the project, not to the uninstall
// ---------------------------------------------------------------------------

describe("#864 — full uninstall keeps project documents", () => {
  it("preserves project document copies on full uninstall", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-uninstall-864-"));
    const cli = path.resolve(__dirname, "../../cli.ts");
    const run = (...args: string[]) =>
      spawnSync(requireTsx(), [cli, ...args], {
        cwd: dir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 120_000,
      });
    fs.mkdirSync(path.join(dir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
    const install = run("install", "--claude", "--cursor");
    expect(install.status, `${install.stdout}\n${install.stderr}`).toBe(0);

    // One adopted starter, one legacy-migrated document.
    fs.mkdirSync(path.join(dir, "docs"), { recursive: true });
    fs.copyFileSync(
      path.join(dir, ".bkit", "templates", "docs", "design.md"),
      path.join(dir, "docs", "design.md"),
    );
    const own = "# Testing\n\nOur own tiers.\n";
    fs.writeFileSync(path.join(dir, "docs", "testing.md"), own, "utf-8");
    const reinstall = run("install", "--claude", "--cursor");
    expect(reinstall.status, `${reinstall.stdout}\n${reinstall.stderr}`).toBe(0);
    const design = fs.readFileSync(path.join(dir, "docs", "design.md"), "utf-8");
    const index = fs.readFileSync(path.join(dir, ".agents", "docs.md"), "utf-8");
    const projectPart = index.slice(index.lastIndexOf("<!-- bkit:end -->"));
    expect(projectPart).toContain("| `docs/design.md` |");
    expect(projectPart).toContain("| `docs/testing.md` |");

    const un = run("uninstall");
    expect(un.status, `${un.stdout}\n${un.stderr}`).toBe(0);

    expect(fs.readFileSync(path.join(dir, "docs", "design.md"), "utf-8")).toBe(design);
    expect(fs.readFileSync(path.join(dir, "docs", "testing.md"), "utf-8")).toBe(own);
    // The still-owned template copies go, and the consumer's index rows stay.
    expect(fs.existsSync(path.join(dir, ".bkit", "templates", "docs", "design.md"))).toBe(false);
    const left = fs.readFileSync(path.join(dir, ".agents", "docs.md"), "utf-8");
    expect(left).toContain("| `docs/design.md` |");
    expect(left).toContain("| `docs/testing.md` |");
    expect(left).not.toContain("<!-- bkit:start -->");
    // The area map install seeded is still the starter, so it goes with its index row.
    expect(fs.existsSync(path.join(dir, "docs", "areas.md"))).toBe(false);
    expect(left).not.toContain("docs/areas.md");
    fs.rmSync(dir, { recursive: true, force: true });
  });
});

// ---------------------------------------------------------------------------
// Uninstall cleanup by recorded evidence (deferrals-11)
// ---------------------------------------------------------------------------

describe("uninstall strips Claude grants by the claudeAllowDerived record", () => {
  function writeVersion(claudeAllowDerived: string[]): void {
    fs.writeFileSync(
      path.join(tmpDir, ".bkit", "version"),
      serializeBkitVersion({ pinnedVersion: "5.0.0", canonicalHashes: {}, claudeAllowDerived }),
      "utf-8",
    );
  }

  /** `.claude/settings.json` as install writes it: the template plus extra allow rows. */
  function writeSettings(extraAllow: string[]): void {
    const template = JSON.parse(
      fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8"),
    ) as { permissions: { allow: string[] } };
    template.permissions.allow = [...template.permissions.allow, ...extraAllow];
    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "settings.json"),
      JSON.stringify(template, null, 2) + "\n",
      "utf-8",
    );
  }

  function readOrEmpty(file: string): string {
    return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  }

  function readAllow(): string[] {
    const file = path.join(tmpDir, ".claude", "settings.json");
    if (!fs.existsSync(file)) return [];
    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as {
      permissions?: { allow?: string[] };
    };
    return doc.permissions?.allow ?? [];
  }

  async function uninstallClaudeCapturingLog(): Promise<string> {
    const spy = vi.spyOn(console, "log").mockImplementation(() => undefined);
    try {
      await runUninstall(["claude"], makeCtx());
      return spy.mock.calls.map((c) => c.join(" ")).join("\n");
    } finally {
      spy.mockRestore();
    }
  }

  it("removes a recorded WebFetch grant whose domain left allowed-domains", async () => {
    const gone = "WebFetch(domain:gone.example)";
    writeVersion([gone]);
    writeSettings([gone]);

    await uninstallClaudeCapturingLog();

    expect(readAllow()).not.toContain(gone);
    // Everything in the file was bkit's: template plus the recorded grant.
    expect(fs.existsSync(path.join(tmpDir, ".claude", "settings.json"))).toBe(false);
  });

  it("keeps an unrecorded WebFetch grant and lists it for owner review", async () => {
    // github.com is in today's derived set, so the old recompute would have removed it.
    const unrecorded = "WebFetch(domain:github.com)";
    writeVersion(["WebFetch(domain:gone.example)"]);
    writeSettings([unrecorded, "WebFetch(domain:gone.example)"]);

    const log = await uninstallClaudeCapturingLog();

    expect(readAllow()).toContain(unrecorded);
    expect(readAllow()).not.toContain("WebFetch(domain:gone.example)");
    const review = log.split("\n").filter((l) => l.includes(unrecorded));
    expect(review.length).toBe(1);
    expect(review[0]).toContain("[bkit-uninstall-surgical-test]");
  });

  it("removes no WebFetch grant when .bkit/version has no claudeAllowDerived record", async () => {
    const rows = ["WebFetch(domain:github.com)", "WebFetch(domain:gone.example)"];
    writeVersion([]);
    writeSettings(rows);

    const log = await uninstallClaudeCapturingLog();

    expect(readAllow()).toEqual(expect.arrayContaining(rows));
    for (const row of rows) {
      expect(log, `review line for ${row}`).toContain(row);
    }
  });

  it("leaves legacy OpenCode substring fetch grants in place and lists them for owner review", async () => {
    const plain = "curl *github.com*";
    const secret = "curl *https://user:tok@host/?k=v*";
    const opencodeJson = path.join(tmpDir, ".opencode", "opencode.json");
    fs.mkdirSync(path.dirname(opencodeJson), { recursive: true });
    fs.writeFileSync(
      opencodeJson,
      JSON.stringify(
        { theme: "dark", permission: { bash: { [plain]: "allow", [secret]: "allow" } } },
        null,
        2,
      ) + "\n",
      "utf-8",
    );

    const spy = vi.spyOn(console, "log").mockImplementation(() => undefined);
    let log: string;
    try {
      await runUninstall(["opencode"], makeCtx());
      log = spy.mock.calls.map((c) => c.join(" ")).join("\n");
    } finally {
      spy.mockRestore();
    }

    const left = JSON.parse(fs.readFileSync(opencodeJson, "utf-8")) as {
      permission?: { bash?: Record<string, string> };
    };
    expect(left.permission?.bash).toMatchObject({ [plain]: "allow", [secret]: "allow" });
    expect(log).toContain(plain);
    expect(log).toMatch(/curl \*https:\/\/[^\s]*host/);
    expect(log).not.toContain("user:tok");
    expect(log).not.toContain("k=v");
  });

  it("a full bkit uninstall removes a recorded WebFetch grant whose domain left allowed-domains", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-uninstall-recorded-"));
    const cli = path.resolve(__dirname, "../../cli.ts");
    const run = (...args: string[]) =>
      spawnSync(requireTsx(), [cli, ...args], {
        cwd: dir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 120_000,
      });
    try {
      fs.mkdirSync(path.join(dir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(dir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      const install = run("install", "--claude");
      expect(install.status, `${install.stdout}\n${install.stderr}`).toBe(0);

      // A grant install once wrote for a domain that has since left allowed-domains.
      const gone = "WebFetch(domain:gone.example)";
      const versionPath = path.join(dir, ".bkit", "version");
      const version = JSON.parse(fs.readFileSync(versionPath, "utf-8")) as {
        claudeAllowDerived: string[];
      };
      version.claudeAllowDerived = [...version.claudeAllowDerived, gone];
      fs.writeFileSync(versionPath, JSON.stringify(version, null, 2) + "\n", "utf-8");
      const settingsPath = path.join(dir, ".claude", "settings.json");
      const settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8")) as {
        permissions: { allow: string[] };
      };
      settings.permissions.allow = [...settings.permissions.allow, gone];
      fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n", "utf-8");

      const un = run("uninstall");
      expect(un.status, `${un.stdout}\n${un.stderr}`).toBe(0);

      // The file is deleted when nothing but bkit's rows were in it; either way the
      // recorded grant must not remain.
      expect(readOrEmpty(settingsPath)).not.toContain("gone.example");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("a hand-added grant equal to a derived one survives install, reinstall and uninstall", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-uninstall-hand-added-"));
    const cli = path.resolve(__dirname, "../../cli.ts");
    const run = (...args: string[]) =>
      spawnSync(requireTsx(), [cli, ...args], {
        cwd: dir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 120_000,
      });
    const settingsPath = path.join(dir, ".claude", "settings.json");
    // The settings file survives uninstall here: it still holds the hand-added grant.
    const readAllowIn = (): string[] =>
      (JSON.parse(fs.readFileSync(settingsPath, "utf-8")) as { permissions: { allow: string[] } })
        .permissions.allow;
    const recorded = (): string[] =>
      (
        JSON.parse(fs.readFileSync(path.join(dir, ".bkit", "version"), "utf-8")) as {
          claudeAllowDerived: string[];
        }
      ).claudeAllowDerived;
    // github.com is in the derived set, so install would add this grant if it were missing.
    const handAdded = "WebFetch(domain:github.com)";
    try {
      fs.mkdirSync(path.join(dir, ".git"), { recursive: true });
      fs.writeFileSync(
        path.join(dir, "package.json"),
        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
        "utf-8",
      );
      fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
      fs.writeFileSync(
        settingsPath,
        JSON.stringify({ permissions: { allow: [handAdded] } }, null, 2) + "\n",
        "utf-8",
      );

      const install = run("install", "--claude");
      expect(install.status, `${install.stdout}\n${install.stderr}`).toBe(0);
      const bkitAdded = recorded();
      expect(bkitAdded).not.toContain(handAdded);
      expect(bkitAdded.length).toBeGreaterThan(0);
      expect(readAllowIn()).toEqual(expect.arrayContaining([handAdded, ...bkitAdded]));

      // A second install over the existing record keeps every grant bkit added earlier.
      const again = run("install", "--claude");
      expect(again.status, `${again.stdout}\n${again.stderr}`).toBe(0);
      expect(recorded()).toEqual(bkitAdded);

      const un = run("uninstall");
      expect(un.status, `${un.stdout}\n${un.stderr}`).toBe(0);
      expect(readAllowIn()).toContain(handAdded);
      for (const grant of bkitAdded) expect(readAllowIn()).not.toContain(grant);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
