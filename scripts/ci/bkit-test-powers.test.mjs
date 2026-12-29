// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
// Each test imports the script itself, so a missing script fails the named test.

import assert from "node:assert/strict";
import { test } from "node:test";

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
