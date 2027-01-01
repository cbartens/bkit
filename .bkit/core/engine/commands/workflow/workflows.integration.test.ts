import * as fs from "node:fs";
import { spawnSync } from "node:child_process";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { requireTsx } from "../../../../../vitest.tsx-bin";
import { startRepo } from "../../../../../vitest.workflows-start-fixture";
import { git } from "../../../../../vitest.workflows-fixture";
import { acquireWorkflowLock } from "./locks";
import { runCommand } from "../lib";
import { detectInvalidAskSettings } from "../../checks/before/repo";
import { COMMANDS } from "../registry";

const CLI = path.resolve(__dirname, "../../cli.ts");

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

  const invokeCli = (cwd: string, args: string[]) => {
    const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], { cwd, encoding: "utf-8" });
    return {
      code: res.status,
      out: res.stdout ?? "",
      err: res.stderr ?? "",
    };
  };

  it("managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation", () => {
    const home = os.homedir();
    const errToken = "synth-handoff-token-1234567890";
    const stderrToken = "synth-handoff-stderr-67890";

    // Case 1: exit 8 handoff scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
    const cwd8 = repo();
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
    write(
      cwd8,
      "package.json",
      JSON.stringify({
        name: "handoff-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } },
        },
      }),
    );
    const common8 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      cwd: cwd8,
      encoding: "utf-8",
    }).stdout.trim();
    const sessionDir8 = path.join(common8, "bkit-outbox", "sessions", "20261215T000000Z-aaaa1111");
    fs.mkdirSync(sessionDir8, { recursive: true });
    fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");

    const start8 = invokeCli(cwd8, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--session-dir=${sessionDir8}`,
    ]);
    expect(start8.code, start8.err).toBe(0);
    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };

    const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-1", "active");
    fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
    fs.writeFileSync(manageMarker8, "active\n");

    const errFile8 = path.join(cwd8, LOG, "build-error.md");
    const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
    fs.writeFileSync(
      errFile8,
      `Authorization: Bearer ${errToken}\nfailed at ${cwd8}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
    );
    fs.writeFileSync(
      stderrFile8,
      `access_token=${stderrToken}\nat ${cwd8}/src/err.ts\nraw stderr line\n`,
    );
    const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
    const lockBefore8 = fs.readFileSync(lock8.path);

    const fail8 = invokeCli(cwd8, [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock8.token}`,
      `--session-dir=${sessionDir8}`,
      `--error-file=${errFile8}`,
      `--stderr-file=${stderrFile8}`,
      "--next-step=/bkit-debug 864",
    ]);
    expect(fail8.code, fail8.err).toBe(8);
    expect(JSON.parse(fail8.out)).toMatchObject({ handoff: "manager" });
    expect(fs.existsSync(lock8.path)).toBe(true);
    expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
    expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
    expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);
    const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
    const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
    expect(scrubbedErr8).not.toContain(errToken);
    expect(scrubbedErr8).not.toContain(cwd8);
    expect(scrubbedErr8).not.toContain(home);
    expect(scrubbedErr8).toContain("<redacted>");
    expect(scrubbedErr8).toContain("src/fail.ts");
    expect(scrubbedErr8).toContain("~/secret.txt");
    expect(scrubbedErr8).toContain("raw error");
    expect(scrubbedStderr8).not.toContain(stderrToken);
    expect(scrubbedStderr8).not.toContain(cwd8);
    expect(scrubbedStderr8).toContain("<redacted>");
    expect(scrubbedStderr8).toContain("src/err.ts");
    expect(scrubbedStderr8).toContain("raw stderr line");

    // Case 2: exit 17 missing escalate setting also scrubs error/stderr files in place while preserving lock, session dir, and status.jsonl byte-for-byte.
    const cwd17 = repo();
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
    const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      cwd: cwd17,
      encoding: "utf-8",
    }).stdout.trim();
    const sessionDir17 = path.join(
      common17,
      "bkit-outbox",
      "sessions",
      "20261215T000001Z-bbbb2222",
    );
    fs.mkdirSync(sessionDir17, { recursive: true });
    fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");

    const start17 = invokeCli(cwd17, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--session-dir=${sessionDir17}`,
    ]);
    expect(start17.code, start17.err).toBe(0);
    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };

    const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-2", "active");
    fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
    fs.writeFileSync(manageMarker17, "active\n");

    const errFile17 = path.join(cwd17, LOG, "build-error.md");
    const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
    fs.writeFileSync(
      errFile17,
      `Authorization: Bearer ${errToken}\nfailed at ${cwd17}/src/fail.ts and ${home}/secret.txt\nraw error\n`,
    );
    fs.writeFileSync(
      stderrFile17,
      `access_token=${stderrToken}\nat ${cwd17}/src/err.ts\nraw stderr line\n`,
    );
    const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
    const lockBefore17 = fs.readFileSync(lock17.path);

    const fail17 = invokeCli(cwd17, [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock17.token}`,
      `--session-dir=${sessionDir17}`,
      `--error-file=${errFile17}`,
      `--stderr-file=${stderrFile17}`,
      "--next-step=/bkit-debug 864",
    ]);
    expect(fail17.code, fail17.err).toBe(17);
    expect(fs.existsSync(lock17.path)).toBe(true);
    expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
    expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
    expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);
    const scrubbedErr17 = fs.readFileSync(errFile17, "utf-8");
    const scrubbedStderr17 = fs.readFileSync(stderrFile17, "utf-8");
    expect(scrubbedErr17).not.toContain(errToken);
    expect(scrubbedErr17).not.toContain(cwd17);
    expect(scrubbedErr17).not.toContain(home);
    expect(scrubbedErr17).toContain("<redacted>");
    expect(scrubbedErr17).toContain("src/fail.ts");
    expect(scrubbedErr17).toContain("~/secret.txt");
    expect(scrubbedErr17).toContain("raw error");
    expect(scrubbedStderr17).not.toContain(stderrToken);
    expect(scrubbedStderr17).not.toContain(cwd17);
    expect(scrubbedStderr17).toContain("<redacted>");
    expect(scrubbedStderr17).toContain("src/err.ts");
    expect(scrubbedStderr17).toContain("raw stderr line");
  });

  it("managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log", () => {
    const home = os.homedir();
    const bearerSecret = "synth-bearer-token-9876543210";
    const urlPassSecret = "synth-url-pass-55555";
    const stderrTokenSecret = "synth-stderr-tok-44444";

    // Case 1: exit 8 handoff scrubs credentials and local paths in place while preserving lock, session dir, and status.jsonl.
    const cwd8 = repo();
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
    write(
      cwd8,
      "package.json",
      JSON.stringify({
        name: "handoff-scrub-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } },
        },
      }),
    );
    const common8 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      cwd: cwd8,
      encoding: "utf-8",
    }).stdout.trim();
    const sessionDir8 = path.join(common8, "bkit-outbox", "sessions", "20261216T000000Z-cccc3333");
    fs.mkdirSync(sessionDir8, { recursive: true });
    fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");

    const start8 = invokeCli(cwd8, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--session-dir=${sessionDir8}`,
    ]);
    expect(start8.code, start8.err).toBe(0);
    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };

    const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-scrub-1", "active");
    fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
    fs.writeFileSync(manageMarker8, "active\n");

    const errFile8 = path.join(cwd8, LOG, "build-error.md");
    const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
    fs.writeFileSync(
      errFile8,
      [
        `Authorization: Bearer ${bearerSecret}`,
        `https://ci:${urlPassSecret}@example.com/repo`,
        `failed at ${cwd8}/src/app.ts and ${home}/private.txt`,
        "",
      ].join("\n"),
    );
    fs.writeFileSync(stderrFile8, `access_token=${stderrTokenSecret}\nat ${cwd8}/src/stderr.ts\n`);
    const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
    const lockBefore8 = fs.readFileSync(lock8.path);

    const fail8 = invokeCli(cwd8, [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock8.token}`,
      `--session-dir=${sessionDir8}`,
      `--error-file=${errFile8}`,
      `--stderr-file=${stderrFile8}`,
      "--next-step=/bkit-debug 864",
    ]);
    expect(fail8.code, fail8.err).toBe(8);
    expect(JSON.parse(fail8.out)).toMatchObject({ handoff: "manager" });
    expect(fs.existsSync(lock8.path)).toBe(true);
    expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
    expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
    expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);

    const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
    const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
    expect(scrubbedErr8).not.toContain(bearerSecret);
    expect(scrubbedErr8).not.toContain(urlPassSecret);
    expect(scrubbedErr8).not.toContain(cwd8);
    expect(scrubbedErr8).not.toContain(home);
    expect(scrubbedErr8).toContain("<redacted>");
    expect(scrubbedErr8).toContain("src/app.ts");
    expect(scrubbedErr8).toContain("~/private.txt");
    expect(scrubbedStderr8).not.toContain(stderrTokenSecret);
    expect(scrubbedStderr8).not.toContain(cwd8);
    expect(scrubbedStderr8).toContain("<redacted>");
    expect(scrubbedStderr8).toContain("src/stderr.ts");

    // Case 2: exit 17 missing escalate setting also scrubs error/stderr files while preserving lock, session dir, and status.jsonl.
    const cwd17 = repo();
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
    const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
      cwd: cwd17,
      encoding: "utf-8",
    }).stdout.trim();
    const sessionDir17 = path.join(
      common17,
      "bkit-outbox",
      "sessions",
      "20261216T000001Z-dddd4444",
    );
    fs.mkdirSync(sessionDir17, { recursive: true });
    fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");

    const start17 = invokeCli(cwd17, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--session-dir=${sessionDir17}`,
    ]);
    expect(start17.code, start17.err).toBe(0);
    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };

    const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-scrub-2", "active");
    fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
    fs.writeFileSync(manageMarker17, "active\n");

    const errFile17 = path.join(cwd17, LOG, "build-error.md");
    const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
    fs.writeFileSync(
      errFile17,
      `Authorization: Bearer ${bearerSecret}\nfailed at ${cwd17}/src/app.ts and ${home}/private.txt\n`,
    );
    fs.writeFileSync(
      stderrFile17,
      `access_token=${stderrTokenSecret}\nat ${cwd17}/src/stderr.ts\n`,
    );
    const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
    const lockBefore17 = fs.readFileSync(lock17.path);

    const fail17 = invokeCli(cwd17, [
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock17.token}`,
      `--session-dir=${sessionDir17}`,
      `--error-file=${errFile17}`,
      `--stderr-file=${stderrFile17}`,
      "--next-step=/bkit-debug 864",
    ]);
    expect(fail17.code, fail17.err).toBe(17);
    expect(fs.existsSync(lock17.path)).toBe(true);
    expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
    expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
    expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);

    const scrubbedErr17 = fs.readFileSync(errFile17, "utf-8");
    const scrubbedStderr17 = fs.readFileSync(stderrFile17, "utf-8");
    expect(scrubbedErr17).not.toContain(bearerSecret);
    expect(scrubbedErr17).not.toContain(cwd17);
    expect(scrubbedErr17).not.toContain(home);
    expect(scrubbedErr17).toContain("<redacted>");
    expect(scrubbedStderr17).not.toContain(stderrTokenSecret);
    expect(scrubbedStderr17).not.toContain(cwd17);
    expect(scrubbedStderr17).toContain("<redacted>");
  });
});

function cliEnv(home: string): NodeJS.ProcessEnv {
  return {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
    HOME: home,
    BKIT_ENGINE_JOURNAL: "off",
  };
}

function runCli(cwd: string, home: string, args: string[]) {
  const res = spawnSync(requireTsx(), [CLI, ...args], {
    cwd,
    env: cliEnv(home),
    encoding: "utf-8",
  });
  return {
    code: res.status ?? -1,
    stdout: res.stdout,
    stderr: res.stderr,
  };
}

function runCliJson(cwd: string, home: string, args: string[]) {
  const res = runCli(cwd, home, [...args, "--json"]);
  return {
    ...res,
    json: res.stdout.trim() ? (JSON.parse(res.stdout) as Record<string, unknown>) : null,
  };
}

function gitRepo(prefix: string) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `${prefix}home-`)));
  dirs.push(cwd, home);
  const env = cliEnv(home);
  const git = (...args: string[]) => {
    const res = spawnSync(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, env, encoding: "utf-8" },
    );
    if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
  };
  git("init", "-q", "-b", "dev");
  write(
    cwd,
    "package.json",
    JSON.stringify({
      name: "plan-review-fixture",
      private: true,
      bkit: { tracker: { default: "none" } },
    }),
  );
  git("add", "package.json");
  git("-c", "commit.gpgsign=false", "commit", "-q", "-m", "init");
  return { cwd, home, git };
}

function planReviewPauseMarkdown(): string {
  return [
    "Question: PLAN_REVIEW",
    "From: plan",
    "",
    "**Q1 — Plan review:** Review the implementation plan before building?",
    "A) Accept — build from this plan",
    "B) Stop — pause so you can edit the plan first",
    "Recommended: A) Accept — step 5: build never blocks on a plan review",
    "Default if unanswered: Accept (assumed) and continue",
    "",
  ].join("\n");
}

describe("plan review reminders real-CLI integration", () => {
  it("bkit plans summary on a converted plan with missing sections emits not in this plan and review command", () => {
    const { cwd, home } = gitRepo("bkit-plans-summary-");
    const fid = "909-converted";
    const month = "202612";
    const planFile = `docs/plans/${month}/${fid}-plan.md`;
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;

    write(
      cwd,
      planFile,
      [
        "# Converted Feature Plan",
        "",
        "### Narrative",
        "Adds a small helper for converted plans.",
        "- [check this first] Assumes converted plans omit review sections.",
        "",
        "## Agent Execution Runbook",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: Core",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Add helper",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      statusFile,
      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
    );
    write(cwd, decisionFile, planReviewPauseMarkdown());

    const res = runCliJson(cwd, home, [
      "plans",
      "summary",
      `--plan=${planFile}`,
      `--status=${statusFile}`,
      `--decision-file=${decisionFile}`,
    ]);
    expect(res.code, res.stderr).toBe(0);
    expect(res.json?.reviewed).toBe(false);
    expect(res.json?.checkFirst).toEqual(["Assumes converted plans omit review sections."]);
    expect(res.json?.comment).toContain("not in this plan");
    expect(res.json?.comment).toContain(`bkit decisions apply --by=owner --file="${decisionFile}"`);
  });

  it("headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply", () => {
    const { cwd, home } = gitRepo("bkit-plans-headless-");
    const fid = "909-headless";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;
    const reasonFile = `${logDir}/owner-reason.md`;

    write(
      cwd,
      statusFile,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: at(),
          limits: { "build.plan": { ask: false, max: 1 } },
        },
      ]),
    );
    write(cwd, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(cwd, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=worker",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);
    expect(applied.json?.status).toBe("ASSUMED");

    const pendingBefore = runCliJson(cwd, home, [
      "decisions",
      "pending",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(pendingBefore.code, pendingBefore.stderr).toBe(0);
    expect(pendingBefore.json?.count).toBe(1);

    const tipsBefore = runCli(cwd, home, ["tips"]);
    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");
    expect(tipsBefore.stdout).toContain("bkit plans unreviewed");

    write(cwd, reasonFile, "Reviewed and confirmed by owner.\n");
    const confirmed = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--q=1",
      "--confirm",
      `--reason-file=${reasonFile}`,
    ]);
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const pendingAfter = runCliJson(cwd, home, [
      "decisions",
      "pending",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(pendingAfter.code, pendingAfter.stderr).toBe(0);
    expect(pendingAfter.json?.count).toBe(0);

    const tipsAfter = runCli(cwd, home, ["tips"]);
    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
  });

  it("workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row", () => {
    const { cwd, home } = gitRepo("bkit-plans-handtick-");
    const fid = "909-handtick";
    const month = "202612";
    const planFile = `docs/plans/${month}/${fid}-plan.md`;
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const summaryFile = `${logDir}/build-summary.md`;

    write(
      cwd,
      planFile,
      [
        "# Hand-Ticked Plan",
        "",
        "## 👤 ⚠️ Acceptance Scenario",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Acceptance Scenario confirmed**",
        "",
        "## 👤 ⚠️ Breaking Changes & Naming Review",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Breaking Changes confirmed**",
        "",
        "## 👤 ⚠️ Open Questions & Assumptions",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Open Questions confirmed**",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      statusFile,
      jsonl([
        { type: "workflow-started", workflow: "build", at: at(), limits: {} },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-convert",
          status: "DONE",
          verdict: "PASS",
          at: at(),
          artifacts: [planFile],
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-run-tests",
          status: "DONE",
          verdict: "PASS",
          at: at(),
          artifacts: [],
        },
      ]),
    );

    const summarized = runCliJson(cwd, home, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusFile}`,
    ]);
    expect(summarized.code, summarized.stderr).toBe(0);
    expect(summarized.json?.verdict).toBe("CONCERNS");

    const markdown = read(cwd, summaryFile);
    expect(markdown).toContain("Verdict: CONCERNS");
    expect(markdown).toContain("Built from a plan you haven't reviewed");
    expect(markdown).toContain("## Decisions Taken Without You");
  });

  it("worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply", () => {
    const { cwd, home, git } = gitRepo("bkit-plans-wt-");
    const wtRel = ".worktrees/909-wt";
    const wtAbs = path.join(cwd, wtRel);
    git("worktree", "add", "-q", "-b", "feat/909-wt", wtRel);

    const fid = "909-wt";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;
    const reasonFile = `${logDir}/owner-reason.md`;

    write(
      wtAbs,
      statusFile,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: at(),
          limits: { "build.plan": { ask: false, max: 1 } },
        },
      ]),
    );
    write(wtAbs, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=worker",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);

    const unreviewedBefore = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewedBefore.code, unreviewedBefore.stderr).toBe(0);
    expect(unreviewedBefore.json?.count).toBe(1);
    const listed = unreviewedBefore.json?.plans as Array<{ fid: string; worktree: string | null }>;
    expect(listed[0]?.fid).toBe(fid);

    const tipsBefore = runCli(cwd, home, ["tips"]);
    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");

    write(wtAbs, reasonFile, "Owner reviewed in worktree.\n");
    const confirmed = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--q=1",
      "--confirm",
      `--reason-file=${reasonFile}`,
    ]);
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const unreviewedAfter = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewedAfter.code, unreviewedAfter.stderr).toBe(0);
    expect(unreviewedAfter.json?.count).toBe(0);

    const tipsAfter = runCli(cwd, home, ["tips"]);
    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
  });

  it("running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl", () => {
    const { cwd, home, git } = gitRepo("bkit-plans-wt-rel-");
    const wtRel = ".worktrees/909-wt";
    const wtAbs = path.join(cwd, wtRel);
    git("worktree", "add", "-q", "-b", "feat/909-wt-rel", wtRel);

    const fid = "909-wt";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;

    write(
      wtAbs,
      statusFile,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: at(),
          limits: { "build.plan": { ask: false, max: 1 } },
        },
      ]),
    );
    write(wtAbs, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=worker",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);

    const unreviewed = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewed.code, unreviewed.stderr).toBe(0);
    const listed = unreviewed.json?.plans as Array<{ fid: string; command: string }>;
    expect(listed).toHaveLength(1);

    const parsed = spawnSync("sh", ["-c", `set -- ${listed[0]!.command}; printf '%s\\n' "$@"`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.trimEnd().split("\n");
    expect(argv[0]).toBe("bkit");

    const confirmed = runCliJson(cwd, home, argv.slice(1));
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const rows = read(wtAbs, statusFile)
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { type?: string; by?: string; file?: string });
    expect(rows.at(-1)).toMatchObject({
      type: "decision-answer",
      by: "owner",
      file: decisionFile,
    });
  });
});

/**
 * A Codex shell for the real CLI: a temporary HOME (`cliEnv(home)`), `CODEX_THREAD_ID` and a
 * temporary `CODEX_HOME` set, every other host's chat variable removed, and a private `TMPDIR`
 * holding the session-start hook record that confirms the host (state dir mode 0700), so the
 * close does not depend on which host program runs the suite.
 */
function codexShell(home: string, codexHome: string, privateTmp: string, thread: string) {
  const stateDir = path.join(privateTmp, `bkit-rules-advisory-${String(process.getuid?.())}`);
  fs.mkdirSync(stateDir, { mode: 0o700 });
  fs.chmodSync(stateDir, 0o700);
  fs.writeFileSync(path.join(stateDir, `${thread}.json`), JSON.stringify({ host: "codex" }));
  const env: NodeJS.ProcessEnv = {
    ...cliEnv(home),
    CODEX_THREAD_ID: thread,
    CODEX_HOME: codexHome,
    TMPDIR: privateTmp,
  };
  for (const name of [
    "CLAUDE_CODE_SESSION_ID",
    "OPENCODE_SESSION_ID",
    "CURSOR_CONVERSATION_ID",
    "ANTIGRAVITY_CONVERSATION_ID",
  ])
    delete env[name];
  return env;
}

function runCliIn(cwd: string, env: NodeJS.ProcessEnv, args: string[]) {
  const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], { cwd, env, encoding: "utf-8" });
  return { code: res.status ?? -1, stdout: res.stdout, stderr: res.stderr };
}

const jsonRows = (text: string) =>
  text
    .trim()
    .split("\n")
    .map((l) => JSON.parse(l) as Record<string, unknown>);

describe("workflows close real-CLI context block", () => {
  it("workflows close from a Codex chat writes a codex context block the stats ledger accepts", () => {
    const { cwd, home } = gitRepo("bkit-codex-close-");
    const codexHome = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-home-")));
    const privateTmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-tmp-")));
    dirs.push(codexHome, privateTmp);
    const thread = "0199a1b2-0000-7000-8000-0000000000c1";
    const fid = "688-codex-close";
    const month = "202612";
    const statusFile = `docs/plans/${month}/logs/${fid}/status.jsonl`;
    const env = codexShell(home, codexHome, privateTmp, thread);

    const started = runCliIn(cwd, env, [
      "workflows",
      "start",
      "--workflow=design",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(started.code, started.stderr).toBe(0);
    const rows = jsonRows(read(cwd, statusFile));
    // The start recorded this chat as a Codex one.
    expect(rows.find((r) => r.type === "session")).toMatchObject({ platform: "codex" });
    // The start row's own time is inside the run whatever the clock does between the two commands.
    const callAt = String(rows.find((r) => r.type === "workflow-started")?.at);
    expect(callAt).toMatch(/^\d{4}-/);

    const line = (type: string, payload: unknown) =>
      JSON.stringify({ timestamp: callAt, type, payload }) + "\n";
    write(
      codexHome,
      `sessions/2026/12/19/rollout-2026-12-19T10-00-00-${thread}.jsonl`,
      line("session_meta", { id: thread, cwd, cli_version: "0.146.0", source: "cli" }) +
        line("turn_context", { turn_id: "t1", cwd, model: "gpt-5.5-codex", effort: "high" }) +
        line("event_msg", {
          type: "token_count",
          info: {
            total_token_usage: { total_tokens: 12_445 },
            last_token_usage: {
              input_tokens: 12_345,
              cached_input_tokens: 2000,
              output_tokens: 100,
              total_tokens: 12_445,
            },
          },
        }),
    );

    const closed = runCliIn(cwd, env, [
      "workflows",
      "close",
      "--workflow=design",
      `--fid=${fid}`,
      `--month=${month}`,
      `--file=${statusFile}`,
      "--record-step",
    ]);
    expect(closed.code, `${closed.stdout}\n${closed.stderr}`).toBe(0);

    const outcome = jsonRows(read(cwd, ".bkit/stats.jsonl")).find((r) => r.kind === "outcome");
    expect(outcome, closed.stderr).toBeTruthy();
    expect(outcome?.context).toEqual({
      host: "codex",
      byAgent: { orchestrator: { peak: 12_345, runs: 1 } },
    });
  });
});

describe("workflows start", () => {
  const fid = "1286-rebuilt";
  const month = "202612";
  const logDir = `docs/plans/${month}/logs/${fid}`;
  const statusFile = `${logDir}/status.jsonl`;
  const planFile = `docs/plans/${month}/${fid}-plan.md`;

  const closedBuildRun = (day: string) => [
    { type: "workflow-started", workflow: "build", at: `2026-12-${day}T00:00:00Z`, limits: {} },
    { type: "workflow-done", workflow: "build", at: `2026-12-${day}T01:00:00Z` },
  ];

  const startBuild = (cwd: string, home: string) => {
    const res = runCliJson(cwd, home, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    // Free the lock so the next start in the same test can take it.
    const lock = res.json?.lock as { path?: string } | undefined;
    fs.rmSync(String(lock?.path), { force: true });
    return res;
  };

  const topLevelBuildFiles = (cwd: string) =>
    fs
      .readdirSync(path.join(cwd, logDir))
      .filter((f) => f.startsWith("build-") && fs.statSync(path.join(cwd, logDir, f)).isFile())
      .sort();

  const task = (n: number) => [
    `<!-- bkit:task ${n} start -->`,
    "",
    `- [ ] **TASK ${n}:** Do thing ${n}`,
    `  - **UPDATE:** \`src/t${n}.ts\`: task ${n} code`,
    `  - **DONE WHEN:** task ${n} works`,
    `  - **TEST FIRST:** n/a — docs only`,
    "",
    `<!-- bkit:task ${n} end -->`,
    "",
  ];

  it("a new build run moves the earlier run's build files into build-run-1", () => {
    const { cwd, home } = gitRepo("bkit-start-move-");
    write(cwd, statusFile, jsonl(closedBuildRun("01")));
    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");
    write(cwd, `${logDir}/build-brief-1-1.md`, "brief\n");
    write(cwd, `${logDir}/plan-summary.md`, "plan\n");

    const res = startBuild(cwd, home);

    expect(res.code, res.stderr).toBe(0);
    expect(res.json).toMatchObject({ resumed: false, run: 2 });
    expect(topLevelBuildFiles(cwd)).toEqual([]);
    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1")).sort()).toEqual([
      "build-brief-1-1.md",
      "build-plan-tasks-1-log.md",
    ]);
    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("DONE — TASK 1\n");
    expect(read(cwd, `${logDir}/build-run-1/build-brief-1-1.md`)).toBe("brief\n");
    expect(read(cwd, `${logDir}/plan-summary.md`)).toBe("plan\n");
    expect(fs.existsSync(path.join(cwd, statusFile))).toBe(true);
    const moveLines = res.stderr.split("\n").filter((l) => /build-run-1.*\b2\b/.test(l));
    expect(moveLines).toHaveLength(1);
  });

  it("a resumed build run moves nothing", () => {
    const { cwd, home } = gitRepo("bkit-start-resume-");
    write(cwd, statusFile, jsonl(closedBuildRun("01")));
    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");

    const second = startBuild(cwd, home);
    expect(second.code, second.stderr).toBe(0);
    expect(second.json).toMatchObject({ resumed: false, run: 2 });
    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("DONE — TASK 1\n");

    // The second run is open and writes its own files.
    write(cwd, `${logDir}/build-brief-1-1.md`, "run 2 brief\n");
    const resumed = startBuild(cwd, home);

    expect(resumed.code, resumed.stderr).toBe(0);
    expect(resumed.json).toMatchObject({ resumed: true, run: 2 });
    expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md"]);
    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual([
      "build-plan-tasks-1-log.md",
    ]);
    expect(fs.existsSync(path.join(cwd, logDir, "build-run-2"))).toBe(false);
  });

  it("a third run moves run 2's files into build-run-2", () => {
    const { cwd, home } = gitRepo("bkit-start-third-");
    write(cwd, statusFile, jsonl([...closedBuildRun("01"), ...closedBuildRun("10")]));
    write(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`, "run 1 log\n");
    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "run 2 log\n");
    write(cwd, `${logDir}/build-summary.md`, "run 2 summary\n");

    const res = startBuild(cwd, home);

    expect(res.code, res.stderr).toBe(0);
    expect(res.json).toMatchObject({ resumed: false, run: 3 });
    expect(topLevelBuildFiles(cwd)).toEqual([]);
    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-2")).sort()).toEqual([
      "build-plan-tasks-1-log.md",
      "build-summary.md",
    ]);
    expect(read(cwd, `${logDir}/build-run-2/build-plan-tasks-1-log.md`)).toBe("run 2 log\n");
    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual([
      "build-plan-tasks-1-log.md",
    ]);
    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("run 1 log\n");
  });

  it("a name clash in build-run-n fails the start and moves nothing", () => {
    const { cwd, home } = gitRepo("bkit-start-clash-");
    const before = jsonl(closedBuildRun("01"));
    write(cwd, statusFile, before);
    write(cwd, `${logDir}/build-brief-1-1.md`, "top level\n");
    write(cwd, `${logDir}/build-summary.md`, "summary\n");
    write(cwd, `${logDir}/build-run-1/build-brief-1-1.md`, "already archived\n");

    const res = startBuild(cwd, home);

    expect(res.code).not.toBe(0);
    expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md", "build-summary.md"]);
    expect(read(cwd, `${logDir}/build-brief-1-1.md`)).toBe("top level\n");
    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual(["build-brief-1-1.md"]);
    expect(read(cwd, `${logDir}/build-run-1/build-brief-1-1.md`)).toBe("already archived\n");
    expect(read(cwd, statusFile)).toBe(before);
  });

  it("context brief --next returns group 1 after the move", () => {
    const { cwd, home } = gitRepo("bkit-start-brief-");
    write(
      cwd,
      planFile,
      [
        "# Rebuilt Plan",
        "",
        "## Agent Execution Runbook",
        "",
        "<!-- bkit:group 1 start -->",
        "",
        "### GROUP 1: First",
        "",
        ...task(1),
        ...task(2),
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    write(cwd, statusFile, jsonl(closedBuildRun("01")));
    // The earlier run's log reuses the new plan's task numbers.
    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\nDONE — TASK 2\n");

    const started = startBuild(cwd, home);
    expect(started.code, started.stderr).toBe(0);

    const brief = runCliJson(cwd, home, [
      "context",
      "brief",
      `--plan=${planFile}`,
      "--next",
      `--dir=${logDir}`,
    ]);

    expect(brief.code, brief.stderr).toBe(0);
    expect(brief.json).toMatchObject({ group: 1, tasks: [1, 2] });
  });
});

describe("plan ask settings real-CLI integration", () => {
  const fid = "1335-plan-ask";
  const month = "202612";
  const logDir = `docs/plans/${month}/logs/${fid}`;
  const statusPath = `${logDir}/status.jsonl`;
  const attended = { BKIT_RUNTIME: "LOCAL" };

  const cli = (
    cwd: string,
    home: string,
    args: string[],
    env: Record<string, string> = attended,
  ) => {
    const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
      cwd,
      env: { ...cliEnv(home), ...env },
      encoding: "utf-8",
    });
    const out = (res.stdout ?? "").trim();
    return {
      code: res.status ?? -1,
      stdout: res.stdout ?? "",
      stderr: res.stderr ?? "",
      json: out.startsWith("{") ? (JSON.parse(out) as Record<string, any>) : null,
    };
  };

  const setPackage = (
    cwd: string,
    build: Record<string, unknown>,
    ship?: Record<string, unknown>,
  ) =>
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "plan-ask-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          workflows: { build, ...(ship === undefined ? {} : { ship }) },
        },
      }),
    );

  const startedRow = (workflow: string, limits: Record<string, unknown>, day = "01") => ({
    type: "workflow-started",
    workflow,
    at: `2026-12-${day}T00:00:00Z`,
    limits,
  });

  const maxOf = (cwd: string, home: string, extra: string[] = [], env?: Record<string, string>) =>
    cli(
      cwd,
      home,
      [
        "counters",
        "max",
        "--point=build.plan",
        `--file=${statusPath}`,
        "--workflow=build",
        ...extra,
      ],
      env,
    );

  it("plan max preserves legacy and ask-only frozen booleans", () => {
    const { cwd, home } = gitRepo("bkit-plan-ask-frozen-");
    // The saved boolean wins in each shape even though the package says the opposite.
    for (const [limits, packageAsk, expected] of [
      [{ "build.plan": { ask: false, max: 1 } }, true, false],
      [{ "build.plan": { ask: true, max: 1 } }, false, true],
      [{ "build.plan": { ask: false } }, true, false],
      [{ "build.plan": { ask: true } }, false, true],
    ] as const) {
      setPackage(cwd, { plan: { ask: packageAsk, maxAttempts: 7 } });
      write(cwd, statusPath, jsonl([startedRow("build", limits)]));
      const res = maxOf(cwd, home);
      expect(res.code, res.stderr).toBe(0);
      expect(res.json).toMatchObject({ ask: expected, limitsFrom: "run" });
      for (const key of ["value", "max", "allowance", "grants"])
        expect(res.json, key).not.toHaveProperty(key);
    }
  });

  it("all-points max emits ask-only plan alongside numeric loop allowances", () => {
    const { cwd, home } = gitRepo("bkit-plan-ask-all-");
    setPackage(
      cwd,
      { plan: { ask: true, maxAttempts: 9 }, verify: { ask: false, maxAttempts: 3 } },
      { merge: { ask: false, maxAttempts: 4 } },
    );
    const all = cli(cwd, home, ["counters", "max"]);
    expect(all.code, all.stderr).toBe(0);
    const points = all.json?.points as Record<string, Record<string, unknown>>;
    expect(points["build.plan"]).toEqual({ ask: true });
    expect(points["build.verify"]).toEqual({ ask: false, max: 3 });
    expect(points["design.grill"]).toEqual({ ask: true, max: 6 });
    expect(points["ship.merge"]).toEqual({ ask: false, max: 4 });

    // ship.merge as the ship run froze it: allowance, grants and ask come from the status file.
    write(
      cwd,
      statusPath,
      jsonl([
        startedRow("ship", { "ship.merge": { ask: true, max: 3 } }),
        {
          type: "allowance-granted",
          workflow: "ship",
          point: "ship.merge",
          at: "2026-12-01T00:10:00Z",
        },
      ]),
    );
    const merge = cli(cwd, home, [
      "counters",
      "max",
      "--point=ship.merge",
      `--file=${statusPath}`,
      "--workflow=ship",
    ]);
    expect(merge.code, merge.stderr).toBe(0);
    expect(merge.json).toMatchObject({
      value: 6,
      ask: true,
      limitsFrom: "run",
      grants: 1,
      allowance: 3,
    });
  });

  it("numeric route and grant reject ask-only plan without allowance writes", () => {
    const { cwd, home } = gitRepo("bkit-plan-ask-reject-");
    setPackage(cwd, { plan: { ask: true } });
    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true } })]));
    const before = fs.readFileSync(path.join(cwd, statusPath));
    const common = ["--name=PLAN_ATTEMPT", "--value=1", "--point=build.plan"];
    const inRun = [`--file=${statusPath}`, "--workflow=build"];
    for (const args of [
      ["counters", "route", ...common, ...inRun, "--continue=next", "--exceeded=stop"],
      ["counters", "route", ...common, "--continue=next", "--exceeded=stop"],
      ["counters", "grant", ...common, ...inRun],
    ]) {
      const res = cli(cwd, home, args);
      expect(res.code, args.join(" ")).toBe(2);
      expect(res.stdout).not.toMatch(/"(exceeded|granted|next)"/);
      expect(fs.readFileSync(path.join(cwd, statusPath)).equals(before)).toBe(true);
    }
    expect(read(cwd, statusPath)).not.toContain("allowance-granted");
  });

  it("malformed plan ask advisory prints ask-only default and ignores retired limit", () => {
    const { cwd } = gitRepo("bkit-plan-ask-advisory-");
    setPackage(cwd, { plan: { ask: "yes", maxAttempts: "many" } });
    const finding = detectInvalidAskSettings(cwd);
    expect(finding?.id).toBe("bkit-ask-settings-invalid");
    expect(finding?.detect).toContain("bkit.workflows.build.plan.ask");
    expect(finding?.detect).not.toContain("maxAttempts");
    expect(finding?.action).toContain('`bkit.workflows.build.plan` (default `{ "ask": true }`)');
    expect(`${finding?.detect} ${finding?.action}`).not.toMatch(/maxAttempts|undefined/);
  });

  it("valid plan ask with invalid retired limit emits no finding", () => {
    const { cwd } = gitRepo("bkit-plan-ask-retired-");
    setPackage(cwd, { plan: { ask: false, maxAttempts: "many" } });
    expect(detectInvalidAskSettings(cwd)).toBeNull();
    setPackage(cwd, { plan: { ask: true, maxAttempts: 0 } });
    expect(detectInvalidAskSettings(cwd)).toBeNull();
  });

  it("plan counters read new old-run and old-package ask values", () => {
    const { cwd, home } = gitRepo("bkit-plan-ask-read-");
    // Old package key, no run: the ask is read and no retry allowance is printed.
    for (const ask of [true, false]) {
      setPackage(cwd, { plan: { ask, maxAttempts: 5 } });
      const res = cli(cwd, home, ["counters", "max", "--point=build.plan"]);
      expect(res.code, res.stderr).toBe(0);
      expect(res.json).toMatchObject({ ask, limitsFrom: "package.json" });
      expect(res.json).not.toHaveProperty("value");
      expect(res.json).not.toHaveProperty("allowance");
    }
    // A run started now keeps its ask after the package changes.
    setPackage(cwd, { plan: { ask: false } });
    write(cwd, statusPath, "");
    const start = cli(cwd, home, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(start.code, start.stderr).toBe(0);
    fs.rmSync(String((start.json?.lock as { path?: string } | undefined)?.path), { force: true });
    setPackage(cwd, { plan: { ask: true } });
    const frozen = maxOf(cwd, home);
    expect(frozen.json).toMatchObject({ ask: false, limitsFrom: "run" });
    expect(frozen.json).not.toHaveProperty("value");
    // A legacy row that saved max 1 still gives its ask.
    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: false, max: 1 } })]));
    const legacy = maxOf(cwd, home);
    expect(legacy.json).toMatchObject({ ask: false, limitsFrom: "run" });
    expect(legacy.json).not.toHaveProperty("value");
  });

  it("new and resumed plan runs freeze ask independently of package edits and headless override", () => {
    const { cwd, home } = gitRepo("bkit-plan-ask-resume-");
    const start = () => {
      const res = cli(cwd, home, [
        "workflows",
        "start",
        "--workflow=build",
        `--fid=${fid}`,
        `--month=${month}`,
      ]);
      fs.rmSync(String((res.json?.lock as { path?: string } | undefined)?.path), { force: true });
      return res;
    };
    const rows = () =>
      read(cwd, statusPath)
        .split("\n")
        .filter((l) => l !== "")
        .map((l) => JSON.parse(l) as Record<string, any>);

    // New run: the row holds ask only, even with a retired limit in the package.
    setPackage(cwd, { plan: { ask: false, maxAttempts: 5 } });
    write(cwd, statusPath, "");
    const first = start();
    expect(first.code, first.stderr).toBe(0);
    expect(first.json).toMatchObject({ resumed: false });
    const begun = rows().find((r) => r.type === "workflow-started");
    expect(begun?.limits?.["build.plan"]).toEqual({ ask: false });

    // Resume after the package flips: no new row, the saved ask stays.
    setPackage(cwd, { plan: { ask: true } });
    const savedStart = rows().filter((r) => r.type === "workflow-started");
    expect(savedStart).toHaveLength(1);
    const second = start();
    expect(second.json).toMatchObject({ resumed: true });
    // A resume may append a session row; the saved workflow-started row stays as it was.
    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(savedStart);
    expect(savedStart[0]?.limits?.["build.plan"]).toEqual({ ask: false });
    expect(maxOf(cwd, home).json).toMatchObject({ ask: false, limitsFrom: "run" });

    // A resumed legacy row keeps its saved ask against the package too.
    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true, max: 1 } })]));
    setPackage(cwd, { plan: { ask: false } });
    const legacyStart = rows().filter((r) => r.type === "workflow-started");
    expect(legacyStart).toHaveLength(1);
    expect(start().json).toMatchObject({ resumed: true });
    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(legacyStart);
    expect(maxOf(cwd, home).json).toMatchObject({ ask: true });

    // Headless never asks, whatever the run saved.
    const headless = maxOf(cwd, home, [], { BKIT_RUNTIME: "GITHUB_ACTION" });
    expect(headless.json).toMatchObject({ ask: false });
  });

  it("owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits", () => {
    const { cwd, home } = gitRepo("bkit-1155-plan-review-");
    const runFid = "1155-ci";
    const runMonth = "202612";
    const planFile = `docs/plans/${runMonth}/${runFid}-plan.md`;
    const logDir = `docs/plans/${runMonth}/logs/${runFid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;

    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "demo",
        private: true,
        bkit: {
          tracker: { default: "none" },
          workflows: { build: { plan: { ask: false } } },
        },
      }),
    );

    write(
      cwd,
      planFile,
      [
        "# CI Cache Plan",
        "",
        "### Narrative",
        "Add caching to the CI workflow.",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
        "## Agent Execution Runbook",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: CI",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Update CI workflow",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );

    const started = runCliJson(cwd, home, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${runFid}`,
      `--month=${runMonth}`,
    ]);
    expect(started.code, started.stderr).toBe(0);
    fs.rmSync(String((started.json?.lock as { path?: string } | undefined)?.path), { force: true });

    // Step 4: plans summary surfaces unticked Sensitive-file changes.
    const summaryBefore = runCliJson(cwd, home, [
      "plans",
      "summary",
      `--plan=${planFile}`,
      `--status=${statusFile}`,
      `--decision-file=${decisionFile}`,
    ]);
    expect(summaryBefore.code, summaryBefore.stderr).toBe(0);
    expect(summaryBefore.json?.reviewed).toBe(false);
    expect(summaryBefore.json?.sensitiveConfirmed).toBe(false);
    expect(summaryBefore.json?.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(summaryBefore.json?.sensitiveChanges).toContain("add cache step");

    // Step 4 PLAN_REVIEW pause listing the sensitive-file change.
    const sensitivePauseText = [
      "Question: PLAN_REVIEW",
      "From: plan",
      "Pause step: 4",
      `Plan: ${planFile}`,
      "",
      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
      "A) Accept — the plan is built and the listed sensitive-file changes are approved",
      "B) Stop — the run ends here with a handover; the next run resumes here",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      "",
    ].join("\n");
    write(cwd, decisionFile, sensitivePauseText);
    expect(runCliJson(cwd, home, ["decisions", "counts", `--decision=${decisionFile}`]).code).toBe(
      0,
    );

    // Worker auto-accept must be refused even with build.plan.ask = false.
    const workerAttempt = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=worker",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(workerAttempt.code).not.toBe(0);
    expect(workerAttempt.json?.hardBlockers).toEqual([1]);
    expect(workerAttempt.json?.applied).toEqual([]);

    // Owner records Accept on PLAN_REVIEW.
    const ownerApply = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--answer=Q1=A",
    ]);
    expect(ownerApply.code, ownerApply.stderr).toBe(0);

    // Steps 7/9/14 read verified owner-approved sensitive-file changes.
    const answers = runCliJson(cwd, home, ["decisions", "answers", `--file=${decisionFile}`]);
    expect(answers.code, answers.stderr).toBe(0);
    expect(answers.json?.status).toBe("DECIDED");
    expect(answers.json?.approvedSensitive).toContain(".github/workflows/ci.yml");
    expect(answers.json?.approvedSensitive).toContain("add cache step");
    expect(answers.json?.approvedSensitive).not.toContain(".github/workflows/release.yml");

    // Resume preserves owner PLAN_REVIEW approval without mutating the unticked checkbox.
    const resumed = runCliJson(cwd, home, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${runFid}`,
      `--month=${runMonth}`,
    ]);
    expect(resumed.code, resumed.stderr).toBe(0);
    expect(resumed.json?.resumed).toBe(true);
    fs.rmSync(String((resumed.json?.lock as { path?: string } | undefined)?.path), { force: true });

    const summaryAfter = runCliJson(cwd, home, [
      "plans",
      "summary",
      `--plan=${planFile}`,
      `--status=${statusFile}`,
      `--decision-file=${decisionFile}`,
    ]);
    expect(summaryAfter.code, summaryAfter.stderr).toBe(0);
    expect(summaryAfter.json?.reviewed).toBe(true);
    expect(summaryAfter.json?.sensitiveConfirmed).toBe(false);

    const answersAfterResume = runCliJson(cwd, home, [
      "decisions",
      "answers",
      `--file=${decisionFile}`,
    ]);
    expect(answersAfterResume.code, answersAfterResume.stderr).toBe(0);
    expect(answersAfterResume.json?.approvedSensitive).toBe(answers.json?.approvedSensitive);

    // Generic PLAN_REVIEW omitting listed sensitive changes is refused and never authorizes sensitive edits.
    const genericFile = `${logDir}/build-decision-1-2.md`;
    write(cwd, genericFile, planReviewPauseMarkdown());
    expect(runCliJson(cwd, home, ["decisions", "counts", `--decision=${genericFile}`]).code).toBe(
      0,
    );
    const genericApply = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${genericFile}`,
      "--answer=Q1=A",
    ]);
    expect(genericApply.code).toBe(6);
    expect(genericApply.json?.problem).toContain("unticked Sensitive-file changes");
    const genericAnswers = runCliJson(cwd, home, ["decisions", "answers", `--file=${genericFile}`]);
    expect(genericAnswers.code, genericAnswers.stderr).toBe(0);
    expect(genericAnswers.json?.approvedSensitive).toBeFalsy();

    // Preserved ticked-checkbox route continues to report sensitiveConfirmed = true.
    const tickedPlanFile = `docs/plans/${runMonth}/${runFid}-ticked-plan.md`;
    write(
      cwd,
      tickedPlanFile,
      read(cwd, planFile).replace(
        "- [ ] **Breaking Changes confirmed**",
        "- [x] **Breaking Changes confirmed**",
      ),
    );
    const tickedSummary = runCliJson(cwd, home, [
      "plans",
      "summary",
      `--plan=${tickedPlanFile}`,
      `--status=${statusFile}`,
    ]);
    expect(tickedSummary.code, tickedSummary.stderr).toBe(0);
    expect(tickedSummary.json?.sensitiveConfirmed).toBe(true);
    expect(tickedSummary.json?.sensitiveChanges).toContain(".github/workflows/ci.yml");
  });
});

describe("bkit workflows start through the built CLI", () => {
  const BUILT = path.resolve(__dirname, "../../../../../dist/cli.js");
  const CSV_FID = "101-export-csv-report";

  /** One built-CLI call; the env carries the `gh` stub `startRepo` put on PATH. */
  function built(cwd: string, argv: string[]) {
    const res = spawnSync("node", [BUILT, ...argv, "--json"], { cwd, encoding: "utf-8" });
    return {
      code: res.status,
      err: res.stderr,
      json: res.stdout.trim() ? JSON.parse(res.stdout) : undefined,
    };
  }

  /** Everything a refused start must leave as it was. */
  const gitState = (cwd: string) => ({
    head: git(cwd, "rev-parse", "HEAD"),
    branch: git(cwd, "branch", "--show-current"),
    refs: git(cwd, "for-each-ref", "--format=%(refname) %(objectname)", "refs/heads"),
    worktrees: git(cwd, "worktree", "list", "--porcelain"),
    status: git(cwd, "status", "--porcelain"),
  });

  const openedRows = (file: string) =>
    fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .filter((line) => line.includes('"workflow-started"'));

  it("workflows start drives an ask-then-go start opens the run and resumes it in a real git repo", () => {
    const t = startRepo();
    const s = t.session("design", "/bkit-design #101 #102");

    const ask = built(t.cwd, s.argv());
    expect(ask.code, ask.err).toBe(0);
    expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-ambiguous" });
    expect(ask.json.question).toContain("**Q1 — Issue:**");
    expect(t.locks()).toEqual([]);

    s.write("owner-answer.md", "A\n");
    const answered = s.argv(`--answer-file=${path.join(s.dir, "owner-answer.md")}`);
    const go = built(t.cwd, answered);
    expect(go.code, go.err).toBe(0);
    expect(go.json).toMatchObject({ route: "go", issueId: "101", fid: CSV_FID });
    expect(git(t.cwd, "worktree", "list")).toContain(go.json.worktreePath);
    expect(go.json.worktreePath).not.toBe(t.cwd);
    expect(openedRows(go.json.file)).toHaveLength(1);
    expect(t.locks()).toHaveLength(1);
    expect(fs.readFileSync(s.promptFile, "utf-8")).toBe("/bkit-design #101 #102\n");

    const resumed = built(t.cwd, answered);
    expect(resumed.code, resumed.err).toBe(0);
    expect(resumed.json).toMatchObject({
      route: "go",
      resumed: true,
      fid: CSV_FID,
      lockToken: go.json.lockToken,
    });
    expect(openedRows(go.json.file)).toHaveLength(1);
  }, 120_000);

  it("workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held", () => {
    const onDev = startRepo();
    const shipping = onDev.session("ship", "/bkit-ship #101 branch=dev");
    const beforeShip = gitState(onDev.cwd);
    const refused = built(onDev.cwd, shipping.argv());
    expect(refused.code, refused.err).toBe(0);
    expect(refused.json.route).toBe("stop");
    expect(refused.json.message).toBeTruthy();
    expect(onDev.locks()).toEqual([]);
    expect(gitState(onDev.cwd)).toEqual(beforeShip);

    const busy = startRepo();
    const holder = acquireWorkflowLock({
      cwd: busy.cwd,
      workflow: "build",
      fid: CSV_FID,
      log: () => undefined,
    });
    const designing = busy.session("design", "/bkit-design #101");
    const beforeBusy = gitState(busy.cwd);
    const lock = fs.readFileSync(holder.path, "utf-8");
    const held = built(busy.cwd, designing.argv());
    expect(held.code, held.err).toBe(0);
    expect(held.json.route).toBe("stop");
    expect(held.json.message).toBeTruthy();
    expect(busy.locks()).toHaveLength(1);
    expect(fs.readFileSync(holder.path, "utf-8")).toBe(lock);
    expect(gitState(busy.cwd)).toEqual(beforeBusy);
  }, 120_000);
});
