// commands/install/install.integration.test.ts — Integration tests for the three-phase
// install flow (BAR-141: preflight blockers, advisory checklist, dry-run parity).
//
// These tests exercise the Phase 1 → Phase 2 → Phase 3 pipeline at the function
// level, consistent with the existing install/modules/index.integration.test.ts pattern.
// Subprocess spawning is used only for the blocker exit-code scenario where the
// actual process.exit(1) boundary must be verified.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { runPreflight } from "../../checks/before/index";
import { formatChecklist, runPostInstallCheck } from "../../checks/after/index";
import { detectOpencodeProviders } from "./install";
import type { ModuleFlag } from "../../cli";
import { resolveNetworkAllowlist } from "../../install/cloud-env";
import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
import { getCoreRoot, getSharedRoot, getTemplatesRoot } from "../../shared/package-roots";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { localLimit } from "../../../../../vitest.timeout-budget";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

let originalCwd: string;

/** A finished child's stdout then stderr; empty when the child never produced them. */
function combinedOutput(r: { stdout?: string | null; stderr?: string | null }): string {
  return `${r.stdout ?? ""}\n${r.stderr ?? ""}`;
}

/** Put an env var back to its saved value; undefined means it was unset. */
function restoreEnv(key: string, saved: string | undefined): void {
  if (saved === undefined) delete process.env[key];
  else process.env[key] = saved;
}

beforeEach(() => {
  originalCwd = process.cwd();
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-install-integ-"));
  process.chdir(tmpDir);
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function makeModules(...flags: string[]): Set<ModuleFlag> {
  return new Set(flags) as Set<ModuleFlag>;
}

// ---------------------------------------------------------------------------
// Scenario 1: Blocker exit — package.json absent → exit 1, zero writes
//
// Tests: Derived Test Matrix row
//   "Integration: scratch consumer with package.json removed → pnpm bkit install
//    exits 1 with single blocker line, ZERO writes"
// ---------------------------------------------------------------------------

describe("Scenario 1 — blocker: no package.json → exit 1, zero writes", () => {
  it("runPreflight returns no-package-json blocker when package.json is absent", () => {
    // tmpDir has no package.json
    const { blockers } = runPreflight(makeModules("core", "claude"), tmpDir);
    expect(blockers.some((f) => f.id === "no-package-json")).toBe(true);
    expect(blockers[0]!.severity).toBe("blocker");
    // no-git-repo fires here too (--core + no .git) — that is correct behaviour
    // but we only assert on no-package-json
  });

  it("formatChecklist renders the blocker banner with [blocker] marker", () => {
    const { blockers } = runPreflight(makeModules("core"), tmpDir);
    expect(blockers.length).toBeGreaterThan(0);
    const banner = formatChecklist(blockers);
    expect(banner).toBeTruthy();
    expect(banner).toContain("[blocker]");
    expect(banner).toContain("no-package-json");
  });

  it("formatChecklist banner contains Detect and Action sections", () => {
    const { blockers } = runPreflight(makeModules("core"), tmpDir);
    const banner = formatChecklist(blockers);
    expect(banner).toContain("Detect:");
    expect(banner).toContain("Action:");
  });

  it("spawning bkit-install with no package.json exits 1 and produces zero output files", () => {
    // tmpDir has no package.json — blocker should fire and exit 1 before any writes
    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude", "--cursor"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 30_000,
    });

    expect(result.status).toBe(1);
    // The blocker checklist must be the cause of exit-1 (not an unrelated crash).
    expect(combinedOutput(result)).toContain("no-package-json");
    // No files should have been written (tmpDir only contains what we put there — nothing)
    const written = fs.readdirSync(tmpDir);
    expect(written).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// Scenario 2: Advisory checklist — N advisory-triggering conditions → exit 0,
// exact checklist rendered
//
// Tests: Derived Test Matrix row
//   "Integration: scratch consumer with N advisory-triggering conditions →
//    pnpm bkit install exits 0 with exact checklist"
// ---------------------------------------------------------------------------

describe("Scenario 2 — advisory checklist: N triggers → exit 0, checklist rendered", () => {
  beforeEach(() => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test-consumer", version: "0.1.0" }),
      "utf-8",
    );
    // A bkit .gitignore line outside any bkit block — triggers gitignore-block-duplicates
    fs.writeFileSync(path.join(tmpDir, ".gitignore"), ".worktrees/\n", "utf-8");
    // .git dir — so not-git-repo does NOT fire
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
  });

  it("runPreflight returns advisory findings for seeded conditions", () => {
    const { blockers, advisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    expect(blockers).toHaveLength(0);
    const ids = advisories.map((f) => f.id);
    expect(ids).toContain("gitignore-block-duplicates");
  });

  it("formatChecklist renders a numbered checklist for multiple advisories", () => {
    const { advisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    expect(advisories.length).toBeGreaterThan(0);
    const banner = formatChecklist(advisories);
    expect(banner).toBeTruthy();
    // Each finding renders with severity and id markers
    expect(banner).toContain("[advisory]");
    expect(banner).toContain("Detect:");
    expect(banner).toContain("Action:");
    // Numbered: 1/N format
    expect(banner).toMatch(/--- \d+\/\d+ \[advisory\]/);
  });

  it("formatChecklist includes the instructions header for AI agents", () => {
    const { advisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    const banner = formatChecklist(advisories);
    expect(banner).toContain("INSTRUCTIONS FOR AN AI AGENT");
  });

  it("runPostInstallCheck adds gh-mcp-token-unset-shell when BKIT_GH_TOKEN is unset", () => {
    const { advisories: preflightAdvisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    fs.writeFileSync(
      path.join(tmpDir, ".mcp.json"),
      JSON.stringify({ mcpServers: { github: { type: "http" } } }),
    );

    // Temporarily unset BKIT_GH_TOKEN and CI
    const savedToken = process.env.BKIT_GH_TOKEN;
    const savedCi = process.env.CI;
    delete process.env.BKIT_GH_TOKEN;
    delete process.env.CI;

    try {
      const postFindings = runPostInstallCheck(preflightAdvisories, tmpDir);
      const ids = postFindings.map((f) => f.id);
      expect(ids).toContain("gh-mcp-token-unset-shell");
    } finally {
      restoreEnv("BKIT_GH_TOKEN", savedToken);
      restoreEnv("CI", savedCi);
    }
  });

  it("full pipeline: combined Phase 1 + Phase 3 findings all appear in final banner", () => {
    const { advisories: preflightAdvisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    expect(preflightAdvisories.length).toBeGreaterThan(0);

    fs.writeFileSync(
      path.join(tmpDir, ".mcp.json"),
      JSON.stringify({ mcpServers: { github: { type: "http" } } }),
    );
    const savedToken = process.env.BKIT_GH_TOKEN;
    const savedCi = process.env.CI;
    delete process.env.BKIT_GH_TOKEN;
    delete process.env.CI;

    let postFindings: ReturnType<typeof runPostInstallCheck>;
    try {
      postFindings = runPostInstallCheck(preflightAdvisories, tmpDir);
    } finally {
      restoreEnv("BKIT_GH_TOKEN", savedToken);
      restoreEnv("CI", savedCi);
    }

    // Phase 1 findings should be present in the combined output
    const ids = postFindings.map((f) => f.id);
    expect(ids).toContain("gitignore-block-duplicates");
    // Phase 3 shell token finding should also be present
    expect(ids).toContain("gh-mcp-token-unset-shell");

    const banner = formatChecklist(postFindings);
    expect(banner).toBeTruthy();
    expect(banner).toContain("gitignore-block-duplicates");
    expect(banner).toContain("gh-mcp-token-unset-shell");
  });

  it("no duplicate ids in the final checklist", () => {
    const { advisories: preflightAdvisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    const postFindings = runPostInstallCheck(preflightAdvisories, tmpDir);
    const ids = postFindings.map((f) => f.id);
    const uniqueIds = [...new Set(ids)];
    expect(ids).toEqual(uniqueIds);
  });
});

// ---------------------------------------------------------------------------
// Scenario 3: bkit check (dry-run) — Phase 1 advisories ARE rendered;
// Phase 3 detectors NOT invoked.
//
// Tests: Derived Test Matrix row
//   "Integration: bkit check (dry-run) on advisory-triggering scratch consumer
//    renders Phase 1 advisories via formatChecklist; Phase 3 detectors NOT invoked"
// ---------------------------------------------------------------------------

describe("Scenario 3 — bkit check: Phase 3 detectors run for parity with install", () => {
  beforeEach(() => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test-consumer" }),
      "utf-8",
    );
    fs.writeFileSync(path.join(tmpDir, ".gitignore"), ".worktrees/\n", "utf-8");
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, ".husky"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".husky", "pre-commit"), "#!/bin/sh\npnpm test\n", "utf-8");
  });

  it("runPostInstallCheck includes Phase 3 detector findings (gh-mcp-token-unset-shell when BKIT_GH_TOKEN unset)", () => {
    const { advisories: preflightAdvisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    fs.writeFileSync(
      path.join(tmpDir, ".mcp.json"),
      JSON.stringify({ mcpServers: { github: { type: "http" } } }),
    );
    const savedToken = process.env.BKIT_GH_TOKEN;
    const savedCi = process.env.CI;
    delete process.env.BKIT_GH_TOKEN;
    delete process.env.CI;

    let findings: ReturnType<typeof runPostInstallCheck>;
    try {
      findings = runPostInstallCheck(preflightAdvisories, tmpDir);
    } finally {
      restoreEnv("BKIT_GH_TOKEN", savedToken);
      restoreEnv("CI", savedCi);
    }

    // Phase 3 ran: gh-mcp-token-unset-shell must appear when the token is missing.
    expect(findings.map((f) => f.id)).toContain("gh-mcp-token-unset-shell");
  });

  it("formatChecklist renders Phase 1 advisories", () => {
    const { advisories: preflightAdvisories } = runPreflight(makeModules("core", "claude"), tmpDir);
    const banner = formatChecklist(preflightAdvisories);
    expect(banner).toBeTruthy();
    expect(banner).toContain("gitignore-block-duplicates");
  });

  it("formatChecklist([]) returns empty string — no banner emitted on zero advisories", () => {
    expect(formatChecklist([])).toBe("");
  });

  it("blockers fire from preflight (Phase 1 remains active in bkit check)", () => {
    fs.rmSync(path.join(tmpDir, "package.json"), { force: true });
    const { blockers } = runPreflight(makeModules("core"), tmpDir);
    expect(blockers.some((f) => f.id === "no-package-json")).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Scenario 4 — a stale consumer .agents/prompts.md does NOT crash install on
// "Missing model lookup for <name>".
//
// Install sources the model lookup from the PACKAGE's .bkit/prompts.md, so a
// consumer copy with an empty/stale Models table is tolerated.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Scenario 5 — Smoke: full install against a clean scratch consumer.
//
// Closes the highest-impact CI gap: prior to this test, the only spawn-based
// install coverage was Scenario 1 (blocker exit-1 path). No test asserted that
// `bkit install --full` actually completes against a normal consumer state, so
// any hard-fail in the dispatch chain (T3 model lookup, frontmatter parsing,
// token resolution, module ordering) shipped to consumers without CI noticing.
//
// This test runs the full install end-to-end and asserts exit 0 — meaning the
// repo cannot tag a release whose install path crashes on a clean consumer.
// ---------------------------------------------------------------------------

describe("Scenario 5 — full install smoke against scratch consumer", () => {
  it("bkit install --full against a clean consumer exits 0 and writes core mirrors", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude", "--cursor"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });

    const combined = combinedOutput(result);
    expect(result.status, `install crashed:\n${combined}`).toBe(0);
    expect(combined).not.toContain("Missing model lookup");
    expect(combined).not.toContain("frontmatter missing");
    // Sanity-check the install actually produced consumer outputs.
    expect(fs.existsSync(path.join(tmpDir, ".claude", "agents"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".cursor", "agents"))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, ".bkit", "version"))).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// #507 — the payload folders: a full install (every host + tracker) writes every
// file in `.bkit/core/` and `.bkit/shared/` at its path-rule destination, except
// the package-only parts; no template lands outside the consumer's
// `.bkit/templates/`; and the only LICENSE.md file is `.bkit/LICENSE.md` (the MIT
// notice).
// ---------------------------------------------------------------------------

describe("#507 — full install writes core/ and shared/, never a template or a stray LICENSE.md", () => {
  // Top-level folders of `.bkit/core/` that never land in a consumer repo.
  const CORE_PACKAGE_ONLY = new Set(["engine", "workflows", "prompts", "hooks"]);

  const relFiles = (root: string): string[] =>
    listFilesRecursive(root).map((abs) => path.relative(root, abs));

  // Consumer-repo files, `/`-separated, outside .git/ and node_modules/.
  const consumerFiles = (dir: string): string[] =>
    listFilesRecursive(dir)
      .map((abs) => path.relative(dir, abs).split(path.sep).join("/"))
      .filter((rel) => !rel.startsWith(".git/") && !rel.startsWith("node_modules/"));

  it("every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", packageManager: "pnpm@10.4.1" }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    const here = path.dirname(new URL(import.meta.url).pathname);
    const result = spawnSync(
      requireTsx(),
      [
        path.resolve(here, "../../cli.ts"),
        "install",
        "--claude",
        "--cursor",
        "--codex",
        "--antigravity",
        "--opencode=openrouter",
        "--tracker=github",
      ],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 120_000,
      },
    );
    expect(result.status, `install failed:\n${result.stdout}\n${result.stderr}`).toBe(0);

    const payload = (
      [
        [getCoreRoot(), CORE_PACKAGE_ONLY],
        [getSharedRoot(), new Set<string>()],
      ] as const
    ).flatMap(([root, skipTop]) =>
      relFiles(root)
        .filter((rel) => !skipTop.has(rel.split(path.sep)[0]!))
        .map((rel) => ({ rel, dest: remapTemplateDest(rel) })),
    );
    const missing = payload
      .filter(({ dest }) => !fs.existsSync(path.join(tmpDir, dest)))
      .map(({ rel, dest }) => `${rel} -> ${dest}`);
    expect(missing, "payload files the install did not write").toEqual([]);

    const templates = relFiles(getTemplatesRoot()).filter((rel) => !rel.startsWith("context"));
    const writtenTemplates = templates
      .filter((rel) => rel !== "docs/areas.md")
      .filter((rel) => fs.existsSync(path.join(tmpDir, remapTemplateDest(rel))));
    expect(writtenTemplates, "templates written into the repo").toEqual([]);
    const installedStarter = path.join(tmpDir, ".bkit", "templates", "docs", "areas.md");
    expect(fs.existsSync(installedStarter), "starter map under .bkit/templates").toBe(true);
    const canonicalMap = fs.readFileSync(path.join(tmpDir, "docs", "areas.md"), "utf-8");
    expect(canonicalMap, "docs/areas.md is the starter map, not a migrated map").toBe(
      fs.readFileSync(path.join(getTemplatesRoot(), "docs", "areas.md"), "utf-8"),
    );
    expect(canonicalMap).toBe(fs.readFileSync(installedStarter, "utf-8"));
    expect(canonicalMap).toMatch(/Starter document/);
    for (const rel of templates) {
      expect(fs.existsSync(path.join(tmpDir, ".bkit", "templates", rel)), rel).toBe(true);
    }

    for (const dir of CORE_PACKAGE_ONLY) {
      expect(fs.existsSync(path.join(tmpDir, dir)), `${dir}/ leaked into the repo`).toBe(false);
    }

    const licences = consumerFiles(tmpDir)
      .filter((rel) => path.posix.basename(rel) === "LICENSE.md")
      .sort();
    expect(licences).toEqual([".bkit/LICENSE.md"]);
  });
});

// ---------------------------------------------------------------------------
// Scenario 5b — docs/roadmap.md is consumer-owned: `bkit install` NEVER
// creates/overwrites it, and a subsequent `bkit check` dry-run reports clean drift
// (docs/roadmap.md is not part of any managed marker set bkit tracks).
// ---------------------------------------------------------------------------

describe("Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18)", () => {
  it("`bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const installResult = spawnSync(
      requireTsx(),
      [bkitInstallPath, "install", "--claude", "--cursor"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );
    const installCombined = combinedOutput(installResult);
    expect(installResult.status, `install crashed:\n${installCombined}`).toBe(0);

    // The load-bearing assertion: docs/roadmap.md is a generated projection
    // owned by the fold/close-step scripts, never by bkit install itself.
    expect(fs.existsSync(path.join(tmpDir, "docs", "roadmap.md"))).toBe(false);

    // A dry-run `bkit check` immediately after must also report clean drift —
    // docs/roadmap.md never enters bkit's tracked write set, so there is
    // nothing to flag as stale/missing for it.
    const checkResult = spawnSync(requireTsx(), [bkitInstallPath, "check"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
    const checkCombined = combinedOutput(checkResult);
    expect(checkResult.status, `check crashed:\n${checkCombined}`).toBe(0);
    expect(checkCombined).not.toContain("roadmap.md");
    // docs/roadmap.md still must not have been created by the dry-run check.
    expect(fs.existsSync(path.join(tmpDir, "docs", "roadmap.md"))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Scenario 6 — Phase 3 blocker exit-1 + recovery line (P2.T9)
//
// When Phase 3 detects a blocker-severity finding (e.g. a stale managed-version
// marker on a protected branch), bkit install must exit 1 and print a recovery line.
// ---------------------------------------------------------------------------

describe("Scenario 6 — Phase 3 blocker exit-1 + recovery line (P2.T9)", () => {
  it("runPostInstallCheck surfaces a blocker-severity finding for a stale managed-version marker", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "test", version: "0.0.0" }),
    );
    // A stamped file bkit will not re-render this run (claude host not installed) with a
    // marker that differs from the installed bkit version → stale managed marker.
    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "agents", "bkit-stale.md"),
      "<!-- bkit:managed v1.0.0 — stale — do not edit -->\n\nstale content\n",
      "utf-8",
    );

    const savedRef = process.env.GITHUB_REF_NAME;
    process.env.GITHUB_REF_NAME = "dev"; // protected branch → blocker severity
    try {
      const findings = runPostInstallCheck([], tmpDir);
      const blocker = findings.find((f) => f.severity === "blocker");
      expect(blocker).toBeDefined();
      expect(blocker!.id).toBe("bkit-managed-stale");
    } finally {
      restoreEnv("GITHUB_REF_NAME", savedRef);
    }
  });

  it("Phase 3 blocker findings are distinguished from advisories (severity=blocker)", () => {
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "test" }));
    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "agents", "bkit-stale.md"),
      "<!-- bkit:managed v1.0.0 — stale — do not edit -->\n\nstale content\n",
      "utf-8",
    );

    const savedRef = process.env.GITHUB_REF_NAME;
    process.env.GITHUB_REF_NAME = "dev"; // protected branch → blocker severity
    try {
      const findings = runPostInstallCheck([], tmpDir);
      const blockerFindings = findings.filter((f) => f.severity === "blocker");
      expect(blockerFindings.length).toBeGreaterThan(0);
      expect(blockerFindings[0]!.id).toBe("bkit-managed-stale");
    } finally {
      restoreEnv("GITHUB_REF_NAME", savedRef);
    }
  });
});

// ---------------------------------------------------------------------------
// Scenario 7 — bkit install exits 1 on Phase 3 blocker (subprocess, P2.T9)
// ---------------------------------------------------------------------------

describe("Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9)", () => {
  it("bkit install exits 1 when Phase 3 blocker detected + recovery line in output", () => {
    // Set up a Phase 3 blocker condition: a stale bkit-managed marker on a host that
    // this run does NOT install (claude), so Phase 2 never re-renders it.
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "test-consumer",
        version: "0.0.0",
        devDependencies: {},
        scripts: { test: "echo ok" },
      }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "agents", "bkit-stale.md"),
      "<!-- bkit:managed v1.0.0 — stale — do not edit -->\n\nstale content\n",
    );

    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--cursor"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: {
        ...process.env,
        NODE_NO_WARNINGS: "1",
        // Protected branch → the stale managed marker is a blocker.
        GITHUB_REF_NAME: "dev",
      },
      timeout: 60_000,
    });

    // Exit 1 due to Phase 3 blocker
    expect(result.status).toBe(1);

    const combined = combinedOutput(result);
    // Recovery line should be present
    expect(combined).toContain("pnpm bkit uninstall");
    expect(combined).toContain("pnpm bkit install");
  });
});

// ---------------------------------------------------------------------------
// Scenario 8 — --auto-revert reverts on Phase 3 blocker (subprocess, P2.T10)
// ---------------------------------------------------------------------------

describe("Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10)", () => {
  it(
    "--auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted",
    () => {
      // Set up a Phase 3 blocker condition (same as Scenario 7): a stale bkit-managed
      // marker on a host this run does NOT install (claude).
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({
          name: "test-consumer",
          version: "0.0.0",
          devDependencies: {},
          scripts: { test: "echo ok" },
        }),
      );
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
      fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
      fs.writeFileSync(
        path.join(tmpDir, ".claude", "agents", "bkit-stale.md"),
        "<!-- bkit:managed v1.0.0 — stale — do not edit -->\n\nstale content\n",
      );

      const bkitInstallPath = path.resolve(
        path.dirname(new URL(import.meta.url).pathname),
        "../../cli.ts",
      );

      // Capture pre-install state: .bkit/version must not exist
      const versionFilePath = path.join(tmpDir, ".bkit", "version");
      expect(fs.existsSync(versionFilePath)).toBe(false);

      const result = spawnSync(
        requireTsx(),
        [bkitInstallPath, "install", "--cursor", "--auto-revert"],
        {
          cwd: tmpDir,
          encoding: "utf-8",
          env: {
            ...process.env,
            NODE_NO_WARNINGS: "1",
            // Protected branch → the stale managed marker is a blocker.
            GITHUB_REF_NAME: "dev",
          },
          timeout: 60_000,
        },
      );

      // Exit 1 due to Phase 3 blocker
      expect(result.status).toBe(1);

      const combined = combinedOutput(result);

      // Auto-revert log messages must be present — confirms in-process revert ran
      expect(combined).toContain("--auto-revert");

      // The Tier-1 .bkit/version written by --core MUST be absent after
      // auto-revert (runUninstall deleted it as a Tier-1 file).
      // This is the byte-identical-to-pre-install check: file was absent → now absent.
      expect(fs.existsSync(versionFilePath)).toBe(false);
    },
    localLimit(90_000),
  );
});

// ---------------------------------------------------------------------------
// MCP config (BAR-260): .mcp.json (claude module) and .cursor/mcp.json (cursor
// module). A fresh install writes the tracker-filtered config; after that bkit owns
// only its tracker entry under `mcpServers`.
// ---------------------------------------------------------------------------

describe("MCP config — fresh install and a consumer's own file", () => {
  it("fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude", "--cursor"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });

    const combined = combinedOutput(result);
    expect(result.status, `install crashed:\n${combined}`).toBe(0);

    // Default tracker is "none" → .mcp.json seeded with empty mcpServers (no tracker wired)
    const mcpJsonPath = path.join(tmpDir, ".mcp.json");
    expect(fs.existsSync(mcpJsonPath), ".mcp.json must be scaffolded by bkit install --full").toBe(
      true,
    );
    const mcpJson = JSON.parse(fs.readFileSync(mcpJsonPath, "utf-8")) as {
      mcpServers?: Record<string, unknown>;
    };
    expect(mcpJson.mcpServers, ".mcp.json must have mcpServers key").toBeDefined();
    expect(
      Object.keys(mcpJson.mcpServers!),
      ".mcp.json must have no tracker servers for default 'none' tracker",
    ).toHaveLength(0);

    // .cursor/mcp.json must also be scaffolded with empty mcpServers
    const cursorMcpPath = path.join(tmpDir, ".cursor", "mcp.json");
    expect(
      fs.existsSync(cursorMcpPath),
      ".cursor/mcp.json must be scaffolded by bkit install --full",
    ).toBe(true);
    const cursorMcp = JSON.parse(fs.readFileSync(cursorMcpPath, "utf-8")) as {
      mcpServers?: Record<string, unknown>;
    };
    expect(Object.keys({ ...cursorMcp.mcpServers })).toHaveLength(0);
  });

  // The tracker's first agent read tool, per tracker.
  const AGENT_READ_TOOL = {
    github: "mcp__github__list_issues",
    linear: "mcp__linear__list_issues",
    jira: "mcp__jira__searchJiraIssuesUsingJql",
  } as const;

  it.each(["github", "linear", "jira"] as const)(
    "bkit install --tracker=%s seeds .mcp.json with only that tracker's entry",
    (tracker) => {
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
      );
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

      const bkitInstallPath = path.resolve(
        path.dirname(new URL(import.meta.url).pathname),
        "../../cli.ts",
      );

      const result = spawnSync(
        requireTsx(),
        [bkitInstallPath, "install", "--claude", "--cursor", `--tracker=${tracker}`],
        {
          cwd: tmpDir,
          encoding: "utf-8",
          env: { ...process.env, NODE_NO_WARNINGS: "1" },
          timeout: 60_000,
        },
      );

      const combined = combinedOutput(result);
      expect(result.status, `install crashed:\n${combined}`).toBe(0);

      // Only the tracker's own entry in .mcp.json and .cursor/mcp.json
      for (const rel of [".mcp.json", path.join(".cursor", "mcp.json")]) {
        const mcpJson = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")) as {
          mcpServers: Record<string, unknown>;
        };
        expect(Object.keys(mcpJson.mcpServers), rel).toEqual([tracker]);
      }

      // bkit.tracker.default persisted to package.json
      const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
        bkit?: { tracker?: { default?: string } };
      };
      expect(pkg.bkit?.tracker?.default).toBe(tracker);

      // workflow mirror must have no remaining bkit:tracker OR bkit:when-tracker markers,
      // and call only the tracker's own MCP server
      const claudeCmd = path.join(tmpDir, ".claude", "commands", "bkit-build.md");
      const content = fs.readFileSync(claudeCmd, "utf-8");
      expect(content).not.toMatch(/<!--\s*bkit:tracker\s+\S+\s+(?:start|end)\s*-->/);
      expect(content).not.toMatch(/<!--\s*bkit:when-tracker\s+(?:start|end)\b[^>]*-->/);
      const called = ["github", "linear", "jira"].filter((name) =>
        content.includes(`mcp__${name}__`),
      );
      expect(called).toEqual([tracker]);

      // agent mirrors resolve tracker blocks too: the tracker's read tools only, no markers
      for (const host of [".claude", ".cursor"]) {
        const agent = fs.readFileSync(
          path.join(tmpDir, host, "agents", "bkit-utility-update-roadmap.md"),
          "utf-8",
        );
        expect(agent, `${host} agent markers`).not.toMatch(/<!--\s*bkit:tracker\b/);
        expect(agent, `${host} agent ${tracker} tools`).toContain(
          `  - ${AGENT_READ_TOOL[tracker]}\n`,
        );
        for (const other of ["github", "linear", "jira"].filter((t) => t !== tracker)) {
          expect(agent, `${host} agent ${other} tools`).not.toContain(`mcp__${other}__`);
        }
        expect(agent.match(/^ {2}- Bash$/gm), `${host} agent Bash once`).toHaveLength(1);
      }
    },
  );

  it("re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    // Consumer's pre-existing .mcp.json with an extra server and different ordering
    const consumerMcpContent =
      JSON.stringify(
        {
          mcpServers: {
            linear: { url: "https://mcp.linear.app/mcp" },
            github: { url: "https://api.githubcopilot.com/mcp/" },
            "my-internal-server": { url: "https://internal.example.com/mcp" },
          },
        },
        null,
        2,
      ) + "\n";
    fs.writeFileSync(path.join(tmpDir, ".mcp.json"), consumerMcpContent, "utf-8");

    const bkitInstallPath = path.resolve(
      path.dirname(new URL(import.meta.url).pathname),
      "../../cli.ts",
    );

    const result = spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude", "--cursor"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });

    const combined = combinedOutput(result);
    expect(result.status, `install crashed:\n${combined}`).toBe(0);

    // .mcp.json must be byte-for-byte identical to the consumer's original
    const afterContent = fs.readFileSync(path.join(tmpDir, ".mcp.json"), "utf-8");
    expect(afterContent).toBe(consumerMcpContent);

    // Consumer's custom server must still be present
    const afterJson = JSON.parse(afterContent) as { mcpServers?: Record<string, unknown> };
    expect(afterJson.mcpServers!["my-internal-server"]).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// Cloud opt-in validation runs before writes; any wired tracker is supported.
// ---------------------------------------------------------------------------

describe("cloud variants — wired trackers and host prerequisites", () => {
  const getInstallPath = () =>
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  function runCloudInstall(args: string[]) {
    return spawnSync(requireTsx(), [getInstallPath(), "install", ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
  }

  function seedConsumer() {
    const initialPkg = JSON.stringify({ name: "cloud-test", version: "0.0.0" });
    fs.writeFileSync(path.join(tmpDir, "package.json"), initialPkg, "utf-8");
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    return initialPkg;
  }

  function installedFacts() {
    return JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
      bkit?: {
        tracker?: { default?: string };
        cloud?: { agent?: string };
        providers?: { opencode?: { default?: string } };
      };
    };
  }

  it("--auto=codex without .codex/ exits 1 naming --codex and writes nothing", () => {
    const initialPkg = seedConsumer();
    const before = fs.readdirSync(tmpDir).sort();
    const result = runCloudInstall(["--tracker=github", "--auto=codex"]);
    expect(result.status, combinedOutput(result)).toBe(1);
    expect(combinedOutput(result)).toContain("--codex");
    expect(combinedOutput(result)).not.toContain("Unknown cloud variant");
    expect(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")).toBe(initialPkg);
    expect(fs.readdirSync(tmpDir).sort()).toEqual(before);
  });

  it("--tracker=jira --codex --auto=codex exits 0 and records codex", () => {
    seedConsumer();
    const result = runCloudInstall(["--tracker=jira", "--codex", "--auto=codex"]);
    expect(result.status, combinedOutput(result)).toBe(0);
    const facts = installedFacts();
    expect(facts.bkit?.tracker?.default).toBe("jira");
    expect(facts.bkit?.cloud?.agent).toBe("codex");
    expect(fs.existsSync(path.join(tmpDir, ".codex", "hooks.json"))).toBe(true);
  });

  it("--tracker=github --auto=cursor exits 0 and records cursor", () => {
    seedConsumer();
    const result = runCloudInstall(["--tracker=github", "--auto=cursor"]);
    expect(result.status, combinedOutput(result)).toBe(0);
    const facts = installedFacts();
    expect(facts.bkit?.tracker?.default).toBe("github");
    expect(facts.bkit?.cloud?.agent).toBe("cursor");
  });

  it("--tracker=github --opencode --auto=opencode in one run exits 0 and records opencode", () => {
    seedConsumer();
    const result = runCloudInstall([
      "--tracker=github",
      "--opencode=openrouter",
      "--auto=opencode",
    ]);
    expect(result.status, combinedOutput(result)).toBe(0);
    const facts = installedFacts();
    expect(facts.bkit?.tracker?.default).toBe("github");
    expect(facts.bkit?.cloud?.agent).toBe("opencode");
    expect(facts.bkit?.providers?.opencode?.default).toBe("openrouter");
    expect(fs.existsSync(path.join(tmpDir, ".opencode", "opencode.json"))).toBe(true);
  });

  it("--tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair)", () => {
    // Complementary positive case: the matching pair must succeed and persist state.

    const initialPkg = { name: "constraint-test", version: "0.0.0" };
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify(initialPkg), "utf-8");
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

    const result = spawnSync(
      requireTsx(),
      [getInstallPath(), "install", "--tracker=linear", "--auto=cursor"],
      {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      },
    );

    const combined = combinedOutput(result);
    expect(
      result.status,
      `Expected exit 0 for matching tracker/cloud pair.\n` + `stdout: ${combined}`,
    ).toBe(0);

    const afterPkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
      bkit?: { tracker?: { default?: string }; cloud?: { agent?: string } };
    };

    expect(afterPkg.bkit?.tracker?.default).toBe("linear");
    expect(afterPkg.bkit?.cloud?.agent).toBe("cursor");
  });
});

// ---------------------------------------------------------------------------
// Scenario P1-B — Ollama cloud warning: bkit install --auto=opencode with
// an existing .opencode/opencode.json that has provider key "ollama" must
// emit a console.warn containing "ollama" and "local server".
//
// This is a non-fatal warning — the install proceeds (exits 0) but surfaces a
// diagnostic message to prevent a surprising runtime failure in the cloud job.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// CLI surface (subprocess): install ≥1-flag guard, check/upgrade no-flag guard, and
// CLAUDE.md owned by the claude module.
// ---------------------------------------------------------------------------

describe("#252 — install requires ≥1 module flag; check/upgrade take none", () => {
  let tmp: string;
  const installPath = () =>
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  function run(args: string[]) {
    return spawnSync(requireTsx(), [installPath(), ...args], {
      cwd: tmp,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
  }

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-252-"));
    fs.writeFileSync(
      path.join(tmp, "package.json"),
      JSON.stringify({ name: "c", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmp, ".git"), { recursive: true });
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  it("bare `bkit install` errors (≥1 module flag required)", () => {
    const r = run(["install"]);
    expect(r.status).toBe(1);
    expect(`${r.stdout}\n${r.stderr}`).toMatch(/at least one module flag/i);
  });

  it("bare `bkit` (no command) prints usage and exits 2 (usage error)", () => {
    const r = run([]);
    expect(r.status).toBe(2);
    expect(`${r.stdout}\n${r.stderr}`).toMatch(/bkit install/);
  });

  it("explicit `bkit help` prints the same usage and exits 0", () => {
    const r = run(["help"]);
    expect(r.status).toBe(0);
    expect(`${r.stdout}\n${r.stderr}`).toMatch(/bkit install/);
  });

  it("`bkit check --claude` (stray module flag) errors", () => {
    const r = run(["check", "--claude"]);
    expect(r.status).toBe(1);
    expect(`${r.stdout}\n${r.stderr}`).toMatch(/takes no module flags/i);
  });

  it("`bkit upgrade --claude` (stray module flag) errors", () => {
    const r = run(["upgrade", "--claude"]);
    expect(r.status).toBe(1);
    expect(`${r.stdout}\n${r.stderr}`).toMatch(/takes no module flags/i);
  });

  it("`bkit install --claude` ships root CLAUDE.md (redirect)", () => {
    const r = run(["install", "--claude"]);
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
    expect(fs.existsSync(path.join(tmp, "CLAUDE.md"))).toBe(true);
    expect(fs.readFileSync(path.join(tmp, "CLAUDE.md"), "utf-8")).toContain(".agents/rules.md");
    // Core is implicit — AGENTS.md ships too.
    expect(fs.existsSync(path.join(tmp, "AGENTS.md"))).toBe(true);
  });

  it("`bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core)", () => {
    const r = run(["install", "--cursor"]);
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
    expect(fs.existsSync(path.join(tmp, "CLAUDE.md"))).toBe(false);
    expect(fs.existsSync(path.join(tmp, "AGENTS.md"))).toBe(true);
    expect(fs.existsSync(path.join(tmp, ".cursor"))).toBe(true);
    expect(fs.existsSync(path.join(tmp, ".claude"))).toBe(false);
  });

  it("`bkit install --ci` is an unknown flag and writes nothing (#489)", () => {
    const r = run(["install", "--claude", "--ci"]);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("Unknown flag: --ci");
    expect(fs.existsSync(path.join(tmp, ".bkit"))).toBe(false);
  });

  it("`bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor", () => {
    const r = run(["install", "--claude"]);
    expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
    expect(fs.existsSync(path.join(tmp, ".github", "workflows", "bkit-ci.yml"))).toBe(false);
    expect(fs.existsSync(path.join(tmp, ".vale.ini"))).toBe(false);
    expect(fs.existsSync(path.join(tmp, ".husky", "pre-commit"))).toBe(false);
    expect(
      fs.existsSync(path.join(tmp, ".bkit", "templates", ".github", "workflows", "bkit-ci.yml")),
    ).toBe(true);
    expect(fs.existsSync(path.join(tmp, ".claude"))).toBe(true);
    expect(fs.existsSync(path.join(tmp, ".cursor"))).toBe(false);
  });

  it("`bkit check` after a --cursor-only install reports no drift (no false .claude drift)", () => {
    expect(run(["install", "--cursor"]).status).toBe(0);
    const r = run(["check"]);
    expect(r.status, `check should be clean:\n${r.stdout}\n${r.stderr}`).toBe(0);
  });

  it.each(["github", "linear", "jira"])(
    "`bkit install --tracker=%s` alone switches the tracker on every installed host",
    (tracker) => {
      expect(run(["install", "--claude", "--cursor"]).status).toBe(0);
      const r = run(["install", `--tracker=${tracker}`]);
      expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
      const pkg = JSON.parse(fs.readFileSync(path.join(tmp, "package.json"), "utf-8"));
      expect(pkg.bkit.tracker.default).toBe(tracker);
      expect(fs.readFileSync(path.join(tmp, ".cursor", "mcp.json"), "utf-8")).toContain(
        `"${tracker}"`,
      );
      const check = run(["check"]);
      expect(check.status, `check should be clean:\n${check.stdout}\n${check.stderr}`).toBe(0);
    },
  );

  it("`bkit install --claude --tracker=github` also re-renders the installed cursor host", () => {
    expect(run(["install", "--claude", "--cursor"]).status).toBe(0);
    expect(run(["install", "--claude", "--tracker=github"]).status).toBe(0);
    expect(fs.readFileSync(path.join(tmp, ".cursor", "mcp.json"), "utf-8")).toContain('"github"');
    const check = run(["check"]);
    expect(check.status, `check should be clean:\n${check.stdout}\n${check.stderr}`).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// detectOpencodeProviders — multi-provider tracking
// ---------------------------------------------------------------------------

describe("detectOpencodeProviders — multi-provider tracking (issue #281 Task 2)", () => {
  it("reads opencodeProviders array from package.json", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "x",
        bkit: {
          providers: {
            opencode: { default: "openrouter", installed: ["openrouter", "openrouter"] },
          },
        },
      }),
      "utf-8",
    );
    const providers = detectOpencodeProviders(tmpDir);
    expect(providers).toEqual(["openrouter", "openrouter"]);
  });

  it("returns [] when no bkit opencode fields present", () => {
    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "x" }), "utf-8");
    const providers = detectOpencodeProviders(tmpDir);
    expect(providers).toEqual([]);
  });

  it("filters invalid providers from the array", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "x",
        bkit: {
          providers: { opencode: { installed: ["openrouter", "bad-provider", "openrouter"] } },
        },
      }),
      "utf-8",
    );
    const providers = detectOpencodeProviders(tmpDir);
    expect(providers).toEqual(["openrouter", "openrouter"]);
  });

  it("returns [] when package.json does not exist", () => {
    // tmpDir has no package.json
    const providers = detectOpencodeProviders(tmpDir);
    expect(providers).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// opencodeProviders persist block — two sequential installs

// ---------------------------------------------------------------------------

describe("opencodeProviders persist block — sequential installs (issue #281 Task 2)", () => {
  let tmp: string;
  const installPath = () =>
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  function run(args: string[]) {
    return spawnSync(requireTsx(), [installPath(), ...args], {
      cwd: tmp,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });
  }

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-281-task2-"));
    fs.writeFileSync(
      path.join(tmp, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2),
    );
    fs.mkdirSync(path.join(tmp, ".git"), { recursive: true });
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  it("two sequential installs: opencodeProviders = both, opencodeProvider = second", () => {
    // First install: openrouter
    const r1 = run(["install", "--opencode=openrouter"]);
    expect(r1.status, `first install failed:\n${r1.stdout}\n${r1.stderr}`).toBe(0);

    const pkg1 = JSON.parse(fs.readFileSync(path.join(tmp, "package.json"), "utf-8")) as {
      bkit?: { providers?: { opencode?: { default?: string; installed?: string[] } } };
    };
    expect(pkg1.bkit?.providers?.opencode?.default).toBe("openrouter");
    expect(pkg1.bkit?.providers?.opencode?.installed).toEqual(["openrouter"]);

    // Second install: ollama
    const r2 = run(["install", "--opencode=ollama"]);
    expect(r2.status, `second install failed:\n${r2.stdout}\n${r2.stderr}`).toBe(0);

    const pkg2 = JSON.parse(fs.readFileSync(path.join(tmp, "package.json"), "utf-8")) as {
      bkit?: { providers?: { opencode?: { default?: string; installed?: string[] } } };
    };
    expect(pkg2.bkit?.providers?.opencode?.default).toBe("ollama");
    expect(pkg2.bkit?.providers?.opencode?.installed).toContain("openrouter");
    expect(pkg2.bkit?.providers?.opencode?.installed).toContain("ollama");
    expect(pkg2.bkit?.providers?.opencode?.installed).toHaveLength(2);
  });
});

// The .bkit/version provenance record survives a REAL install (the write path is a
// fresh object literal). Real tmpdir consumer, spawned binary.
describe("T10 — claudeAllowDerived survives a real install", () => {
  const paths = () => ({
    bkitInstallPath: path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts"),
  });

  const install = (bkitInstallPath: string) =>
    spawnSync(requireTsx(), [bkitInstallPath, "install", "--claude"], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 60_000,
    });

  const readDerived = (): string[] =>
    JSON.parse(fs.readFileSync(path.join(tmpDir, ".bkit", "version"), "utf-8")).claudeAllowDerived;

  // The shipped context.md already carries allowed-domains blocks of its own, so this
  // brackets ITS block with a sentinel and rewrites only that. A non-global replace
  // would strip the first shipped block and leave this one behind.
  const setAllowedDomains = (domains: string[]) => {
    const p = path.join(tmpDir, ".agents", "context.md");
    const body = fs
      .readFileSync(p, "utf-8")
      .replace(/\n<!-- t10-probe -->[\s\S]*?<!-- t10-probe-end -->\n/g, "\n");
    const block =
      domains.length === 0
        ? ""
        : `\n<!-- t10-probe -->\n<!-- allowed-domains:start -->\n${domains.join(
            "\n",
          )}\n<!-- allowed-domains:end -->\n<!-- t10-probe-end -->\n`;
    fs.writeFileSync(p, `${body}${block}`);
  };

  it(
    "records the resolved grant set, then updates it when allowed-domains shrinks",
    () => {
      const { bkitInstallPath } = paths();
      fs.writeFileSync(
        path.join(tmpDir, "package.json"),
        JSON.stringify({ name: "t10", version: "1.0.0", packageManager: "pnpm@10.34.3" }, null, 2),
      );
      // preflight requires a repo root; the other spawned-install cases seed it the same way
      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });

      const first = install(bkitInstallPath);
      expect(first.status, `install crashed:\n${first.stdout}\n${first.stderr}`).toBe(0);

      const recorded = readDerived();
      expect(Array.isArray(recorded)).toBe(true);
      expect(recorded.length).toBeGreaterThan(0);
      // equal to what the resolver produces for this consumer, not merely non-empty
      expect([...recorded].sort()).toEqual(
        resolveNetworkAllowlist(tmpDir)
          .map((d) => `WebFetch(domain:${d})`)
          .sort(),
      );

      // widen, then shrink: the record must follow the derived set both ways
      setAllowedDomains(["shrink-probe.example"]);
      expect(install(bkitInstallPath).status).toBe(0);
      expect(readDerived()).toContain("WebFetch(domain:shrink-probe.example)");

      setAllowedDomains([]);
      expect(install(bkitInstallPath).status).toBe(0);
      expect(readDerived()).not.toContain("WebFetch(domain:shrink-probe.example)");
      // and the grant itself was withdrawn from settings, not just from the record
      const allow = JSON.parse(
        fs.readFileSync(path.join(tmpDir, ".claude", "settings.json"), "utf-8"),
      ).permissions.allow;
      expect(allow).not.toContain("WebFetch(domain:shrink-probe.example)");
    },
    localLimit(180_000),
  );
});

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Scenario — Codex + Antigravity both installed: no shared-skill conflict (#534)
//
// Decision (2026-10-13): `.agents/` ROOT stays the dedicated Codex install; the whole
// Antigravity host installs into a workspace plugin at `.agents/plugins/bkit/`. Codex's
// workflow skills (`.agents/skills/bkit-*`) and Antigravity's (plugin `skills/bkit-*`)
// therefore live at DIFFERENT paths, and `bkit check` is green whichever order the hosts
// are installed in. With both installed, Antigravity's selector lists both sets — accepted,
// and surfaced by the `antigravity-codex-skill-overlap` advisory. Real-CLI tests pin it.
// ---------------------------------------------------------------------------

describe("Scenario — Codex + Antigravity install side by side without conflict (#534)", () => {
  const paths = () => ({
    bkitInstallPath: path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts"),
  });

  const run = (args: string[]) => {
    const { bkitInstallPath } = paths();
    return spawnSync(requireTsx(), [bkitInstallPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });
  };

  const seedConsumer = (): void => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({
        name: "scratch-consumer",
        version: "0.0.0",
        packageManager: "pnpm@10.4.1",
      }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
  };

  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
  const exists = (rel: string): boolean => fs.existsSync(path.join(tmpDir, rel));

  const CODEX_SKILL = ".agents/skills/bkit-auto/SKILL.md";
  const PLUGIN_SKILL = ".agents/plugins/bkit/skills/bkit-auto/SKILL.md";

  const assertCleanCheck = (label: string): void => {
    const check = run(["check"]);
    expect(check.status, `${label}: check drifted:\n${check.stdout}\n${check.stderr}`).toBe(0);
  };

  it(
    "combined `--codex --antigravity`: skills at separate paths, check green, advisory fires",
    () => {
      seedConsumer();
      const install = run(["install", "--codex", "--antigravity", "--tracker=github"]);
      expect(install.status, `install failed:\n${install.stdout}\n${install.stderr}`).toBe(0);

      // Codex keeps `.agents/skills/` with its own (Claude-spelled) vocabulary.
      expect(exists(CODEX_SKILL)).toBe(true);
      expect(read(CODEX_SKILL)).toContain("`Skill` tool");
      expect(read(CODEX_SKILL)).not.toContain("`view_file`");

      // Antigravity lives in the plugin, with its own (view_file) vocabulary; its hooks are
      // registered in the workspace file.
      expect(exists(".agents/plugins/bkit/plugin.json")).toBe(true);
      expect(exists(".agents/hooks.json")).toBe(true);
      expect(exists(".agents/plugins/bkit/hooks.json")).toBe(false);
      expect(exists(".agents/plugins/bkit/hooks/bkit-gateguard.cjs")).toBe(true);
      expect(read(PLUGIN_SKILL)).toContain("`view_file`");
      // Workflow skills that delegate to subagents point at the plugin's agents/ dir.
      expect(read(".agents/plugins/bkit/skills/bkit-build/SKILL.md")).toContain(
        ".agents/plugins/bkit/agents/",
      );

      // Both installed → the overlap advisory is emitted.
      expect(`${install.stdout}\n${install.stderr}`).toContain("antigravity-codex-skill-overlap");

      assertCleanCheck("combined");
    },
    localLimit(180_000),
  );

  it(
    "separate `--antigravity` then `--codex`: both land at their own paths, check green",
    () => {
      seedConsumer();
      expect(run(["install", "--antigravity", "--tracker=github"]).status).toBe(0);
      expect(exists(PLUGIN_SKILL)).toBe(true);
      // Codex not installed yet → no `.agents/skills/`.
      expect(exists(".agents/skills")).toBe(false);

      expect(run(["install", "--codex", "--tracker=github"]).status).toBe(0);
      expect(read(CODEX_SKILL)).toContain("`Skill` tool");
      expect(read(PLUGIN_SKILL)).toContain("`view_file`");
      assertCleanCheck("antigravity→codex");
    },
    localLimit(180_000),
  );

  it(
    "separate `--codex` then `--antigravity`: both land at their own paths, check green",
    () => {
      seedConsumer();
      expect(run(["install", "--codex", "--tracker=github"]).status).toBe(0);
      expect(run(["install", "--antigravity", "--tracker=github"]).status).toBe(0);
      expect(read(CODEX_SKILL)).toContain("`Skill` tool");
      expect(read(PLUGIN_SKILL)).toContain("`view_file`");
      assertCleanCheck("codex→antigravity");
    },
    localLimit(180_000),
  );

  it(
    "a --codex install reports the private-key and .env shell-read protection status",
    () => {
      seedConsumer();
      const install = run(["install", "--codex", "--tracker=github"]);
      expect(install.status, `install failed:\n${install.stdout}\n${install.stderr}`).toBe(0);
      const out = combinedOutput(install);
      expect(out).toContain("codex-setup");
      expect(out).toContain("Four things");
      // Status phrase: not verified unless a real Codex session showed the deny.
      expect(out).toMatch(
        /configured to deny, not verified on a real Codex host|denied \(verified on codex-cli/,
      );
      expect(out).toMatch(/private-key/i);
      // `.env` is refused once, with the direnv corrective action.
      expect(out).toMatch(/\.env[^\n]*refused once/i);
      expect(out).toContain("direnv");
    },
    localLimit(180_000),
  );

  it(
    "a --codex install tells the reader how to act on the private-key status",
    () => {
      seedConsumer();
      const install = run(["install", "--codex", "--tracker=github"]);
      expect(install.status, `install failed:\n${install.stdout}\n${install.stderr}`).toBe(0);
      const out = combinedOutput(install);
      expect(out).toContain("keep private keys out of the repo");
    },
    localLimit(180_000),
  );

  it(
    "the codex-setup private-key action is self-contained in a fresh consumer",
    () => {
      seedConsumer();
      const install = run(["install", "--codex", "--tracker=github"]);
      expect(install.status, `install failed:\n${install.stdout}\n${install.stderr}`).toBe(0);
      const out = combinedOutput(install);
      expect(out).toContain("codex-setup");
      // A pointer to docs/testing.md is only valid when the consumer's own copy holds the recipe.
      const own = path.join(tmpDir, "docs", "testing.md");
      const body = [own]
        .filter((f) => fs.existsSync(f))
        .map((f) => fs.readFileSync(f, "utf-8"))
        .join("");
      // Only the codex-setup advisory block counts: from its header to the next advisory header.
      const blockMatch =
        /^--- \d+\/\d+ \[advisory\] codex-setup ---$[\s\S]*?(?=^--- \d+\/\d+ \[|(?![\s\S]))/m.exec(
          out,
        );
      expect(blockMatch, `codex-setup advisory header missing:\n${out}`).not.toBeNull();
      const advisoryBlock = String(blockMatch);
      expect(advisoryBlock).toContain("Private-key shell reads");
      const pointsAtOwnDoc = advisoryBlock.includes("docs/testing.md");
      const recipeInOwnDoc = body.includes("Codex key-read deny");
      expect({ pointsAtOwnDoc, recipeInOwnDoc }).not.toEqual({
        pointsAtOwnDoc: true,
        recipeInOwnDoc: false,
      });
      // The inline steps: trust .codex/, cat a synthetic id_rsa, confirm a control is denied.
      expect(advisoryBlock).toContain("id_rsa");
      expect(advisoryBlock).toContain("bkit tests jump");
    },
    localLimit(180_000),
  );
});

// A tracker switch and an active-provider uninstall leave a consumer `bkit check` passes.
// Real tmpdir consumer, spawned binary.
describe("Scenario — tracker switch and active opencode provider removal leave check green", () => {
  const cliPath = (): string =>
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  const run = (args: string[]) =>
    spawnSync(requireTsx(), [cliPath(), ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });

  const runOk = (args: string[]): string => {
    const r = run(args);
    const out = combinedOutput(r);
    expect(r.status, `${args.join(" ")} failed:\n${out}`).toBe(0);
    return out;
  };

  const seedConsumer = (): void => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0" }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
  };

  const readJson = (rel: string): Record<string, Record<string, unknown>> =>
    JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")) as Record<
      string,
      Record<string, unknown>
    >;

  const agentModels = (): string[] => {
    const dir = path.join(tmpDir, ".opencode", "agents");
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => /^model:\s*(\S+)/m.exec(fs.readFileSync(path.join(dir, f), "utf-8"))?.[1] ?? "");
  };

  it.each([
    ["linear", "github"],
    ["jira", "github"],
    ["linear", "jira"],
    ["jira", "linear"],
  ])(
    "--tracker=%s then --tracker=%s removes the first MCP entry everywhere",
    (from, to) => {
      seedConsumer();
      const hosts = ["--claude", "--cursor", "--opencode=openrouter"];
      runOk(["install", ...hosts, `--tracker=${from}`]);
      expect(readJson(".mcp.json").mcpServers).toHaveProperty(from);
      expect(readJson(".opencode/opencode.json").mcp).toHaveProperty(from);

      const out = runOk(["install", ...hosts, `--tracker=${to}`]);
      expect(out).toContain(`removed .mcp.json mcpServers.${from}`);
      for (const rel of [".mcp.json", ".cursor/mcp.json"]) {
        expect(readJson(rel).mcpServers, rel).not.toHaveProperty(from);
        expect(readJson(rel).mcpServers, rel).toHaveProperty(to);
      }
      expect(readJson(".opencode/opencode.json").mcp).not.toHaveProperty(from);
      expect(readJson(".opencode/opencode.json").mcp).toHaveProperty(to);
      runOk(["check"]);
    },
    240_000,
  );

  it.each(["linear", "jira"])(
    "a %s entry the consumer edited survives the switch, with a warning",
    (from) => {
      seedConsumer();
      runOk(["install", "--claude", `--tracker=${from}`]);
      const mcp = readJson(".mcp.json");
      const edited = { ...(mcp.mcpServers![from] as object), headers: { X: "1" } };
      mcp.mcpServers![from] = edited;
      fs.writeFileSync(path.join(tmpDir, ".mcp.json"), JSON.stringify(mcp, null, 2) + "\n");

      const out = runOk(["install", "--claude", "--tracker=github"]);
      expect(out).toContain(`kept .mcp.json mcpServers.${from}: edited since bkit wrote it`);
      expect(readJson(".mcp.json").mcpServers![from]).toEqual(edited);
    },
    240_000,
  );

  it(
    "uninstall --opencode=<active> re-renders the agents to the remaining provider",
    () => {
      seedConsumer();
      runOk(["install", "--opencode=openrouter"]);
      runOk(["install", "--opencode=ollama"]);
      expect(agentModels().every((m) => m.startsWith("ollama/"))).toBe(true);

      const out = runOk(["uninstall", "--opencode=ollama"]);
      expect(out).toContain('active provider switched to "openrouter"');
      const models = agentModels();
      expect(models.length).toBeGreaterThan(0);
      expect(models.filter((m) => !m.startsWith("openrouter/"))).toEqual([]);
      runOk(["check"]);
    },
    localLimit(240_000),
  );
});

describe("5.x package.json layout — the tracker survives the first re-render", () => {
  it("bkit install on the flat bkit.issueTracker layout renders the tracker and check passes", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "scratch-consumer", version: "0.0.0", devDependencies: {} }),
    );
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    const cli = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
    const run = (...args: string[]) =>
      spawnSync(requireTsx(), [cli, ...args], {
        cwd: tmpDir,
        encoding: "utf-8",
        env: { ...process.env, NODE_NO_WARNINGS: "1" },
        timeout: 60_000,
      });

    const first = run("install", "--claude", "--tracker=github");
    expect(first.status, combinedOutput(first)).toBe(0);

    // Put the tracker back where 5.5.x kept it.
    const pkgPath = path.join(tmpDir, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      bkit: Record<string, unknown> & { tracker: Record<string, unknown> };
    };
    delete pkg.bkit.tracker.default;
    pkg.bkit.issueTracker = "github";
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    fs.rmSync(path.join(tmpDir, ".claude", "agents", "bkit-utility-update-tracker.md"));

    const second = run("install", "--claude");
    expect(second.status, combinedOutput(second)).toBe(0);

    const after = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
      bkit: { issueTracker?: unknown; tracker?: { default?: unknown } };
    };
    expect(after.bkit.issueTracker).toBeUndefined();
    expect(after.bkit.tracker?.default).toBe("github");
    const agent = fs.readFileSync(
      path.join(tmpDir, ".claude", "agents", "bkit-utility-update-tracker.md"),
      "utf-8",
    );
    expect(agent).toContain("mcp__github__");

    const check = run("check");
    expect(check.status, combinedOutput(check)).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// #864 — project documentation starters are copy-and-own templates
// ---------------------------------------------------------------------------

describe("#864 — project document starters and their index", () => {
  const TOPICS = [
    "architecture",
    "technology",
    "security",
    "data-schema",
    "testing",
    "deployments",
    "observability",
    "design",
    "noise",
    "setup",
  ] as const;
  const MARKER = "<!-- bkit:managed v5.0.0 — do not edit; run `bkit upgrade` to refresh -->";
  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");

  function run(...args: string[]) {
    return spawnSync(requireTsx(), [cliPath, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });
  }

  function seedConsumer(): void {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
  }

  function installOk(): void {
    const r = run("install", "--claude", "--cursor");
    expect(r.status, combinedOutput(r)).toBe(0);
  }

  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");

  /** The consumer-owned part of the index: everything after the last managed end marker. */
  function projectDocuments(): string {
    const text = read(".agents/docs.md");
    return text.slice(text.lastIndexOf("<!-- bkit:end -->"));
  }

  /** Rows of the index naming `rel` as their first cell. */
  const rowsFor = (rel: string): string[] =>
    projectDocuments()
      .split("\n")
      .filter((line) => line.startsWith(`| \`${rel}\` |`));

  const legacy = (body: string): string =>
    ["<!-- bkit:start -->", MARKER, body, "<!-- bkit:end -->", ""].join("\n");

  it("ships ten optional document starters on fresh install", () => {
    seedConsumer();
    installOk();

    for (const topic of TOPICS) {
      const starter = path.join(".bkit", "templates", "docs", `${topic}.md`);
      expect(fs.existsSync(path.join(tmpDir, starter)), starter).toBe(true);
      const text = read(starter);
      expect(text, starter).not.toContain("bkit:managed");
      expect(text, starter).not.toContain("{{BKIT_MANAGED_MARKER}}");
      expect(text, starter).not.toContain("<!-- bkit:start -->");
      expect(text, starter).not.toContain("<!-- bkit:end -->");
      expect(fs.existsSync(path.join(tmpDir, "docs", `${topic}.md`)), `docs/${topic}.md`).toBe(
        false,
      );
      expect(fs.existsSync(path.join(tmpDir, ".bkit", "shared", "docs", `${topic}.md`))).toBe(
        false,
      );
    }
    const check = run("check");
    expect(check.status, combinedOutput(check)).toBe(0);
  });

  it("preserves the contents of a legacy managed document when reinstalling", () => {
    seedConsumer();
    installOk();
    const body = "# Security\n\nOur own threat model, edited by the team.\n";
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "docs", "security.md"), legacy(body), "utf-8");

    const again = run("install", "--claude", "--cursor");
    expect(again.status, combinedOutput(again)).toBe(0);

    const after = read("docs/security.md");
    expect(after).toBe(body);
    expect(after).not.toContain("bkit:managed");
    expect(rowsFor("docs/security.md")).toHaveLength(1);
    expect(fs.existsSync(path.join(tmpDir, "docs", "design.md"))).toBe(false);
  });

  it("registers an adopted starter without duplicating project rows", () => {
    seedConsumer();
    installOk();
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
    fs.copyFileSync(
      path.join(tmpDir, ".bkit", "templates", "docs", "design.md"),
      path.join(tmpDir, "docs", "design.md"),
    );
    expect(rowsFor("docs/design.md")).toHaveLength(0);

    const first = run("install", "--claude", "--cursor");
    expect(first.status, combinedOutput(first)).toBe(0);
    expect(rowsFor("docs/design.md")).toHaveLength(1);
    const indexAfterFirst = read(".agents/docs.md");

    const second = run("install", "--claude", "--cursor");
    expect(second.status, combinedOutput(second)).toBe(0);
    expect(rowsFor("docs/design.md")).toHaveLength(1);
    expect(read(".agents/docs.md")).toBe(indexAfterFirst);
    expect(rowsFor("docs/noise.md")).toHaveLength(0);
  });

  it("preserves indexed equivalents and warns about unsafe registration paths", () => {
    seedConsumer();
    installOk();
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });

    // An indexed, hand-written document keeps its own row untouched.
    fs.writeFileSync(path.join(tmpDir, "docs", "testing.md"), "# Our testing\n", "utf-8");
    const ownRow = "| `docs/testing.md` | ● | ● | ● | ● | ○ | Our own testing scope text. |";
    fs.appendFileSync(path.join(tmpDir, ".agents", "docs.md"), `${ownRow}\n`, "utf-8");

    // A document that is a link leaving the repository is never read or indexed.
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-"));
    try {
      const outsideFile = path.join(outside, "secret.md");
      fs.writeFileSync(outsideFile, "# outside\n", "utf-8");
      fs.symlinkSync(outsideFile, path.join(tmpDir, "docs", "security.md"));

      const again = run("install", "--claude", "--cursor");
      expect(again.status, combinedOutput(again)).toBe(0);

      expect(rowsFor("docs/testing.md")).toEqual([ownRow]);
      expect(rowsFor("docs/security.md")).toHaveLength(0);
      expect(fs.readFileSync(outsideFile, "utf-8")).toBe("# outside\n");
      expect(combinedOutput(again)).toContain("docs/security.md");
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }

    // An index without a Project Documents section stays byte-for-byte as it was.
    const indexPath = path.join(tmpDir, ".agents", "docs.md");
    const text = fs.readFileSync(indexPath, "utf-8");
    const cut = text.indexOf("## Project Documents");
    const unreadable = text.slice(0, cut) + "Our free-form notes, no table here.\n";
    fs.writeFileSync(indexPath, unreadable, "utf-8");
    fs.copyFileSync(
      path.join(tmpDir, ".bkit", "templates", "docs", "design.md"),
      path.join(tmpDir, "docs", "design.md"),
    );
    const third = run("install", "--claude", "--cursor");
    expect(third.status, combinedOutput(third)).toBe(0);
    expect(fs.readFileSync(indexPath, "utf-8")).toBe(unreadable);
    expect(combinedOutput(third)).toContain(".agents/docs.md");
  });
});

// ---------------------------------------------------------------------------
// #1079 — the built package carries the tracker guide, the canonical area map
// and the three renamed form starters, and keeps the project's own choices
// ---------------------------------------------------------------------------

describe("#1079 — built package footprint for the guide, area map and form starters", () => {
  const builtCli = path.resolve(
    path.dirname(new URL(import.meta.url).pathname),
    "../../../../../dist/cli.js",
  );
  const FORMS = ["bkit-bug.yml", "bkit-feature.yml", "bkit-task.yml"];

  function run(...args: string[]) {
    return spawnSync(process.execPath, [builtCli, ...args], {
      cwd: tmpDir,
      encoding: "utf-8",
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
      timeout: 120_000,
    });
  }

  function seedConsumer(): void {
    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
      "utf-8",
    );
  }

  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
  const exists = (rel: string): boolean => fs.existsSync(path.join(tmpDir, rel));

  it("built package installs the guide canonical map and three renamed form starters", () => {
    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
    seedConsumer();
    const r = run("install", "--claude", "--cursor");
    expect(r.status, combinedOutput(r)).toBe(0);

    expect(read(".bkit/trackers.md")).toContain("How to organise work in the tracker");
    expect(read(".bkit/templates/tracker/bkit-tracker-guide.md")).toContain(
      "## Issue hierarchy at a glance",
    );
    expect(exists("docs/areas.md")).toBe(true);
    expect(exists("docs/components.md")).toBe(false);
    expect(exists(".bkit/templates/docs/areas.md")).toBe(true);
    expect(exists(".bkit/templates/docs/components.md")).toBe(false);

    const formDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
    expect(fs.readdirSync(formDir).sort()).toEqual(FORMS);
    for (const form of FORMS) {
      expect(fs.readFileSync(path.join(formDir, form), "utf-8"), form).toMatch(/^name:/m);
    }

    const check = run("check");
    expect(check.status, combinedOutput(check)).toBe(0);
  });

  it("built package upgrade preserves customised maps and form copies", () => {
    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
    seedConsumer();
    expect(run("install", "--claude", "--cursor").status).toBe(0);

    // A project that still keeps its map under the retired name, plus its own form copy.
    const customMap =
      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\nOur own responsibility map, written by the team.\n";
    fs.rmSync(path.join(tmpDir, "docs", "areas.md"), { force: true });
    fs.writeFileSync(path.join(tmpDir, "docs", "components.md"), customMap, "utf-8");
    const customForm = "name: Our own feature form\ndescription: kept by the team\nbody: []\n";
    fs.mkdirSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"),
      customForm,
      "utf-8",
    );

    const up = run("upgrade");
    expect(up.status, combinedOutput(up)).toBe(0);

    expect(read("docs/areas.md")).toContain("Our own responsibility map, written by the team.");
    expect(read(".github/ISSUE_TEMPLATE/bkit-feature.yml")).toBe(customForm);
    const formDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
    expect(fs.readdirSync(formDir).sort()).toEqual(FORMS);
  });

  it("built package reinstall preserves host tracker and guide choices", () => {
    expect(fs.existsSync(builtCli), `${builtCli} missing; run pnpm build`).toBe(true);
    seedConsumer();
    expect(run("install", "--claude", "--tracker=linear").status).toBe(0);

    const rulesPath = path.join(tmpDir, ".agents", "rules.md");
    const pointer =
      "\n- **Tracker guide:** Follow the local `How to organise work in the tracker` issue.\n";
    fs.appendFileSync(rulesPath, pointer, "utf-8");
    const areas = "# Areas\n\nOur chosen areas stay as written.\n";
    fs.writeFileSync(path.join(tmpDir, "docs", "areas.md"), areas, "utf-8");
    const rowsBefore = read(".agents/docs.md")
      .split("\n")
      .filter((line) => line.startsWith("| `docs/areas.md` |")).length;

    const again = run("install", "--claude");
    expect(again.status, combinedOutput(again)).toBe(0);

    const pkg = JSON.parse(read("package.json")) as { bkit: { tracker: { default?: string } } };
    expect(pkg.bkit.tracker.default).toBe("linear");
    expect(read(".agents/rules.md").split(pointer).length - 1).toBe(1);
    expect(read("docs/areas.md")).toBe(areas);
    expect(exists("docs/components.md")).toBe(false);
    const rowsAfter = read(".agents/docs.md")
      .split("\n")
      .filter((line) => line.startsWith("| `docs/areas.md` |")).length;
    expect(rowsAfter).toBe(Math.max(rowsBefore, 1));
    expect(rowsAfter).toBeLessThanOrEqual(1);

    const check = run("check");
    expect(check.status, combinedOutput(check)).toBe(0);
  });
});
