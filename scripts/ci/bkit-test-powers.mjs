#!/usr/bin/env node
// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
/**
 * bkit-test-powers.mjs — starts bkit's own tests without `root`'s two file-permission powers, so
 * that a test which makes a file unreadable or a folder read-only sees the refusal it expects.
 *   node scripts/ci/bkit-test-powers.mjs <command> [args...]
 * On Linux, as `root`, with `setpriv` on PATH, the command starts under `setpriv`; everywhere else
 * it starts unchanged. Exit: the command's exit code; 2 = no command named.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DROPPED = "-dac_override,-dac_read_search";

const onPath = (name) =>
  (process.env.PATH ?? "").split(path.delimiter).some((dir) => {
    const stat = fs.statSync(path.join(dir || ".", name), { throwIfNoEntry: false });
    return Boolean(stat?.isFile() && stat.mode & 0o111);
  });

const thisSystem = () => ({
  platform: process.platform,
  uid: process.getuid?.(),
  hasSetpriv: onPath("setpriv"),
});

/** The `{ cmd, args }` that starts `cmd` with `args` on `system`. */
export function startCommand(cmd, args, system = thisSystem()) {
  if (system.platform !== "linux" || system.uid !== 0 || !system.hasSetpriv) return { cmd, args };
  return {
    cmd: "setpriv",
    args: [`--inh-caps=${DROPPED}`, `--bounding-set=${DROPPED}`, cmd, ...args],
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...commandArgs] = process.argv.slice(2);
  if (!command) {
    console.error("bkit-test-powers: name a command to run");
    process.exit(2);
  }
  const { runAwake } = await import("./bkit-test-awake.mjs");
  const { cmd, args } = startCommand(command, commandArgs);
  process.exitCode = await runAwake(cmd, args);
}
