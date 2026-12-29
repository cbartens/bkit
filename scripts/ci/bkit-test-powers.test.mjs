// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
// Each test imports the script itself, so a missing script fails the named test.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const args = ["run", "a file.test.ts"];

test("starts the tests without the file-permission powers when it runs as root on Linux", async () => {
  const { startCommand } = await import("./bkit-test-powers.mjs");

  assert.deepEqual(startCommand("vitest", args, { platform: "linux", uid: 0, hasSetpriv: true }), {
    cmd: "setpriv",
    args: [
      "--inh-caps=-dac_override,-dac_read_search",
      "--bounding-set=-dac_override,-dac_read_search",
      "vitest",
      ...args,
    ],
  });
});

test("leaves the command unchanged for any other user or system", async () => {
  const { startCommand } = await import("./bkit-test-powers.mjs");

  for (const system of [
    { platform: "linux", uid: 1000, hasSetpriv: true },
    { platform: "linux", uid: 0, hasSetpriv: false },
    { platform: "darwin", uid: 0, hasSetpriv: true },
    { platform: "win32", uid: undefined, hasSetpriv: false },
  ]) {
    assert.deepEqual(
      startCommand("vitest", args, system),
      { cmd: "vitest", args },
      JSON.stringify(system),
    );
  }
});

test("starts the command when a PATH folder may not be entered", async () => {
  await import("./bkit-test-powers.mjs");
  const script = fileURLToPath(new URL("./bkit-test-powers.mjs", import.meta.url));
  const dir = mkdtempSync(join(tmpdir(), "powers-path-"));
  // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
  const locked = join(dir, "locked");
  const loop = join(dir, "loop");
  mkdirSync(locked);
  chmodSync(locked, 0o000);
  symlinkSync(loop, loop);
  try {
    const result = spawnSync(
      process.execPath,
      [script, process.execPath, "-e", "process.stdout.write('started')"],
      {
        encoding: "utf8",
        timeout: 8000,
        env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
      },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "started");
  } finally {
    chmodSync(locked, 0o700);
    rmSync(dir, { recursive: true, force: true });
  }
});
