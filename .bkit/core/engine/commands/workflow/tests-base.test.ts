import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { PACKAGE_RUNNER } from "../../shared/package-manager";
import { runCommand } from "../lib";
import type { JunitCase } from "./junit";
import { testsCommand } from "./tests";
import { baseVerdict, caseFile } from "./tests-base";

const tempDirs: string[] = [];
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of tempDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const failing = (over: Partial<JunitCase>): JunitCase => ({
  name: "case",
  state: "failure",
  classname: null,
  file: null,
  message: "",
  detail: "",
  ...over,
});

type AtBase = "red" | "pass" | "absent" | "unknown";
const row = (name: string, atBase: AtBase, file: string | null = "tests/a.test.ts") => ({
  name,
  file,
  atBase,
});

describe("baseVerdict", () => {
  it("all when every failing case also fails at base", () => {
    const v = baseVerdict([row("a", "red"), row("b", "red"), row("c", "red", "tests/b.test.ts")]);
    expect(v).toMatchObject({
      verdict: "all",
      reason: null,
      failing: 3,
      baseRed: 3,
      branch: 0,
      undetermined: 0,
    });
  });

  it("some with the base-red and branch counts", () => {
    const v = baseVerdict([
      row("a", "red"),
      row("b", "red"),
      row("c", "red"),
      row("d", "pass"),
      row("e", "absent", "tests/new.test.ts"),
    ]);
    expect(v).toMatchObject({
      verdict: "some",
      reason: null,
      failing: 5,
      baseRed: 3,
      branch: 2,
      undetermined: 0,
    });
  });

  it("none when each case passes, is absent, or its file is absent at base", () => {
    const v = baseVerdict([
      row("a", "pass"),
      row("b", "absent"),
      row("c", "absent", "tests/new.test.ts"),
    ]);
    expect(v).toMatchObject({
      verdict: "none",
      reason: null,
      failing: 3,
      baseRed: 0,
      branch: 3,
      undetermined: 0,
    });
  });

  it("unknown with a reason when no case is base-red and one is undetermined", () => {
    const v = baseVerdict([row("a", "pass"), row("b", "unknown", null)]);
    expect(v.verdict).toBe("unknown");
    expect(v.baseRed).toBe(0);
    expect(v.undetermined).toBe(1);
    expect(typeof v.reason).toBe("string");
    expect(v.reason).toContain("1");
  });

  it("some with an undetermined case names it in the reason", () => {
    const v = baseVerdict([row("a", "red"), row("b", "pass"), row("c", "unknown", null)]);
    expect(v).toMatchObject({
      verdict: "some",
      failing: 3,
      baseRed: 1,
      branch: 1,
      undetermined: 1,
    });
    expect(typeof v.reason).toBe("string");
    expect(v.reason).toContain("1");
  });

  it("unknown when a red gate has no failing case", () => {
    const v = baseVerdict([]);
    expect(v.verdict).toBe("unknown");
    expect(v.reason).toBe("gate red with no failing test case");
    expect(v.failing).toBe(0);
  });
});

describe("caseFile", () => {
  const tracked = [
    "src/a.test.ts",
    "test/b.test.ts",
    "tests/bats/c.bats",
    "pkg1/dup.test.ts",
    "pkg2/dup.test.ts",
  ];

  it("resolves from file, then a classname path, then one matching tracked basename", () => {
    expect(caseFile(failing({ file: "src/a.test.ts", classname: "other" }), tracked)).toBe(
      "src/a.test.ts",
    );
    expect(caseFile(failing({ file: null, classname: "test/b.test.ts" }), tracked)).toBe(
      "test/b.test.ts",
    );
    expect(
      caseFile(failing({ file: "gone/x.test.ts", classname: "test/b.test.ts" }), tracked),
    ).toBe("test/b.test.ts");
    expect(caseFile(failing({ file: null, classname: "c.bats" }), tracked)).toBe(
      "tests/bats/c.bats",
    );
  });

  it("a classname matching two tracked basenames leaves the case undetermined", () => {
    expect(caseFile(failing({ file: null, classname: "dup.test.ts" }), tracked)).toBeNull();
  });

  it("an untracked or outside-repo file attribute leaves the case undetermined", () => {
    expect(caseFile(failing({ file: "../x.test.ts", classname: null }), tracked)).toBeNull();
    expect(caseFile(failing({ file: "/etc/x.test.ts", classname: null }), tracked)).toBeNull();
    expect(caseFile(failing({ file: "untracked/y.test.ts", classname: null }), tracked)).toBeNull();
    expect(caseFile(failing({ file: null, classname: "../x.test.ts" }), tracked)).toBeNull();
  });
});

describe("diagnostic case matching", () => {
  async function compareScenario(opts: {
    trackedFiles?: string[];
    gateReports: Record<string, string>;
    rerunXml: string;
  }) {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-match-unit-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    const reportsSpec = path.join(root, "gate-reports.json");
    const rerunSpec = path.join(root, "rerun.xml");
    fs.mkdirSync(cwd, { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(reportsSpec, JSON.stringify(opts.gateReports));
    fs.writeFileSync(rerunSpec, opts.rerunXml);
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      `#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const script = process.argv[2];
if (script === "bkit:gate:static-unit") {
  const reports = JSON.parse(fs.readFileSync(process.env.UNIT_GATE_REPORTS, "utf8"));
  for (const [rel, xml] of Object.entries(reports)) {
    const out = path.join(process.env.BKIT_TEST_REPORT_DIR, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, xml);
  }
  process.exit(1);
}
if (script === "bkit:test:file") {
  fs.copyFileSync(process.env.UNIT_RERUN_XML, process.env.BKIT_TEST_REPORT);
  process.exit(0);
}
process.exit(1);
`,
      { mode: 0o755 },
    );

    const g = (...args: string[]) =>
      spawnSync(
        "git",
        ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false", ...args],
        { cwd, encoding: "utf-8" },
      );
    expect(g("init", "-q", "-b", "feat").status).toBe(0);
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: {
          "bkit:gate:static-unit": "true",
          "bkit:test:file": "true",
        },
      }),
    );
    for (const rel of opts.trackedFiles ?? ["tests/a.test.ts"]) {
      fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
      fs.writeFileSync(path.join(cwd, rel), "// tracked test file\n");
    }
    expect(g("add", "-A").status).toBe(0);
    expect(g("commit", "-q", "-m", "base").status).toBe(0);
    const base = g("rev-parse", "HEAD").stdout.trim();
    expect(g("update-ref", "refs/remotes/origin/dev", base).status).toBe(0);

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    fs.writeFileSync(
      status,
      `${JSON.stringify({
        type: "runtime-resolved",
        workflow: "build",
        at: "2026-11-09T00:00:00Z",
        runtime: "LOCAL",
        runtimeWorktrees: true,
        baseSha: base,
      })}\n${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-11-09T00:00:01Z",
      })}\n`,
    );

    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
    vi.stubEnv("UNIT_GATE_REPORTS", reportsSpec);
    vi.stubEnv("UNIT_RERUN_XML", rerunSpec);

    const execCli = async (argv: string[]) => {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      });
      return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
    };

    const gateRes = await execCli([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gateRes.code, gateRes.err).toBe(1);

    const diagRes = await execCli([
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      "--diagnose",
    ]);
    expect(diagRes.code, diagRes.err).toBe(0);
    return diagRes.json.diagnostic as {
      verdict: string;
      evidenceStatus: string;
      formalFailures: number | null;
      originalCases: JunitCase[];
    };
  }

  it("requires one proven observation for each original occurrence", async () => {
    // Two distinct classes sharing one file and display name match their two passing observations 1-to-1.
    const distinctPass = await compareScenario({
      gateReports: {
        "gate.xml":
          "<testsuite>" +
          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="one"/></testcase>' +
          '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"><failure message="two"/></testcase>' +
          "</testsuite>",
      },
      rerunXml:
        "<testsuite>" +
        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
        '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"/>' +
        "</testsuite>",
    });
    expect(distinctPass).toMatchObject({
      verdict: "PASS",
      evidenceStatus: "complete",
      formalFailures: 2,
    });
    expect(distinctPass.originalCases).toHaveLength(2);

    // One passing observation cannot be reused to satisfy two identical original occurrences.
    const onePassForTwoDuplicates = await compareScenario({
      gateReports: {
        "a.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="boom"/></testcase></testsuite>',
        "b.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="boom"/></testcase></testsuite>',
      },
      rerunXml:
        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"/></testsuite>',
    });
    expect(onePassForTwoDuplicates).toMatchObject({
      verdict: "unknown",
      formalFailures: 2,
    });
    expect(onePassForTwoDuplicates.originalCases).toHaveLength(2);

    // Duplicate indistinguishable identities stay unknown even when two identical passes appear.
    const twoIndistinguishablePasses = await compareScenario({
      gateReports: {
        "gate.xml":
          "<testsuite>" +
          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="first"/></testcase>' +
          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="second"/></testcase>' +
          "</testsuite>",
      },
      rerunXml:
        "<testsuite>" +
        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
        "</testsuite>",
    });
    expect(twoIndistinguishablePasses).toMatchObject({
      verdict: "unknown",
      formalFailures: 2,
    });

    // One class passing cannot stand in for a second distinct class whose observation is absent.
    const missingSecondClass = await compareScenario({
      gateReports: {
        "gate.xml":
          "<testsuite>" +
          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="one"/></testcase>' +
          '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"><failure message="two"/></testcase>' +
          "</testsuite>",
      },
      rerunXml:
        "<testsuite>" +
        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
        '<testcase file="tests/a.test.ts" classname="SuiteC" name="works"/>' +
        "</testsuite>",
    });
    expect(missingSecondClass).toMatchObject({
      verdict: "unknown",
      formalFailures: 2,
    });

    // Missing classname alongside a named class is never guessed across candidate classes.
    const missingClassAmongSuites = await compareScenario({
      gateReports: {
        "gate.xml":
          "<testsuite>" +
          '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"><failure message="named"/></testcase>' +
          '<testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase>' +
          "</testsuite>",
      },
      rerunXml:
        "<testsuite>" +
        '<testcase file="tests/a.test.ts" classname="SuiteA" name="works"/>' +
        '<testcase file="tests/a.test.ts" classname="SuiteB" name="works"/>' +
        "</testsuite>",
    });
    expect(missingClassAmongSuites).toMatchObject({
      verdict: "unknown",
      formalFailures: 2,
    });

    // Missing file and unresolvable classname cannot be guessed to an existing passing file.
    const unresolvableIdentity = await compareScenario({
      gateReports: {
        "gate.xml":
          '<testsuite><testcase name="works"><failure message="bare"/></testcase></testsuite>',
      },
      rerunXml:
        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="works"/></testsuite>',
    });
    expect(unresolvableIdentity).toMatchObject({
      verdict: "unknown",
      formalFailures: 1,
    });
  });
});

describe("bound capture manifest identity", () => {
  it("rejects mismatched or path-traversal manifest ids before diagnostic writes", async () => {
    const { createHash } = await import("node:crypto");
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-manifest-id-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
    );
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs"), path = require("node:path");',
        'if (process.argv[2] === "bkit:gate:static-unit") {',
        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
        "  process.exit(1);",
        "}",
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
      ].join("\n"),
      { mode: 0o755 },
    );

    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "init"], { cwd }).status).toBe(0);
    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
      0,
    );

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    const outFile = path.join(root, "diag-out.json");
    const headerLines = [
      JSON.stringify({
        type: "runtime-resolved",
        workflow: "build",
        at: "2026-11-09T00:00:00Z",
        runtime: "LOCAL",
        runtimeWorktrees: true,
        baseSha: head,
      }),
      JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
    ];
    fs.writeFileSync(status, `${headerLines.join("\n")}\n`);
    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));

    const invoke = async (argv: string[]) => {
      const stdout: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => stdout.push(t), stderr: () => {} },
      });
      return { code, json: JSON.parse(stdout.join("")) };
    };

    const gate = await invoke([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gate.code).toBe(1);

    const statusRows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map(
        (line) =>
          JSON.parse(line) as {
            type?: string;
            localEvidence?: { version: 1; id: string; manifest: string; sha256: string };
          },
      );
    const testRunRow = statusRows.filter((row) => row.type === "test-run").at(-1);
    expect(testRunRow?.localEvidence).toBeDefined();
    const localEvidence = testRunRow!.localEvidence!;
    const outbox = path.join(cwd, ".git", "bkit-outbox");
    const manifestFile = path.join(outbox, ...localEvidence.manifest.split("/"));
    const originalManifest = JSON.parse(fs.readFileSync(manifestFile, "utf-8")) as { id: string };

    const runWithTamperedId = async (tamperedId: string) => {
      const body = `${JSON.stringify({ ...originalManifest, id: tamperedId }, null, 2)}\n`;
      fs.writeFileSync(manifestFile, body);
      const sha256 = createHash("sha256").update(body).digest("hex");
      const tamperedRow = {
        ...testRunRow,
        localEvidence: { ...localEvidence, sha256 },
      };
      fs.writeFileSync(status, `${[...headerLines, JSON.stringify(tamperedRow)].join("\n")}\n`);
      const res = await invoke([
        "base",
        `--log=${log}`,
        `--file=${status}`,
        "--workflow=build",
        `--out=${outFile}`,
        "--diagnose",
      ]);
      expect(res.code).toBe(0);
      return res.json.diagnostic as {
        verdict: string;
        evidenceStatus: string;
        formalFailures: number | null;
        originalCases: JunitCase[];
        files: unknown[];
      };
    };

    for (const badId of ["", ".", "..", "../escaped-diag", "mismatched-other-id"]) {
      const diag = await runWithTamperedId(badId);
      expect(diag).toMatchObject({
        verdict: "unknown",
        evidenceStatus: "unverified",
        formalFailures: 1,
        originalCases: [],
        files: [],
      });
    }
    expect(fs.existsSync(path.join(outbox, "escaped-diag"))).toBe(false);
    expect(fs.existsSync(path.join(outbox, "gate-diagnostics", "mismatched-other-id"))).toBe(false);

    const restored = await runWithTamperedId(localEvidence.id);
    expect(restored).toMatchObject({
      verdict: "PASS",
      evidenceStatus: "complete",
      formalFailures: 1,
    });
  });
});

describe("diagnostic sameCase null classname contract", () => {
  async function runMissingClassScenario(gateXml: string, rerunXml: string) {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-null-class-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    const gateReportFile = path.join(root, "gate.xml");
    const rerunReportFile = path.join(root, "rerun.xml");
    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(gateReportFile, gateXml);
    fs.writeFileSync(rerunReportFile, rerunXml);
    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// tracked test\n");
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
    );
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs"), path = require("node:path");',
        'if (process.argv[2] === "bkit:gate:static-unit") {',
        '  fs.copyFileSync(process.env.UNIT_GATE_XML, path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"));',
        "  process.exit(1);",
        "}",
        "fs.copyFileSync(process.env.UNIT_RERUN_XML, process.env.BKIT_TEST_REPORT);",
        "process.exit(0);",
      ].join("\n"),
      { mode: 0o755 },
    );

    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
    const base = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", base], { cwd }).status).toBe(
      0,
    );

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    fs.writeFileSync(
      status,
      `${JSON.stringify({
        type: "runtime-resolved",
        workflow: "build",
        at: "2026-11-09T00:00:00Z",
        runtime: "LOCAL",
        runtimeWorktrees: true,
        baseSha: base,
      })}\n${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-11-09T00:00:01Z",
      })}\n`,
    );

    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
    vi.stubEnv("UNIT_GATE_XML", gateReportFile);
    vi.stubEnv("UNIT_RERUN_XML", rerunReportFile);

    const invoke = async (argv: string[]) => {
      const stdout: string[] = [];
      const stderr: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
      });
      return { code, json: JSON.parse(stdout.join("")), err: stderr.join("") };
    };

    const gateRes = await invoke([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gateRes.code, gateRes.err).toBe(1);

    const diagRes = await invoke([
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      "--diagnose",
    ]);
    expect(diagRes.code, diagRes.err).toBe(0);
    return diagRes.json.diagnostic as {
      verdict: string;
      evidenceStatus: string;
      formalFailures: number | null;
      originalCases: JunitCase[];
      files: Array<{ file: string; verdict: string | null }>;
    };
  }

  it("does not match an original failure missing classname to a named rerun class", async () => {
    const namedRerun = await runMissingClassScenario(
      '<testsuite><testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase></testsuite>',
      '<testsuite><testcase file="tests/a.test.ts" classname="OtherSuite" name="works"/></testsuite>',
    );
    expect(namedRerun).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "complete",
      formalFailures: 1,
      originalCases: [
        expect.objectContaining({
          file: "tests/a.test.ts",
          classname: null,
          name: "works",
        }),
      ],
      files: [{ file: "tests/a.test.ts", verdict: "unknown" }],
    });

    const bothUnnamed = await runMissingClassScenario(
      '<testsuite><testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase></testsuite>',
      '<testsuite><testcase file="tests/a.test.ts" name="works"/></testsuite>',
    );
    expect(bothUnnamed).toMatchObject({
      verdict: "PASS",
      evidenceStatus: "complete",
      formalFailures: 1,
      files: [{ file: "tests/a.test.ts", verdict: "PASS" }],
    });
  });
});

describe("tests base — --out under a linked folder", () => {
  it("tests base accepts --out under a linked folder and keeps its accident refusals", async () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-linked-out-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
    );
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs"), path = require("node:path");',
        'if (process.argv[2] === "bkit:gate:static-unit") {',
        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
        "  process.exit(1);",
        "}",
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
      ].join("\n"),
      { mode: 0o755 },
    );

    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "init"], { cwd }).status).toBe(0);
    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
      0,
    );

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    fs.writeFileSync(
      status,
      `${[
        JSON.stringify({
          type: "runtime-resolved",
          workflow: "build",
          at: "2026-11-09T00:00:00Z",
          runtime: "LOCAL",
          runtimeWorktrees: true,
          baseSha: head,
        }),
        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
      ].join("\n")}\n`,
    );
    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));

    const invoke = async (argv: string[]) => {
      const stderr: string[] = [];
      const stdout: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
      });
      return { code, err: stderr.join("") };
    };

    const gate = await invoke([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gate.code).toBe(1);

    const baseArgs = (out: string) => [
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      `--out=${out}`,
      "--diagnose",
    ];

    fs.mkdirSync(path.join(cwd, "real-out"), { recursive: true });
    fs.symlinkSync(path.join(cwd, "real-out"), path.join(cwd, "linked"));
    const linked = await invoke(baseArgs("linked/diag.json"));
    expect(linked.err).not.toContain("refusing to traverse symlinked");
    expect(linked.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "real-out/diag.json"))).toBe(true);

    // Refusal 1: a link at the leaf of --out.
    fs.writeFileSync(path.join(root, "victim.json"), "KEEP\n");
    fs.symlinkSync(path.join(root, "victim.json"), path.join(cwd, "leaf-link.json"));
    const leaf = await invoke(baseArgs("leaf-link.json"));
    expect(leaf.code).not.toBe(0);
    expect(leaf.err).toMatch(/refusing to/);
    expect(fs.readFileSync(path.join(root, "victim.json"), "utf-8")).toBe("KEEP\n");

    // Refusal 2: an ancestor that is a file.
    fs.writeFileSync(path.join(cwd, "a-file"), "not a folder\n");
    const ancestor = await invoke(baseArgs("a-file/diag.json"));
    expect(ancestor.code).not.toBe(0);
    expect(ancestor.err).toMatch(/refusing to/);

    // Refusal 3: the checkout root.
    const atRoot = await invoke(baseArgs(cwd));
    expect(atRoot.code).not.toBe(0);
    expect(atRoot.err).toMatch(/refusing to/);
  });
});

describe("tests base — load limit", () => {
  async function loadLimitFixture() {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-load-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    const markerFile = path.join(root, "test-file-ran");
    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
      }),
    );
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs"), path = require("node:path");',
        'if (process.argv[2] === "install") process.exit(0);',
        'if (process.argv[2] === "bkit:gate:static-unit") {',
        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
        "  process.exit(1);",
        "}",
        'if (process.argv[2] === "bkit:test:file") {',
        '  fs.writeFileSync(process.env.UNIT_FILE_MARKER, "ran\\n");',
        '  fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
        "  process.exit(0);",
        "}",
        "process.exit(1);",
      ].join("\n"),
      { mode: 0o755 },
    );

    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
      0,
    );

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    fs.writeFileSync(
      status,
      `${[
        JSON.stringify({
          type: "runtime-resolved",
          workflow: "build",
          at: "2026-11-09T00:00:00Z",
          runtime: "LOCAL",
          runtimeWorktrees: true,
          baseSha: head,
        }),
        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
      ].join("\n")}\n`,
    );

    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
    vi.stubEnv("UNIT_FILE_MARKER", markerFile);
    vi.stubEnv("BKIT_LOAD_CHECKED", "1");

    const invoke = async (argv: string[]) => {
      const stderr: string[] = [];
      const stdout: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
      });
      return {
        code,
        json: stdout.length > 0 ? (JSON.parse(stdout.join("")) as Record<string, unknown>) : null,
        err: stderr.join(""),
      };
    };

    const gate = await invoke([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gate.code).toBe(1);

    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");

    return { invoke, status, log, markerFile };
  }

  it("tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0", async () => {
    const { invoke, status, log, markerFile } = await loadLimitFixture();
    const res = await invoke([
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      "--diagnose",
    ]);
    expect(res.code).toBe(0);
    expect(fs.existsSync(markerFile)).toBe(false);
    expect(res.json).toMatchObject({
      diagnostic: {
        files: [
          {
            file: "tests/a.test.ts",
            verdict: null,
            exitCode: 75,
            lockOutcome: "load-high",
          },
        ],
      },
    });
  });

  it("tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason", async () => {
    const { invoke, status, log, markerFile } = await loadLimitFixture();
    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
    expect(res.code).toBe(0);
    expect(fs.existsSync(markerFile)).toBe(false);
    expect(res.json).toMatchObject({
      verdict: "unknown",
      reason: expect.stringMatching(/^not run: .*1-minute load/),
    });
  });

  async function customLoadFixture(opts: {
    files: string[];
    maxLoadPerCore: number;
    waitS: string;
    testFileScript?: string[];
  }) {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-load-")));
    tempDirs.push(root);
    const cwd = path.join(root, "repo");
    const bin = path.join(root, "bin");
    const markerFile = path.join(root, "test-file-ran");
    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
    fs.mkdirSync(bin, { recursive: true });
    for (const file of opts.files) {
      fs.writeFileSync(path.join(cwd, file), "// test\n");
    }
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
        bkit: { workflows: { maxLoadPerCore: opts.maxLoadPerCore } },
      }),
    );
    const failingXml = `<testsuite>${opts.files
      .map(
        (file, idx) =>
          `<testcase file="${file}" classname="S${idx}" name="c${idx}"><failure message="f"/></testcase>`,
      )
      .join("")}</testsuite>`;
    const testFileLines = opts.testFileScript ?? [
      '  fs.writeFileSync(process.env.UNIT_FILE_MARKER, "ran\\n");',
      '  fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S0" name="c0"/></testsuite>\');',
      "  process.exit(0);",
    ];
    fs.writeFileSync(
      path.join(bin, PACKAGE_RUNNER),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs"), path = require("node:path");',
        'if (process.argv[2] === "install") process.exit(0);',
        'if (process.argv[2] === "bkit:gate:static-unit") {',
        `  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), ${JSON.stringify(failingXml)});`,
        "  process.exit(1);",
        "}",
        'if (process.argv[2] === "bkit:test:file") {',
        ...testFileLines,
        "}",
        "process.exit(1);",
      ].join("\n"),
      { mode: 0o755 },
    );

    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
      0,
    );

    const status = path.join(root, "status.jsonl");
    const log = path.join(root, "gate.log");
    fs.writeFileSync(
      status,
      `${[
        JSON.stringify({
          type: "runtime-resolved",
          workflow: "build",
          at: "2026-11-09T00:00:00Z",
          runtime: "LOCAL",
          runtimeWorktrees: true,
          baseSha: head,
        }),
        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
      ].join("\n")}\n`,
    );

    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
    vi.stubEnv("UNIT_FILE_MARKER", markerFile);
    vi.stubEnv("BKIT_LOAD_CHECKED", "1");

    const invoke = async (argv: string[]) => {
      const stderr: string[] = [];
      const stdout: string[] = [];
      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
      });
      return {
        code,
        json: stdout.length > 0 ? (JSON.parse(stdout.join("")) as Record<string, unknown>) : null,
        err: stderr.join(""),
      };
    };

    const gate = await invoke([
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${log}`,
    ]);
    expect(gate.code).toBe(1);

    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("LOCAL_STACK_LOCK_WAIT_S", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOCK_WAIT_S", opts.waitS);

    return { cwd, invoke, status, log, markerFile };
  }

  it("tests base --diagnose shares one wait budget across multiple failing test files", async () => {
    const { invoke, status, log, markerFile } = await customLoadFixture({
      files: ["tests/a.test.ts", "tests/b.test.ts"],
      maxLoadPerCore: 0.000001,
      waitS: "1",
    });
    const res = await invoke([
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      "--diagnose",
    ]);
    expect(res.code).toBe(0);
    expect(fs.existsSync(markerFile)).toBe(false);
    const diagnostic = res.json?.diagnostic as {
      files: Array<{
        file: string;
        verdict: string | null;
        exitCode: number;
        log: string;
        lockOutcome?: string;
      }>;
    };
    expect(diagnostic.files).toHaveLength(2);
    expect(diagnostic.files[0]).toMatchObject({
      file: "tests/a.test.ts",
      verdict: null,
      exitCode: 75,
      lockOutcome: "load-high",
    });
    expect(diagnostic.files[1]).toMatchObject({
      file: "tests/b.test.ts",
      verdict: null,
      exitCode: 75,
      lockOutcome: "load-high",
    });
    expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toContain("waited 1 s");
    expect(fs.readFileSync(diagnostic.files[1]!.log, "utf-8")).toContain("waited 0 s");
  });

  it("tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit", async () => {
    const { cwd, invoke, status, log, markerFile } = await customLoadFixture({
      files: ["tests/a.test.ts"],
      maxLoadPerCore: 0.000001,
      waitS: "0",
    });
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
        bkit: { workflows: { maxLoadPerCore: 0 } },
      }),
    );
    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
    expect(res.code).toBe(0);
    expect(fs.existsSync(markerFile)).toBe(true);
    expect(res.json).toMatchObject({
      verdict: "none",
      reason: null,
    });
  });

  it("tests base redacts a tests-lock gave-up holder path from the base-commit reason", async () => {
    const { invoke, status, log } = await customLoadFixture({
      files: ["tests/a.test.ts"],
      maxLoadPerCore: 0,
      waitS: "0",
      testFileScript: [
        '  fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, "lock=tests\\noutcome=gave-up\\nholder=alice — /Users/alice/work/other-repo (pid 4242, since 10:00:00)\\n");',
        "  process.exit(75);",
      ],
    });
    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({
      verdict: "unknown",
      reason: "not run: tests lock held",
    });
    expect(String(res.json?.reason)).not.toContain("/Users/");
    expect(String(res.json?.reason)).not.toContain("other-repo");
  });

  it("tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run", async () => {
    const { invoke, status, log, markerFile } = await customLoadFixture({
      files: ["tests/a.test.ts"],
      maxLoadPerCore: 0.000001,
      waitS: "1",
    });
    const res = await invoke([
      "base",
      `--log=${log}`,
      `--file=${status}`,
      "--workflow=build",
      "--diagnose",
    ]);
    expect(res.code).toBe(0);
    expect(fs.existsSync(markerFile)).toBe(false);
    const diagnostic = res.json?.diagnostic as {
      files: Array<{
        file: string;
        verdict: string | null;
        exitCode: number;
        log: string;
        lockOutcome?: string;
      }>;
    };
    expect(diagnostic.files).toHaveLength(1);
    expect(diagnostic.files[0]).toMatchObject({
      file: "tests/a.test.ts",
      verdict: null,
      exitCode: 75,
      lockOutcome: "load-high",
    });
    expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toContain("waited 1 s");
    expect(res.json).toMatchObject({
      verdict: "unknown",
      reason: expect.stringMatching(/^not run: 1-minute load .*, waited 0 s$/),
    });
  });
});
