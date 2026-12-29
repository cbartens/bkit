// audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts — vitest.setup.ts stops git from
// searching above the temp folder for a repo.
//
// With TMPDIR inside a checkout, a test's temp folder that is not a repo of its own sits inside
// that checkout, so `git rev-parse --show-toplevel` answers with the checkout and an engine
// command under test appends its rows to the checkout's real ledgers.
// Each probe is a nested Vitest run whose TMPDIR is a folder of a throwaway checkout.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const ROOT = process.cwd();
const temps: string[] = [];

afterEach(() => {
  for (const dir of temps.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

// Records what git answers from a plain temp folder and from a temp folder holding its own repo.
const PROBE = `import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
const top = (cwd) => {
  const res = spawnSync("git", ["rev-parse", "--show-toplevel"], { cwd, encoding: "utf-8" });
  return res.status === 0 ? res.stdout.trim() : null;
};
it("asks git for the repo", () => {
  const plain = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "plain-")));
  const own = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "own-")));
  spawnSync("git", ["init", "-q"], { cwd: own });
  fs.mkdirSync(path.join(own, "sub"));
  fs.writeFileSync(
    process.env.PROBE_RECORD,
    JSON.stringify({ plain: top(plain), own, fromOwnSubfolder: top(path.join(own, "sub")) }),
  );
});
`;

function runProbe(setupFiles: string[]) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-git-ceiling-")));
  temps.push(dir);
  const checkout = path.join(dir, "checkout");
  const innerTmp = path.join(checkout, "tmp");
  const suite = path.join(dir, "suite");
  const record = path.join(dir, "record.json");
  fs.mkdirSync(innerTmp, { recursive: true });
  fs.mkdirSync(suite);
  const init = spawnSync("git", ["init", "-q"], { cwd: checkout, encoding: "utf-8" });
  expect(init.status, init.stderr).toBe(0);
  fs.writeFileSync(
    path.join(suite, "vitest.config.mjs"),
    `export default { test: { globals: true, include: ["probe.test.mjs"], setupFiles: ${JSON.stringify(setupFiles)} } };\n`,
  );
  fs.writeFileSync(path.join(suite, "probe.test.mjs"), PROBE);
  const run = spawnSync(
    path.join(ROOT, "node_modules/.bin/vitest"),
    ["run", "--root", suite, "--config", path.join(suite, "vitest.config.mjs")],
    {
      cwd: ROOT,
      encoding: "utf-8",
      timeout: 60_000,
      env: { ...process.env, TMPDIR: innerTmp, PROBE_RECORD: record },
    },
  );
  const output = `${run.stdout}${run.stderr}`;
  expect(run.error, output).toBeUndefined();
  expect(run.status, output).toBe(0);
  const seen = JSON.parse(fs.readFileSync(record, "utf-8")) as {
    plain: string | null;
    own: string;
    fromOwnSubfolder: string | null;
  };
  return { checkout, seen };
}

describe("a test run whose TMPDIR is inside a checkout", () => {
  it("CONTROL — without vitest.setup.ts, git answers with the checkout from a plain temp folder", () => {
    const { checkout, seen } = runProbe([]);
    expect(seen.plain).toBe(checkout);
  });

  it("finds no repo from a plain temp folder, and still finds a temp folder's own repo", () => {
    const { seen } = runProbe([path.join(ROOT, "vitest.setup.ts")]);
    expect(seen.plain).toBeNull();
    expect(seen.fromOwnSubfolder).toBe(seen.own);
  });
});
