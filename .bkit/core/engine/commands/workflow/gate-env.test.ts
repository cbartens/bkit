import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { stubDirenv } from "../../../../../vitest.gate-fixture";
import { loadGateEnv } from "./gate-env";
import { runGateUnderLock } from "./junit";

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

/** A folder with `envrc` as its `.envrc` (none when null), and a local shell that never loaded it. */
function repo(envrc: string | null) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gate-env-"));
  dirs.push(cwd);
  if (envrc !== null) fs.writeFileSync(path.join(cwd, ".envrc"), envrc);
  const bin = stubDirenv(path.join(cwd, "bin"));
  const env: NodeJS.ProcessEnv = {
    PATH: `${bin}${path.delimiter}${process.env.PATH}`,
    HOME: cwd,
    BKIT_RUNTIME: "LOCAL",
    BKIT_LOAD_CHECKED: "1",
  };
  return { cwd, env };
}

const loadedEnv = (cwd: string, env: NodeJS.ProcessEnv): NodeJS.ProcessEnv => {
  const result = loadGateEnv(cwd, env);
  if (!result.ok) throw new Error(result.message);
  return result.env;
};

describe("loadGateEnv", () => {
  it("adds the .envrc variables to the caller's environment", () => {
    const { cwd, env } = repo("export FROM_ENVRC=yes\n");
    expect(loadedEnv(cwd, { ...env, MINE: "kept" })).toMatchObject({
      FROM_ENVRC: "yes",
      MINE: "kept",
    });
  });

  it.each([
    { name: "there is no .envrc", envrc: null, extra: {} },
    { name: "CI is set", envrc: "export FROM_ENVRC=yes\n", extra: { CI: "1" } },
    {
      name: "the session runs in the cloud",
      envrc: "export FROM_ENVRC=yes\n",
      extra: { BKIT_RUNTIME: "CLOUD_CLAUDE" },
    },
    {
      name: "the pre-push hook has loaded it",
      envrc: "export FROM_ENVRC=yes\n",
      extra: { BKIT_PRE_PUSH_LOGGED: "1" },
    },
  ])("returns the environment unchanged, without direnv, when $name", ({ envrc, extra }) => {
    const { cwd, env } = repo(envrc);
    const caller = { ...env, ...extra, PATH: "/nonexistent" };
    expect(loadedEnv(cwd, caller)).toBe(caller);
  });

  it("never adds bkit's tokens or a .bkit/.env key, and keeps the ones the caller had", () => {
    const { cwd, env } = repo(
      "export BKIT_GH_TOKEN=loaded BKIT_OPENAI_API_KEY=loaded OWN_KEY=loaded APP_KEY=loaded\n",
    );
    fs.mkdirSync(path.join(cwd, ".bkit"));
    fs.writeFileSync(path.join(cwd, ".bkit", ".env"), "# keys\nexport OWN_KEY = x\n");
    const loaded = loadedEnv(cwd, { ...env, BKIT_GH_TOKEN: "caller" });
    expect(loaded).toMatchObject({ BKIT_GH_TOKEN: "caller", APP_KEY: "loaded" });
    expect(loaded).not.toHaveProperty("BKIT_OPENAI_API_KEY");
    expect(loaded).not.toHaveProperty("OWN_KEY");
  });

  it("names the command to run when .envrc is untrusted, direnv is missing or .envrc fails", () => {
    const untrusted = repo("export FROM_ENVRC=yes\n");
    fs.writeFileSync(path.join(untrusted.cwd, ".envrc-untrusted"), "");
    expect(loadGateEnv(untrusted.cwd, untrusted.env)).toMatchObject({
      ok: false,
      message: expect.stringContaining("not trusted: run `direnv allow .`"),
    });
    const missing = repo("export FROM_ENVRC=yes\n");
    expect(loadGateEnv(missing.cwd, { ...missing.env, PATH: "/nonexistent" })).toMatchObject({
      ok: false,
      message: expect.stringContaining("direnv is not installed"),
    });
    const broken = repo("echo 'bad line' >&2; exit 1\n");
    expect(loadGateEnv(broken.cwd, broken.env)).toMatchObject({
      ok: false,
      message: expect.stringMatching(/bad line\n\.envrc failed to load/),
    });
  });
});

describe("runGateUnderLock with an .envrc", () => {
  const start = (argv: string[], untrusted = false) => {
    const { cwd, env } = repo("export FROM_ENVRC=yes ENGINE_VAR=envrc\n");
    if (untrusted) fs.writeFileSync(path.join(cwd, ".envrc-untrusted"), "");
    const log = path.join(cwd, "logs", "gate.log");
    const run = runGateUnderLock(argv, cwd, log, { ENGINE_VAR: "engine" }, { base: env });
    return { run, text: fs.readFileSync(log, "utf-8") };
  };

  it("the gate sees the .envrc variables, and bkit's own values win", () => {
    const { run, text } = start(["sh", "-c", 'echo "$FROM_ENVRC $ENGINE_VAR"; exit 5']);
    expect(run).toMatchObject({ exitCode: 5, lock: "gate" });
    expect(text).toContain("yes engine");
  });

  it("a missing gate command still exits 127", () => {
    expect(start(["bkit-no-such-command-1403"]).run.exitCode).toBe(127);
  });

  it("an untrusted .envrc exits 126 and never starts the gate", () => {
    const { run, text } = start(["sh", "-c", "echo started"], true);
    expect(run).toMatchObject({ exitCode: 126, lock: "gate" });
    expect(text).toContain("direnv allow .");
    expect(text).not.toContain("\nstarted");
  });
});
