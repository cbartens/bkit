// audits/hooks/preflight-sh.integration.test.ts — SessionStart hook (preflight.sh)
// runtime behaviour. Spawns the hook as install generates it (the host template with
// the shared tracker guard spliced in) as a bash child process, plus one source-level
// (no-subprocess) check of the Claude hook.
//
// The Claude hook runs as a Claude SessionStart hook, the Cursor one as a Cursor Cloud
// sessionStart hook (a different surface from the install-time TS preflight). Covered:
//   - IDE sessions (Claude: empty LINEAR_ISSUE_ID; Cursor: no is_background_agent) exit 0
//     carrying the rules-read advisory, built without python3.
//   - Missing BKIT_LINEAR_API_KEY / LINEAR_ISSUE_ID hard-stop, in each host's own
//     output shape, with the advisory riding the same one JSON document.
//   - Jira sessions read issue facts through bkit, with missing binaries and failed
//     reads stopping the session; the hook never calls Atlassian directly.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { readTemplate } from "../../render/parts";
import { localLimit } from "../../../../../vitest.timeout-budget";

const HOOK_SOURCES = path.join(__dirname, "..", "..", "..", "..", "core");
const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-preflight-"));
afterAll(() => fs.rmSync(GENERATED, { recursive: true, force: true }));
const [CLAUDE_HOOK, CURSOR_HOOK] = ["claude", "cursor"].map((host) => {
  const out = path.join(GENERATED, `${host}-preflight.sh`);
  fs.writeFileSync(
    out,
    readTemplate(path.join(HOOK_SOURCES, `.${host}`, "hooks", "bkit-preflight.sh")),
  );
  return out;
});

function runPreflight(
  hook: string,
  env: Record<string, string | undefined>,
  input = "{}",
  opts: { path?: string; cwd?: string; timeout?: number; shell?: string } = {},
): { status: number | null; stdout: string; stderr: string } {
  // Strip undefined keys so we don't leak the parent process env back in.
  const cleanEnv: Record<string, string> = {};
  for (const [k, v] of Object.entries(env)) {
    if (v !== undefined) cleanEnv[k] = v;
  }
  // cwd outside any git repo: Cursor's runtime marker write is skipped.
  const result = spawnSync(opts.shell ?? "bash", [hook], {
    cwd: opts.cwd ?? GENERATED,
    env: { PATH: opts.path ?? process.env.PATH ?? "", ...cleanEnv },
    input,
    encoding: "utf-8",
    timeout: opts.timeout ?? 10_000,
  });
  return {
    status: result.status,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
  };
}

// A `python3` that behaves like a missing one (127 = command not found), so a PATH
// holding it is a python3-less session. The advisory path must build its JSON without
// python3: Cursor's `failClosed: true` blocks a session on a non-zero exit, and Claude
// would lose the advisory silently.
const NO_PYTHON_BIN = path.join(GENERATED, "no-python-bin");
fs.mkdirSync(NO_PYTHON_BIN, { recursive: true });
const NO_PYTHON_STUB = path.join(NO_PYTHON_BIN, "python3");
fs.writeFileSync(NO_PYTHON_STUB, "#!/bin/sh\nexit 127\n");
fs.chmodSync(NO_PYTHON_STUB, 0o755);
const NO_PYTHON_PATH = `${NO_PYTHON_BIN}${path.delimiter}${process.env.PATH ?? ""}`;

/** The context string a rendered hook writes, in that host's own stdout envelope. */
function emittedContext(stdout: string): string {
  const doc = JSON.parse(stdout);
  return doc.hookSpecificOutput?.additionalContext ?? doc.additional_context;
}

describe("BAR-186 — Claude SessionStart preflight.sh runtime behaviour", () => {
  it("emits the rules advisory on a Claude IDE session", () => {
    const result = runPreflight(CLAUDE_HOOK, {});
    expect(result.status).toBe(0);
    expect(emittedContext(result.stdout)).toContain(".agents/rules.md");
  });

  it("a cloud session prints one JSON document carrying the advisory and the Linear guard result", () => {
    const result = runPreflight(CLAUDE_HOOK, { LINEAR_ISSUE_ID: "BAR-186-test" });
    expect(result.status).toBe(1);
    expect(result.stdout.trim().split("\n")).toHaveLength(1);
    const context = emittedContext(result.stdout);
    expect(context).toContain(".agents/rules.md");
    expect(context).toContain("HARD STOP");
  });

  it("missing BKIT_LINEAR_API_KEY hard-stops when LINEAR_ISSUE_ID is present (regression guard)", () => {
    const result = runPreflight(CLAUDE_HOOK, {
      LINEAR_ISSUE_ID: "BAR-186-test",
      // no BKIT_LINEAR_API_KEY
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("BKIT_LINEAR_API_KEY not set");
    expect(JSON.parse(result.stdout).hookSpecificOutput.additionalContext).toContain("HARD STOP");
  });

  it("a context carrying a control character still yields one parseable JSON document", () => {
    // The Linear guard interpolates LINEAR_ISSUE_ID verbatim into the key-missing FAIL
    // message. A control byte in it must not yield a document the host discards whole,
    // which would silently drop the HARD STOP and the advisory with it.
    const result = runPreflight(CLAUDE_HOOK, { LINEAR_ISSUE_ID: "BAR-186-\u000b-test" });
    expect(result.status).toBe(1);
    const doc = JSON.parse(result.stdout);
    expect(doc.hookSpecificOutput.additionalContext).toContain("HARD STOP");
  });
});

describe("Claude SessionStart preflight.sh — Jira session without an issue", () => {
  it("a Jira session (token set, no LINEAR_ISSUE_ID) emits the advisory and exits 0", () => {
    const result = runPreflight(CLAUDE_HOOK, { BKIT_JIRA_API_KEY: "t" });
    expect(result.status).toBe(0);
    expect(emittedContext(result.stdout)).toContain(".agents/rules.md");
    expect(result.stderr).toBe("");
  });

  it("neither generated hook reads the Jira token or calls Atlassian", () => {
    for (const hook of [CLAUDE_HOOK, CURSOR_HOOK]) {
      const text = fs.readFileSync(hook, "utf-8");
      expect(text, hook).not.toContain("BKIT_JIRA_API_KEY");
      expect(text, hook).not.toMatch(/atlassian/i);
    }
  });
});

describe("Cursor sessionStart preflight.sh runtime behaviour", () => {
  it("a Cursor session emits the advisory without python3 and exits 0", () => {
    const result = runPreflight(CURSOR_HOOK, {}, '{"is_background_agent": false}', {
      path: NO_PYTHON_PATH,
    });
    expect(result.status).toBe(0);
    expect(emittedContext(result.stdout)).toContain(".agents/rules.md");
  });

  it("a background agent without BKIT_LINEAR_API_KEY hard-stops in Cursor's shape", () => {
    const result = runPreflight(CURSOR_HOOK, {}, '{"is_background_agent": true}', {
      cwd: fixtureRepo("linear"),
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("BKIT_LINEAR_API_KEY not set");
    expect(JSON.parse(result.stdout).additional_context).toContain("HARD STOP");
  });

  it("a background agent with a key but no LINEAR_ISSUE_ID hard-stops", () => {
    const result = runPreflight(
      CURSOR_HOOK,
      { BKIT_LINEAR_API_KEY: "k" },
      '{"is_background_agent": true}',
      { cwd: fixtureRepo("linear") },
    );
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("LINEAR_ISSUE_ID not set");
  });

  it("a background agent with no tracker gets the advisory and no warning", () => {
    const result = runPreflight(CURSOR_HOOK, {}, BACKGROUND, { cwd: fixtureRepo("none") });
    expect(result.status).toBe(0);
    expect(result.stderr).toBe("");
    expect(onlyDocument(result.stdout)).toContain(".agents/rules.md");
  });
});

describe("preflight.sh — the rules-read advisory", () => {
  it("names .agents/rules.md and never AGENTS.md", () => {
    const sessions: Array<[string, string]> = [
      [CLAUDE_HOOK, "{}"],
      [CURSOR_HOOK, '{"is_background_agent": false}'],
    ];
    for (const [hook, input] of sessions) {
      const result = runPreflight(hook, {}, input);
      expect(result.status, hook).toBe(0);
      const context = emittedContext(result.stdout);
      expect(context, hook).toContain(".agents/rules.md");
      expect(context, hook).not.toContain("AGENTS.md");
      expect(fs.readFileSync(hook, "utf-8"), hook).not.toContain("AGENTS.md");
    }
  });

  it("a Claude session that restarts after a compaction is told to read the rules again", () => {
    const startup = emittedContext(runPreflight(CLAUDE_HOOK, {}).stdout);
    const result = runPreflight(
      CLAUDE_HOOK,
      {},
      '{"session_id":"s","hook_event_name":"SessionStart","source": "compact"}',
    );
    expect(result.status).toBe(0);
    expect(result.stdout.trim().split("\n")).toHaveLength(1);
    const compact = emittedContext(result.stdout);
    expect(compact).toContain("Your context was just summarised");
    expect(compact).toContain("Read it again now");
    expect(compact).toContain(".agents/rules.md");
    expect(compact).not.toContain("AGENTS.md");
    expect(compact).not.toContain(startup);
  });

  it("every other session start keeps the startup advisory, word for word", () => {
    const startup = emittedContext(runPreflight(CLAUDE_HOOK, {}).stdout);
    const inputs = [
      ...["startup", "resume", "clear"].map((source) => JSON.stringify({ source })),
      // The words quoted inside another field's value are not the `source` field.
      JSON.stringify({ source: "startup", cwd: '/w/"source":"compact"' }),
    ];
    for (const input of inputs) {
      const result = runPreflight(CLAUDE_HOOK, {}, input);
      expect(result.status, input).toBe(0);
      expect(emittedContext(result.stdout), input).toBe(startup);
    }
  });

  it("under /bin/bash a Claude compaction sends the whole fixed message as one JSON document", () => {
    const result = runPreflight(
      CLAUDE_HOOK,
      {},
      '{"hook_event_name":"SessionStart","source":"compact"}',
      { shell: "/bin/bash" },
    );
    expect(result.status).toBe(0);
    expect(result.stderr).toBe("");
    expect(result.stdout.trim().split("\n")).toHaveLength(1);
    const compact = emittedContext(result.stdout);
    expect(compact).toContain("carry on from there without first running Steps 1-2 again");
    expect(compact).toBe(
      "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. " +
        "Read it again now, before your next action, and follow every rule in it. " +
        "If you are running a /bkit-* workflow, read its workflow file again too, to its last line, " +
        "continuing from where a read stops early. " +
        "Then find your place with the `status resume` command its **Resume** rule names, " +
        "or in the manager notes for /bkit-manage, " +
        "and carry on from there without first running Steps 1-2 again.",
    );
  });
});

describe("preflight.sh — generated from one tracker guard", () => {
  it("both generated hooks carry the shared guard verbatim and never call bkit", () => {
    const guard = fs
      .readFileSync(path.join(HOOK_SOURCES, "hooks", "preflight-tracker.sh"), "utf-8")
      .trimEnd();
    for (const hook of [CLAUDE_HOOK, CURSOR_HOOK]) {
      const text = fs.readFileSync(hook, "utf-8");
      expect(text, hook).toContain(guard);
      // Prose may name the subcommands (a comment says "no bkit runtime"); only
      // ACTIVE lines must never call one.
      const code = text
        .split("\n")
        .filter((l) => !/^\s*#/.test(l))
        .join("\n");
      expect(code, hook).not.toMatch(/\bbkit (?:runtime|context|ci)\b/);
    }
  });
});

// ---------------------------------------------------------------------------
// SessionStart hook (preflight.sh)
//
// The bash hook at .bkit/core/.claude/hooks/bkit-preflight.sh runs as a
// Claude SessionStart hook (a different surface from the install-time TS
// preflight in checks/before/). Covered behaviour:
//   - Brew-bin check is Darwin-gated (Linux sandbox / CI pass through).
//   - IDE-skip path (empty LINEAR_ISSUE_ID exits 0 silently).
//   - Missing BKIT_LINEAR_API_KEY hard-stops when a Linear issue is present.
//
// The runtime behaviour (real bash subprocess) is covered above; this is the
// source-level (no-subprocess) check.
// ---------------------------------------------------------------------------

const SESSIONSTART_HOOK_PATH = path.join(
  __dirname,
  "..",
  "..",
  "..",
  "..",
  "core",
  ".claude",
  "hooks",
  "bkit-preflight.sh",
);

describe("BAR-186 — SessionStart preflight.sh source-level checks", () => {
  it("brew-bin loop is wrapped in a Darwin OS gate", () => {
    const src = fs.readFileSync(SESSIONSTART_HOOK_PATH, "utf-8");
    // Darwin gate must precede the brew-bin loop
    expect(src).toMatch(/\[\[\s+"\$\(uname\)"\s+==\s+"Darwin"\s+\]\]/);
    const darwinIdx = src.search(/\[\[\s+"\$\(uname\)"\s+==\s+"Darwin"\s+\]\]/);
    const brewBinsIdx = src.indexOf("REQUIRED_BREW_BINS=");
    expect(darwinIdx).toBeGreaterThan(-1);
    expect(brewBinsIdx).toBeGreaterThan(-1);
    expect(darwinIdx).toBeLessThan(brewBinsIdx);
  });
});

// ---------------------------------------------------------------------------
// Tracker-aware guard (preflight-tracker.sh): GitHub REST and Linear by state category.
// Each case runs in its own fixture repo (package.json with bkit.tracker.default, an
// origin remote, a feat/{FID} branch) with a `curl` stub first on PATH.
// ---------------------------------------------------------------------------

const BACKGROUND = '{"is_background_agent": true}';

/** A fixture consumer repo on `feat/12-thing`, its tracker set in package.json. */
function fixtureRepo(tracker: string | undefined, branch = "feat/12-thing"): string {
  const cwd = fs.mkdtempSync(path.join(GENERATED, "repo-"));
  spawnSync("git", ["init", "-q", "-b", branch], { cwd });
  spawnSync("git", ["remote", "add", "origin", "https://github.com/o/r.git"], { cwd });
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify(tracker ? { bkit: { tracker: { default: tracker } } } : {}),
  );
  return cwd;
}

/**
 * A `curl` stub: prints `body` and exits `exit` (or fails with 22 and no output). Its
 * directory is returned as a PATH that puts the stub before the real curl.
 */
function curlStub(body: string, exit = 0): string {
  const bin = fs.mkdtempSync(path.join(GENERATED, "curl-"));
  const file = path.join(bin, "curl");
  fs.writeFileSync(path.join(bin, "reply"), body);
  fs.writeFileSync(
    file,
    `#!/bin/sh\n[ ${exit} -eq 0 ] && cat "${path.join(bin, "reply")}"\nexit ${exit}\n`,
  );
  fs.chmodSync(file, 0o755);
  return `${bin}${path.delimiter}${process.env.PATH ?? ""}`;
}

/** A `curl` stub that only records it was called: its PATH and the marker file it touches. */
function curlRecorder(): { pathVar: string; marker: string } {
  const bin = fs.mkdtempSync(path.join(GENERATED, "curl-rec-"));
  const marker = path.join(bin, "called");
  fs.writeFileSync(path.join(bin, "curl"), `#!/bin/sh\ntouch '${marker}'\nexit 0\n`);
  fs.chmodSync(path.join(bin, "curl"), 0o755);
  return { pathVar: `${bin}${path.delimiter}${process.env.PATH ?? ""}`, marker };
}

const githubIssue = (state: string, labels: string[]) =>
  JSON.stringify({ state, labels: labels.map((name) => ({ name })) });

function jiraFixture(
  terminal: boolean,
  labels = ["bkit:auto"],
  failure?: "auth" | "timeout",
): { cwd: string; env: Record<string, string>; calls: string } {
  const cwd = fixtureRepo("jira", "feat/ab2-12-thing");
  const bin = path.join(cwd, "node_modules", ".bin");
  fs.mkdirSync(bin, { recursive: true });
  fs.symlinkSync(path.resolve("tests/fixtures/gh/bin/gh"), path.join(bin, "bkit"));
  const calls = path.join(cwd, "fetch-args");
  const body = path.join(cwd, "fetch-body.sh");
  const reply = path.join(cwd, "fetch-reply.json");
  fs.writeFileSync(
    reply,
    JSON.stringify(
      failure === "auth"
        ? { reason: "auth" }
        : {
            title: "Fixture issue",
            url: "https://example.atlassian.net/browse/AB2-12",
            state: terminal ? "Shipped" : "In progress",
            labels,
            terminal,
            files: {},
          },
    ),
  );
  fs.writeFileSync(
    body,
    `printf '%s\\n' "$@" > '${calls}'\n` +
      (failure === "timeout" ? "sleep 21\n" : `cat '${reply}'\n`) +
      `exit ${failure === "auth" ? 80 : 0}\n`,
  );
  return { cwd, env: { BKIT_FAKE_TOOL_SCRIPT: body }, calls };
}

/** The one JSON document on stdout, parsed; fails the case when there are more lines. */
function onlyDocument(stdout: string): string {
  expect(stdout.trim().split("\n")).toHaveLength(1);
  return emittedContext(stdout);
}

describe("preflight-tracker.sh — GitHub tracker", () => {
  const run = (reply: string, env: Record<string, string | undefined> = {}, curlExit = 0) =>
    runPreflight(
      CURSOR_HOOK,
      { BKIT_GH_TOKEN: "ghp_x", GITHUB_ISSUE_ID: "12", ...env },
      BACKGROUND,
      { cwd: fixtureRepo("github"), path: curlStub(reply, curlExit) },
    );

  it("github issue without bkit:auto stops the Cursor background session", () => {
    const result = run(githubIssue("open", ["enhancement"]));
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toContain("bkit:auto");
  });

  it("github closed issue stops the session and an open labelled one passes", () => {
    const closed = run(githubIssue("closed", ["bkit:auto"]));
    expect(closed.status).toBe(1);
    expect(onlyDocument(closed.stdout)).toContain("HARD STOP");
    const open = run(githubIssue("open", ["bkit:auto"]));
    expect(open.status).toBe(0);
    const context = onlyDocument(open.stdout);
    expect(context).toContain("PASS");
    expect(context).not.toContain("HARD STOP");
  });

  it.each([
    ["curl failure", { BKIT_GH_TOKEN: "ghp_x" }, 22, /github.*(could not|failed)/i],
    ["BKIT_GH_TOKEN unset", { BKIT_GH_TOKEN: undefined }, 0, /BKIT_GH_TOKEN/],
  ])(
    "github read failure stops the session naming the tracker and the reason",
    (_n, env, curlExit, reason) => {
      const result = run(githubIssue("open", ["bkit:auto"]), env, curlExit);
      expect(result.status).toBe(1);
      const context = onlyDocument(result.stdout);
      expect(context).toContain("HARD STOP");
      expect(context).toMatch(reason);
    },
  );

  it("a GITHUB_ISSUE_ID that is not digits stops the session before any API call", () => {
    const { pathVar: stub, marker } = curlRecorder();
    const result = runPreflight(
      CURSOR_HOOK,
      { BKIT_GH_TOKEN: "ghp_x", GITHUB_ISSUE_ID: "../../other/repo/issues/1" },
      BACKGROUND,
      { cwd: fixtureRepo("github"), path: stub },
    );
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toContain("GITHUB_ISSUE_ID");
    expect(context).toMatch(/digits/i);
    expect(fs.existsSync(marker)).toBe(false);
  });
});

describe("preflight-tracker.sh — unknown tracker name", () => {
  it("a mistyped bkit.tracker.default stops the session naming the value and the valid names", () => {
    const result = runPreflight(CURSOR_HOOK, { GITHUB_ISSUE_ID: "12" }, BACKGROUND, {
      cwd: fixtureRepo("GitHub"),
    });
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toContain('"GitHub"');
    expect(context).toContain("github, linear, jira, none");
    expect(result.stderr).toContain('"GitHub"');
  });
});

describe("preflight-tracker.sh — Linear tracker by state category", () => {
  it("linear completed state renamed Shipped stops the session", () => {
    const reply = JSON.stringify({
      data: {
        issue: {
          identifier: "ENG-4",
          title: "T",
          state: { name: "Shipped", type: "completed" },
          labels: { nodes: [{ name: "bkit:auto" }] },
        },
      },
    });
    const result = runPreflight(
      CURSOR_HOOK,
      { BKIT_LINEAR_API_KEY: "k", LINEAR_ISSUE_ID: "ENG-4" },
      BACKGROUND,
      { cwd: fixtureRepo("linear"), path: curlStub(reply) },
    );
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toContain("terminal");
  });
});

describe("preflight-tracker.sh — Jira and session issue sources", () => {
  it("jira terminal issue stops the Cursor background session", () => {
    const terminal = jiraFixture(true);
    const stopped = runPreflight(CURSOR_HOOK, terminal.env, BACKGROUND, {
      cwd: terminal.cwd,
    });
    expect(stopped.status).toBe(1);
    const context = onlyDocument(stopped.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toMatch(/Jira/i);
    expect(context).toMatch(/terminal|finished|Shipped/i);
    expect(context).not.toContain('"terminal"');
    const args = fs.readFileSync(terminal.calls, "utf-8").trim().split("\n");
    expect(args.slice(0, 2)).toEqual(["issues", "fetch"]);
    expect(args.join(" ")).toMatch(/--issue(?:=| )AB2-12(?: |$)/);
    expect(args.join(" ")).toMatch(/--outbox(?:=| )\S+/);
    expect(args).toContain("--json");

    const open = jiraFixture(false);
    const passed = runPreflight(CURSOR_HOOK, open.env, BACKGROUND, { cwd: open.cwd });
    expect(passed.status).toBe(0);
    expect(onlyDocument(passed.stdout)).toContain("PASS");

    const unlabelled = jiraFixture(false, []);
    const optedOut = runPreflight(CURSOR_HOOK, unlabelled.env, BACKGROUND, {
      cwd: unlabelled.cwd,
    });
    expect(optedOut.status).toBe(1);
    expect(onlyDocument(optedOut.stdout)).toContain("bkit:auto");
  });

  it("jira session without node_modules/.bin/bkit stops naming the missing bin", () => {
    const result = runPreflight(CURSOR_HOOK, {}, BACKGROUND, {
      cwd: fixtureRepo("jira", "feat/ab2-12-thing"),
    });
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toMatch(/Jira/i);
    expect(context).toContain("node_modules/.bin/bkit");
    expect(context).toMatch(/missing|absent|not (?:found|installed|available)/i);
  });

  it(
    "jira fetch %s stops the session naming the tracker and the reason",
    () => {
      for (const [reason, message] of [
        ["auth", /auth/i],
        ["timeout", /timeout|timed out/i],
      ] as const) {
        const fixture = jiraFixture(false, ["bkit:auto"], reason);
        const result = runPreflight(CURSOR_HOOK, fixture.env, BACKGROUND, {
          cwd: fixture.cwd,
          timeout: 25_000,
        });
        expect(result.status, reason).toBe(1);
        const context = onlyDocument(result.stdout);
        expect(context, reason).toContain("HARD STOP");
        expect(context, reason).toMatch(/Jira/i);
        expect(context, reason).toMatch(message);
        expect(fs.existsSync(fixture.calls), reason).toBe(true);
      }
    },
    localLimit(30_000),
  );

  it("%s session with no issue id records bkit:auto not verified and exits 0", () => {
    for (const tracker of ["github", "jira"]) {
      const result = runPreflight(CURSOR_HOOK, {}, BACKGROUND, {
        cwd: fixtureRepo(tracker, "work/session"),
      });
      expect(result.status, tracker).toBe(0);
      const context = onlyDocument(result.stdout);
      expect(context, tracker).toContain(
        "Guard pre-check: SKIPPED — no issue id; bkit:auto not verified",
      );
      expect(context, tracker).toContain(".agents/rules.md");
      expect(context, tracker).not.toContain("HARD STOP");
      expect(result.stderr, tracker).toBe("");
    }
  });

  it("Claude session carrying GITHUB_ISSUE_ID runs the tracker guard", () => {
    const result = runPreflight(
      CLAUDE_HOOK,
      { GITHUB_ISSUE_ID: "12", BKIT_GH_TOKEN: "fixture-token" },
      "{}",
      {
        cwd: fixtureRepo("github", "work/session"),
        path: curlStub(githubIssue("open", [])),
      },
    );
    expect(result.status).toBe(1);
    const context = onlyDocument(result.stdout);
    expect(context).toContain("HARD STOP");
    expect(context).toContain("bkit:auto");
    expect(context).toContain(".agents/rules.md");
  });

  it("unset tracker without LINEAR_ISSUE_ID adds advisory context and exits 0", () => {
    for (const tracker of [undefined, "none"]) {
      const result = runPreflight(CURSOR_HOOK, {}, BACKGROUND, {
        cwd: fixtureRepo(tracker),
      });
      expect(result.status, String(tracker)).toBe(0);
      const context = onlyDocument(result.stdout);
      expect(context).toContain(".agents/rules.md");
      expect(context).not.toContain("HARD STOP");
      expect(result.stderr).toBe("");
    }
  });
});

describe("preflight-tracker.sh — one shared part", () => {
  it("generated Claude and Cursor hooks carry the one preflight-tracker.sh part", () => {
    const part = path.join(HOOK_SOURCES, "hooks", "preflight-tracker.sh");
    expect(fs.existsSync(part)).toBe(true);
    const guard = fs.readFileSync(part, "utf-8").trimEnd();
    for (const hook of [CLAUDE_HOOK, CURSOR_HOOK]) {
      expect(fs.readFileSync(hook, "utf-8"), hook).toContain(guard);
    }
    expect(fs.existsSync(path.join(HOOK_SOURCES, "hooks", "preflight-linear.sh"))).toBe(false);
  });
});
