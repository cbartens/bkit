import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { runCommand } from "../../.bkit/core/engine/commands/lib.js";
import { COMMANDS } from "../../.bkit/core/engine/commands/registry.js";

export function loopFixture(ask = true, max = 2) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-loop-test-")));
  const git = (...args: string[]) => {
    const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
    if (result.status !== 0) throw new Error(result.stderr);
    return result.stdout.trim();
  };
  git("init", "-q");
  git(
    "-c",
    "user.name=test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "--allow-empty",
    "-qm",
    "base",
  );
  const logs = path.join(root, "docs/plans/202612/logs/7-loop");
  fs.mkdirSync(logs, { recursive: true });
  const file = path.join(logs, "status.jsonl");
  const plan = path.join(root, "docs/plans/202612/7-loop-plan.md");
  fs.writeFileSync(plan, "- [ ] **TASK 1:** repair\n");
  git("add", plan);
  git(
    "-c",
    "user.name=test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "-qm",
    "initial plan",
  );
  const sha = git("rev-parse", "HEAD");
  let clock = 0;
  const at = () => new Date(Date.UTC(2026, 11, 1, 0, 0, clock++)).toISOString();
  const rows: Record<string, unknown>[] = [
    {
      type: "workflow-started",
      workflow: "build",
      at: at(),
      limits: {
        "build.verify": { ask, max },
        "build.holistic": { ask, max },
        "build.tests": { ask, max },
      },
    },
  ];
  const save = () =>
    fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
  const row = (type: string, extra: Record<string, unknown>) => {
    rows.push({ type, workflow: "build", at: at(), ...extra });
    save();
  };
  const step = (name: string, extra: Record<string, unknown> = {}) =>
    row("step-done", {
      step: name,
      status: "DONE",
      parentSha: sha,
      artifacts: [],
      ...extra,
    });
  step("build-group-start", { group: 1 });
  const report = (name: string, text: string) => {
    const target = path.join(logs, name);
    fs.writeFileSync(target, text);
    return path.relative(root, target);
  };
  const command = async (args: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...args, "--json"], COMMANDS, {
      cwd: root,
      classicVerbs: new Set(),
      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
    });
    const json: Record<string, unknown> = out.length ? JSON.parse(out.join("")) : {};
    return { code, json, err: err.join("") };
  };
  const next = (loop: string, extra: string[] = []) =>
    command([
      "loops",
      "next",
      `--file=${file}`,
      `--loop=${loop}`,
      ...(loop === "verify" ? ["--group=1"] : []),
      `--outbox=${logs}`,
      "--bkit=/opt/test/bkit",
      ...extra,
    ]);
  const check = (
    loop: string,
    verdict: string,
    failures = 1,
    extra: Record<string, unknown> = {},
  ) =>
    step(
      loop === "verify"
        ? "build-plan-verify"
        : loop === "holistic"
          ? "build-plan-verify-holistic"
          : "build-run-tests",
      { verdict, failures, attempt: 1, ...(loop === "verify" ? { group: 1 } : {}), ...extra },
    );
  const gate = (loop: string, verdict: string) =>
    row("test-run", {
      step: loop === "verify" ? "build-group-gate-1" : "build-holistic-gate",
      verdict,
      failures: verdict === "PASS" ? 0 : 1,
      attempt: 1,
      failedTests: ["a.test.ts > fails"],
    });
  save();
  return {
    root,
    logs,
    file,
    plan,
    sha,
    rows,
    save,
    row,
    step,
    report,
    command,
    next,
    check,
    gate,
    git,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  };
}
