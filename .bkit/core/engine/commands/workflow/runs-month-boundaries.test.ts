import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { runCommand } from "../lib";
import { runsCommand } from "./runs";

vi.mock("node:child_process", { spy: true });

const dirs: string[] = [];
afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function fixture(): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-month-boundary-")));
  dirs.push(root);
  return root;
}

async function call(root: string, args: string[]) {
  const errors: string[] = [];
  try {
    const code = await runCommand(["runs", ...args, "--json"], [runsCommand], {
      cwd: root,
      classicVerbs: new Set(),
      io: { stdout: () => {}, stderr: (text) => errors.push(text) },
      journal: { call: () => {}, failure: () => {} },
    });
    return { code, error: errors.join("") };
  } catch (error) {
    if (!(error instanceof Error) || error.message !== "fixture external lookup boundary") {
      throw error;
    }
    return { code: 1, error: error.message };
  }
}

describe("run caller month boundaries", () => {
  it("gate refuses an all-months value before Git or CI lookup", async () => {
    const root = fixture();
    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
      throw new Error("fixture external lookup boundary");
    });
    const args = [
      "gate",
      "--pr=7",
      "--validated=fixture-head",
      "--fid=1057-fixture",
      "--repo=example/repo",
    ];
    const refused = await call(root, [...args, "--month=*"]);
    expect(refused.code).toBe(2);
    expect(refused.error).toContain("--month");
    expect(lookup).not.toHaveBeenCalled();
    const valid = await call(root, [...args, "--month=202611"]);
    expect(lookup).toHaveBeenCalled();
    expect(valid.error).toContain("fixture external lookup boundary");
  });

  it("revalidate refuses an all-months value before Git or CI lookup", async () => {
    const root = fixture();
    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
      throw new Error("fixture external lookup boundary");
    });
    const args = [
      "revalidate",
      "--pr=7",
      "--entry-head=fixture-entry",
      "--code-head=fixture-code",
      "--branch=feat/1057-fixture",
      "--fid=1057-fixture",
      "--repo=example/repo",
      "--file=fixture-status.jsonl",
    ];
    const refused = await call(root, [...args, "--month=*"]);
    expect(refused.code).toBe(2);
    expect(refused.error).toContain("--month");
    expect(lookup).not.toHaveBeenCalled();
    const valid = await call(root, [...args, "--month=202611"]);
    expect(lookup).toHaveBeenCalled();
    expect(valid.error).toContain("fixture external lookup boundary");
  });
});
