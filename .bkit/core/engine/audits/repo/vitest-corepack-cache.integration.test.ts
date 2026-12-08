// audits/repo/vitest-corepack-cache.integration.test.ts — vitest.setup.ts pins COREPACK_HOME
// from the host cache before redirecting XDG_CACHE_HOME to a temp worker folder, disables
// silent Corepack network/latest fetches, and keeps an explicit COREPACK_HOME untouched.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, expect, it } from "vitest";

const ROOT = process.cwd();
const temps: string[] = [];

afterEach(() => {
  for (const dir of temps.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function runFixture(testBody: string, envOverrides: Record<string, string | undefined>) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-corepack-cache-"));
  temps.push(dir);
  fs.writeFileSync(
    path.join(dir, "vitest.config.mjs"),
    `export default { test: { globals: true, include: ["corepack.test.mjs"], setupFiles: [${JSON.stringify(path.join(ROOT, "vitest.setup.ts"))}] } };\n`,
  );
  fs.writeFileSync(path.join(dir, "corepack.test.mjs"), testBody);

  const env: NodeJS.ProcessEnv = { ...process.env };
  for (const [key, value] of Object.entries(envOverrides)) {
    if (value === undefined) delete env[key];
    else env[key] = value;
  }

  return spawnSync(
    path.join(ROOT, "node_modules/.bin/vitest"),
    ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
    { cwd: ROOT, encoding: "utf-8", timeout: 60_000, env },
  );
}

it("pins COREPACK_HOME from the original XDG_CACHE_HOME and disables network/latest fetches", () => {
  const hostCache = path.join(os.tmpdir(), "bkit-host-xdg-cache-fixture");
  const expectedCorepackHome = path.join(hostCache, "node/corepack");

  const run = runFixture(
    `import * as path from "node:path";
it("preserves host corepack cache while isolating XDG_CACHE_HOME", () => {
  expect(path.basename(path.dirname(process.env.XDG_CACHE_HOME ?? ""))).toMatch(/^bkit-test-xdg-/);
  expect(process.env.COREPACK_HOME).toBe(${JSON.stringify(expectedCorepackHome)});
  expect(process.env.COREPACK_HOME).not.toContain("bkit-test-xdg-");
  expect(process.env.COREPACK_ENABLE_NETWORK).toBe("0");
  expect(process.env.COREPACK_DEFAULT_TO_LATEST).toBe("0");
});
`,
    {
      XDG_CACHE_HOME: hostCache,
      COREPACK_HOME: undefined,
      COREPACK_ENABLE_NETWORK: undefined,
      COREPACK_DEFAULT_TO_LATEST: undefined,
    },
  );

  const output = `${run.stdout}${run.stderr}`;
  expect(run.error, output).toBeUndefined();
  expect(run.status, output).toBe(0);
});

it("preserves an explicit caller-supplied COREPACK_HOME untouched", () => {
  const hostCache = path.join(os.tmpdir(), "bkit-host-xdg-cache-fixture");
  const explicitCorepackHome = path.join(os.tmpdir(), "bkit-explicit-corepack-home");

  const run = runFixture(
    `import * as path from "node:path";
it("keeps caller COREPACK_HOME intact", () => {
  expect(path.basename(path.dirname(process.env.XDG_CACHE_HOME ?? ""))).toMatch(/^bkit-test-xdg-/);
  expect(process.env.COREPACK_HOME).toBe(${JSON.stringify(explicitCorepackHome)});
  expect(process.env.COREPACK_ENABLE_NETWORK).toBe("0");
  expect(process.env.COREPACK_DEFAULT_TO_LATEST).toBe("0");
});
`,
    {
      XDG_CACHE_HOME: hostCache,
      COREPACK_HOME: explicitCorepackHome,
      COREPACK_ENABLE_NETWORK: undefined,
      COREPACK_DEFAULT_TO_LATEST: undefined,
    },
  );

  const output = `${run.stdout}${run.stderr}`;
  expect(run.error, output).toBeUndefined();
  expect(run.status, output).toBe(0);
});

/** Names under `dir` that start with one of `prefixes` (the temp folders the test setup owns). */
function leftovers(dir: string, prefixes: readonly string[]): string[] {
  return fs.readdirSync(dir).filter((name) => prefixes.some((prefix) => name.startsWith(prefix)));
}

it("removes the per-file bkit-test-xdg directory after the test file ends", () => {
  const privateTmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-xdg-cleanup-"));
  temps.push(privateTmp);
  const record = path.join(privateTmp, "recorded-xdg-path.txt");
  const origins = {
    config: path.join(privateTmp, "origin-config"),
    cache: path.join(privateTmp, "origin-cache"),
    mcp: path.join(privateTmp, "origin-mcp.json"),
  };

  const run = runFixture(
    `import * as fs from "node:fs";
import * as path from "node:path";
it("writes into the isolated XDG folders and records where they are", () => {
  const xdg = path.dirname(process.env.XDG_CACHE_HOME ?? "");
  fs.mkdirSync(process.env.XDG_CONFIG_HOME, { recursive: true });
  fs.mkdirSync(process.env.XDG_CACHE_HOME, { recursive: true });
  fs.writeFileSync(path.join(process.env.XDG_CONFIG_HOME, "file"), "x");
  fs.writeFileSync(path.join(process.env.XDG_CACHE_HOME, "file"), "x");
  fs.writeFileSync(${JSON.stringify(record)}, xdg);
});
`,
    {
      TMPDIR: privateTmp,
      XDG_CONFIG_HOME: origins.config,
      XDG_CACHE_HOME: origins.cache,
      BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG: origins.mcp,
    },
  );

  const output = `${run.stdout}${run.stderr}`;
  expect(run.error, output).toBeUndefined();
  expect(run.status, output).toBe(0);
  const xdg = fs.readFileSync(record, "utf-8");
  expect(path.basename(xdg)).toMatch(/^bkit-test-xdg-/);
  expect(fs.existsSync(xdg), `${xdg} survived the run`).toBe(false);
  expect(leftovers(privateTmp, ["bkit-test-xdg-"])).toEqual([]);
});

it("index.integration.test.ts leaves zero bkit-modules-test or bkit-test-xdg directories behind", () => {
  const privateTmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-modules-cleanup-"));
  temps.push(privateTmp);

  const run = spawnSync(
    path.join(ROOT, "node_modules/.bin/vitest"),
    [
      "run",
      ".bkit/core/engine/install/modules/index.integration.test.ts",
      "--testNamePattern=the same set of modules dispatched",
    ],
    { cwd: ROOT, encoding: "utf-8", timeout: 120_000, env: { ...process.env, TMPDIR: privateTmp } },
  );

  const output = `${run.stdout}${run.stderr}`;
  expect(run.error, output).toBeUndefined();
  expect(run.status, output).toBe(0);
  expect(leftovers(privateTmp, ["bkit-modules-test-", "bkit-test-xdg-"])).toEqual([]);
});
