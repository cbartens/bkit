// bkit's own checkout only; never shipped. Run: node --test scripts/gate/bkit-gate-changed.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { planChanged } from "./bkit-gate-changed.mjs";

const script = fileURLToPath(new URL("./bkit-gate-changed.mjs", import.meta.url));
const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));

/**
 * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
 * .gitignore'd paths, so a probe there would never reach the format check.
 */
function scratch(t) {
  const dir = mkdtempSync(join(root, "scripts", "gate", "probe-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

const gate = (files, env = {}) =>
  spawnSync(process.execPath, [script, ...(Array.isArray(files) ? files : [files])], {
    cwd: root,
    encoding: "utf-8",
    env: { ...process.env, ...env },
  });

test("format skips a changed symlink instead of failing on it", (t) => {
  const dir = scratch(t);
  const target = `probe-${process.pid}-target.md`;
  const link = `probe-${process.pid}-link.md`;
  writeFileSync(join(dir, target), "# Probe\n");
  symlinkSync(target, join(dir, link));
  const res = gate(relative(root, join(dir, link)));
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.doesNotMatch(res.stdout + res.stderr, /is a symbolic link/);
});

test("format still fails a changed regular file prettier would rewrite", (t) => {
  const dir = scratch(t);
  const file = `probe-${process.pid}-unformatted.md`;
  writeFileSync(join(dir, file), "#   Probe\n\n\n\n*  item\n");
  const res = gate(relative(root, join(dir, file)));
  assert.equal(res.status, 1, res.stdout + res.stderr);
  assert.match(res.stderr, /failed: format/);
});

test("passes the limit args to the node --test stage", (t) => {
  const dir = scratch(t);
  const probe = join(dir, `probe-${process.pid}-limit.test.mjs`);
  writeFileSync(
    probe,
    'import { test } from "node:test";\n\ntest("limit probe passes", () => {});\n',
  );
  const res = gate(relative(root, probe));
  const out = res.stdout + res.stderr;
  assert.match(out, /named: node --test .*--test-timeout=\d+/, out);
  assert.match(out, /named: node --test .*--test-force-exit/, out);
});

test("a changed workflow or prompt file runs the text ceiling test", () => {
  for (const dir of [".bkit/core/workflows", ".bkit/core/prompts"]) {
    const file = readdirSync(join(root, dir)).find((f) => f.endsWith(".md"));
    const res = gate(`${dir}/${file}`);
    const out = res.stdout + res.stderr;
    assert.match(out, /named: vitest run .*agent-text-ceiling\.test\.ts/, out);
  }
});

test("planChanged widens to the unit suite when Vitest config, setup, or manifest files change", () => {
  for (const file of [
    "vitest.config.ts",
    "vitest.setup.ts",
    "package.json",
    "tsconfig.json",
    "tsconfig.test.json",
  ]) {
    assert.equal(planChanged([file]).fullVitestUnit, true, file);
  }
  assert.equal(
    planChanged([".bkit/core/engine/commands/workflow/tests-changed.ts"]).fullVitestUnit,
    false,
  );
});

test("named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR", (t) => {
  const dir = scratch(t);
  const reports = join(dir, "reports");
  const probe = join(dir, `gate-junit-${process.pid}.test.mjs`);
  writeFileSync(
    probe,
    'import { test } from "node:test";\n\ntest("junit probe passes", () => {});\n',
  );
  const res = gate(relative(root, probe), { BKIT_TEST_REPORT_DIR: reports });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  const xmlFiles = readdirSync(reports).filter((f) => f.startsWith("node-") && f.endsWith(".xml"));
  assert.equal(xmlFiles.length, 1, `expected one node-*.xml report, got ${xmlFiles.join(", ")}`);
  assert.match(readFileSync(join(reports, xmlFiles[0]), "utf-8"), /junit probe passes/);
});
