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
