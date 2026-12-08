import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { resolveActiveRun, runCommand, type CommandSpec } from "./lib";

vi.mock("node:fs", { spy: true });
vi.mock("node:child_process", { spy: true });

const dirs: string[] = [];
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function fixture() {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-journal-boundary-")));
  dirs.push(root);
  expect(childProcess.spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root }).status).toBe(0);
  const status = path.join(root, "docs/plans/202611/logs/1057-fixture/status.jsonl");
  fs.mkdirSync(path.dirname(status), { recursive: true });
  fs.writeFileSync(
    status,
    JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-25T00:00:00Z" }) +
      "\n",
  );
  return { root, status };
}

function noIoBoundary() {
  const methods = [
    "existsSync",
    "readFileSync",
    "readdirSync",
    "statSync",
    "lstatSync",
    "realpathSync",
    "openSync",
    "writeFileSync",
    "appendFileSync",
    "mkdirSync",
  ] as const;
  const filesystem = methods.map((name) =>
    vi.spyOn(fs, name).mockImplementation(() => {
      throw new Error("unexpected filesystem access before identifier validation");
    }),
  );
  const process = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
    throw new Error("unexpected process access before identifier validation");
  });
  for (const spy of filesystem) spy.mockClear();
  process.mockClear();
  return {
    assertUnused() {
      for (const spy of filesystem) expect(spy).not.toHaveBeenCalled();
      expect(process).not.toHaveBeenCalled();
    },
    restore() {
      for (const spy of filesystem) spy.mockRestore();
      process.mockRestore();
    },
  };
}

describe("journal identifier boundaries", () => {
  it("invalid run identifiers avoid IO while valid identifiers retain engine-call journaling", async () => {
    const { root, status } = fixture();
    const before = fs.readFileSync(status);
    const boundary = noIoBoundary();
    try {
      for (const identifiers of [
        { fid: "INVALID", month: "202611" },
        { fid: "1057-fixture", month: "20261" },
        { fid: "", month: "202611" },
        { month: "20261" },
      ]) {
        expect(resolveActiveRun({ cwd: root, ...identifiers })).toBeUndefined();
        boundary.assertUnused();
      }
    } finally {
      boundary.restore();
    }
    expect(fs.readFileSync(status)).toEqual(before);
    expect(resolveActiveRun({ cwd: root, fid: "1057-fixture", month: "202611" })).toEqual({
      workflow: "build",
      file: status,
      bookRoot: root,
    });
    const probe: CommandSpec = {
      noun: "boundary-probe",
      summary: "fixture journal control",
      verbs: {
        show: {
          summary: "accepts valid fixture identifiers",
          use: "by-hand",
          flags: [
            { name: "fid", type: "string", help: "fixture feature" },
            { name: "month", type: "string", help: "fixture month" },
          ],
          output: {},
          run: () => 0,
        },
      },
    };
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    vi.stubEnv("GIT_EXEC_PATH", undefined);
    const code = await runCommand(
      ["boundary-probe", "show", "--fid=1057-fixture", "--month=202611"],
      [probe],
      { cwd: root, classicVerbs: new Set(), io: { stdout: () => {}, stderr: () => {} } },
    );
    expect(code).toBe(0);
    const rows = fs
      .readFileSync(status, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    expect(rows).toHaveLength(2);
    expect(rows[1]).toMatchObject({
      type: "engine-call",
      workflow: "build",
      noun: "boundary-probe",
      verb: "show",
      flags: ["fid", "month"],
    });
  });

  it("invalid run identifiers short-circuit explicit status-file lookup", () => {
    const { root, status } = fixture();
    const before = fs.readFileSync(status);
    const boundary = noIoBoundary();
    try {
      for (const identifiers of [
        { fid: "INVALID", month: "202611" },
        { fid: "1057-fixture", month: "20261" },
      ]) {
        expect(resolveActiveRun({ cwd: root, file: status, ...identifiers })).toBeUndefined();
        boundary.assertUnused();
      }
    } finally {
      boundary.restore();
    }
    expect(fs.readFileSync(status)).toEqual(before);
    expect(
      resolveActiveRun({ cwd: root, file: status, fid: "1057-fixture", month: "202611" }),
    ).toEqual({ workflow: "build", file: status, bookRoot: root });
  });
});
