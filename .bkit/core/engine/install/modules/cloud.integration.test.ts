// install/modules/cloud.integration.test.ts — Integration tests for the cloud module.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { WriteSet } from "../write";
import { runCloudModule } from "./cloud";
import { dispatchModules, type ModuleContext } from "./index";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

let originalCwd: string;

function makeWriteSet(): WriteSet {
  return { writes: [] };
}

function makeCtx(overrides: Partial<ModuleContext> = {}): ModuleContext {
  return {
    dryRun: false,
    tokens: {
      DEFAULT_BRANCH: "main",
      PROJECT_NAME: "test-project",
      REPO_SLUG: "acme/test-project",
    },
    modelLookup: new Map(),
    opencodeModelLookup: new Map(),
    effortMap: new Map(),
    advisories: [],
    ws: makeWriteSet(),
    logPrefix: "[bkit-install]",
    postDispatch: [],
    issueTracker: "none",
    ...overrides,
  };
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
// runCloudModule — opt-in post-CI auto-routing
// ---------------------------------------------------------------------------

describe("runCloudModule — opt-in cloud agents (post-CI auto-routing)", () => {
  const routerRel = path.join(".github", "workflows", "bkit-cloud.yml");
  const bootstrapRel = path.join(".claude", "hooks", "bkit-cloud-bootstrap.sh");
  const dockerRel = path.join(".cursor", "Dockerfile");
  const envRel = path.join(".cursor", "environment.json");

  it("claude variant advisory names BKIT_ANTHROPIC_API_KEY or the federation variables", () => {
    const ws = makeWriteSet();
    const ctx = makeCtx({ ws, cloudVariant: "claude", issueTracker: "github" });
    runCloudModule(ctx);

    expect(ws.writes).toEqual([]);
    expect(fs.existsSync(path.join(tmpDir, bootstrapRel))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, routerRel))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, dockerRel))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, envRel))).toBe(false);

    const advisory = ctx.advisories.find((a) => a.id === "bkit-cloud-setup");
    expect(advisory).toBeDefined();
    expect(advisory!.action).toContain(".bkit/templates/.github/workflows/bkit-cloud.yml");
    expect(advisory!.action).toMatch(/`BKIT_ANTHROPIC_API_KEY` repo secret/);
    expect(advisory!.action).toMatch(
      /`ANTHROPIC_FEDERATION_RULE_ID` \+ `ANTHROPIC_ORGANIZATION_ID` repo variables/,
    );
    expect(advisory!.action).toMatch(/install-github-app/);
    // Bare `Auto` must NOT appear in advisory text (migrated to bkit:auto)
    expect(advisory!.action).not.toMatch(/\bAuto\b(?! route)/);
    expect(advisory!.action).toMatch(/bkit:auto/);
    expect(advisory!.action).not.toMatch(/BKIT_LINEAR_API_KEY/);
    // The env-scaffolding customisation advisory is emitted for cloud=claude too.
    expect(ctx.advisories.find((a) => a.id === "cloud-env-customize")).toBeDefined();
  });

  it("opencode variant advisory names the configured provider's BKIT_ key", () => {
    const providerKeys = [
      ["openrouter", "BKIT_OPENROUTER_API_KEY"],
      ["ollama", "BKIT_OLLAMA_API_KEY"],
      ["opencode-zen", "BKIT_OPENCODE_API_KEY"],
      ["opencode-go", "BKIT_OPENCODE_API_KEY"],
      ["anthropic", "BKIT_ANTHROPIC_API_KEY"],
      ["openai", "BKIT_OPENAI_API_KEY"],
      ["google", "BKIT_GOOGLE_API_KEY"],
    ] as const;
    for (const [opencodeProvider, key] of providerKeys) {
      const ws = makeWriteSet();
      const ctx = makeCtx({
        ws,
        cloudVariant: "opencode",
        issueTracker: "github",
        opencodeProvider,
      });
      runCloudModule(ctx);

      expect(ws.writes).toEqual([]);
      expect(fs.existsSync(path.join(tmpDir, routerRel))).toBe(false);
      expect(fs.existsSync(path.join(tmpDir, bootstrapRel))).toBe(false);

      const advisory = ctx.advisories.find((a) => a.id === "bkit-cloud-setup");
      expect(advisory).toBeDefined();
      expect(advisory!.action).toContain(".bkit/templates/.github/workflows/bkit-cloud.yml");
      expect(advisory!.action).toContain(key);
      expect(advisory!.action).not.toContain("OPENCODE_PROVIDER_KEY");
      const otherKeys = [...new Set(providerKeys.map(([, value]) => value))].filter(
        (value) => value !== key,
      );
      for (const otherKey of otherKeys) {
        expect(advisory!.action).not.toContain(otherKey);
      }
    }
  });

  it("codex variant advisory names --codex, .codex/bkit-cloud.md and BKIT_OPENAI_API_KEY", () => {
    const ctx = makeCtx({ cloudVariant: "codex", issueTracker: "github" });
    runCloudModule(ctx);
    const advisory = ctx.advisories.find((a) => a.id === "bkit-cloud-setup");
    expect(advisory).toBeDefined();
    expect(advisory!.action).toContain("--codex");
    expect(advisory!.action).toContain(".codex/bkit-cloud.md");
    expect(advisory!.action).toContain(".codex/.env.bkit-cloud");
    expect(advisory!.action).toContain("BKIT_OPENAI_API_KEY");
    expect(ctx.ws.writes).toEqual([]);
    expect(fs.existsSync(path.join(tmpDir, routerRel))).toBe(false);
    const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
      bkit?: { cloud?: { agent?: string } };
    };
    expect(pkg.bkit?.cloud?.agent).toBe("codex");
  });

  it.each(["claude", "cursor"] as const)(
    "%s: cloud-env-customize points at the keys file for values and the guide for steps",
    (cloudVariant) => {
      const ctx = makeCtx({ cloudVariant, issueTracker: "github" });
      runCloudModule(ctx);
      const { action } = ctx.advisories.find((a) => a.id === "cloud-env-customize")!;
      expect(action).toMatch(new RegExp(`values.* are in \\.${cloudVariant}/\\.env\\.bkit-cloud`));
      expect(action).toContain(`.${cloudVariant}/bkit-cloud.md`);
    },
  );

  it("%s variant under %s names only that tracker's key", () => {
    const trackerKeys = [
      ["github", "BKIT_GH_TOKEN"],
      ["linear", "BKIT_LINEAR_API_KEY"],
      ["jira", "BKIT_JIRA_API_KEY"],
    ] as const;
    for (const cloudVariant of ["claude", "cursor", "opencode", "codex"] as const) {
      for (const [issueTracker, key] of trackerKeys) {
        const ctx = makeCtx({ cloudVariant, issueTracker, opencodeProvider: "openrouter" });
        runCloudModule(ctx);
        expect(ctx.advisories.length, `${cloudVariant}/${issueTracker}`).toBeGreaterThan(0);
        const text = ctx.advisories.map((a) => `${a.detect}\n${a.action}`).join("\n");
        expect(text, `${cloudVariant}/${issueTracker}`).toContain(key);
        const otherKeys = trackerKeys.filter(([tracker]) => tracker !== issueTracker);
        for (const [, otherKey] of otherKeys) {
          expect(text, `${cloudVariant}/${issueTracker}`).not.toContain(otherKey);
        }
      }
    }
  });

  it("cloud=cursor: writes no files and points the setup advisory at the .cursor templates", () => {
    const ws = makeWriteSet();
    const ctx = makeCtx({ ws, cloudVariant: "cursor", issueTracker: "linear" });
    runCloudModule(ctx);

    expect(ws.writes).toEqual([]);
    expect(fs.existsSync(path.join(tmpDir, dockerRel))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, envRel))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, routerRel))).toBe(false);

    const advisory = ctx.advisories.find((a) => a.id === "bkit-cloud-setup");
    expect(advisory).toBeDefined();
    expect(advisory!.action).toContain(".bkit/templates/.cursor/Dockerfile");
    expect(advisory!.action).toContain(".bkit/templates/.cursor/environment.json");
    expect(advisory!.action).toMatch(/BKIT_LINEAR_API_KEY/);
  });

  it("an adopted bkit-cloud.yml, Dockerfile and environment.json stay byte-identical", () => {
    for (const rel of [routerRel, dockerRel, envRel]) {
      fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
      fs.writeFileSync(path.join(tmpDir, rel), `mine: ${rel}\n`, "utf-8");
    }
    const variantTrackers = [
      ["claude", "github"],
      ["opencode", "github"],
      ["cursor", "linear"],
    ] as const;
    for (const [cloudVariant, issueTracker] of variantTrackers) {
      runCloudModule(makeCtx({ cloudVariant, issueTracker }));
    }
    for (const rel of [routerRel, dockerRel, envRel]) {
      expect(fs.readFileSync(path.join(tmpDir, rel), "utf-8")).toBe(`mine: ${rel}\n`);
    }
  });

  for (const variant of ["claude", "opencode", "cursor"] as const) {
    it(`cloud=${variant}: persists bkit.cloud.agent = '${variant}' to package.json`, () => {
      runCloudModule(makeCtx({ cloudVariant: variant }));
      const pkg = JSON.parse(fs.readFileSync(path.join(tmpDir, "package.json"), "utf-8")) as {
        bkit?: { cloud?: { agent?: string } };
      };
      expect(pkg.bkit?.cloud?.agent).toBe(variant);
    });
  }

  it("dry-run: writes nothing to disk but still emits the setup advisory", () => {
    const ctx = makeCtx({ dryRun: true, cloudVariant: "claude" });
    runCloudModule(ctx);

    expect(ctx.ws.writes).toEqual([]);
    expect(fs.existsSync(path.join(tmpDir, bootstrapRel))).toBe(false);
    expect(ctx.advisories.find((a) => a.id === "bkit-cloud-setup")).toBeDefined();
  });

  it("the default module set does NOT ship cloud scaffolding", () => {
    // `cursor` is omitted — its applyT3 transform process.exit(1)s on the empty
    // modelLookup in this harness (see the dispatch tests above).
    dispatchModules(new Set(["core", "claude"]), makeCtx({}));
    // bkit-cloud-bootstrap.sh ships as a template, never written by any module.
    expect(fs.existsSync(path.join(tmpDir, bootstrapRel))).toBe(false);
  });
});
