// install/modules/claude.test.ts — Unit tests for the claude module.

import * as fs from "node:fs";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as os from "node:os";
import {
  applyClaudeAutoCompactWindow,
  enrichClaudeSettingsAllows,
  isAutoCompactWindowOnlyDiff,
  renderClaudeAgentsCommands,
} from "./claude";
import type { ModuleContext } from "./index";
import type { WriteSet } from "../write";
import { resolveNetworkAllowlist } from "../cloud-env";
import type { PreflightFinding } from "../../checks/before/index";
import { CONFIG_DEFAULTS } from "../../shared/settings";
import { getBkitDocsRoot } from "../../shared/package-roots";
import {
  extendLookupsWithRaised,
  parseAgentEffortLookup,
  parseAnthropicModelLookup,
  parseEffortMap,
} from "../../render/models";

describe("enrichClaudeSettingsAllows — recording contract and prune (T8, T15)", () => {
  let dir: string;
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-webfetch-"));
    fs.mkdirSync(path.join(dir, ".claude"), { recursive: true });
    fs.mkdirSync(path.join(dir, ".bkit"), { recursive: true });
  });
  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

  const settings = () => path.join(dir, ".claude", "settings.json");
  const writeSettings = (allow: unknown) =>
    fs.writeFileSync(settings(), JSON.stringify({ permissions: { allow } }, null, 2));
  const writeVersion = (claudeAllowDerived: string[]) =>
    fs.writeFileSync(
      path.join(dir, ".bkit", "version"),
      JSON.stringify({
        pinnedVersion: "4.12.0",
        canonicalHashes: {},
        claudeAllowDerived,
      }),
    );
  const derived = () => resolveNetworkAllowlist(dir).map((d) => `WebFetch(domain:${d})`);
  const run = (dryRun = false, ws: WriteSet = { writes: [] }, adv: PreflightFinding[] = []) => ({
    ret: enrichClaudeSettingsAllows(settings(), dir, dryRun, ws, adv),
    ws,
    adv,
  });

  // --- T8: the four "not determined" rows all return null and touch no record ---
  it("returns null when the settings file is absent", () => {
    fs.rmSync(settings(), { force: true });
    expect(run().ret).toBeNull();
  });

  it("returns null on unparseable JSON", () => {
    fs.writeFileSync(settings(), "{ not json");
    expect(run().ret).toBeNull();
  });

  it("returns null when allow is not an array", () => {
    writeSettings({ nope: true });
    expect(run().ret).toBeNull();
  });

  it("returns null under dryRun, and leaves the file untouched", () => {
    writeSettings([]);
    const before = fs.readFileSync(settings(), "utf-8");
    expect(run(true).ret).toBeNull();
    expect(fs.readFileSync(settings(), "utf-8")).toBe(before);
  });

  // --- T8: the determined rows ---
  it("returns the recorded set on a steady-state no-op run", () => {
    writeSettings(derived());
    writeVersion(derived());
    expect(run().ret).toEqual(derived());
  });

  it("records only the grants it adds, never one the settings file already had", () => {
    const [handAdded, ...rest] = derived();
    writeSettings([handAdded]);
    expect(run().ret).toEqual(rest);
  });

  it("keeps recording a grant it added earlier and still derives", () => {
    const [earlier, ...rest] = derived();
    writeSettings([earlier]);
    writeVersion([earlier]);
    expect(run().ret).toEqual([earlier, ...rest]);
  });

  it("removes only grants it recorded writing that the derived set no longer wants", () => {
    const stale = "WebFetch(domain:gone.example)";
    writeSettings([...derived(), stale]);
    writeVersion([...derived(), stale]);
    run();
    const allow = JSON.parse(fs.readFileSync(settings(), "utf-8")).permissions.allow;
    expect(allow).not.toContain(stale);
    expect(allow).toContain("WebFetch(domain:models.dev)");
  });

  it("never removes a hand-added grant bkit did not record", () => {
    const handAdded = "WebFetch(domain:mine.example)";
    writeSettings([...derived(), handAdded]);
    writeVersion(derived()); // bkit never claimed handAdded
    run();
    const allow = JSON.parse(fs.readFileSync(settings(), "utf-8")).permissions.allow;
    expect(allow).toContain(handAdded);
  });

  it("prunes nothing when the record is absent", () => {
    const stale = "WebFetch(domain:gone.example)";
    writeSettings([...derived(), stale]);
    // no .bkit/version at all -> recorded = [] -> bkit claims authorship of nothing
    run();
    const allow = JSON.parse(fs.readFileSync(settings(), "utf-8")).permissions.allow;
    expect(allow).toContain(stale);
  });

  it("emits the derived-grants-pruned advisory on a removal", () => {
    const stale = "WebFetch(domain:gone.example)";
    writeSettings([...derived(), stale]);
    writeVersion([...derived(), stale]);
    const { adv } = run();
    expect(adv.map((a) => a.id)).toContain("derived-grants-pruned");
  });

  // --- T15: the dryRun write-set signal survives, which is the bkit check drift gate ---
  it("T15: dryRun with a missing grant still pushes exactly one write, return still null", () => {
    writeSettings([]); // every derived grant missing
    const { ret, ws } = run(true);
    expect(ret).toBeNull();
    expect(ws.writes.filter((w) => w.path === settings())).toHaveLength(1);
  });

  it("T15: dryRun with a prunable recorded grant still pushes one write", () => {
    const stale = "WebFetch(domain:gone.example)";
    writeSettings([...derived(), stale]);
    writeVersion([...derived(), stale]);
    const { ws } = run(true);
    expect(ws.writes.filter((w) => w.path === settings())).toHaveLength(1);
  });

  it("T15: dryRun against an already-equal file pushes zero writes", () => {
    writeSettings(derived());
    const { ws } = run(true);
    expect(ws.writes).toHaveLength(0);
  });
});

describe("renderClaudeAgentsCommands & applyClaudeAutoCompactWindow", () => {
  let dir: string;
  let originalCwd: string;

  const listBkitMd = (targetDir: string) =>
    fs.readdirSync(targetDir).filter((f) => f.startsWith("bkit-") && f.endsWith(".md"));

  const makeSampleAgent = (windowLine: string, extraFm = "", body = "**Role:** Sample.\n") =>
    [
      "---",
      "name: bkit-sample",
      "effort: high",
      ...(extraFm ? [extraFm] : []),
      ...(windowLine ? [windowLine] : []),
      "---",
      "<!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->",
      "",
      body,
    ].join("\n");

  beforeEach(() => {
    originalCwd = process.cwd();
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-render-"));
    process.chdir(dir);
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it("renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only", () => {
    const ctx: ModuleContext = {
      dryRun: false,
      tokens: { DEFAULT_BRANCH: "dev", PROJECT_NAME: "test", REPO_SLUG: "org/test" },
      modelLookup: new Map(),
      opencodeModelLookup: new Map(),
      effortMap: parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md")),
      ...(() => {
        const promptsMd = path.join(getBkitDocsRoot(), "prompts.md");
        const raised = extendLookupsWithRaised(promptsMd, {
          program: "claude",
          provider: "anthropic",
          modelLookup: parseAnthropicModelLookup(promptsMd),
          effortLookup: parseAgentEffortLookup(promptsMd),
        });
        return {
          raisedSubagents: raised.specs,
          anthropicModelLookup: raised.modelLookup,
          raisedEffortLookup: raised.effortLookup,
          raisedEffortByHost: { claude: raised.effortLookup },
        };
      })(),
      advisories: [],
      ws: { writes: [] },
      logPrefix: "[bkit]",
      postDispatch: [],
      issueTracker: "none",
      version: "6.3.0",
      autoCompactWindow: 250000,
    };

    renderClaudeAgentsCommands(ctx);

    const agentDir = path.join(dir, ".claude", "agents");
    const agentFiles = listBkitMd(agentDir);
    expect(agentFiles).toHaveLength(43);
    for (const f of agentFiles) {
      const content = fs.readFileSync(path.join(agentDir, f), "utf-8");
      const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n/);
      expect(fmMatch, f).not.toBeNull();
      const fmLines = fmMatch![1]!.split("\n");
      expect(fmLines[fmLines.length - 1], f).toBe("autoCompactWindow: 250000");
    }

    const commandDir = path.join(dir, ".claude", "commands");
    const commandFiles = listBkitMd(commandDir);
    expect(commandFiles.length).toBeGreaterThan(0);
    for (const f of commandFiles) {
      const content = fs.readFileSync(path.join(commandDir, f), "utf-8");
      expect(content, f).not.toContain("autoCompactWindow");
    }
  });

  it("applyClaudeAutoCompactWindow produces default 400000 frontmatter byte-identical to prior layout", () => {
    const windowFree = [
      "---",
      "name: bkit-sample",
      "description: Sample agent.",
      "effort: high",
      "model: claude-opus-5-5",
      "tools:",
      "  - Read",
      "permissionMode: acceptEdits",
      "maxTurns: 200",
      "---",
      "",
      "**Role:** Sample.",
      "",
    ].join("\n");
    const priorLayout = [
      "---",
      "name: bkit-sample",
      "description: Sample agent.",
      "effort: high",
      "model: claude-opus-5-5",
      "tools:",
      "  - Read",
      "permissionMode: acceptEdits",
      "maxTurns: 200",
      "autoCompactWindow: 400000",
      "---",
      "",
      "**Role:** Sample.",
      "",
    ].join("\n");

    expect(applyClaudeAutoCompactWindow(windowFree, CONFIG_DEFAULTS.autoCompactWindow)).toBe(
      priorLayout,
    );
  });

  it("isAutoCompactWindowOnlyDiff returns true only for single-line autoCompactWindow changes", () => {
    expect(
      isAutoCompactWindowOnlyDiff(
        makeSampleAgent("autoCompactWindow: 300000"),
        makeSampleAgent("autoCompactWindow: 250000"),
      ),
    ).toBe(true);
    // Identical content is not a diff.
    expect(
      isAutoCompactWindowOnlyDiff(
        makeSampleAgent("autoCompactWindow: 300000"),
        makeSampleAgent("autoCompactWindow: 300000"),
      ),
    ).toBe(false);
    // Body edit alongside window change is not window-only.
    expect(
      isAutoCompactWindowOnlyDiff(
        makeSampleAgent("autoCompactWindow: 300000", "", "**Role:** Tampered.\n"),
        makeSampleAgent("autoCompactWindow: 250000"),
      ),
    ).toBe(false);
    // Missing existing file (empty string) is not window-only.
    expect(isAutoCompactWindowOnlyDiff("", makeSampleAgent("autoCompactWindow: 250000"))).toBe(
      false,
    );
    // Extra frontmatter diff is not window-only.
    expect(
      isAutoCompactWindowOnlyDiff(
        makeSampleAgent("autoCompactWindow: 300000", "maxTurns: 100"),
        makeSampleAgent("autoCompactWindow: 250000", "maxTurns: 200"),
      ),
    ).toBe(false);
    // Missing autoCompactWindow line in existing is not a value change.
    expect(
      isAutoCompactWindowOnlyDiff(
        makeSampleAgent(""),
        makeSampleAgent("autoCompactWindow: 250000"),
      ),
    ).toBe(false);
  });
});
