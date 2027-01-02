import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { stubDirenv, useGateRunner } from "../../../../../vitest.gate-fixture";
import { runCommand } from "../lib";
import { ciCommand } from "./ci";
import { runPushGate, runWithReceipt } from "./push-gate";
import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";

const ROOT = path.resolve(__dirname, "../../../../..");
const dirs: string[] = [];
const UNIT = "bkit:gate:static-unit";
const INTEGRATION = "bkit:gate:static-unit-integration";
const ZERO = "0".repeat(40);
useGateRunner(".gate-runner-invoked");

function git(cwd: string, ...args: string[]): string {
  const result = spawnSync("git", ["-c", "user.name=Test", "-c", "user.email=t@t", ...args], {
    cwd,
    encoding: "utf8",
  });
  expect(result.status, result.stderr).toBe(0);
  return result.stdout.trim();
}
function write(cwd: string, file: string, content: string) {
  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
  fs.writeFileSync(path.join(cwd, file), content);
}
function commit(cwd: string, message = "change") {
  git(cwd, "add", "-A");
  git(cwd, "commit", "-qm", message, "--allow-empty");
  return git(cwd, "rev-parse", "HEAD");
}
function fixture(
  script = "node -e \"require('fs').writeFileSync('.gate-ran','yes')\"",
  integration = false,
) {
  fs.mkdirSync(path.join(ROOT, "tmp"), { recursive: true });
  const cwd = fs.mkdtempSync(path.join(ROOT, "tmp", "push-gate-"));
  dirs.push(cwd);
  write(
    cwd,
    "package.json",
    JSON.stringify({
      scripts: {
        [UNIT]: script,
        ...(integration ? { [INTEGRATION]: script } : {}),
        "bkit:gate:min": "true",
        "bkit:gate:static": "true",
      },
    }),
  );
  write(cwd, ".gitignore", ".gate-*\n");
  write(cwd, "src/code.ts", "original\n");
  git(cwd, "init", "-q", "-b", "feat/test");
  const base = commit(cwd);
  git(cwd, "update-ref", "refs/remotes/origin/dev", base);
  write(cwd, "src/code.ts", "feature\n");
  const code = commit(cwd);
  return { cwd, base, code };
}
async function run(cwd: string, verb: string, ...args: string[]) {
  const lines: string[] = [];
  const status = await runCommand(["ci", verb, ...args, "--json"], [ciCommand], {
    cwd,
    classicVerbs: new Set(),
    io: { stdout: (s) => lines.push(s), stderr: () => undefined },
  });
  return { status, output: lines.join("") };
}
const gate = (cwd: string, name = UNIT) => run(cwd, "push-gate", `--gate=${name}`);
const min = (cwd: string, old: string, next: string, ...extra: string[]) =>
  run(cwd, "min-push", `--update=${old}:${next}`, ...extra);
function book(cwd: string) {
  write(cwd, "docs/plans/202611/logs/test/summary.md", "done\n");
  return commit(cwd);
}
const receipt = (cwd: string, sha: string) =>
  path.join(cwd, ".git/bkit-outbox/push-gates", `${sha}.json`);
async function waitForFile(file: string) {
  const until = Date.now() + 10_000;
  while (!fs.existsSync(file) && Date.now() < until)
    await new Promise((resolve) => setTimeout(resolve, 10));
  expect(fs.existsSync(file)).toBe(true);
}
afterEach(() => {
  vi.unstubAllEnvs();
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("a push gate in a repo with an .envrc", () => {
  const report =
    "node -e \"require('fs').writeFileSync('.gate-env',String(process.env.FROM_ENVRC))\"";
  function envrcGate(hook: string | undefined) {
    const { cwd } = fixture(report);
    write(cwd, ".envrc", "export FROM_ENVRC=yes\n");
    const bin = stubDirenv(path.join(cwd, ".gate-bin"));
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOAD_CHECKED", "1");
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_PRE_PUSH_LOGGED", hook);
    expect(runPushGate(cwd, UNIT, () => undefined)).toBe(0);
    return fs.readFileSync(path.join(cwd, ".gate-env"), "utf8");
  }
  it("the push gate starts through direnv when .envrc exists", () => {
    expect(envrcGate(undefined)).toBe("yes");
  });
  it("leaves the environment the pre-push hook prepared as it is", () => {
    expect(envrcGate("1")).toBe("undefined");
  });
});

describe("verified incremental push gates", () => {
  it.each([
    { outcome: "failure", stop: (_child: ChildProcess) => undefined },
    { outcome: "interruption", stop: (child: ChildProcess) => child.kill("SIGTERM") },
  ])(
    "keeps the later $outcome when two full gates overlap on the same commit",
    async ({ stop }) => {
      const { cwd, code } = fixture(
        "node -e \"const fs=require('fs'); const id=process.env.BKIT_TEST_GATE_ID; fs.writeFileSync('.gate-start-'+id,'yes'); setInterval(()=>{if(fs.existsSync('.gate-release-'+id))process.exit(id==='a'?0:9)},10)\"",
      );
      const driver = path.join(cwd, ".git", "gate-driver.mts");
      fs.writeFileSync(
        driver,
        `import {runPushGate} from ${JSON.stringify(path.join(__dirname, "push-gate.ts"))}; process.exit(runPushGate(process.cwd(), ${JSON.stringify(UNIT)}, ()=>{}));`,
      );
      const start = (id: string) => {
        const child = spawn(requireTsx(), [driver], {
          cwd,
          env: { ...process.env, BKIT_TEST_GATE_ID: id },
          stdio: "ignore",
        });
        const exited = new Promise<number | null>((resolve, reject) => {
          child.once("exit", resolve);
          child.once("error", reject);
        });
        return { child, exited };
      };
      const a = start("a");
      await waitForFile(path.join(cwd, ".gate-start-a"));
      const b = start("b");
      try {
        await waitForFile(path.join(cwd, ".gate-start-b"));
        write(cwd, ".gate-release-a", "yes");
        expect(await a.exited).toBe(0);
        expect((await min(cwd, code, code)).status).toBe(1);
        stop(b.child);
        write(cwd, ".gate-release-b", "yes");
        expect(await b.exited).not.toBe(0);
        expect((await min(cwd, code, book(cwd))).status).toBe(1);
      } finally {
        a.child.kill();
        b.child.kill();
      }
    },
  );
  it.each([
    { gateName: UNIT, scripts: {} },
    { gateName: UNIT, scripts: { [UNIT]: "  " } },
    { gateName: "bkit:gate:min", scripts: { [UNIT]: "true" } },
    { gateName: "bkit:gate:min", scripts: { [UNIT]: "true", "bkit:gate:min": "" } },
  ])(
    "rejects missing or empty $gateName before starting the package runner",
    async ({ gateName, scripts }) => {
      const { cwd } = fixture();
      write(cwd, "package.json", JSON.stringify({ scripts }));
      commit(cwd);
      expect((await gate(cwd, gateName)).status).toBe(2);
      expect(fs.existsSync(path.join(cwd, ".gate-runner-invoked"))).toBe(false);
    },
  );
  it("blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success", async () => {
    const { cwd } = fixture(
      "node -e \"const fs=require('fs'); if(fs.existsSync('.gate-ran')) process.exit(9); fs.writeFileSync('.gate-ran','yes')\"",
    );
    expect((await gate(cwd)).status).toBe(0);
    const failed = book(cwd);
    expect((await gate(cwd)).status).toBe(9);
    const next = commit(cwd, "trigger");
    expect((await min(cwd, failed, next)).status).toBe(1);
    fs.writeFileSync(`${receipt(cwd, failed)}.failed`, "{broken");
    expect((await min(cwd, failed, next)).status).toBe(1);
    fs.rmSync(path.join(cwd, ".gate-ran"));
    expect((await gate(cwd)).status).toBe(0);
    expect((await min(cwd, next, commit(cwd, "next trigger"))).status).toBe(0);
  });
  it("does not fall back through a malformed later success receipt", async () => {
    const { cwd } = fixture("true");
    expect((await gate(cwd)).status).toBe(0);
    const later = book(cwd);
    expect((await gate(cwd)).status).toBe(0);
    fs.writeFileSync(receipt(cwd, later), "{broken");
    expect((await min(cwd, later, commit(cwd, "trigger"))).status).toBe(1);
  });
  it("requires proof for empty docs updates and refuses rewritten or unknown remote heads", async () => {
    const { cwd, base } = fixture();
    git(cwd, "checkout", "-qb", "docs", base);
    const docs = book(cwd);
    expect((await min(cwd, docs, commit(cwd, "trigger"))).status).toBe(1);
    git(cwd, "checkout", "-qb", "other-docs", base);
    write(cwd, "docs/plans/other.md", "other\n");
    const other = commit(cwd);
    expect((await min(cwd, docs, other)).status).not.toBe(0);
    expect((await min(cwd, "1".repeat(40), other)).status).not.toBe(0);
  });
  it("invalidates an earlier receipt when a repeat full gate fails", async () => {
    const { cwd, code } = fixture(
      "node -e \"const fs=require('fs'); if(fs.existsSync('.gate-ran')) process.exit(9); fs.writeFileSync('.gate-ran','yes')\"",
    );
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.existsSync(receipt(cwd, code))).toBe(true);
    expect((await gate(cwd)).status).toBe(9);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
  });
  it("records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was", async () => {
    const { cwd, code } = fixture(
      "node -e \"const fs=require('fs'); if(fs.existsSync('.gate-ran')) process.exit(81); fs.writeFileSync('.gate-ran','yes')\"",
    );
    expect((await gate(cwd)).status).toBe(0);
    const before = fs.readFileSync(receipt(cwd, code), "utf8");
    expect((await gate(cwd)).status).toBe(81);
    expect(fs.existsSync(`${receipt(cwd, code)}.failed`)).toBe(true);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
    fs.writeFileSync(receipt(cwd, code), before);
    fs.rmSync(`${receipt(cwd, code)}.failed`);
    const status = runWithReceipt(
      cwd,
      UNIT,
      [],
      () => 81,
      () => undefined,
      (s) => s === 81,
    );
    expect(status).toBe(81);
    expect(fs.readFileSync(receipt(cwd, code), "utf8")).toBe(before);
    expect(fs.existsSync(`${receipt(cwd, code)}.failed`)).toBe(false);
  });
  it("a gate that has not finished leaves no failed receipt", async () => {
    const { cwd, code } = fixture("true");
    expect((await gate(cwd)).status).toBe(0);
    const seen: { failed: boolean; receipt: boolean }[] = [];
    const status = runWithReceipt(
      cwd,
      UNIT,
      [],
      () => {
        seen.push({
          failed: fs.existsSync(`${receipt(cwd, code)}.failed`),
          receipt: fs.existsSync(receipt(cwd, code)),
        });
        return 0;
      },
      () => undefined,
    );
    expect(status).toBe(0);
    expect(seen).toEqual([{ failed: false, receipt: true }]);
  });
  it("the restore step leaves another worktree's .failed file alone", async () => {
    const { cwd, code } = fixture("true");
    expect((await gate(cwd)).status).toBe(0);
    const status = runWithReceipt(
      cwd,
      UNIT,
      [],
      () => {
        fs.writeFileSync(`${receipt(cwd, code)}.failed`, "other worktree\n");
        fs.rmSync(receipt(cwd, code), { force: true });
        return 75;
      },
      () => undefined,
      (s) => s === 75,
    );
    expect(status).toBe(75);
    expect(fs.readFileSync(`${receipt(cwd, code)}.failed`, "utf8")).toBe("other worktree\n");
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
  });
  it("a pending attempt whose process is gone is not treated as running", async () => {
    const { cwd, code } = fixture("true");
    expect((await gate(cwd)).status).toBe(0);
    const running = `${receipt(cwd, code)}.running`;
    const dead = spawnSync(process.execPath, ["-e", ""]).pid;
    fs.mkdirSync(running, { recursive: true });
    fs.writeFileSync(path.join(running, "dead"), JSON.stringify({ pid: dead, sha: code }) + "\n");
    expect((await min(cwd, code, book(cwd))).status).toBe(1);
    git(cwd, "reset", "-q", "--hard", code);
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.existsSync(path.join(running, "dead"))).toBe(false);
    expect((await min(cwd, code, book(cwd))).status).toBe(0);
    git(cwd, "reset", "-q", "--hard", code);
    fs.writeFileSync(
      path.join(running, "live"),
      JSON.stringify({ pid: process.pid, sha: code }) + "\n",
    );
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.existsSync(path.join(running, "live"))).toBe(true);
    expect((await min(cwd, code, book(cwd))).status).toBe(1);
  });
  it("a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller", async () => {
    const { cwd, code } = fixture(
      "node -e \"const fs=require('fs'); if(!fs.existsSync('.gate-ran')){fs.writeFileSync('.gate-ran','yes');process.exit(0)} if(!fs.existsSync('.gate-plain-75')) fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE,['lock=tests','outcome=gave-up','holder=other'].join(String.fromCharCode(10))); console.error('gate says 75'); process.exit(75)\"",
    );
    expect((await gate(cwd)).status).toBe(0);
    const before = fs.readFileSync(receipt(cwd, code), "utf8");
    const driver = path.join(cwd, ".git", "gate-driver.mts");
    fs.writeFileSync(
      driver,
      `import {runPushGate} from ${JSON.stringify(path.join(__dirname, "push-gate.ts"))}; process.exit(runPushGate(process.cwd(), ${JSON.stringify(UNIT)}, ()=>{}));`,
    );
    const outer = path.join(cwd, ".git", "outer-lock-status");
    const env = { ...process.env, LOCAL_STACK_LOCK_STATUS_FILE: outer };
    const waited = spawnSync(requireTsx(), [driver], { cwd, encoding: "utf8", env });
    expect(waited.status).toBe(75);
    expect(waited.stderr).toContain("gate says 75");
    expect(fs.readFileSync(outer, "utf8")).toContain("outcome=gave-up");
    expect(fs.readFileSync(receipt(cwd, code), "utf8")).toBe(before);
    expect(fs.existsSync(`${receipt(cwd, code)}.failed`)).toBe(false);
    fs.rmSync(outer);
    write(cwd, ".gate-plain-75", "yes");
    const failed = spawnSync(requireTsx(), [driver], { cwd, encoding: "utf8", env });
    expect(failed.status).toBe(75);
    expect(failed.stderr).toContain("gate says 75");
    expect(fs.existsSync(outer)).toBe(false);
    expect(fs.existsSync(`${receipt(cwd, code)}.failed`)).toBe(true);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
  });
  it("a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof", async () => {
    const { cwd, code } = fixture(
      "node -e \"const fs=require('fs'); if(!fs.existsSync('.gate-ran')){fs.writeFileSync('.gate-ran','yes');process.exit(0)} fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE,['lock=tests','outcome=held-too-long','holder=this gate'].join(String.fromCharCode(10))); process.exit(124)\"",
    );
    expect((await gate(cwd)).status).toBe(0);
    const driver = path.join(cwd, ".git", "gate-driver.mts");
    fs.writeFileSync(
      driver,
      `import {runPushGate} from ${JSON.stringify(path.join(__dirname, "push-gate.ts"))}; process.exit(runPushGate(process.cwd(), ${JSON.stringify(UNIT)}, ()=>{}));`,
    );
    const outer = path.join(cwd, ".git", "outer-lock-status");
    const env = { ...process.env, LOCAL_STACK_LOCK_STATUS_FILE: outer };
    const held = spawnSync(requireTsx(), [driver], { cwd, encoding: "utf8", env });
    expect(held.status, held.stderr).toBe(124);
    expect(fs.readFileSync(outer, "utf8")).toContain("outcome=held-too-long");
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
    expect(fs.existsSync(`${receipt(cwd, code)}.failed`)).toBe(true);
  });
  describe("a push started with BKIT_PUSH_FAST=1", () => {
    /**
     * Runs the gate under `script` on a machine that is always too loaded, with 10 cores and one
     * second to wait. Returns its exit code, its log and the environment its command saw.
     */
    function fastGate(script: string, fast: string) {
      const report =
        "node -e \"const e=process.env; require('fs').writeFileSync('.gate-env',[e.BKIT_TEST_WORKERS,e.BKIT_PUSH_FAST,e.LOCAL_STACK_LOCK_WHOLE].join())\"";
      const { cwd } = fixture(`bash scripts/ci/bkit-machine-lock.sh run --lock tests -- ${report}`);
      const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf8"));
      pkg.bkit = { testing: { maxLoadPerCore: 0.000001 } };
      write(cwd, "package.json", JSON.stringify(pkg));
      const templates = path.join(ROOT, ".bkit/templates/scripts/ci");
      write(cwd, "scripts/ci/bkit-machine-lock.sh", fs.readFileSync(script, "utf8"));
      write(
        cwd,
        "scripts/ci/bkit-test-awake.mjs",
        fs.readFileSync(path.join(templates, "bkit-test-awake.mjs"), "utf8"),
      );
      write(cwd, ".gate-bin/getconf", "#!/bin/sh\necho 10\n");
      fs.chmodSync(path.join(cwd, ".gate-bin/getconf"), 0o755);
      vi.stubEnv("PATH", path.join(cwd, ".gate-bin") + path.delimiter + process.env.PATH);
      vi.stubEnv("XDG_CACHE_HOME", path.join(cwd, ".gate-cache"));
      for (const name of ["CI", "BKIT_LOAD_CHECKED", "BKIT_TEST_SLOTS", "CLAUDE_CODE_REMOTE"])
        vi.stubEnv(name, undefined);
      for (const name of Object.keys(process.env))
        if (/^LOCAL_STACK_LOCK_(?:OWNER|PID|NAME|WHOLE)/.test(name)) vi.stubEnv(name, undefined);
      vi.stubEnv("BKIT_RUNTIME", "LOCAL");
      vi.stubEnv("LOCAL_STACK_LOCK_WAIT_S", "1");
      vi.stubEnv("BKIT_PUSH_FAST", fast);
      const log: string[] = [];
      const status = runPushGate(cwd, UNIT, (line) => log.push(line));
      const seen = path.join(cwd, ".gate-env");
      return {
        status,
        log: log.join("\n"),
        env: fs.existsSync(seen) ? fs.readFileSync(seen, "utf8") : null,
      };
    }
    const CURRENT = path.join(ROOT, ".bkit/templates/scripts/ci/bkit-machine-lock.sh");
    const OLD = path.join(ROOT, "tests/fixtures/machine-lock/machine-lock-6.3.0.sh");

    it("takes the tests lock whole and skips the load wait, and its command sees neither switch", () => {
      const result = fastGate(CURRENT, "1");
      expect(result).toMatchObject({ status: 0, env: "9,," });
      expect(result.log).toContain("BKIT_PUSH_FAST=1: taking the whole machine");
    });
    it("runs at normal speed and says so when the lock script is too old", () => {
      const result = fastGate(OLD, "1");
      expect(result).toMatchObject({ status: 75, env: null });
      expect(result.log).toContain("BKIT_PUSH_FAST=1 has no effect");
      expect(result.log).toContain("bkit upgrade");
    });
    it.each(["", "0"])("changes nothing when the variable is '%s'", (fast) => {
      const result = fastGate(CURRENT, fast);
      expect(result).toMatchObject({ status: 75, env: null });
      expect(result.log).not.toContain("BKIT_PUSH_FAST");
    });
  });
  it("executes the full gate and carries its proof across bookkeeping and empty commits", async () => {
    const { cwd, code } = fixture();
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.readFileSync(path.join(cwd, ".gate-ran"), "utf8")).toBe("yes");
    const bookkeeping = book(cwd);
    expect((await min(cwd, code, bookkeeping)).status).toBe(0);
    const empty = commit(cwd, "trigger");
    expect((await min(cwd, bookkeeping, empty)).status).toBe(0);
    expect((await run(cwd, "min-push", `--ref=${empty}`)).status).toBe(1);
  });
  it("a full-gate receipt carries an audit template's project-section increment to the minimum gate", async () => {
    const file = "docs/templates/bkit-audit-x.md";
    const template = (project: string) =>
      `<!-- bkit:start -->\n<!-- managed-version: 1 -->\nblock\n<!-- bkit:end -->\n\n## Project Instructions\n${project}\n`;
    const { cwd } = fixture();
    write(cwd, file, template("old"));
    const checked = commit(cwd, "add audit template");
    expect((await gate(cwd)).status).toBe(0);
    write(cwd, file, template("new project text"));
    const edited = commit(cwd, "edit project section");
    expect((await min(cwd, checked, edited)).status).toBe(0);
    write(cwd, file, template("new project text").replace("block", "changed block"));
    const above = commit(cwd, "edit managed block");
    expect((await min(cwd, edited, above)).status).toBe(1);
  });
  it("requires proof even when the pushed increment changes no files", async () => {
    const { cwd, code } = fixture();
    expect((await min(cwd, code, commit(cwd, "trigger"))).status).toBe(1);
    expect((await min(cwd, code, book(cwd))).status).toBe(1);
  });
  it("ignores malformed receipts", async () => {
    const { cwd, code } = fixture();
    expect((await gate(cwd)).status).toBe(0);
    write(cwd, path.relative(cwd, receipt(cwd, code)), "{bad");
    expect((await min(cwd, code, book(cwd))).status).toBe(1);
  });
  it.each([
    {
      kind: "tracked",
      script: "true",
      prepare: (cwd: string) => write(cwd, "src/code.ts", "dirty\n"),
    },
    {
      kind: "untracked",
      script: "true",
      prepare: (cwd: string) => write(cwd, "unexpected", "dirty\n"),
    },
    {
      kind: "mutated",
      script: "node -e \"require('fs').writeFileSync('src/code.ts','mutated')\"",
      prepare: () => undefined,
    },
    {
      kind: "committed",
      script: "git -c user.name=Test -c user.email=t@t commit --allow-empty -m gate",
      prepare: () => undefined,
    },
  ])("does not record a $kind tree", async ({ script, prepare }) => {
    const { cwd, code } = fixture(script);
    prepare(cwd);
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
  });
  it("records no proof for a failed gate or lighter gate", async () => {
    const { cwd, code } = fixture("exit 9");
    expect((await gate(cwd)).status).toBe(9);
    expect((await gate(cwd, "bkit:gate:min")).status).toBe(0);
    expect((await gate(cwd, "bkit:gate:static")).status).toBe(0);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
  });
  it("requires integration proof when integration is declared", async () => {
    const { cwd, code } = fixture("true", true);
    expect((await gate(cwd)).status).toBe(0);
    expect(fs.existsSync(receipt(cwd, code))).toBe(false);
    expect((await gate(cwd, INTEGRATION)).status).toBe(0);
    expect((await min(cwd, code, book(cwd))).status).toBe(0);
  });
  it("rejects new code, a mixed push, new branches with code, and non-ancestor old heads", async () => {
    const { cwd, code, base } = fixture();
    expect((await gate(cwd)).status).toBe(0);
    const docs = book(cwd);
    write(cwd, "src/code.ts", "after receipt\n");
    const afterReceipt = commit(cwd);
    expect((await min(cwd, ZERO, afterReceipt)).status).toBe(1);
    git(cwd, "reset", "-q", "--hard", docs);
    git(cwd, "checkout", "-qb", "other", base);
    write(cwd, "src/code.ts", "rewritten\n");
    const rewrite = book(cwd);
    expect((await min(cwd, code, rewrite)).status).not.toBe(0);
    git(cwd, "checkout", "-q", "feat/test");
    write(cwd, "src/code.ts", "untested\n");
    const newCode = commit(cwd);
    expect((await min(cwd, docs, newCode)).status).toBe(1);
    expect((await min(cwd, code, docs, `--update=${docs}:${newCode}`)).status).toBe(1);
  });
  it(
    "a new branch with only bookkeeping after a receipted ancestor takes the minimum gate",
    async () => {
      const { cwd } = fixture();
      expect((await gate(cwd)).status).toBe(0);
      book(cwd);
      write(cwd, "docs/plans/202611/logs/test/more.md", "more\n");
      const tip = commit(cwd);
      expect((await min(cwd, ZERO, tip)).status).toBe(0);
    },
    tierTimeouts(true).testTimeout,
  );
  it("invalidates proof when the gate definition changes", async () => {
    const { cwd, code } = fixture();
    expect((await gate(cwd)).status).toBe(0);
    write(
      cwd,
      "package.json",
      JSON.stringify({
        scripts: { [UNIT]: "echo different" },
        bkit: { testing: { minPushPaths: ["package.json"] } },
      }),
    );
    expect((await min(cwd, code, commit(cwd))).status).toBe(1);
  });
  it("keeps whole-branch docs-only classification and rejects mixed argument modes", async () => {
    const { cwd, base } = fixture();
    git(cwd, "checkout", "-qb", "docs", base);
    const docs = book(cwd);
    expect((await min(cwd, ZERO, docs)).status).toBe(0);
    expect((await min(cwd, base, docs, `--base=${base}`)).status).toBe(2);
    expect((await min(cwd, base, docs, `--ref=${docs}`)).status).toBe(2);
  });
  it("passes opts.env only to the gate child process without mutating process.env", () => {
    const { cwd } = fixture(
      "node -e \"require('fs').writeFileSync('.gate-env', JSON.stringify({ journal: process.env.BKIT_ENGINE_JOURNAL ?? null, custom: process.env.BKIT_TEST_CUSTOM ?? null }))\"",
    );
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    vi.stubEnv("BKIT_TEST_CUSTOM", undefined);
    expect(runPushGate(cwd, UNIT, () => undefined)).toBe(0);
    expect(JSON.parse(fs.readFileSync(path.join(cwd, ".gate-env"), "utf8"))).toEqual({
      journal: "on",
      custom: null,
    });

    expect(
      runPushGate(cwd, UNIT, () => undefined, {
        env: { BKIT_ENGINE_JOURNAL: "off", BKIT_TEST_CUSTOM: "scoped" },
      }),
    ).toBe(0);
    expect(JSON.parse(fs.readFileSync(path.join(cwd, ".gate-env"), "utf8"))).toEqual({
      journal: "off",
      custom: "scoped",
    });
    expect(process.env.BKIT_ENGINE_JOURNAL).toBe("on");
    expect(process.env.BKIT_TEST_CUSTOM).toBeUndefined();
  });
});
