// install/template-copies.integration.test.ts — templates are templates.
//
// Install and upgrade copy the whole templates root into the consumer's
// `.bkit/templates/`, raw, and never hash the copies. Uninstall removes the copies
// folder.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { dispatchModules, type ModuleContext } from "./modules/index";
import { formatTemplateChanges, syncTemplateCopies } from "./template-copies";
import { listFilesRecursive } from "./template-copies";
import { getPkgRoot, getTemplatesRoot } from "../shared/package-roots";
import { readBkitVersion } from "./version-file";
import { runUninstall } from "../commands/install/uninstall";
import type { WriteSet } from "./write";

let tmpDir: string;
let originalCwd: string;

const COPIES = path.join(".bkit", "templates");

function makeCtx(dryRun: boolean, ws: WriteSet): ModuleContext {
  return {
    dryRun,
    tokens: {
      DEFAULT_BRANCH: "main",
      PROJECT_NAME: "test-project",
      REPO_SLUG: "acme/test-project",
    },
    modelLookup: new Map(),
    opencodeModelLookup: new Map(),
    effortMap: new Map(),
    advisories: [],
    ws,
    logPrefix: "[bkit-test]",
    postDispatch: [],
    issueTracker: "none",
  };
}

function runCore(dryRun = false): WriteSet {
  const ws: WriteSet = { writes: [] };
  dispatchModules(new Set(["core"]), makeCtx(dryRun, ws));
  return ws;
}

function shippedTemplates(): string[] {
  const root = getTemplatesRoot();
  return listFilesRecursive(root)
    .map((abs) => path.relative(root, abs))
    .sort();
}

function copiedTemplates(): string[] {
  const root = path.join(tmpDir, COPIES);
  return listFilesRecursive(root)
    .map((abs) => path.relative(root, abs))
    .sort();
}

/** The repo's own `node_modules/.bin`, and a PATH that puts it first. */
function repoBinOnPath(): { bin: string; PATH: string } {
  const bin = path.join(path.resolve(getPkgRoot()), "node_modules", ".bin");
  return { bin, PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}` };
}

beforeEach(() => {
  originalCwd = process.cwd();
  // realpath: process.cwd() reports /private/var on macOS, and install's paths come from it.
  tmpDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-template-copies-")));
  fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ name: "c" }), "utf-8");
  process.chdir(tmpDir);
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("the templates root is the copy-and-own set", () => {
  it("holds the renamed workflows, hooks, context blocks and the slop plugin", () => {
    for (const p of [
      ".github/workflows/bkit-ci.yml",
      ".github/workflows/bkit-cloud.yml",
      ".github/workflows/bkit-health.yml",
      ".github/workflows/bkit-renovate.yml",
      ".github/workflows/bkit-trivy.yml",
      ".husky/pre-push",
      ".vale.ini",
      ".vale/styles/Bkit/LLMSlop.yml",
      "prettierignore.example",
      ".oxlintrc.json",
      ".envrc",
      ".cursor/Dockerfile",
      ".claude/hooks/bkit-cloud-bootstrap.sh",
      "scripts/graphify/bkit-graphify.sh",
      "scripts/slop/bkit-slop-type-suppression.mjs",
      "context/bkit-github.md",
    ]) {
      expect(fs.existsSync(path.join(getTemplatesRoot(), p)), p).toBe(true);
    }
    for (const p of [
      ".mcp.json",
      ".claude/settings.json",
      ".claude/hooks/bkit-preflight.sh",
      "AGENTS.md",
      "gitignore",
    ]) {
      expect(fs.existsSync(path.join(getTemplatesRoot(), p)), p).toBe(false);
    }
  });
});

describe("install copies the template set into .bkit/templates/", () => {
  it("copies exactly the set, raw, keeping each file's mode, with no hash record", () => {
    runCore();

    expect(copiedTemplates()).toEqual(shippedTemplates());

    const ci = path.join(".github", "workflows", "bkit-ci.yml");
    const copy = fs.readFileSync(path.join(tmpDir, COPIES, ci));
    expect(copy.equals(fs.readFileSync(path.join(getTemplatesRoot(), ci)))).toBe(true);
    expect(copy.toString("utf-8")).toContain("{{DEFAULT_BRANCH}}");

    const hook = path.join(".husky", "pre-push");
    const exec = (p: string) => fs.statSync(p).mode & 0o111;
    expect(exec(path.join(tmpDir, COPIES, hook))).toBe(exec(path.join(getTemplatesRoot(), hook)));

    const version = readBkitVersion(path.join(tmpDir, ".bkit", "version"))!;
    const keys = Object.keys(version.canonicalHashes);
    expect(keys.filter((k) => k.startsWith(COPIES + path.sep))).toEqual([]);
  });

  it("a second run writes no copy; a stale or stray copy is a write in dry-run and live alike", () => {
    runCore();
    const again = runCore();
    expect(again.writes.filter((w) => w.path.startsWith(COPIES + path.sep))).toEqual([]);

    const envrc = path.join(tmpDir, COPIES, ".envrc");
    const stray = path.join(tmpDir, COPIES, "retired", "old.yml");
    fs.writeFileSync(envrc, "edited\n", "utf-8");
    fs.mkdirSync(path.dirname(stray), { recursive: true });
    fs.writeFileSync(stray, "gone\n", "utf-8");

    const dryWs: WriteSet = { writes: [] };
    const dry = syncTemplateCopies(tmpDir, { dryRun: true, ws: dryWs });
    expect(dry).toEqual({
      changed: [".envrc"],
      added: [],
      removed: [path.join("retired", "old.yml")],
    });
    expect(fs.readFileSync(envrc, "utf-8")).toBe("edited\n");
    expect(fs.existsSync(stray)).toBe(true);

    const liveWs: WriteSet = { writes: [] };
    const live = syncTemplateCopies(tmpDir, { dryRun: false, ws: liveWs });
    expect(live).toEqual(dry);
    expect(liveWs.writes).toEqual(dryWs.writes);
    expect(
      fs.readFileSync(envrc).equals(fs.readFileSync(path.join(getTemplatesRoot(), ".envrc"))),
    ).toBe(true);
    expect(fs.existsSync(path.dirname(stray))).toBe(false);
  });

  it("does nothing in dogfood, where .bkit/templates/ is the package source", () => {
    const ws: WriteSet = { writes: [] };
    expect(syncTemplateCopies(getPkgRoot(), { dryRun: true, ws })).toEqual({
      changed: [],
      added: [],
      removed: [],
    });
    expect(ws.writes).toEqual([]);
  });
});

describe("formatTemplateChanges", () => {
  it("names every changed, added and removed path, then points at templates.md", () => {
    const text = formatTemplateChanges(
      {
        changed: [".envrc"],
        added: [path.join(".husky", "pre-push")],
        removed: ["old.yml"],
      },
      tmpDir,
    );
    expect(text).toContain(path.join(COPIES, ".envrc"));
    expect(text).toContain(path.join(COPIES, ".husky", "pre-push"));
    expect(text).toContain(path.join(COPIES, "old.yml"));
    expect(text).toContain(".bkit/templates.md");
  });

  it("names the consequence when a changed template's adopted copy backs a gate", () => {
    const text = formatTemplateChanges(
      {
        changed: ["slop-scan.config.json"],
        added: [],
        removed: [],
      },
      tmpDir,
    );
    expect(text).toContain(path.join(COPIES, "slop-scan.config.json"));
    expect(text).toContain("slop gate may go red");
  });

  it("leaves a changed template with no gate consequence unannotated", () => {
    const text = formatTemplateChanges({ changed: [".envrc"], added: [], removed: [] }, tmpDir);
    expect(text).toContain(path.join(COPIES, ".envrc"));
    expect(text).not.toContain("slop gate may go red");
  });

  it("is empty when nothing changed", () => {
    expect(formatTemplateChanges({ changed: [], added: [], removed: [] }, tmpDir)).toBe("");
  });
});

describe("formatTemplateChanges marks adopted doc starters", () => {
  const REVIEW = "review your copy";

  /** The report line for each changed template, keyed by its path under the templates root. */
  const changedLines = (changed: string[]): Map<string, string> => {
    const report = formatTemplateChanges({ changed, added: [], removed: [] }, tmpDir);
    const lines = report.split("\n");
    return new Map(
      changed.map((rel) => [
        rel,
        lines.find((l) => l.startsWith(`  changed: ${path.join(COPIES, rel)}`)) ?? "",
      ]),
    );
  };

  const writeFile = (rel: string, text = "# Doc\n\nProject text.\n"): void => {
    fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, rel), text, "utf-8");
  };

  const writeIndexRows = (rows: string[]): void =>
    writeFile(
      ".agents/docs.md",
      "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n| Document | Scope |\n| --- | --- |\n" +
        rows.map((r) => `${r}\n`).join(""),
    );

  it("changed doc starter with a project copy is marked adopted", () => {
    writeFile("docs/architecture.md");
    writeFile("docs/areas.md");
    const lines = changedLines(["docs/architecture.md", "docs/areas.md"]);
    expect(lines.get("docs/architecture.md")).toContain(
      "\u2014 adopted at docs/architecture.md, review your copy",
    );
    expect(lines.get("docs/areas.md")).toContain(
      "\u2014 adopted at docs/areas.md, review your copy",
    );
  });

  it("changed doc starter indexed under another path is marked adopted", () => {
    writeFile("handbook/ops-testing.md");
    writeIndexRows(["| `handbook/ops-testing.md` | Equivalent to `docs/testing.md` |"]);
    const lines = changedLines(["docs/testing.md"]);
    expect(lines.get("docs/testing.md")).toContain(
      "adopted at handbook/ops-testing.md, review your copy",
    );
  });

  it("changed doc starter with no copy and changed non-doc template are not marked", () => {
    writeFile("docs/architecture.md");
    const lines = changedLines(["docs/architecture.md", "docs/technology.md", ".envrc"]);
    expect(lines.get("docs/architecture.md")).toContain(REVIEW);
    expect(lines.get("docs/technology.md")).toContain(path.join(COPIES, "docs", "technology.md"));
    expect(lines.get("docs/technology.md")).not.toContain(REVIEW);
    expect(lines.get(".envrc")).toContain(path.join(COPIES, ".envrc"));
    expect(lines.get(".envrc")).not.toContain(REVIEW);
  });

  it("changed doc starter whose recommended path is a symlink is not marked adopted", () => {
    writeFile("docs/architecture.md");
    fs.symlinkSync(
      path.join(tmpDir, "docs", "architecture.md"),
      path.join(tmpDir, "docs", "technology.md"),
    );
    const lines = changedLines(["docs/architecture.md", "docs/technology.md"]);
    expect(lines.get("docs/architecture.md")).toContain(REVIEW);
    expect(lines.get("docs/technology.md")).toContain(path.join(COPIES, "docs", "technology.md"));
    expect(lines.get("docs/technology.md")).not.toContain(REVIEW);
  });

  it("changed doc starter whose recommended path is a directory is not marked adopted", () => {
    writeFile("docs/architecture.md");
    fs.mkdirSync(path.join(tmpDir, "docs", "security.md"));
    const lines = changedLines(["docs/architecture.md", "docs/security.md"]);
    expect(lines.get("docs/architecture.md")).toContain(REVIEW);
    expect(lines.get("docs/security.md")).toContain(path.join(COPIES, "docs", "security.md"));
    expect(lines.get("docs/security.md")).not.toContain(REVIEW);
  });

  it("changed doc starter whose indexed equivalent is a symlink or outside the repo is not marked adopted", () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-doc-"));
    try {
      fs.writeFileSync(path.join(outside, "noise.md"), "# Outside\n", "utf-8");
      writeFile("handbook/ops-testing.md");
      writeFile("handbook/real-design.md");
      fs.symlinkSync(
        path.join(tmpDir, "handbook", "real-design.md"),
        path.join(tmpDir, "handbook", "design-link.md"),
      );
      writeIndexRows([
        "| `handbook/ops-testing.md` | Equivalent to `docs/testing.md` |",
        "| `handbook/design-link.md` | Equivalent to `docs/design.md` |",
        `| \`../${path.basename(outside)}/noise.md\` | Equivalent to \`docs/noise.md\` |`,
      ]);
      const lines = changedLines(["docs/testing.md", "docs/design.md", "docs/noise.md"]);
      expect(lines.get("docs/testing.md")).toContain(REVIEW);
      expect(lines.get("docs/design.md")).toContain(path.join(COPIES, "docs", "design.md"));
      expect(lines.get("docs/design.md")).not.toContain(REVIEW);
      expect(lines.get("docs/noise.md")).toContain(path.join(COPIES, "docs", "noise.md"));
      expect(lines.get("docs/noise.md")).not.toContain(REVIEW);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("changed doc starter indexed as Not equivalent to docs/{topic}.md is not marked adopted", () => {
    writeFile("handbook/arch.md");
    writeFile("handbook/sec-negated.md");
    writeFile("handbook/setup-mdx.md");
    writeIndexRows([
      "| `handbook/arch.md` | Equivalent to `docs/architecture.md` |",
      "| `handbook/sec-negated.md` | Not equivalent to `docs/security.md` |",
      "| `handbook/setup-mdx.md` | Equivalent to `docs/setup.mdx` |",
    ]);
    const lines = changedLines(["docs/architecture.md", "docs/security.md", "docs/setup.md"]);
    expect(lines.get("docs/architecture.md")).toContain(REVIEW);
    expect(lines.get("docs/security.md")).toContain(path.join(COPIES, "docs", "security.md"));
    expect(lines.get("docs/security.md")).not.toContain(REVIEW);
    expect(lines.get("docs/setup.md")).toContain(path.join(COPIES, "docs", "setup.md"));
    expect(lines.get("docs/setup.md")).not.toContain(REVIEW);
  });

  it("missing or unreadable .agents/docs.md falls back to the recommended-path check without failing the report", () => {
    writeFile("docs/architecture.md");
    expect(changedLines(["docs/architecture.md"]).get("docs/architecture.md")).toContain(
      "adopted at docs/",
    );
    fs.mkdirSync(path.join(tmpDir, ".agents", "docs.md"), { recursive: true });
    const lines = changedLines(["docs/architecture.md", "docs/technology.md"]);
    expect(lines.get("docs/architecture.md")).toContain("adopted at docs/architecture.md");
    expect(lines.get("docs/technology.md")).toContain(path.join(COPIES, "docs", "technology.md"));
    expect(lines.get("docs/technology.md")).not.toContain(REVIEW);
  });
});

describe("uninstall", () => {
  it("removes the consumer's .bkit/templates/ copies", async () => {
    runCore();
    expect(fs.existsSync(path.join(tmpDir, COPIES))).toBe(true);
    await runUninstall(["core"], {
      cwd: tmpDir,
      dryRun: false,
      force: false,
      nuke: false,
      yes: true,
      logPrefix: "[bkit-test]",
    });
    expect(fs.existsSync(path.join(tmpDir, COPIES))).toBe(false);
  });
});

describe("the sample configs do not act as live configs in a consumer", () => {
  it("ships the sample configs under non-discoverable names", () => {
    runCore();
    const copies = copiedTemplates();
    expect(copies).toContain("lintstagedrc.example.json");
    expect(copies).toContain("prettierignore.example");
    expect(copies).not.toContain(".lintstagedrc.json");
    expect(copies).not.toContain(".prettierignore");

    const stale = path.join(tmpDir, COPIES, ".lintstagedrc.json");
    fs.writeFileSync(stale, "{}\n", "utf-8");
    const live = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
    expect(live.removed).toContain(".lintstagedrc.json");
    expect(fs.existsSync(stale)).toBe(false);
  });

  it("leaves a staged template copy unchanged under plain lint-staged", () => {
    runCore();
    // No package manager runs in the scratch project and it has no node_modules: the repo's
    // own lint-staged runs directly, and its prettier task resolves from the repo's .bin on PATH.
    const repo = repoBinOnPath();
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ name: "c", private: true }),
      "utf-8",
    );
    fs.writeFileSync(
      path.join(tmpDir, ".lintstagedrc.json"),
      JSON.stringify({ "*": "prettier --write --ignore-unknown" }),
      "utf-8",
    );
    fs.writeFileSync(path.join(tmpDir, ".prettierignore"), ".bkit/templates/\n", "utf-8");

    const git = (...args: string[]) =>
      spawnSync(
        "git",
        [
          "-c",
          "user.name=t",
          "-c",
          "user.email=t@example.com",
          "-c",
          "commit.gpgsign=false",
          ...args,
        ],
        { cwd: tmpDir, encoding: "utf-8" },
      );
    expect(git("init", "-q").status).toBe(0);
    expect(git("add", "package.json", ".lintstagedrc.json", ".prettierignore").status).toBe(0);
    expect(git("commit", "-q", "-m", "init").status).toBe(0);

    const rel = path.join(COPIES, "scripts", "unformatted-copy.mjs");
    const abs = path.join(tmpDir, rel);
    const bytes = "const   a  =   { b:1,\n c:2 }\n";
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, bytes, "utf-8");
    expect(git("add", "-f", rel).status).toBe(0);

    const run = spawnSync(path.join(repo.bin, "lint-staged"), [], {
      cwd: tmpDir,
      encoding: "utf-8",
      timeout: 90_000,
      env: { ...process.env, GIT_DIR: undefined, GIT_WORK_TREE: undefined, PATH: repo.PATH },
    });
    expect(fs.existsSync(path.join(tmpDir, "node_modules"))).toBe(false);
    expect(run.status, `${run.stdout}\n${run.stderr}`).toBe(0);
    expect(fs.readFileSync(abs, "utf-8")).toBe(bytes);
  });
});

describe("#1079 — renamed form starters and canonical area starter notices", () => {
  it("renamed form sources leave adopted chooser copies owner-controlled", () => {
    runCore();

    const ideaFormPath = path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-idea.yml");
    const changeFormPath = path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-change.yml");
    const localIdea = "# consumer idea form\nname: Custom Idea\n";
    const localChange = "# consumer change form\nname: Custom Change\n";
    fs.mkdirSync(path.dirname(ideaFormPath), { recursive: true });
    fs.writeFileSync(ideaFormPath, localIdea, "utf-8");
    fs.writeFileSync(changeFormPath, localChange, "utf-8");

    const localAreas = "# Areas\n\n## Repository purpose\n\nAdopted canonical area map.\n";
    fs.mkdirSync(path.join(tmpDir, "docs"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "docs", "areas.md"), localAreas, "utf-8");

    const staleIdeaCopy = path.join(tmpDir, COPIES, ".github", "ISSUE_TEMPLATE", "bkit-idea.yml");
    const staleChangeCopy = path.join(
      tmpDir,
      COPIES,
      ".github",
      "ISSUE_TEMPLATE",
      "bkit-change.yml",
    );
    const staleAreasCopy = path.join(tmpDir, COPIES, "docs", "areas.md");
    fs.mkdirSync(path.dirname(staleIdeaCopy), { recursive: true });
    fs.mkdirSync(path.dirname(staleAreasCopy), { recursive: true });
    fs.writeFileSync(staleIdeaCopy, "name: Shipped Idea\n", "utf-8");
    fs.writeFileSync(staleChangeCopy, "name: Shipped Change\n", "utf-8");
    fs.writeFileSync(staleAreasCopy, "> Starter document.\n\n# Areas\n\nOlder starter.\n", "utf-8");

    const changes = syncTemplateCopies(tmpDir, { dryRun: false, ws: { writes: [] } });
    const report = formatTemplateChanges(changes, tmpDir);

    expect(fs.readFileSync(ideaFormPath, "utf-8")).toBe(localIdea);
    expect(fs.readFileSync(changeFormPath, "utf-8")).toBe(localChange);
    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml"))).toBe(
      false,
    );
    expect(fs.existsSync(path.join(tmpDir, ".github", "ISSUE_TEMPLATE", "bkit-task.yml"))).toBe(
      false,
    );
    expect(
      fs.existsSync(path.join(tmpDir, COPIES, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml")),
    ).toBe(true);
    expect(
      fs.existsSync(path.join(tmpDir, COPIES, ".github", "ISSUE_TEMPLATE", "bkit-task.yml")),
    ).toBe(true);

    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-idea.yml"));
    expect(changes.removed).toContain(path.join(".github", "ISSUE_TEMPLATE", "bkit-change.yml"));
    expect(changes.changed).toContain(path.join("docs", "areas.md"));

    expect(report).toContain(
      `superseded by ${path.join(COPIES, ".github", "ISSUE_TEMPLATE", "bkit-feature.yml")}`,
    );
    expect(report).toContain(
      "your copy at .github/ISSUE_TEMPLATE/bkit-idea.yml stays untouched until you choose to migrate it to .github/ISSUE_TEMPLATE/bkit-feature.yml",
    );
    expect(report).toContain(
      `superseded by ${path.join(COPIES, ".github", "ISSUE_TEMPLATE", "bkit-task.yml")}`,
    );
    expect(report).toContain(
      "your copy at .github/ISSUE_TEMPLATE/bkit-change.yml stays untouched until you choose to migrate it to .github/ISSUE_TEMPLATE/bkit-task.yml",
    );
    expect(report).toContain("adopted at docs/areas.md, review your copy");
  });
});
