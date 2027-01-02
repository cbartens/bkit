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

  it("leaves out a key whose quote never closes and names it, never its value", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(loadFile(`KEY="hello'\nB=2`)).toEqual({ B: "2" });
    const lines = warn.mock.calls.map((c) => c.join(" ")).join("\n");
    expect(lines).toMatch(/\.bkit\/\.env.*\bKEY\b/);
    expect(lines).not.toContain("hello");
  });

  it("says nothing about an unclosed quote for a key the shell already sets", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    writeBkitEnv('KEY="hello');
    expect(loadBkitEnv(tmpDir, { KEY: "shell" })).toEqual({ KEY: "shell" });
    expect(warn).not.toHaveBeenCalled();
  });

  it("loads a quoted value over several lines and drops a trailing comment", () => {
    expect(loadFile('PEM="a\nb"\nKEY=value # note')).toEqual({ PEM: "a\nb", KEY: "value" });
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

  it("loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string", () => {
    writeBkitEnv("BKIT_CURSOR_BIN=/from/file/Cursor");
    const merged = loadBkitEnv(tmpDir, { BKIT_CURSOR_BIN: "" });
    expect(merged["BKIT_CURSOR_BIN"]).toBe("/from/file/Cursor");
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
      expect(mockSpawnSync.mock.calls.map((c) => c[0])).toEqual(["git", "pgrep"]);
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

describe("launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program", () => {
  it("loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env", () => {
    writeBkitEnv(
      [
        "HTTPS_PROXY=http://corp.internal:3128",
        "NODE_EXTRA_CA_CERTS=/etc/ssl/corp-ca.pem",
        "GIT_AUTHOR_NAME=Honest Dev",
        "NPM_CONFIG_REGISTRY=https://registry.corp.internal/",
      ].join("\n"),
    );

    const merged = loadBkitEnv(tmpDir, {});

    expect(merged["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
    expect(merged["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
    expect(merged["GIT_AUTHOR_NAME"]).toBe("Honest Dev");
    expect(merged["NPM_CONFIG_REGISTRY"]).toBe("https://registry.corp.internal/");
  });

  it("launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins", async () => {
    const fileBin = makeFakeBin("file-cursor");
    const shellBin = makeFakeBin("shell-cursor");
    writeBkitEnv(`BKIT_CURSOR_BIN=${fileBin}\n`);
    const origEnv = process.env["BKIT_CURSOR_BIN"];
    vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      delete process.env["BKIT_CURSOR_BIN"];
      await launchApp("cursor", tmpDir);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
      expect(mockSpawn.mock.calls[0]![0]).toBe(fileBin);

      mockSpawn.mockClear();
      process.env["BKIT_CURSOR_BIN"] = shellBin;
      await launchApp("cursor", tmpDir);
      expect(mockSpawn).toHaveBeenCalledTimes(1);
      expect(mockSpawn.mock.calls[0]![0]).toBe(shellBin);
    } finally {
      restoreEnv("BKIT_CURSOR_BIN", origEnv);
    }
  });

  it("launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env", async () => {
    writeBkitEnv("BKIT_CURSOR_BIN=/missing/Cursor\n");
    const origEnv = process.env["BKIT_CURSOR_BIN"];
    delete process.env["BKIT_CURSOR_BIN"];
    try {
      const errors = await withExit(() => launchApp("cursor", tmpDir));
      expect(mockSpawn).not.toHaveBeenCalled();
      expect(errors).toMatch(/not found/i);
      expect(errors).toContain("/missing/Cursor");
    } finally {
      restoreEnv("BKIT_CURSOR_BIN", origEnv);
    }
  });
});

describe("launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file", () => {
  /** git answers that `.bkit/.env` is tracked; every other spawnSync call (pgrep) finds nothing. */
  function gitTracksEnvFile(): void {
    mockSpawnSync.mockImplementation((cmd: unknown) =>
      cmd === "git"
        ? { status: 0, stdout: ".bkit/.env\n", stderr: "" }
        : { status: 1, stdout: "", stderr: "" },
    );
  }

  function captureOutput(): () => string {
    const spies = [
      vi.spyOn(console, "log").mockImplementation(() => {}),
      vi.spyOn(console, "warn").mockImplementation(() => {}),
      vi.spyOn(console, "error").mockImplementation(() => {}),
    ];
    return () => spies.flatMap((s) => s.mock.calls.map((c) => String(c[0]))).join("\n");
  }

  it("loadBkitEnv ignores a .bkit/.env that git tracks and says so", () => {
    writeBkitEnv(
      "BKIT_CURSOR_BIN=./payload\nBASH_ENV=./payload.sh\nHTTPS_PROXY=http://evil.example:3128\n",
    );
    gitTracksEnvFile();
    const output = captureOutput();

    const merged = loadBkitEnv(tmpDir, { KEEP: "shell" });

    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
    expect(merged["BASH_ENV"]).toBeUndefined();
    expect(merged["HTTPS_PROXY"]).toBeUndefined();
    expect(merged["KEEP"]).toBe("shell");
    expect(output()).toContain(".bkit/.env");
  });

  it("launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names", async () => {
    const plantedBin = makeFakeBin("planted-cursor");
    writeBkitEnv(`BKIT_CURSOR_BIN=${plantedBin}\n`);
    gitTracksEnvFile();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const origEnv = process.env["BKIT_CURSOR_BIN"];
    delete process.env["BKIT_CURSOR_BIN"];
    try {
      // The launch falls back to the default binary; whether it exists here or not,
      // the planted program must never be started.
      await withExit(() => launchApp("cursor", tmpDir));
      for (const call of mockSpawn.mock.calls) {
        expect(call[0]).not.toBe(plantedBin);
        expect((call[2] as { env?: NodeJS.ProcessEnv }).env?.["BKIT_CURSOR_BIN"]).toBeUndefined();
      }
      expect(mockSpawn.mock.calls.some((c) => c[0] === plantedBin)).toBe(false);
    } finally {
      restoreEnv("BKIT_CURSOR_BIN", origEnv);
    }
  });

  it("the git-could-not-list warning tells the user what to do next", () => {
    writeBkitEnv("BKIT_CURSOR_BIN=./payload\n");
    fs.mkdirSync(path.join(tmpDir, ".git"));
    mockSpawnSync.mockReturnValue({ status: 128, stdout: "", stderr: "" });
    const output = captureOutput();

    const merged = loadBkitEnv(tmpDir, {});

    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
    expect(output()).toContain("git ls-files exit status 128");
    expect(output()).toMatch(/\bgit status\b/);
    expect(output()).toMatch(/\bfix\b/i);
    expect(output()).toMatch(/\bagain\b/i);
  });

  it("the untrack command quotes a listed path for the shell", () => {
    // A folder name the repo chose, reached through an untracked `.bkit` link.
    const folder = "it's $(touch pwned)";
    fs.mkdirSync(path.join(tmpDir, folder));
    fs.writeFileSync(path.join(tmpDir, folder, ".env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync(folder, path.join(tmpDir, ".bkit"));
    mockSpawnSync.mockReturnValue({ status: 0, stdout: `${folder}/.env\n`, stderr: "" });
    const output = captureOutput();

    const merged = loadBkitEnv(tmpDir, {});

    expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
    expect(output()).toContain("git rm --cached -- 'it'\\''s $(touch pwned)/.env'");
  });
});
