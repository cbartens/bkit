import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

describe("bkit status progress on a log it cannot use", () => {
  it.each([
    { name: "a directory", make: (file: string) => fs.mkdirSync(file), reason: "is unreadable" },
    {
      name: "a link to itself",
      make: (file: string) => fs.symlinkSync(file, file),
      reason: "is unreadable",
    },
    {
      name: "a byte that is not UTF-8",
      make: (file: string) => {
        const row = {
          type: "workflow-started",
          workflow: "build",
          at: "2026-10-01T00:00:00Z",
          note: "\u00ff",
        };
        fs.writeFileSync(file, `${JSON.stringify(row)}\n`, "latin1");
      },
      reason: "is not valid UTF-8",
    },
  ])("status progress exits 3 on $name", async ({ make, reason }) => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-progress-")));
    dirs.push(dir);
    const file = path.join(dir, "status.jsonl");
    make(file);
    const out: string[] = [];
    const err: string[] = [];

    const code = await runCommand(["status", "progress", `--file=${file}`, "--json"], COMMANDS, {
      classicVerbs: new Set(["status"]),
      cwd: dir,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });

    expect(code, err.join("")).toBe(3);
    expect(err.join("")).toContain(reason);
    expect(out.join("")).toBe("");
  });
});
