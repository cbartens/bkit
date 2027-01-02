#!/usr/bin/env node
// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
/**
 * bkit-test-file.mjs — bkit's own `bkit:test:file`: runs the test files named as arguments with
 * the runner their kind needs, and writes one JUnit report to $BKIT_TEST_REPORT when it is set.
 *   .bats → bats (its junit report.xml is moved to $BKIT_TEST_REPORT)
 *   .mjs  → node --test (spec to stdout, junit to $BKIT_TEST_REPORT)
 *   other → vitest run (default + junit reporters)
 * Exit: the runner's exit code; 2 = no file named, or files that need more than one runner.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { batsTestTimeoutSeconds, nodeTestLimitArgs } from "./bkit-test-limits.mjs";
import { startCommand } from "./bkit-test-powers.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);

export const kindOf = (file) =>
  file.endsWith(".bats") ? "bats" : file.endsWith(".mjs") ? "node" : "vitest";

/**
 * Build the runner command for one batch of same-kind test files, shared by `bkit:test:file`
 * and `scripts/gate/bkit-gate-changed.mjs`. When `report` is non-empty, the runner writes JUnit
 * XML there and `finish()` finalizes any temporary directory (needed by bats).
 */
export function runnerCommand(kind, files, { report = "", passWithNoTests = false } = {}) {
  if (kind === "bats") {
    const env = {
      ...process.env,
      BATS_TEST_TIMEOUT: process.env.BATS_TEST_TIMEOUT || String(batsTestTimeoutSeconds()),
    };
    if (!report) return { cmd: bin("bats"), args: [...files], env };
    fs.mkdirSync(path.dirname(report), { recursive: true });
    const out = fs.mkdtempSync(path.join(path.dirname(report), "bats-"));
    return {
      cmd: bin("bats"),
      args: ["--report-formatter", "junit", "--output", out, ...files],
      env,
      finish: () => {
        const xml = path.join(out, "report.xml");
        if (fs.existsSync(xml)) fs.renameSync(xml, report);
        fs.rmSync(out, { recursive: true, force: true });
      },
    };
  }
  if (kind === "node") {
    if (report) fs.mkdirSync(path.dirname(report), { recursive: true });
    // Clear NODE_TEST_CONTEXT so a nested `node --test` still runs its own reporters and writes JUnit.
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    return {
      cmd: process.execPath,
      args: [
        "--test",
        "--import=tsx",
        ...nodeTestLimitArgs(),
        ...(report
          ? [
              "--test-reporter=spec",
              "--test-reporter-destination=stdout",
              "--test-reporter=junit",
              `--test-reporter-destination=${report}`,
            ]
          : []),
        ...files,
      ],
      env,
    };
  }
  if (report) fs.mkdirSync(path.dirname(report), { recursive: true });
  return {
    cmd: bin("vitest"),
    args: [
      "run",
      ...(passWithNoTests ? ["--passWithNoTests"] : []),
      ...(report ? ["--reporter=default", "--reporter=junit", `--outputFile.junit=${report}`] : []),
      ...files,
    ],
    env: process.env,
  };
}

function runCli() {
  const files = process.argv.slice(2);
  const kinds = [...new Set(files.map(kindOf))];
  if (kinds.length !== 1) {
    console.error(
      files.length === 0
        ? "bkit:test:file: name the test file to run"
        : `bkit:test:file: ${files.join(" ")} need ${kinds.join(" + ")} — name files of one runner per run`,
    );
    process.exit(2);
  }
  const spec = runnerCommand(kinds[0], files, { report: process.env.BKIT_TEST_REPORT || "" });
  const { cmd, args } = kinds[0] === "vitest" ? startCommand(spec.cmd, spec.args) : spec;
  const res = spawnSync(cmd, args, { stdio: "inherit", env: spec.env });
  spec.finish?.();
  if (res.error) {
    console.error(`bkit:test:file: ${cmd} could not run — ${res.error.message}`);
    process.exit(127);
  }
  process.exit(res.status ?? 1);
}

if (
  process.argv[1] &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
) {
  runCli();
}
