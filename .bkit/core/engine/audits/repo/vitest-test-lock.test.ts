import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterAll, describe, expect, it, vi } from "vitest";

import {
  STALE_TEST_DIR_MAX_AGE_MS,
  STALE_TEST_DIR_PREFIXES,
  sweepStaleTestDirs,
  testLockDecision,
  testWorkers,
} from "../../../../../vitest.test-lock";

const probeRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-workers-"));
afterAll(() => fs.rmSync(probeRoot, { recursive: true, force: true }));

/** An env whose PATH answers the script's core probe with `cores`, for the real slots reader. */
function coreProbe(cores: number): NodeJS.ProcessEnv {
  const bin = path.join(probeRoot, `cores-${cores}`);
  fs.mkdirSync(bin, { recursive: true });
  fs.writeFileSync(
    path.join(bin, "getconf"),
    `#!/bin/sh\n[ "$1" = _NPROCESSORS_ONLN ] || exit 1\nprintf "${cores}\\n"\n`,
    { mode: 0o755 },
  );
  return { PATH: bin + path.delimiter + (process.env.PATH ?? "") };
}

const files = new Set(["src/a.test.ts", "src/b.integration.test.ts"]);
const decision = (
  overrides: {
    filters?: string[];
    env?: NodeJS.ProcessEnv;
    exists?: (file: string) => boolean;
    alive?: (pid: number) => boolean;
    watch?: boolean;
  } = {},
) =>
  testLockDecision({
    filters: [],
    env: {},
    exists: (file: string) => files.has(file),
    alive: () => false,
    watch: false,
    ...overrides,
  }).take;

describe("raw Vitest lock decisions", () => {
  it("a run whose every filter is an existing test file is light and takes no lock", () => {
    const exists = vi.fn((file: string) => files.has(file));
    expect(decision({ filters: ["src/a.test.ts"], exists })).toBe(false);
    expect(decision({ filters: ["src/a.test.ts:12", "src/b.integration.test.ts:2"], exists })).toBe(
      false,
    );
    expect(exists).toHaveBeenCalledWith("src/a.test.ts");
    expect(exists).toHaveBeenCalledWith("src/b.integration.test.ts");
    expect(exists).not.toHaveBeenCalledWith("src/a.test.ts:12");
    expect(exists).not.toHaveBeenCalledWith("src/b.integration.test.ts:2");
  });

  it("a run with no filters, or a pattern filter, is heavy and takes the tests lock", () => {
    expect(decision()).toBe(true);
    expect(decision({ filters: ["src/"] })).toBe(true);
    expect(decision({ filters: ["*.test.ts"] })).toBe(true);
    expect(decision({ filters: ["src/a.test.ts", "missing.test.ts"] })).toBe(true);
    expect(decision({ filters: ["src/a.test.ts", "workflow"] })).toBe(true);
  });

  it("a run started under a live tests-lock owner takes no lock", () => {
    const alive = vi.fn((pid: number) => pid === 123);
    expect(decision({ env: { LOCAL_STACK_LOCK_OWNER_tests: "123" }, alive })).toBe(false);
    expect(alive).toHaveBeenCalledWith(123);
    expect(decision({ env: { LOCAL_STACK_LOCK_OWNER_tests: "456" }, alive })).toBe(true);
    expect(alive).toHaveBeenCalledWith(456);
    expect(decision({ env: { LOCAL_STACK_LOCK_OWNER_tests: "not-a-pid" }, alive })).toBe(true);
    expect(decision({ env: { LOCAL_STACK_LOCK_OWNER: "123" }, alive })).toBe(true);
  });

  it("CI=true takes no lock", () => {
    expect(decision({ env: { CI: "true" } })).toBe(false);
    expect(decision({ env: { CI: "false" } })).toBe(true);
  });

  it("CI=1 takes no lock", () => {
    expect(decision({ env: { CI: "1" } })).toBe(false);
    expect(decision({ env: { CI: "0" } })).toBe(true);
  });

  it("an inherited BKIT_TEST_WORKERS beats the script's workers", () => {
    const read = vi.fn(() => "slots=2 workers=4\n");
    expect(testWorkers({ BKIT_TEST_WORKERS: "7" }, read)).toEqual({ maxWorkers: 7 });
    expect(testWorkers({ BKIT_TEST_WORKERS: "1" }, read)).toEqual({ maxWorkers: 1 });
    expect(testWorkers({ BKIT_TEST_WORKERS: "7", CI: "true" }, read)).toEqual({ maxWorkers: 7 });
    expect(read).not.toHaveBeenCalled();
    for (const invalid of ["", "0", "-2", "1.5", "invalid"])
      expect(testWorkers({ BKIT_TEST_WORKERS: invalid }, read)).toEqual({ maxWorkers: 4 });
  });

  it("testWorkers reads the script's slots output and returns four workers on 10 local cores", () => {
    const read = vi.fn(() => "slots=2 workers=4\n");
    const env = { BKIT_RUNTIME: "LOCAL" };
    expect(testWorkers(env, read)).toEqual({ maxWorkers: 4 });
    expect(read).toHaveBeenCalledWith(env);
    expect(testWorkers({ ...coreProbe(10), BKIT_RUNTIME: "LOCAL" })).toEqual({ maxWorkers: 4 });
  });

  it("testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI", () => {
    const tenCores = coreProbe(10);
    expect(testWorkers({ ...tenCores, BKIT_RUNTIME: "LOCAL", BKIT_TEST_SLOTS: "1" })).toEqual({
      maxWorkers: 9,
    });
    expect(testWorkers({ ...tenCores, BKIT_RUNTIME: "CURSOR" })).toEqual({ maxWorkers: 9 });
    expect(testWorkers({ ...tenCores, CLAUDE_CODE_REMOTE: "true" })).toEqual({ maxWorkers: 9 });
    expect(testWorkers({ ...coreProbe(4), BKIT_RUNTIME: "LOCAL" })).toEqual({ maxWorkers: 3 });
    const read = vi.fn(() => "slots=2 workers=4\n");
    expect(testWorkers({ CI: "true" }, read)).toEqual({});
    expect(testWorkers({ CI: "1" }, read)).toEqual({});
    expect(read).not.toHaveBeenCalled();
  });

  it("testWorkers throws when the script prints no workers", () => {
    expect(() => testWorkers({}, () => "")).toThrow(/slots/);
    expect(() => testWorkers({}, () => "slots=2 workers=0\n")).toThrow(/slots/);
  });

  it("a watch-mode run takes no lock", () => {
    expect(decision({ watch: true })).toBe(false);
    expect(decision({ watch: false })).toBe(true);
  });
});

/** A `remove` that records each target, throws the mapped error for it, and deletes the rest. */
function removeUnless(failures: Map<string, Error>, attempted: string[]): (target: string) => void {
  return (target) => {
    attempted.push(target);
    const failure = failures.get(target);
    if (failure) throw failure;
    fs.rmSync(target, { recursive: true, force: true });
  };
}

describe("sweepStaleTestDirs", () => {
  const NOW = Date.UTC(2026, 11, 4, 12, 0, 0);
  const HOUR = 60 * 60 * 1000;

  /** A folder named `name` under `root` whose mtime is `ageMs` before NOW. */
  function aged(root: string, name: string, ageMs: number): string {
    const dir = path.join(root, name);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "file"), "x");
    const when = new Date(NOW - ageMs);
    fs.utimesSync(dir, when, when);
    return dir;
  }

  function sweepRoot(): string {
    return fs.mkdtempSync(path.join(probeRoot, "sweep-"));
  }

  it("names the two test folder prefixes and the 24h age limit", () => {
    expect(STALE_TEST_DIR_PREFIXES).toEqual(["bkit-test-xdg-", "bkit-modules-test-"]);
    expect(STALE_TEST_DIR_MAX_AGE_MS).toBe(24 * HOUR);
  });

  it("sweepStaleTestDirs removes stale bkit-test-xdg and bkit-modules-test dirs older than 24h while keeping fresh dirs, unrelated dirs, and symlinks", () => {
    const root = sweepRoot();
    const outside = aged(sweepRoot(), "outside-target", 48 * HOUR);
    const staleXdg = aged(root, "bkit-test-xdg-111", 25 * HOUR);
    const staleModules = aged(root, "bkit-modules-test-abc", 30 * HOUR);
    const freshXdg = aged(root, "bkit-test-xdg-222", 1 * HOUR);
    const edgeModules = aged(root, "bkit-modules-test-edge", 24 * HOUR);
    const unrelated = aged(root, "bkit-other-dir", 72 * HOUR);
    const staleFile = path.join(root, "bkit-test-xdg-file");
    fs.writeFileSync(staleFile, "x");
    fs.utimesSync(staleFile, new Date(NOW - 72 * HOUR), new Date(NOW - 72 * HOUR));
    const link = path.join(root, "bkit-test-xdg-link");
    fs.symlinkSync(outside, link);
    fs.lutimesSync(link, new Date(NOW - 72 * HOUR), new Date(NOW - 72 * HOUR));

    sweepStaleTestDirs(root, NOW, STALE_TEST_DIR_MAX_AGE_MS);

    expect(fs.existsSync(staleXdg)).toBe(false);
    expect(fs.existsSync(staleModules)).toBe(false);
    expect(fs.existsSync(freshXdg)).toBe(true);
    expect(fs.existsSync(edgeModules)).toBe(true);
    expect(fs.existsSync(unrelated)).toBe(true);
    expect(fs.existsSync(staleFile)).toBe(true);
    expect(fs.lstatSync(link).isSymbolicLink()).toBe(true);
    expect(fs.existsSync(path.join(outside, "file"))).toBe(true);
  });

  it("sweepStaleTestDirs ignores missing or racing entries without throwing", () => {
    expect(() =>
      sweepStaleTestDirs(path.join(probeRoot, "does-not-exist"), NOW, STALE_TEST_DIR_MAX_AGE_MS),
    ).not.toThrow();

    const root = sweepRoot();
    const first = aged(root, "bkit-test-xdg-1", 48 * HOUR);
    const second = aged(root, "bkit-test-xdg-2", 48 * HOUR);
    const third = aged(root, "bkit-test-xdg-3", 48 * HOUR);
    const attempted: string[] = [];
    const remove = removeUnless(
      new Map([
        [first, Object.assign(new Error("gone"), { code: "ENOENT" })],
        [second, Object.assign(new Error("denied"), { code: "EPERM" })],
      ]),
      attempted,
    );

    expect(() => sweepStaleTestDirs(root, NOW, STALE_TEST_DIR_MAX_AGE_MS, remove)).not.toThrow();
    expect([...attempted].sort()).toEqual([first, second, third]);
    expect(fs.existsSync(third)).toBe(false);
  });

  it("sweepStaleTestDirs rethrows an error that is not a missing-entry or permission race", () => {
    const root = sweepRoot();
    aged(root, "bkit-test-xdg-1", 48 * HOUR);
    const remove = (): void => {
      throw Object.assign(new Error("disk on fire"), { code: "EIO" });
    };
    expect(() => sweepStaleTestDirs(root, NOW, STALE_TEST_DIR_MAX_AGE_MS, remove)).toThrow(
      /disk on fire/,
    );
  });
});
