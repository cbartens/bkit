// commands/install/check.test.ts — Unit tests for `bkit check`'s installed-module detection.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOG_PREFIX, setLogPrefix } from "../../shared/log-prefix";
import { detectInstalledModules, reportCheckDrift } from "./check";

describe("detectInstalledModules — sentinel-file module detection", () => {
  let cwd: string;
  beforeEach(() => {
    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-detect-mods-"));
  });
  afterEach(() => {
    fs.rmSync(cwd, { recursive: true, force: true });
  });
  const touch = (rel: string) => {
    const p = path.join(cwd, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, "", "utf-8");
  };
  const mkdir = (rel: string) => fs.mkdirSync(path.join(cwd, rel), { recursive: true });

  it("returns just core for an empty dir", () => {
    expect([...detectInstalledModules(cwd)]).toEqual(["core"]);
  });

  it("detects each host module by its agents dir", () => {
    mkdir(".claude/agents");
    mkdir(".cursor/agents");
    mkdir(".opencode/agents");
    const mods = detectInstalledModules(cwd);
    expect(mods.has("claude")).toBe(true);
    expect(mods.has("cursor")).toBe(true);
    expect(mods.has("opencode")).toBe(true);
  });

  it("detects codex by its agents dir", () => {
    mkdir(".codex/agents");
    expect(detectInstalledModules(cwd).has("codex")).toBe(true);
  });

  it("detects antigravity from its hook files when plugin.json is deleted", () => {
    touch(".agents/plugins/bkit/hooks/bkit-gateguard.cjs");
    expect([...detectInstalledModules(cwd)].sort()).toEqual(["antigravity", "core"]);
  });

  it("detects no module from adopted templates (bkit-ci.yml, .vale.ini, husky, lint configs)", () => {
    for (const rel of [
      ".github/workflows/bkit-ci.yml",
      ".vale.ini",
      ".husky/pre-commit",
      ".husky/pre-push",
      "slop-scan.config.json",
      ".prettierignore",
    ]) {
      touch(rel);
    }
    expect([...detectInstalledModules(cwd)]).toEqual(["core"]);
  });
});

describe("reportCheckDrift — autoCompactWindow summary line", () => {
  let prevPrefix: string;

  beforeEach(() => {
    prevPrefix = LOG_PREFIX;
    setLogPrefix("[bkit-check]");
  });

  afterEach(() => {
    setLogPrefix(prevPrefix);
    vi.restoreAllMocks();
  });

  it("reportCheckDrift prints the autoCompactWindow summary line only when drift is window-only", () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code?: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);

    expect(() =>
      reportCheckDrift([], 41, [], { autoCompactWindowOnlyDrift: true, autoCompactWindow: 250000 }),
    ).toThrow("process.exit(1)");
    const windowLines = errSpy.mock.calls.map((c) => c.join(" "));
    expect(windowLines).toContain(
      "[bkit-check] bkit.providers.autoCompactWindow changed to 250000: run bkit upgrade",
    );

    errSpy.mockClear();
    expect(() =>
      reportCheckDrift([], 41, [], {
        autoCompactWindowOnlyDrift: false,
        autoCompactWindow: 250000,
      }),
    ).toThrow("process.exit(1)");
    const mixedLines = errSpy.mock.calls.map((c) => c.join(" "));
    expect(mixedLines.join("\n")).not.toContain("bkit.providers.autoCompactWindow changed to");
    expect(exitSpy).toHaveBeenCalledTimes(2);
  });
});
