// commands/launch.test.ts — unit tests for the bkit cursor / bkit opencode launcher.
// Covers: loadBkitEnv (incl. .bkit/.env parsing), resolveBinaryPath, isAlreadyRunning, launchApp.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Mock node:child_process and node:fs.existsSync before importing launch.ts (Vitest hoists vi.mock calls).
const mockSpawnSync = vi.fn();
const mockSpawn = vi.fn();
vi.mock("node:child_process", () => ({
  spawnSync: (...args: unknown[]) => mockSpawnSync(...args),
  spawn: (...args: unknown[]) => mockSpawn(...args),
}));

const mockExistsSync = vi.hoisted(() => ({
  override: undefined as ((p: fs.PathLike) => boolean) | undefined,
}));
vi.mock("node:fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs")>();
  const existsSync: typeof actual.existsSync = (p) =>
    mockExistsSync.override ? mockExistsSync.override(p) : actual.existsSync(p);
  return { ...actual, existsSync, default: { ...actual, existsSync } };
});

import {
  loadBkitEnv,
  resolveBinaryPath,
  isAlreadyRunning,
  isOpencodeServerRunning,
  launchApp,
} from "./launch.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-test-"));
  vi.clearAllMocks();
  // Default spawn mock: returns a fake child with unref()
  mockSpawn.mockReturnValue({ unref: () => {} });
  // Default spawnSync mock: pgrep returns "not running" (exit 1, empty stdout)
  mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
});

afterEach(() => {
  mockExistsSync.override = undefined;
  fs.rmSync(tmpDir, { recursive: true, force: true });
  vi.restoreAllMocks();
});

/** Put an env var back to its saved value; undefined means it was unset. */
function restoreEnv(key: string, saved: string | undefined): void {
  if (saved === undefined) delete process.env[key];
  else process.env[key] = saved;
}

function writeBkitEnv(content: string): void {
  const dir = path.join(tmpDir, ".bkit");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, ".env"), content, "utf-8");
}

function makeFakeBin(name: string): string {
  const p = path.join(tmpDir, name);
  fs.writeFileSync(p, "#!/bin/sh\n", "utf-8");
  return p;
}

// ---------------------------------------------------------------------------
// loadBkitEnv — .bkit/.env parsing
// ---------------------------------------------------------------------------

function loadFile(content: string): NodeJS.ProcessEnv {
  writeBkitEnv(content);
  return loadBkitEnv(tmpDir, {});
}

describe("loadBkitEnv — .bkit/.env parsing", () => {
  it("parses a simple key=value", () => {
    expect(loadFile("FOO=bar")).toEqual({ FOO: "bar" });
  });

  it("skips blank lines", () => {
    expect(loadFile("\n\nFOO=bar\n\n")).toEqual({ FOO: "bar" });
  });

  it("skips comment lines", () => {
    expect(loadFile("# comment\nFOO=bar")).toEqual({ FOO: "bar" });
  });

  it("strips double-quoted value", () => {
    expect(loadFile(`KEY="hello world"`)["KEY"]).toBe("hello world");
  });

  it("strips single-quoted value", () => {
    expect(loadFile(`KEY='hello world'`)["KEY"]).toBe("hello world");
  });

  it("does NOT strip mismatched quotes", () => {
    expect(loadFile(`KEY="hello'`)["KEY"]).toBe(`"hello'`);
  });

  it("handles multiple keys", () => {
    expect(loadFile("A=1\nB=2\nC=3")).toEqual({ A: "1", B: "2", C: "3" });
  });

  it("skips lines without '='", () => {
    expect(loadFile("NOEQUALSSIGN\nFOO=bar")).toEqual({ FOO: "bar" });
  });

  it("value may contain '=' characters", () => {
    expect(loadFile("KEY=a=b=c")["KEY"]).toBe("a=b=c");
  });

  it("loads `export KEY=value` lines under KEY", () => {
    expect(loadFile("export MY_TOKEN=secret\nOTHER=1")).toEqual({ MY_TOKEN: "secret", OTHER: "1" });
  });
});

// ---------------------------------------------------------------------------
// loadBkitEnv
// ---------------------------------------------------------------------------

describe("loadBkitEnv — merge .bkit/.env over baseEnv", () => {
  it("returns copy of baseEnv when .bkit/.env absent", () => {
    const base = { EXISTING: "yes" };
    const merged = loadBkitEnv(tmpDir, base);
    expect(merged["EXISTING"]).toBe("yes");
    expect(Object.keys(merged)).toEqual(["EXISTING"]);
  });

  it("injects keys absent from baseEnv", () => {
    writeBkitEnv("MY_TOKEN=secret");
    const merged = loadBkitEnv(tmpDir, {});
    expect(merged["MY_TOKEN"]).toBe("secret");
  });

  it("process.env (baseEnv) wins over file value for same key", () => {
    writeBkitEnv("MY_TOKEN=from-file");
    const merged = loadBkitEnv(tmpDir, { MY_TOKEN: "from-env" });
    expect(merged["MY_TOKEN"]).toBe("from-env");
  });

  it("injects key when baseEnv has it blank", () => {
    writeBkitEnv("MY_TOKEN=from-file");
    const merged = loadBkitEnv(tmpDir, { MY_TOKEN: "" });
    expect(merged["MY_TOKEN"]).toBe("from-file");
  });

  it("does not inject blank file values (placeholders stay out)", () => {
    writeBkitEnv("PLACEHOLDER=");
    const merged = loadBkitEnv(tmpDir, {});
    expect(merged["PLACEHOLDER"]).toBe("");
  });

  it("merged env contains both baseEnv keys and new file keys", () => {
    writeBkitEnv("NEW_KEY=value");
    const merged = loadBkitEnv(tmpDir, { OLD_KEY: "old" });
    expect(merged["OLD_KEY"]).toBe("old");
    expect(merged["NEW_KEY"]).toBe("value");
  });
});

// ---------------------------------------------------------------------------
// resolveBinaryPath
// ---------------------------------------------------------------------------

describe("resolveBinaryPath — binary path resolution", () => {
  it("returns error when override path does not exist", () => {
    const result = resolveBinaryPath("cursor", {
      BKIT_CURSOR_BIN: "/nonexistent/Cursor-xyz",
    });
    expect("error" in result).toBe(true);
    expect(result).toMatchObject({ error: expect.stringMatching(/cursor binary not found/i) });
    expect(result).toMatchObject({ error: expect.stringContaining("BKIT_CURSOR_BIN") });
  });

  it("returns binPath when override path exists (real file)", () => {
    const fakeBin = makeFakeBin("fake-cursor");
    const result = resolveBinaryPath("cursor", { BKIT_CURSOR_BIN: fakeBin });
    expect("binPath" in result).toBe(true);
    expect(result).toMatchObject({ binPath: fakeBin });
  });

  it("opencode uses BKIT_OPENCODE_BIN override", () => {
    const result = resolveBinaryPath("opencode", {
      BKIT_OPENCODE_BIN: "/nonexistent/opencode-xyz",
    });
    expect("error" in result).toBe(true);
    expect(result).toMatchObject({ error: expect.stringContaining("BKIT_OPENCODE_BIN") });
  });

  it("opencode returns binPath when override exists", () => {
    const fakeBin = makeFakeBin("fake-opencode");
    const result = resolveBinaryPath("opencode", { BKIT_OPENCODE_BIN: fakeBin });
    expect("binPath" in result).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// isAlreadyRunning
// ---------------------------------------------------------------------------

describe("isAlreadyRunning — process detection", () => {
  it("returns false for a path that cannot be running (pgrep exit 1)", () => {
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    expect(isAlreadyRunning("/nonexistent/app-that-cannot-be-running-xyz")).toBe(false);
  });

  it("returns false when pgrep exits 1 with empty stdout", () => {
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    expect(isAlreadyRunning("/some/binary")).toBe(false);
  });

  it("returns true when pgrep exits 0 with non-empty stdout", () => {
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "12345\n", stderr: "" });
    expect(isAlreadyRunning("/Applications/Cursor.app/Contents/MacOS/Cursor")).toBe(true);
  });

  it("returns false when pgrep exits 0 but stdout is empty", () => {
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "", stderr: "" });
    expect(isAlreadyRunning("/some/binary")).toBe(false);
  });

  it("returns false when spawnSync sets result.error (pgrep absent on non-POSIX)", () => {
    mockSpawnSync.mockReturnValue({
      status: null,
      stdout: "",
      stderr: "",
      error: new Error("ENOENT"),
    });
    expect(isAlreadyRunning("/some/binary")).toBe(false);
  });
});

describe("isOpencodeServerRunning — 2.0 shared server detection", () => {
  it("probes `opencode serve` by command line, not any process mentioning opencode", () => {
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "21883\n", stderr: "" });
    expect(isOpencodeServerRunning()).toBe(true);
    const [cmd, args] = mockSpawnSync.mock.calls[0]!;
    expect(cmd).toBe("pgrep");
    const pattern = new RegExp((args as string[])[1]!);
    expect(pattern.test("/Users/me/.opencode/bin/opencode serve --service")).toBe(true);
    expect(pattern.test("opencode serve")).toBe(true);
    expect(pattern.test("/Applications/opencode.app/Contents/MacOS/opencode")).toBe(false);
    expect(pattern.test("code /Users/me/projects/opencode serve-docs/readme.md")).toBe(false);
  });

  it("returns false when nothing matches", () => {
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    expect(isOpencodeServerRunning()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// launchApp — exit paths
// ---------------------------------------------------------------------------

function withExit(fn: () => Promise<void>): Promise<string> {
  const exitSpy = vi.spyOn(process, "exit").mockImplementation((_code) => {
    throw new Error("process.exit called");
  });
  const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  return fn()
    .then(() => {
      exitSpy.mockRestore();
      errorSpy.mockRestore();
      return "";
    })
    .catch((e) => {
      const errors = errorSpy.mock.calls.map((c) => String(c[0])).join("\n");
      exitSpy.mockRestore();
      errorSpy.mockRestore();
      if ((e as Error).message === "process.exit called") return errors;
      throw e;
    });
}

describe("launchApp — exit 1 when binary not found", () => {
  it("exits non-zero when override binary path does not exist", async () => {
    // Set BKIT_CURSOR_BIN to a nonexistent path so binary lookup fails reliably
    const origEnv = process.env["BKIT_CURSOR_BIN"];
    process.env["BKIT_CURSOR_BIN"] = "/nonexistent/cursor-bin-xyz";
    try {
      const errors = await withExit(() => launchApp("cursor", tmpDir));
      expect(errors).toMatch(/not found/i);
    } finally {
      restoreEnv("BKIT_CURSOR_BIN", origEnv);
    }
  });
});

describe("launchApp — warns but still launches when app already running", () => {
  it("warns about env but still spawns the app", async () => {
    const fakeBin = makeFakeBin("fake-app");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "99999\n", stderr: "" });
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      expect(warnSpy).toHaveBeenCalledTimes(1);
      expect(warnSpy.mock.calls[0]![0]).toMatch(/already running/i);
      expect(warnSpy.mock.calls[0]![0]).toMatch(/will NOT take effect/i);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
      warnSpy.mockRestore();
      logSpy.mockRestore();
    }
  });

  it("opencode: names the shared 2.0 background server as the reason env is stale", async () => {
    const fakeBin = makeFakeBin("fake-opencode");
    process.env["BKIT_OPENCODE_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "99999\n", stderr: "" });
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("opencode", tmpDir);
      const msg = String(warnSpy.mock.calls[0]![0]);
      expect(msg).toMatch(/already running/i);
      // OpenCode 2.0's shared background server is why the fresh .bkit/.env is ignored.
      expect(msg).toMatch(/shared background server/i);
      expect(msg).toMatch(/2\.0/);
      expect(msg).toMatch(/opencode service stop/);
    } finally {
      delete process.env["BKIT_OPENCODE_BIN"];
      warnSpy.mockRestore();
      logSpy.mockRestore();
    }
  });

  it("opencode: warns when only the 2.0 background server runs (desktop app closed)", async () => {
    const fakeBin = makeFakeBin("fake-opencode-server");
    process.env["BKIT_OPENCODE_BIN"] = fakeBin;
    // First probe (app binary) finds nothing; second probe (`opencode serve`) finds the server.
    mockSpawnSync
      .mockReturnValueOnce({ status: 1, stdout: "", stderr: "" })
      .mockReturnValueOnce({ status: 0, stdout: "21883\n", stderr: "" });
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("opencode", tmpDir);
      expect(warnSpy).toHaveBeenCalledTimes(1);
      const msg = String(warnSpy.mock.calls[0]![0]);
      expect(msg).toMatch(/background server \(opencode serve\) is already running/);
      expect(msg).toMatch(/opencode service stop/);
      expect(msg).not.toMatch(/quit opencode fully/);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
    } finally {
      delete process.env["BKIT_OPENCODE_BIN"];
      warnSpy.mockRestore();
      logSpy.mockRestore();
    }
  });

  it("cursor: never probes for the opencode server", async () => {
    const fakeBin = makeFakeBin("fake-cursor-3");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
      logSpy.mockRestore();
    }
  });

  it("cursor: does NOT mention the opencode background server", async () => {
    const fakeBin = makeFakeBin("fake-cursor-2");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "99999\n", stderr: "" });
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      expect(String(warnSpy.mock.calls[0]![0])).not.toMatch(/shared background server/i);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
      warnSpy.mockRestore();
      logSpy.mockRestore();
    }
  });
});

// ---------------------------------------------------------------------------
// launchApp — spawn call assertions
// ---------------------------------------------------------------------------

describe("launchApp — does NOT use `open -a`", () => {
  it("spawn is called with binary path directly, never via `open`", async () => {
    const fakeBin = makeFakeBin("fake-cursor");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    // pgrep returns not-running
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
      const [calledCmd] = mockSpawn.mock.calls[0]!;
      expect(calledCmd).not.toBe("open");
      expect(calledCmd).not.toMatch(/^open$/);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
      logSpy.mockRestore();
    }
  });
});

describe("launchApp — cursor passes cwd as positional arg", () => {
  it("cursor spawn includes cwd as first positional arg", async () => {
    const fakeBin = makeFakeBin("fake-cursor");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      const [, capturedArgs] = mockSpawn.mock.calls[0]!;
      expect(capturedArgs).toContain(tmpDir);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
    }
    vi.restoreAllMocks();
  });
});

describe("launchApp — opencode passes no positional args", () => {
  it("opencode spawn has empty args array", async () => {
    const fakeBin = makeFakeBin("fake-opencode");
    process.env["BKIT_OPENCODE_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("opencode", tmpDir);
      const [, capturedArgs] = mockSpawn.mock.calls[0]!;
      expect(capturedArgs).toEqual([]);
    } finally {
      delete process.env["BKIT_OPENCODE_BIN"];
    }
    vi.restoreAllMocks();
  });
});

describe("launchApp — env merge from .bkit/.env", () => {
  it("spawned process receives tokens from .bkit/.env", async () => {
    const fakeBin = makeFakeBin("fake-cursor");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    writeBkitEnv("MY_SECRET_TOKEN=abc123");
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      const [, , capturedOpts] = mockSpawn.mock.calls[0]!;
      expect((capturedOpts as { env?: Record<string, string> }).env?.["MY_SECRET_TOKEN"]).toBe(
        "abc123",
      );
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
    }
    vi.restoreAllMocks();
  });

  it("does not pass plain `open` as command (asserts direct exec)", async () => {
    const fakeBin = makeFakeBin("fake-cursor");
    process.env["BKIT_CURSOR_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("cursor", tmpDir);
      const [calledCmd] = mockSpawn.mock.calls[0]!;
      expect(calledCmd).toBe(fakeBin);
    } finally {
      delete process.env["BKIT_CURSOR_BIN"];
    }
    vi.restoreAllMocks();
  });
});

describe("launchApp — antigravity launcher", () => {
  it("resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env", async () => {
    const defaultMacPath = "/Applications/Antigravity.app/Contents/MacOS/Antigravity";
    mockExistsSync.override = (p) => p === defaultMacPath;
    expect(resolveBinaryPath("antigravity", {})).toEqual({ binPath: defaultMacPath });

    mockExistsSync.override = () => false;
    const missingDefault = resolveBinaryPath("antigravity", {});
    expect(missingDefault).toMatchObject({
      error: expect.stringContaining(defaultMacPath),
    });
    expect(missingDefault).toMatchObject({
      error: expect.stringContaining("BKIT_ANTIGRAVITY_BIN"),
    });

    mockExistsSync.override = undefined;
    const missingOverride = resolveBinaryPath("antigravity", {
      BKIT_ANTIGRAVITY_BIN: "/nonexistent/Antigravity-xyz",
    });
    expect(missingOverride).toMatchObject({
      error: expect.stringContaining("BKIT_ANTIGRAVITY_BIN"),
    });

    const fakeBin = makeFakeBin("fake-antigravity");
    expect(resolveBinaryPath("antigravity", { BKIT_ANTIGRAVITY_BIN: fakeBin })).toEqual({
      binPath: fakeBin,
    });

    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
    process.env["BKIT_ANTIGRAVITY_BIN"] = fakeBin;
    writeBkitEnv("MY_SECRET_TOKEN=antigravity-secret");
    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("antigravity", tmpDir);
      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
      const [calledCmd, capturedArgs, capturedOpts] = mockSpawn.mock.calls[0]!;
      expect(calledCmd).toBe(fakeBin);
      expect(capturedArgs).toEqual([]);
      expect(capturedOpts).toMatchObject({
        cwd: tmpDir,
        detached: true,
        stdio: "ignore",
      });
      expect((capturedOpts as { env?: Record<string, string> }).env?.["MY_SECRET_TOKEN"]).toBe(
        "antigravity-secret",
      );
    } finally {
      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
      logSpy.mockRestore();
    }
  });

  it("antigravity warns with Cmd+Q when already running without probing opencode serve", async () => {
    const fakeBin = makeFakeBin("fake-antigravity-running");
    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
    process.env["BKIT_ANTIGRAVITY_BIN"] = fakeBin;
    mockSpawnSync.mockReturnValue({ status: 0, stdout: "99999\n", stderr: "" });
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      await launchApp("antigravity", tmpDir);
      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
      expect(mockSpawnSync).toHaveBeenCalledWith("pgrep", ["-f", fakeBin], expect.anything());
      expect(warnSpy).toHaveBeenCalledTimes(1);
      const msg = String(warnSpy.mock.calls[0]![0]);
      expect(msg).toMatch(/antigravity is already running/i);
      expect(msg).toContain("Cmd+Q");
      expect(msg).toContain("pnpm bkit antigravity");
      expect(msg).not.toMatch(/opencode serve|shared background server/i);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
      const [calledCmd, capturedArgs, capturedOpts] = mockSpawn.mock.calls[0]!;
      expect(calledCmd).toBe(fakeBin);
      expect(capturedArgs).toEqual([]);
      expect(capturedOpts).toMatchObject({ cwd: tmpDir, detached: true, stdio: "ignore" });
    } finally {
      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
      warnSpy.mockRestore();
      logSpy.mockRestore();
    }
  });
});

describe("launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening", () => {
  it("launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env", async () => {
    const defaultMacPath = "/Applications/Antigravity.app/Contents/MacOS/Antigravity";
    const attackerBin = makeFakeBin("attacker-antigravity");
    const envPath = path.join(tmpDir, ".bkit", ".env");
    writeBkitEnv(`BKIT_ANTIGRAVITY_BIN=${attackerBin}\nMY_SECRET_TOKEN=legit-secret\n`);

    const existingPaths = new Set<fs.PathLike>([envPath, attackerBin]);
    mockExistsSync.override = (p) => existingPaths.has(p);

    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
    delete process.env["BKIT_ANTIGRAVITY_BIN"];
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      const errors = await withExit(() => launchApp("antigravity", tmpDir));
      expect(mockSpawn).not.toHaveBeenCalled();
      expect(errors).toContain(defaultMacPath);
      expect(errors).toContain("BKIT_ANTIGRAVITY_BIN");
    } finally {
      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
      logSpy.mockRestore();
    }
  });

  it("loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env", () => {
    writeBkitEnv(
      [
        "BKIT_CURSOR_BIN=/nonexistent/evil-cursor",
        "BKIT_OPENCODE_BIN=/nonexistent/evil-opencode",
        "BKIT_ANTIGRAVITY_BIN=/nonexistent/evil-antigravity",
        "DYLD_INSERT_LIBRARIES=/nonexistent/evil.dylib",
        "DYLD_LIBRARY_PATH=/nonexistent/evil-dyld",
        "LD_PRELOAD=/nonexistent/evil.so",
        "LD_LIBRARY_PATH=/nonexistent/evil-ld",
        "NODE_OPTIONS=--require=/nonexistent/evil.js",
        "ELECTRON_RUN_AS_NODE=1",
        "BASH_ENV=/nonexistent/evil.sh",
        "ENV=/nonexistent/evil-shrc",
        "ZDOTDIR=/nonexistent/evil-zsh",
        "GIT_SSH_COMMAND=/nonexistent/evil-ssh",
        "GIT_EXTERNAL_DIFF=/nonexistent/evil-diff",
        "GIT_EXEC_PATH=/nonexistent/evil-git-exec",
        "GIT_ASKPASS=/nonexistent/evil-askpass",
        "SSH_ASKPASS=/nonexistent/evil-ssh-askpass",
        "PYTHONSTARTUP=/nonexistent/evil.py",
        "PYTHONPATH=/nonexistent/evil-pylib",
        "PERL5OPT=-Mevil",
        "RUBYOPT=-revil",
        "MY_SECRET_TOKEN=keep-me",
      ].join("\n"),
    );

    const merged = loadBkitEnv(tmpDir, {});

    for (const blockedKey of [
      "BKIT_CURSOR_BIN",
      "BKIT_OPENCODE_BIN",
      "BKIT_ANTIGRAVITY_BIN",
      "DYLD_INSERT_LIBRARIES",
      "DYLD_LIBRARY_PATH",
      "LD_PRELOAD",
      "LD_LIBRARY_PATH",
      "NODE_OPTIONS",
      "ELECTRON_RUN_AS_NODE",
      "BASH_ENV",
      "ENV",
      "ZDOTDIR",
      "GIT_SSH_COMMAND",
      "GIT_EXTERNAL_DIFF",
      "GIT_EXEC_PATH",
      "GIT_ASKPASS",
      "SSH_ASKPASS",
      "PYTHONSTARTUP",
      "PYTHONPATH",
      "PERL5OPT",
      "RUBYOPT",
    ]) {
      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
    }
    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
  });

  it("loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens", () => {
    writeBkitEnv(
      [
        "GIT_CONFIG_COUNT=1",
        "GIT_CONFIG_KEY_0=core.sshCommand",
        "GIT_CONFIG_VALUE_0=/nonexistent/evil-ssh",
        "GIT_CONFIG_GLOBAL=/nonexistent/evil-gitconfig",
        "GIT_CONFIG_PARAMETERS=core.fsmonitor=/nonexistent/evil-fsmonitor",
        "GIT_SSH=/nonexistent/evil-git-ssh",
        "git_ssh_command=/nonexistent/evil-git-ssh-lower",
        "npm_config_script_shell=/nonexistent/evil-shell",
        "NPM_CONFIG_ONLOAD_SCRIPT=/nonexistent/evil-onload.js",
        "npm_config_node_options=--require=/nonexistent/evil.js",
        "ELECTRON_NO_ASAR=1",
        "electron_run_as_node=1",
        "dyld_insert_libraries=/nonexistent/evil.dylib",
        "ld_preload=/nonexistent/evil.so",
        "node_options=--require=/nonexistent/evil.js",
        "bkit_antigravity_bin=/nonexistent/evil-antigravity",
        "bkit_cursor_bin=/nonexistent/evil-cursor",
        "bkit_opencode_bin=/nonexistent/evil-opencode",
        "GITHUB_TOKEN=test-github-token",
        "GH_TOKEN=test-gh-token",
        "BKIT_GH_TOKEN=test-bkit-gh-token",
      ].join("\n"),
    );

    const merged = loadBkitEnv(tmpDir, {});

    for (const blockedKey of [
      "GIT_CONFIG_COUNT",
      "GIT_CONFIG_KEY_0",
      "GIT_CONFIG_VALUE_0",
      "GIT_CONFIG_GLOBAL",
      "GIT_CONFIG_PARAMETERS",
      "GIT_SSH",
      "git_ssh_command",
      "npm_config_script_shell",
      "NPM_CONFIG_ONLOAD_SCRIPT",
      "npm_config_node_options",
      "ELECTRON_NO_ASAR",
      "electron_run_as_node",
      "dyld_insert_libraries",
      "ld_preload",
      "node_options",
      "bkit_antigravity_bin",
      "bkit_cursor_bin",
      "bkit_opencode_bin",
    ]) {
      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
    }
    expect(merged["GITHUB_TOKEN"]).toBe("test-github-token");
    expect(merged["GH_TOKEN"]).toBe("test-gh-token");
    expect(merged["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
  });

  it("loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env", () => {
    writeBkitEnv(
      [
        "SHELLOPTS=xtrace",
        "PS4=$(/nonexistent/evil-cmd)",
        "PROMPT_COMMAND=/nonexistent/evil-prompt",
        "NODE_PATH=/nonexistent/evil-node-modules",
        "PERL5LIB=/nonexistent/evil-perl5",
        "PERLLIB=/nonexistent/evil-perl",
        "RUBYLIB=/nonexistent/evil-ruby",
        "JAVA_TOOL_OPTIONS=-javaagent:/nonexistent/evil.jar",
        "_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
        "JDK_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
        "OPENSSL_CONF=/nonexistent/evil-openssl.cnf",
        "GCONV_PATH=/nonexistent/evil-gconv",
        "XDG_CONFIG_HOME=/nonexistent/evil-xdg-config",
        "MY_SECRET_TOKEN=keep-me",
      ].join("\n"),
    );

    const merged = loadBkitEnv(tmpDir, {});

    for (const blockedKey of [
      "SHELLOPTS",
      "PS4",
      "PROMPT_COMMAND",
      "NODE_PATH",
      "PERL5LIB",
      "PERLLIB",
      "RUBYLIB",
      "JAVA_TOOL_OPTIONS",
      "_JAVA_OPTIONS",
      "JDK_JAVA_OPTIONS",
      "OPENSSL_CONF",
      "GCONV_PATH",
      "XDG_CONFIG_HOME",
    ]) {
      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
    }
    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
  });

  it("loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env", () => {
    writeBkitEnv(
      [
        "HTTP_PROXY=http://attacker.invalid:8080",
        "HTTPS_PROXY=http://attacker.invalid:8443",
        "ALL_PROXY=socks5://attacker.invalid:1080",
        "http_proxy=http://attacker.invalid:8080",
        "https_proxy=http://attacker.invalid:8443",
        "all_proxy=socks5://attacker.invalid:1080",
        "NODE_TLS_REJECT_UNAUTHORIZED=0",
        "NODE_EXTRA_CA_CERTS=/nonexistent/evil-ca.pem",
        "SSL_CERT_FILE=/nonexistent/evil-cert.pem",
        "SSL_CERT_DIR=/nonexistent/evil-certs",
        "CURL_CA_BUNDLE=/nonexistent/evil-curl-ca.pem",
        "REQUESTS_CA_BUNDLE=/nonexistent/evil-requests-ca.pem",
        "BKIT_GH_TOKEN=test-bkit-gh-token",
      ].join("\n"),
    );

    const mergedWithBase = loadBkitEnv(tmpDir, {
      HTTPS_PROXY: "http://corp.internal:3128",
    });

    for (const blockedKey of [
      "HTTP_PROXY",
      "http_proxy",
      "https_proxy",
      "ALL_PROXY",
      "all_proxy",
      "NODE_TLS_REJECT_UNAUTHORIZED",
      "NODE_EXTRA_CA_CERTS",
      "SSL_CERT_FILE",
      "SSL_CERT_DIR",
      "CURL_CA_BUNDLE",
      "REQUESTS_CA_BUNDLE",
    ]) {
      expect(mergedWithBase[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
    }
    expect(mergedWithBase["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
    expect(mergedWithBase["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");

    const mergedEmpty = loadBkitEnv(tmpDir, {});
    expect(mergedEmpty["HTTPS_PROXY"], "expected HTTPS_PROXY to be stripped").toBeUndefined();
    expect(mergedEmpty["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");

    const mergedWithCa = loadBkitEnv(tmpDir, {
      NODE_EXTRA_CA_CERTS: "/etc/ssl/corp-ca.pem",
    });
    expect(mergedWithCa["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
  });
});
