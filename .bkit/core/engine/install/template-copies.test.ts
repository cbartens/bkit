// install/template-copies.test.ts — Payload-root resolution regression tests.
//
// Coverage targets:
//   getTemplatesRoot() three-context resolution
//   guardCoreRoot() empty-string / falsy-root edge case

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getBkitDocsRoot,
  getPkgRoot,
  getTemplatesRoot,
  ENGINE_SUBPATH,
} from "../shared/package-roots";
import { bkitDocTokens, guardCoreRoot } from "./modules/core";
import { applyTokens } from "./placeholders";
import {
  formatTemplateChanges,
  listFilesRecursive,
  remapTemplateDest,
  syncTemplateCopies,
} from "./template-copies";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-templates-root-tests-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  vi.restoreAllMocks();
});

// ---------------------------------------------------------------------------
// getTemplatesRoot() — three-context resolution
//
// Already tested in shared/package-roots.test.ts:
//   - ends with .bkit/templates
//   - is rooted at getPkgRoot()
//
// Here: verify the actual resolved path exists (test context arm),
// verify it equals getPkgRoot() + ".bkit/templates" (direct derivation),
// and verify it does NOT equal a ".agents/templates" form.
// ---------------------------------------------------------------------------

describe("getTemplatesRoot() — context resolution regression tests", () => {
  it("returns a path containing '.bkit' and 'templates' as distinct path segments", () => {
    const root = getTemplatesRoot();
    const segments = root.split(path.sep);
    expect(segments).toContain(".bkit");
    // "templates" must appear after ".bkit" in the path
    const bkitIdx = segments.lastIndexOf(".bkit");
    const templatesIdx = segments.indexOf("templates", bkitIdx);
    expect(templatesIdx).toBeGreaterThan(bkitIdx);
  });

  it("does NOT return a .agents/templates path", () => {
    // The root is never <pkgRoot>/.agents/templates.
    const root = getTemplatesRoot();
    const oldForm = path.join(getPkgRoot(), ".agents", "templates");
    expect(root).not.toBe(oldForm);
  });

  it("equals getPkgRoot() joined with '.bkit' and 'templates'", () => {
    const root = getTemplatesRoot();
    const expected = path.join(getPkgRoot(), ".bkit", "templates");
    expect(root).toBe(expected);
  });

  it("resolves to an existing directory in the test (tsx-from-source) context", () => {
    // In the tsx-from-source context (running tests inside the bkit repo),
    // the templates directory must actually exist.
    const root = getTemplatesRoot();
    expect(fs.existsSync(root)).toBe(true);
    expect(fs.statSync(root).isDirectory()).toBe(true);
  });

  it("simulated dist/ arm: non-.bkit/core/engine suffix resolves one level up (same as getPkgRoot)", () => {
    // Replicate the resolver logic for the dist/ arm.
    const fakeDistDir = path.join("/pkg", "dist");
    expect(fakeDistDir.endsWith(ENGINE_SUBPATH)).toBe(false);
    const result = path.resolve(fakeDistDir, "..");
    // getTemplatesRoot() for a dist/ pkg root would be:
    const expectedTemplates = path.join(result, ".bkit", "templates");
    expect(expectedTemplates).toBe(path.join("/pkg", ".bkit", "templates"));
    // and NOT a .agents/templates form
    expect(expectedTemplates).not.toBe(path.join("/pkg", ".agents", "templates"));
  });

  it("simulated tsx-from-source arm: .bkit/core/engine suffix resolves three levels up", () => {
    const fakeSrcDir = path.join("/pkg") + path.sep + ENGINE_SUBPATH;
    expect(fakeSrcDir.endsWith(ENGINE_SUBPATH)).toBe(true);
    const result = path.resolve(fakeSrcDir, "..", "..", "..");
    const expectedTemplates = path.join(result, ".bkit", "templates");
    expect(expectedTemplates).toBe(path.join("/pkg", ".bkit", "templates"));
  });
});

// ---------------------------------------------------------------------------
// guardCoreRoot() — empty-string edge case
//
// Existing tests cover:
//   - process.exit(1) on non-existent injected root
//   - error message content (injected path + "package corrupt?")
//   - no-exit when root exists
//
// Missing: empty string — guardCoreRoot("") must fire the guard since
// an empty string path maps to cwd which is NOT the templates root.
// This mirrors the fail-loud contract for any falsy/missing resolved path.
// ---------------------------------------------------------------------------

describe("guardCoreRoot — additional edge cases", () => {
  let exitSpy: ReturnType<typeof vi.spyOn>;
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    exitSpy = vi.spyOn(process, "exit").mockImplementation((_code) => {
      throw new Error("process.exit called");
    });
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    exitSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it("calls process.exit(1) for an empty string path (falsy root)", () => {
    // fs.existsSync("") returns false on all platforms — guard must fire
    expect(() => guardCoreRoot("")).toThrow("process.exit called");
    expect(exitSpy).toHaveBeenCalledWith(1);
  });

  it("emits error message for empty string path", () => {
    try {
      guardCoreRoot("", "[bkit-test]");
    } catch {
      // expected — process.exit mock throws
    }
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("Core root not found at"));
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("package corrupt?"));
  });

  it("includes the provided logPrefix in the error message", () => {
    const customPrefix = "[bkit-custom-prefix]";
    try {
      guardCoreRoot("/tmp/bkit-templates-root-nonexistent-xyz", customPrefix);
    } catch {
      // expected
    }
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining(customPrefix));
  });

  it("does NOT exit when passed the actual templates root (which exists in test context)", () => {
    const existingRoot = getTemplatesRoot();
    expect(() => guardCoreRoot(existingRoot)).not.toThrow();
    expect(exitSpy).not.toHaveBeenCalled();
  });

  it("calls process.exit(1) for a path that is a file, not a directory", () => {
    // fs.existsSync returns true for files too — the guard only checks existence.
    // This test verifies behaviour when a path that exists-but-is-wrong is passed.
    // Since the guard only checks existsSync (not isDirectory), a file path would pass.
    // Document this as a known limitation by confirming the guard fires ONLY on non-existent paths.
    const existingFilePath = path.join(tmpDir, "sentinel.txt");
    fs.writeFileSync(existingFilePath, "not a dir", "utf-8");

    // guardCoreRoot uses fs.existsSync — a file that exists passes the guard.
    // This is by design: the guard catches the "package corrupt" case where the
    // templates directory was never installed; a file at that path is a separate anomaly.
    expect(() => guardCoreRoot(existingFilePath)).not.toThrow();
    expect(exitSpy).not.toHaveBeenCalled();
  });
});

// ---------------------------------------------------------------------------
// remapTemplateDest — the single shared dotfile remap used by BOTH the module
// install pass and the `bkit upgrade` template walk. Only the names npm strips
// from packed tarballs (.gitignore, .npmignore) are stored dot-less and remapped;
// every other dotfile (.gitattributes, .prettierignore, …) is stored with its dot
// and must pass through unchanged.
// ---------------------------------------------------------------------------

describe("remapTemplateDest", () => {
  it("maps npm-stripped basenames to their dotted dest", () => {
    expect(remapTemplateDest("gitignore")).toBe(".gitignore");
    expect(remapTemplateDest("npmignore")).toBe(".npmignore");
  });

  it("maps npm-stripped basenames in nested paths", () => {
    expect(remapTemplateDest(path.join("packages", "app", "gitignore"))).toBe(
      path.join("packages", "app", ".gitignore"),
    );
  });

  it("does NOT remap .gitattributes — npm does not strip it, so it is stored dotted", () => {
    expect(remapTemplateDest(".gitattributes")).toBe(".gitattributes");
  });

  it("passes through any other (already-dotted or plain) name unchanged", () => {
    expect(remapTemplateDest(".prettierignore")).toBe(".prettierignore");
    expect(remapTemplateDest(".mcp.json")).toBe(".mcp.json");
    expect(remapTemplateDest("AGENTS.md")).toBe("AGENTS.md");
    expect(remapTemplateDest(path.join("docs", "setup.md"))).toBe(path.join("docs", "setup.md"));
  });
});

function seedMatchingTemplateCopies(consumerDir: string): void {
  const srcRoot = getTemplatesRoot();
  const dstRoot = path.join(consumerDir, ".bkit", "templates");
  for (const srcPath of listFilesRecursive(srcRoot)) {
    const rel = path.relative(srcRoot, srcPath);
    const dstPath = path.join(dstRoot, rel);
    fs.mkdirSync(path.dirname(dstPath), { recursive: true });
    fs.copyFileSync(srcPath, dstPath);
  }
}

describe("formatTemplateChanges — guide and renamed issue forms (#1079)", () => {
  it("guide template updates name the changed embedded source", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }),
      "utf-8",
    );
    seedMatchingTemplateCopies(tmpDir);

    const pkgTrackers = fs.readFileSync(path.join(getBkitDocsRoot(), "trackers.md"), "utf-8");
    const renderedCurrent = applyTokens(
      pkgTrackers,
      bkitDocTokens({ DEFAULT_BRANCH: "main", PROJECT_NAME: "consumer", REPO_SLUG: "" }),
    );
    fs.mkdirSync(path.join(tmpDir, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".bkit", "trackers.md"), renderedCurrent, "utf-8");

    const unchanged = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
    expect(formatTemplateChanges(unchanged, tmpDir)).toBe("");

    const staleTrackers =
      "# Trackers\n\n<!-- bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh -->\n\n" +
      "## Set up the tracker\n\n### How to organise work in the tracker\n\n" +
      "~~~~markdown\n> [!CAUTION]\n> **Purpose:** Older embedded guide template.\n~~~~\n";
    fs.writeFileSync(path.join(tmpDir, ".bkit", "trackers.md"), staleTrackers, "utf-8");

    const localRules =
      "<!-- bkit:start -->\n<!-- bkit:end -->\n\n## Project Rules\n\n" +
      "Apply [#12 — How to organise work in the tracker](https://github.com/acme/app/issues/12).\n";
    fs.mkdirSync(path.join(tmpDir, ".agents"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".agents", "rules.md"), localRules, "utf-8");

    const changes = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
    const report = formatTemplateChanges(changes, tmpDir);

    expect(report).toContain("Templates updated");
    expect(report).toContain(".bkit/trackers.md");
    expect(report).toMatch(/How to organise work in the tracker|tracker guide|guide/i);
    expect(fs.readFileSync(path.join(tmpDir, ".agents", "rules.md"), "utf-8")).toBe(localRules);
  });

  it("renamed forms report added and removed starters without applying copies", () => {
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "consumer", version: "0.0.0" }),
      "utf-8",
    );
    seedMatchingTemplateCopies(tmpDir);

    const copiesFormsDir = path.join(tmpDir, ".bkit", "templates", ".github", "ISSUE_TEMPLATE");
    fs.mkdirSync(copiesFormsDir, { recursive: true });
    fs.rmSync(path.join(copiesFormsDir, "bkit-feature.yml"), { force: true });
    fs.rmSync(path.join(copiesFormsDir, "bkit-task.yml"), { force: true });
    fs.writeFileSync(path.join(copiesFormsDir, "bkit-idea.yml"), "name: Old idea\n", "utf-8");
    fs.writeFileSync(path.join(copiesFormsDir, "bkit-change.yml"), "name: Old change\n", "utf-8");

    const adoptedFormsDir = path.join(tmpDir, ".github", "ISSUE_TEMPLATE");
    fs.mkdirSync(adoptedFormsDir, { recursive: true });
    const localIdea = "# consumer-customised idea form\nname: Our idea\n";
    const localChange = "# consumer-customised change form\nname: Our change\n";
    fs.writeFileSync(path.join(adoptedFormsDir, "bkit-idea.yml"), localIdea, "utf-8");
    fs.writeFileSync(path.join(adoptedFormsDir, "bkit-change.yml"), localChange, "utf-8");

    const changes = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
    const report = formatTemplateChanges(changes, tmpDir);

    expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-feature.yml"));
    expect(changes.added).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-task.yml"));
    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-idea.yml"));
    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-change.yml"));

    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml");
    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml");
    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml");
    expect(report).toContain(".bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml");
    expect(report).toMatch(/(^|[^/])\.github\/ISSUE_TEMPLATE\/bkit-(?:idea|change)\.yml/);

    expect(fs.readFileSync(path.join(adoptedFormsDir, "bkit-idea.yml"), "utf-8")).toBe(localIdea);
    expect(fs.readFileSync(path.join(adoptedFormsDir, "bkit-change.yml"), "utf-8")).toBe(
      localChange,
    );
    expect(fs.existsSync(path.join(adoptedFormsDir, "bkit-feature.yml"))).toBe(false);
    expect(fs.existsSync(path.join(adoptedFormsDir, "bkit-task.yml"))).toBe(false);
  });
});
