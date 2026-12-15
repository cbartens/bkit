// audits/templates/compaction-parity.test.ts
//
// Asserts parity between the engine's canonical `COMPACTION_HOST_TABLE` / `compactionStateFor`
// lookup and the `### Per-surface compaction behaviour` table under `## Context compaction` in
// both `.bkit/core/.bkit/providers.md` and its installed mirror `.bkit/providers.md`.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import {
  COMPACTION_HOST_TABLE,
  compactionStateFor,
} from "../../commands/workflow/compaction-advice.js";
import type { Platform } from "../../shared/chats.js";
import { getPkgRoot } from "../../shared/package-roots.js";
import { parseMarkdownTable, type ParsedTable } from "../../shared/text.js";

const pkgRoot = getPkgRoot();
const CORE_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "core", ".bkit", "providers.md");
const MIRROR_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "providers.md");

const EXPECTED_HEADERS = [
  "Host surface",
  "bkit action",
  "Engine key",
  "Size source",
  "Compact command",
  "Notes",
];

const ENGINE_KEY_PATTERN =
  /^(claude-code|codex|antigravity|opencode|cursor|unknown)(?::(true|false))?$/;

/** Extract the `### Per-surface compaction behaviour` subsection inside `## Context compaction`. */
function extractPerSurfaceSection(file: string): string {
  const content = fs.readFileSync(file, "utf-8");
  const h2 = "## Context compaction";
  const h2Start = content.indexOf(h2);
  if (h2Start === -1) return "";
  const afterH2 = content.slice(h2Start + h2.length);
  const nextH2 = afterH2.search(/\n##\s/);
  const compactionSection =
    nextH2 === -1 ? content.slice(h2Start) : content.slice(h2Start, h2Start + h2.length + nextH2);

  const h3 = "### Per-surface compaction behaviour";
  const h3Start = compactionSection.indexOf(h3);
  if (h3Start === -1) return "";
  const afterH3 = compactionSection.slice(h3Start + h3.length);
  const nextH3 = afterH3.search(/\n#{2,3}\s/);
  return nextH3 === -1
    ? compactionSection.slice(h3Start)
    : compactionSection.slice(h3Start, h3Start + h3.length + nextH3);
}

/** Extract the contiguous Markdown table starting with `| Host surface |` from a section. */
function extractPerSurfaceTableText(section: string): string {
  const lines = section.split("\n");
  const start = lines.findIndex((line) => line.startsWith("| Host surface |"));
  if (start === -1) return "";
  const tableLines: string[] = [];
  for (const line of lines.slice(start)) {
    if (!line.startsWith("|")) break;
    tableLines.push(line);
  }
  return tableLines.join("\n");
}

function parsePerSurfaceTable(file: string): { section: string; parsed: ParsedTable | null } {
  const section = extractPerSurfaceSection(file);
  const tableText = extractPerSurfaceTableText(section);
  return { section, parsed: tableText ? parseMarkdownTable(tableText) : null };
}

function stripCode(cell: string | undefined): string {
  const withoutTicks = (cell ?? "").replaceAll("`", "");
  return withoutTicks.trim();
}

function parseEngineKey(
  raw: string | undefined,
): { platform: Platform | "unknown"; overrideSet: boolean } | null {
  const cleaned = stripCode(raw);
  const match = ENGINE_KEY_PATTERN.exec(cleaned);
  if (!match) return null;
  return {
    platform: match[1] as Platform | "unknown",
    overrideSet: match[2] === "true",
  };
}

describe("providers.md Context compaction parity", () => {
  it("core and mirror providers.md Context compaction tables match and parse cleanly", () => {
    const core = parsePerSurfaceTable(CORE_PROVIDERS_MD);
    const mirror = parsePerSurfaceTable(MIRROR_PROVIDERS_MD);

    expect(core.section, ".bkit/core/.bkit/providers.md missing section").not.toBe("");
    expect(mirror.section, ".bkit/providers.md missing section").not.toBe("");
    expect(core.parsed, ".bkit/core/.bkit/providers.md table failed to parse").not.toBeNull();
    expect(mirror.parsed, ".bkit/providers.md table failed to parse").not.toBeNull();
    expect(core.parsed?.head).toEqual(EXPECTED_HEADERS);
    expect(mirror.parsed?.head).toEqual(EXPECTED_HEADERS);
    expect(core.parsed?.rows.length).toBeGreaterThanOrEqual(COMPACTION_HOST_TABLE.length);
    expect(mirror.section).toBe(core.section);
    expect(mirror.parsed).toEqual(core.parsed);
  });

  it("every host surface row in providers.md agrees with compactionStateFor", () => {
    const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
    expect(parsed, ".bkit/core/.bkit/providers.md table missing or unparseable").not.toBeNull();
    const rows = parsed!.rows;
    expect(rows.length).toBeGreaterThan(0);

    for (const row of rows) {
      const surface = String(row["Host surface"]);
      const key = parseEngineKey(row["Engine key"]);
      expect(
        key,
        `row "${surface}" has invalid Engine key ${JSON.stringify(row["Engine key"])}`,
      ).not.toBeNull();
      const docAction = stripCode(row["bkit action"]);
      const expectedAction = compactionStateFor(key!.platform, key!.overrideSet);
      expect(docAction, `row "${surface}" (${key!.platform}:${key!.overrideSet})`).toBe(
        expectedAction,
      );
    }
  });

  it("every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction", () => {
    const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
    expect(parsed, ".bkit/core/.bkit/providers.md table missing or unparseable").not.toBeNull();

    const documentedKeys = new Set(
      parsed!.rows
        .map((row) => parseEngineKey(row["Engine key"]))
        .filter((k): k is NonNullable<typeof k> => k !== null)
        .map((k) => `${k.platform}:${k.overrideSet}`),
    );

    for (const entry of COMPACTION_HOST_TABLE) {
      const key = `${entry.platform}:${entry.overrideSet}`;
      expect(
        documentedKeys.has(key),
        `COMPACTION_HOST_TABLE entry ${key} (${entry.state}) is missing from providers.md`,
      ).toBe(true);
    }
  });
});
