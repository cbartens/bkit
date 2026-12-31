// audits/repo/package-json.test.ts — bkit's own package.json manifest invariants (BAR-138; npmjs
// distribution since #408).

import * as fs from "node:fs";
import { spawnSync } from "node:child_process";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { parse as parseYaml } from "yaml";
import { compareSemver } from "../../shared/bkit-latest";

const generationFixtures: string[] = [];
afterEach(() => {
  for (const dir of generationFixtures.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function generationFixture(graphify: boolean, syncFailure: boolean) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-generate-pipeline-"));
  generationFixtures.push(dir);
  const bin = path.join(dir, "bin");
  fs.mkdirSync(bin);
  const dispatcher = path.resolve("tests/fixtures/gh/bin/gh");
  for (const name of ["pnpm", "vitest", "prettier", ...(graphify ? ["graphify"] : [])])
    fs.symlinkSync(dispatcher, path.join(bin, name));
  // The script starts Vitest through bkit's own start script, which needs `node` and these files.
  fs.symlinkSync(process.execPath, path.join(bin, "node"));
  fs.mkdirSync(path.join(dir, "scripts", "ci"), { recursive: true });
  for (const file of ["scripts/ci/bkit-test-powers.mjs", "scripts/ci/bkit-test-awake.mjs"])
    fs.copyFileSync(path.resolve(file), path.join(dir, file));
  const body = path.join(dir, "tool.sh");
  fs.writeFileSync(
    body,
    [
      'printf "%s\\n" "$*" >> calls.txt',
      'case "$*" in',
      '  format|*prettier*--write*|--write*) printf "formatted\\n" > source.txt ;;',
      '  "instructions:sync") [ "$SYNC_FAILURE" != 1 ] || exit 2 ;;',
      '  "bkit upgrade"*) cp source.txt rendered.txt ;;',
      '  run*) printf "%s\\n" "$LOCAL_STACK_LOCK_WAIT_S" > snapshot-lock.txt; cp rendered.txt snapshot.txt ;;',
      "  build|cli:sync|bkit:graph:refresh*|--version) ;;",
      '  *) echo "unexpected fixture command: $*" >&2; exit 127 ;;',
      "esac",
      "",
    ].join("\n"),
  );
  fs.writeFileSync(path.join(dir, "source.txt"), "unformatted\n");
  const manifest: { scripts: Record<string, string> } = JSON.parse(
    fs.readFileSync(path.resolve("package.json"), "utf-8"),
  );
  const result = spawnSync("/bin/sh", ["-c", manifest.scripts["bkit:generate"]!], {
    cwd: dir,
    encoding: "utf-8",
    env: {
      ...process.env,
      PATH: `${bin}:/usr/bin:/bin`,
      BKIT_FAKE_TOOL_SCRIPT: body,
      SYNC_FAILURE: syncFailure ? "1" : "0",
      BKIT_LOCK_WAIT_S: "19",
      LOCAL_STACK_LOCK_WAIT_S: "23",
    },
  });
  return {
    dir,
    result,
    calls: fs.readFileSync(path.join(dir, "calls.txt"), "utf-8").trim().split("\n"),
  };
}

// ---------------------------------------------------------------------------
// Task C0 — package.json manifest field invariants
// ---------------------------------------------------------------------------

describe("package.json manifest invariants (BAR-138)", () => {
  it("bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero", () => {
    const { dir, result, calls } = generationFixture(true, true);
    const format = calls.findIndex((line) => /format|prettier.*--write|^--write/.test(line));
    const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
    expect(format, calls.join("\n")).toBeGreaterThanOrEqual(0);
    expect(upgrade).toBeGreaterThan(format);
    expect(calls.indexOf("instructions:sync")).toBeLessThan(upgrade);
    expect(fs.readFileSync(path.join(dir, "rendered.txt"), "utf-8")).toBe("formatted\n");
    expect(fs.readFileSync(path.join(dir, "snapshot.txt"), "utf-8")).toBe("formatted\n");
    expect(calls.some((line) => /bkit:graph:refresh.*--worktree/.test(line))).toBe(true);
    expect(result.status, result.stdout + result.stderr).not.toBe(0);
  });

  it("generate retains lock settings and skips missing Graphify with a notice", () => {
    const { dir, result, calls } = generationFixture(false, false);
    expect(result.status, result.stdout + result.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dir, "snapshot-lock.txt"), "utf-8")).toBe("23\n");
    expect(fs.readFileSync(path.join(dir, "snapshot.txt"), "utf-8")).toBe(
      fs.readFileSync(path.join(dir, "source.txt"), "utf-8"),
    );
    expect(calls.some((line) => line.startsWith("bkit:graph:refresh"))).toBe(false);
    expect(result.stdout + result.stderr).toMatch(/graphify missing.*skipping/i);
  });

  it("bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist", () => {
    const { result, calls } = generationFixture(false, false);
    expect(result.status, result.stdout + result.stderr).toBe(0);
    const prettierCorePattern = /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/;
    const prettierCore = Math.max(
      -1,
      ...calls
        .map((line, index) => ({ line, index }))
        .filter(({ line }) => prettierCorePattern.test(line))
        .map(({ index }) => index),
    );
    const lastBuild = calls.lastIndexOf("build");
    const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
    expect(prettierCore, calls.join("\n")).toBeGreaterThanOrEqual(0);
    expect(lastBuild, calls.join("\n")).toBeGreaterThan(prettierCore);
    expect(upgrade, calls.join("\n")).toBeGreaterThan(prettierCore);
  });
  it("bkit's root package.json wraps every test-running bkit:gate script in the tests lock", () => {
    const manifest = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
      scripts: Record<string, string>;
    };
    const prefix = "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- ";
    expect(manifest.scripts["bkit:gate:static-unit"]).toMatch(new RegExp(`^${prefix}sh -c '`));
    expect(manifest.scripts["bkit:gate:static-unit-integration"]).toMatch(
      new RegExp(`^${prefix}sh -c '`),
    );
    expect(manifest.scripts["bkit:gate:install-static-unit-build"]).toMatch(
      new RegExp(`^${prefix}sh -c '`),
    );
    expect(manifest.scripts["bkit:gate:changed"]).toBe(
      prefix + "node scripts/gate/bkit-gate-changed.mjs",
    );
  });

  it("bkit:gate:static runs the quick repo-rule tests, each named by a path that exists", () => {
    const manifest = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
      scripts: Record<string, string>;
    };
    expect(manifest.scripts["bkit:gate:static"]).toContain("&& pnpm bkit:test:rules");
    // Vitest skips a named file that does not exist, so a renamed test would leave the step unseen.
    const words = manifest.scripts["bkit:test:rules"]!.split(" ");
    const named = words.filter((word) => word.endsWith(".test.ts"));
    expect(named).toContain(".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts");
    expect(named.filter((file) => !fs.existsSync(path.resolve(file)))).toEqual([]);
  });

  it("bkit:text:ceiling runs scripts/gate/bkit-text-ceiling.mjs", () => {
    const manifest = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
      scripts: Record<string, string>;
    };
    expect(manifest.scripts["bkit:text:ceiling"]).toBe("node scripts/gate/bkit-text-ceiling.mjs");
  });

  const pkgPath = path.resolve("package.json");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let pkg: Record<string, any>;

  pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));

  /** The manifest's `files` array ([] when absent). */
  const manifestFiles = (): string[] => pkg.files ?? [];

  it("private is false (package must be publishable)", () => {
    expect(pkg.private).toBe(false);
  });

  it("publishConfig.registry equals https://registry.npmjs.org/", () => {
    expect(pkg.publishConfig?.registry).toBe("https://registry.npmjs.org/");
  });

  it("publishConfig.access equals public", () => {
    expect(pkg.publishConfig?.access).toBe("public");
  });

  it("repository.url is bare HTTPS (no git+ prefix)", () => {
    expect(pkg.repository?.url).toBe("https://github.com/cbartens/bkit.git");
    expect(pkg.repository?.url).not.toMatch(/^git\+/);
  });

  it("description does not claim a private git dependency", () => {
    expect(pkg.description).toBeTruthy();
    expect(pkg.description).not.toContain("git dependency from a private GitHub repo");
  });

  // Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0 (#1320).
  it("the Node floor excludes the worker crash and pnpm enforces it", () => {
    const nvmrc = fs.readFileSync(path.resolve(".nvmrc"), "utf-8").trim();
    const workspace = parseYaml(fs.readFileSync(path.resolve("pnpm-workspace.yaml"), "utf-8")) as {
      engineStrict?: boolean;
    };
    expect(pkg.engines?.node).toBe(">=24.22.0");
    // compareSemver returns null for a major-only or non-version pin, which fails too.
    const minimum = String(pkg.engines?.node).replace(/^>=/, "");
    expect([0, 1], `.nvmrc ${nvmrc} against the ${minimum} floor`).toContain(
      compareSemver(nvmrc, minimum),
    );
    expect(workspace.engineStrict).toBe(true);
  });

  // Tarball exclusions live in `.bkit/core/engine/.npmignore`; the real-packer
  // check is release-workflow.integration.test.ts.
  it("files array carries no `!` negations (pnpm pack ignores them)", () => {
    const filesArray = manifestFiles();
    expect(filesArray.filter((f: string) => f.startsWith("!"))).toEqual([]);
  });

  // An override wins over the direct pin, so a Renovate bump of the pin would
  // change the manifest but not what installs. `$name` makes the override follow it.
  it("pnpm.overrides never shadows a direct pin", () => {
    expect(shadowingOverrides(pkg)).toEqual([]);
  });
});

/** `name: spec` for each pnpm override of a direct dependency that is not `$name`. */
function shadowingOverrides(pkg: {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  pnpm?: { overrides?: Record<string, string> };
}): string[] {
  const direct = { ...pkg.dependencies, ...pkg.devDependencies };
  const overrides: Record<string, string> = pkg.pnpm?.overrides ?? {};
  return Object.entries(overrides)
    .filter(([name, spec]) => name in direct && spec !== `$${name}`)
    .map(([name, spec]) => `${name}: ${spec}`);
}
