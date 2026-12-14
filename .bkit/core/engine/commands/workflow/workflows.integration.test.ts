import * as fs from "node:fs";
import { spawnSync } from "node:child_process";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";

const FID = "864-doc-warnings";
const MONTH = "202611";
const LOG = `docs/plans/${MONTH}/logs/${FID}`;
const STATUS = `${LOG}/status.jsonl`;
const SUMMARY = `${LOG}/plan-summary.md`;
const dirs: string[] = [];
let tick = 0;
const at = () => new Date(Date.UTC(2026, 10, 1, 0, 0, tick++)).toISOString();
const jsonl = (rows: object[]) => rows.map((row) => `${JSON.stringify(row)}\n`).join("");

const write = (cwd: string, file: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
  fs.writeFileSync(path.join(cwd, file), body);
};
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");

const stepDone = (step: string, artifacts: string[]) => ({
  type: "step-done",
  workflow: "plan",
  step,
  status: "DONE",
  verdict: "PASS",
  at: at(),
  artifacts,
});
const started = () => ({ type: "workflow-started", workflow: "plan", at: at(), limits: {} });

function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-docwarn-")));
  dirs.push(cwd);
  write(
    cwd,
    "package.json",
    JSON.stringify({
      name: "docwarn-fixture",
      private: true,
      bkit: { tracker: { default: "none" } },
    }),
  );
  return cwd;
}

async function summarize(cwd: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    ["workflows", "summary", "--workflow=plan", `--file=${STATUS}`, "--json"],
    COMMANDS,
    {
      cwd,
      classicVerbs: new Set(),
      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
    },
  );
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

it("real failure command queues debug only for a debug next step and rejects auto workflow", async () => {
  const cwd = repo();
  expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd }).status).toBe(0);
  const invoke = async (args: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...args, "--json"], COMMANDS, {
      cwd,
      classicVerbs: new Set(),
      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
    });
    return {
      code,
      err: err.join(""),
      json: parseFailureOutput(out.join("")),
    };
  };
  for (const [target, queued] of [
    ["/bkit-build 864", []],
    ["/bkit-debug 864", ["next:debug"]],
  ] as const) {
    const started = await invoke([
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
    ]);
    expect(started.code, started.err).toBe(0);
    const lock = started.json?.lock as { token: string; path: string };
    const result = await invoke([
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock.token}`,
      `--next-step=${target}`,
      "--label=bkit:build",
      "--label=bkit:auto",
      "--label=customer",
      "--label=next:ship",
    ]);
    expect(result.code, result.err).toBe(0);
    expect(result.json?.labels).toEqual([
      "bkit:build",
      "bkit:auto",
      "customer",
      "bkit:failed",
      ...queued,
    ]);
    expect(JSON.parse(read(cwd, STATUS).trim().split("\n").at(-1)!)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
    expect(fs.existsSync(lock.path)).toBe(false);
  }
  const before = read(cwd, STATUS);
  const invalid = await invoke([
    "workflows",
    "fail",
    "--workflow=auto",
    `--fid=${FID}`,
    `--month=${MONTH}`,
    "--next-step=/bkit-debug 864",
  ]);
  expect(invalid.code).toBe(2);
  expect(invalid.err).toMatch(/workflow/);
  expect(read(cwd, STATUS)).toBe(before);
});

function parseFailureOutput(output: string): Record<string, unknown> | null {
  return output ? (JSON.parse(output) as Record<string, unknown>) : null;
}

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("workflows summary documentation warnings", () => {
  it("workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore", async () => {
    const cwd = repo();
    write(cwd, "docs/areas.md", "");
    write(
      cwd,
      "docs/architecture.md",
      "# Architecture\n\nSingle-package CLI with local file storage.\n",
    );
    write(
      cwd,
      "docs/technology.md",
      "> Starter document. Replace with project facts.\n\n# Technology\n",
    );
    write(
      cwd,
      STATUS,
      jsonl([started(), stepDone("plan-generate", [`${LOG}/plan-generate-1.md`])]),
    );

    // Default: missing, empty, and starter docs all appear, while filled docs are omitted.
    const first = await summarize(cwd);
    expect(first.err).toBe("");
    expect(first.code).toBe(0);
    expect(first.json.verdict).toBe("PASS");
    expect(first.json.failures).toBe(0);

    const markdown = read(cwd, SUMMARY);
    expect(markdown.split("\n").slice(0, 3)).toEqual([
      "Verdict: PASS",
      "Failures: 0",
      "<!-- verdict:end -->",
    ]);
    expect(markdown).toContain("## Documentation Warnings");
    expect(markdown).toContain("- `docs/areas.md` — empty");
    expect(markdown).toContain("- `docs/technology.md` — starter");
    expect(markdown).toContain("- `docs/security.md` — missing");
    expect(markdown).toContain("`.bkit/templates.md` § Project docs — adoption order");
    expect(markdown).not.toContain("`docs/architecture.md`");

    // Ignoring project-docs-missing drops missing docs but keeps empty and starter docs.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-missing"] },
        },
      }),
    );
    const ignoreMissing = await summarize(cwd);
    expect(ignoreMissing.code).toBe(0);
    const onlyUnpopulated = read(cwd, SUMMARY);
    expect(onlyUnpopulated).toContain("## Documentation Warnings");
    expect(onlyUnpopulated).toContain("- `docs/areas.md` — empty");
    expect(onlyUnpopulated).toContain("- `docs/technology.md` — starter");
    expect(onlyUnpopulated).not.toContain("`docs/security.md`");

    // Ignoring project-docs-unpopulated drops empty and starter docs but keeps missing docs.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-unpopulated"] },
        },
      }),
    );
    const ignoreUnpopulated = await summarize(cwd);
    expect(ignoreUnpopulated.code).toBe(0);
    const onlyMissing = read(cwd, SUMMARY);
    expect(onlyMissing).toContain("## Documentation Warnings");
    expect(onlyMissing).not.toContain("`docs/areas.md`");
    expect(onlyMissing).not.toContain("`docs/technology.md`");
    expect(onlyMissing).toContain("- `docs/security.md` — missing");

    // Ignoring both omits ## Documentation Warnings altogether.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-missing", "project-docs-unpopulated"] },
        },
      }),
    );
    const ignoreBoth = await summarize(cwd);
    expect(ignoreBoth.code).toBe(0);
    expect(read(cwd, SUMMARY)).not.toContain("## Documentation Warnings");
  });
});
