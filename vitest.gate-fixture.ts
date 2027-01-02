import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach } from "vitest";

/** Consumer scripts run normally; the package-manager boundary stays offline. */
export function useGateRunner(marker?: string): void {
  let directory = "";
  let savedPath: string | undefined;
  let savedMarker: string | undefined;
  beforeEach(() => {
    savedPath = process.env.PATH;
    savedMarker = process.env.BKIT_TEST_GATE_MARKER;
    if (marker === undefined) delete process.env.BKIT_TEST_GATE_MARKER;
    else process.env.BKIT_TEST_GATE_MARKER = marker;
    directory = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gate-runner-"));
    fs.symlinkSync(
      fileURLToPath(new URL("./tests/fixtures/gates/pnpm.cjs", import.meta.url)),
      path.join(directory, "pnpm"),
    );
    process.env.PATH = `${directory}${path.delimiter}${savedPath ?? ""}`;
  });
  afterEach(() => {
    process.env.PATH = savedPath;
    if (savedMarker === undefined) delete process.env.BKIT_TEST_GATE_MARKER;
    else process.env.BKIT_TEST_GATE_MARKER = savedMarker;
    fs.rmSync(directory, { recursive: true, force: true });
  });
}

/**
 * Write a stand-in `direnv` into `dir` and return `dir`, for the front of `PATH`. It answers
 * `direnv exec . <command>` like the real one: it sources `.envrc`, and refuses with exit 1 while
 * the folder holds a `.envrc-untrusted` file.
 */
export function stubDirenv(dir: string): string {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "direnv"),
    [
      "#!/bin/sh",
      "if [ -e .envrc-untrusted ]; then",
      '  echo "direnv: error $PWD/.envrc is blocked. Run \\`direnv allow\\` to approve its content" >&2',
      "  exit 1",
      "fi",
      "shift 2",
      ". ./.envrc",
      'exec "$@"',
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  return dir;
}

/** A minimal consumer still declares gates and verifies it is inside its checkout. */
export const gatePackage = {
  scripts: {
    "bkit:gate:min": "git rev-parse --verify HEAD >/dev/null",
    "bkit:gate:static-unit": "git rev-parse --verify HEAD >/dev/null",
  },
};
