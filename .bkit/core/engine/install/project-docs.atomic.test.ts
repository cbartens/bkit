// install/project-docs.atomic.test.ts — A failed overwrite inside syncAreaMap leaves the target's original bytes in place.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const failure = vi.hoisted(() => ({ needle: "" }));

vi.mock("node:fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs")>();
  const writeFileSync: typeof actual.writeFileSync = (file, data, options) => {
    if (failure.needle !== "" && typeof file === "string" && file.includes(failure.needle)) {
      actual.writeFileSync(file, "", "utf8");
      throw Object.assign(new Error("ENOSPC: no space left on device"), { code: "ENOSPC" });
    }
    actual.writeFileSync(file, data, options);
  };
  return { ...actual, default: { ...actual, writeFileSync }, writeFileSync };
});

import * as projectDocsModule from "./project-docs";

const AREA_INDEX_HEADER =
  "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n" +
  "| Doc | Design | Plan | Build | Debug | Ship | Scope |\n" +
  "| --- | --- | --- | --- | --- | --- | --- |\n";

const LEGACY_PURPOSE_LINE =
  "A purpose-based view of what the repository does, its responsibilities and how they work together.";

function runAreaMigration(root: string): unknown {
  const candidate: unknown = Reflect.get(projectDocsModule, "syncAreaMap");
  if (typeof candidate !== "function") {
    throw new Error("syncAreaMap is not exported from ./project-docs yet");
  }
  try {
    return candidate(root, { dryRun: false });
  } catch (error) {
    return error;
  }
}

function writeRepoFile(dir: string, rel: string, content: string): void {
  const abs = path.join(dir, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf8");
}

describe("#1079 — syncAreaMap single-file writes are atomic", () => {
  let root: string;
  beforeEach(() => {
    failure.needle = "";
    root = fs.mkdtempSync(path.join(os.tmpdir(), "area-map-atomic-"));
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    writeRepoFile(root, ".agents/docs.md", AREA_INDEX_HEADER);
  });
  afterEach(() => {
    failure.needle = "";
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
  });

  it("keeps the canonical map's original bytes when the merged write fails partway", () => {
    writeRepoFile(root, "docs/areas.md", "# Areas\n\n## Identity\n\nOwns sign-in.\n");
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    const before = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    vi.spyOn(console, "log").mockImplementation(() => undefined);
    vi.spyOn(console, "warn").mockImplementation(() => undefined);

    failure.needle = "docs/areas.md";
    runAreaMigration(root);
    failure.needle = "";

    const after = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(after).toContain("Owns sign-in.");
    expect(after).toBe(before);
  });

  it("keeps a linked document's original bytes when its link rewrite fails partway", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    writeRepoFile(root, "docs/architecture.md", "See [map](components.md).\n");
    vi.spyOn(console, "log").mockImplementation(() => undefined);
    vi.spyOn(console, "warn").mockImplementation(() => undefined);

    failure.needle = "docs/architecture.md";
    runAreaMigration(root);
    failure.needle = "";

    expect(fs.readFileSync(path.join(root, "docs/architecture.md"), "utf8")).toBe(
      "See [map](components.md).\n",
    );
  });
});
