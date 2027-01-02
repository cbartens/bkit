// audits/hooks/readguard-parity.integration.test.ts — one ReadGuard behaviour table, every host.
//
// bkit generates the five ReadGuard hooks at install from one shared engine
// (`.bkit/core/hooks/readguard-engine.js`), plus the shared CJS payload adapter
// (`readguard-payload.js`) for Claude, Cursor, Codex and Antigravity, and they reach the
// model by different routes: Claude / Codex / Antigravity write
// `hookSpecificOutput.additionalContext`, Cursor writes `additional_context` with
// `permission: "allow"`, opencode appends the note to the tool result after the read.
//
// Every row runs against every host's GENERATED hook (the template as install renders it)
// through an adapter that normalises the delivery mechanism away. A behaviour that cannot
// hold on some host is stated here as an explicit exception.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { afterAll, describe, expect, it } from "vitest";

import { readTemplate } from "../../render/parts";

const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-rg-parity-"));
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-rg-work-"));
afterAll(() => {
  fs.rmSync(GENERATED, { recursive: true, force: true });
  fs.rmSync(WORK, { recursive: true, force: true });
});
const [CLAUDE_HOOK, CURSOR_HOOK, OPENCODE_PLUGIN, CODEX_HOOK, ANTIGRAVITY_HOOK] = [
  [".claude/hooks/bkit-readguard.cjs", "claude.cjs"],
  [".cursor/hooks/bkit-readguard.cjs", "cursor.cjs"],
  // `.mjs`: the plugin is an ES module, and the temp dir has no package.json saying so.
  [".opencode/plugin/bkit-readguard.js", "opencode.mjs"],
  [".codex/hooks/bkit-readguard.cjs", "codex.cjs"],
  [".agents/plugins/bkit/hooks/bkit-readguard.cjs", "antigravity.cjs"],
].map(([rel, name]) => {
  const out = path.join(GENERATED, name);
  fs.writeFileSync(out, readTemplate(path.resolve(".bkit/core", rel)));
  return out;
});

type Host = "claude" | "cursor" | "opencode" | "codex" | "antigravity";
const HOSTS: Host[] = ["claude", "cursor", "opencode", "codex", "antigravity"];

let counter = 0;
function newSession(): string {
  counter += 1;
  // Random component: logs are keyed by session id and persist in the OS temp dir for 24h.
  return `rg-parity-${process.pid}-${counter}-${Math.random().toString(36).slice(2)}`;
}

/** A fresh 100-line file, so no row inherits another's read log entry. */
function newFile(lines = 100): string {
  counter += 1;
  const file = path.join(WORK, `file-${counter}.ts`);
  fs.writeFileSync(
    file,
    Array.from({ length: lines }, (_, i) => `line ${i + 1}`).join("\n") + "\n",
  );
  return file;
}

// ---------------------------------------------------------------------------
// Host adapters
// ---------------------------------------------------------------------------

interface Call {
  session: string;
  /** A read-tool call of lines start..end, or a shell command. */
  read?: { file: string; start: number; end: number };
  shell?: string;
  agentId?: string;
  env?: Record<string, string | undefined>;
}

/** Codex has no read tool: a read-tool row becomes the equivalent `sed -n` command. */
function asShell(c: Call): string {
  if (c.shell !== undefined) return c.shell;
  const r = c.read!;
  return `sed -n '${r.start},${r.end}p' ${r.file}`;
}

function spawnHook(hook: string, payload: object, env?: Record<string, string | undefined>) {
  const res = spawnSync("node", [hook], {
    input: JSON.stringify(payload),
    encoding: "utf-8",
    env: { ...process.env, BKIT_READGUARD: undefined, ...env },
  });
  return res.stdout.trim() ? JSON.parse(res.stdout.trim()) : {};
}

function claudeShaped(out: { hookSpecificOutput?: { additionalContext?: string } }): string {
  return String(out.hookSpecificOutput?.additionalContext ?? "");
}

function runClaude(c: Call): string {
  const payload = c.read
    ? {
        tool_name: "Read",
        tool_input: {
          file_path: c.read.file,
          offset: c.read.start,
          limit: c.read.end - c.read.start + 1,
        },
      }
    : { tool_name: "Bash", tool_input: { command: c.shell } };
  return claudeShaped(
    spawnHook(
      CLAUDE_HOOK,
      {
        ...payload,
        session_id: c.session,
        cwd: WORK,
        hook_event_name: "PreToolUse",
        agent_id: c.agentId,
      },
      c.env,
    ),
  );
}

function runCursor(c: Call): string {
  const payload = c.read
    ? {
        tool_name: "Read",
        tool_input: {
          file_path: c.read.file,
          offset: c.read.start,
          limit: c.read.end - c.read.start + 1,
        },
      }
    : { tool_name: "Shell", tool_input: { command: c.shell, working_directory: WORK } };
  const out = spawnHook(
    CURSOR_HOOK,
    {
      ...payload,
      conversation_id: c.session,
      hook_event_name: "preToolUse",
      workspace_roots: [WORK],
      cursor_version: "3.17.8",
    },
    c.env,
  );
  expect(out.permission).toBe("allow");
  return String(out.additional_context ?? "");
}

function runCodex(c: Call): string {
  return claudeShaped(
    spawnHook(
      CODEX_HOOK,
      {
        tool_name: "Bash",
        tool_input: { command: ["bash", "-lc", asShell(c)] },
        session_id: c.session,
        cwd: WORK,
        hook_event_name: "PreToolUse",
        agent_id: c.agentId,
      },
      c.env,
    ),
  );
}

/** Antigravity's live-verified envelope; its reply is `{ decision, reason }`. */
function antigravityPayload(c: Call): object {
  const toolCall = c.read
    ? {
        name: "view_file",
        args: {
          AbsolutePath: c.read.file,
          StartLine: c.read.start,
          EndLine: c.read.end,
          toolAction: "Viewing file lines",
        },
      }
    : { name: "run_command", args: { CommandLine: c.shell, Cwd: WORK, toolAction: "Running" } };
  return { conversationId: c.session, toolCall, workspacePaths: [WORK] };
}

/** Only a deny's reason reaches the model, so the note arrives as a one-time deny. */
function runAntigravity(c: Call): string {
  const out = spawnHook(ANTIGRAVITY_HOOK, antigravityPayload(c), c.env);
  expect(["allow", "deny"]).toContain(out.decision);
  return out.decision === "deny" ? String(out.reason ?? "") : "";
}

async function withEnv<T>(
  env: Record<string, string | undefined>,
  fn: () => Promise<T>,
): Promise<T> {
  const saved: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries({ BKIT_READGUARD: undefined, ...env })) {
    saved[k] = process.env[k];
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  try {
    return await fn();
  } finally {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

async function loadOpencode() {
  return (await import(pathToFileURL(OPENCODE_PLUGIN).href)).default;
}

/** Drives the plugin as OpenCode 2.0 does: setup(ctx), then execute.after with a result. */
async function runOpencode(c: Call): Promise<string> {
  return withEnv(c.env ?? {}, async () => {
    const plugin = await loadOpencode();
    const hooks: Record<string, (event: object) => Promise<void>> = {};
    await plugin.setup({
      tool: {
        hook: async (name: string, cb: (event: object) => Promise<void>) => {
          hooks[name] = cb;
        },
      },
    });
    const input = c.read
      ? { path: c.read.file, offset: c.read.start, limit: c.read.end - c.read.start + 1 }
      : { command: c.shell, workdir: WORK };
    const result: { content: { type: string; text: string }[] } = { content: [] };
    await hooks["execute.after"]({
      tool: c.read ? "read" : "shell",
      sessionID: c.session,
      id: "rg-parity-call",
      input,
      status: "completed",
      result,
    });
    return result.content.map((part) => part.text).join("");
  });
}

async function run(host: Host, c: Call): Promise<string> {
  if (host === "claude") return runClaude(c);
  if (host === "cursor") return runCursor(c);
  if (host === "codex") return runCodex(c);
  if (host === "antigravity") return runAntigravity(c);
  return runOpencode(c);
}

/** Sends the host its compaction signal and returns the hook's JSON response ({} when it has none). */
async function sendCompactSignal(host: Host, session: string): Promise<unknown> {
  if (host === "claude" || host === "codex") {
    const hook = host === "claude" ? CLAUDE_HOOK : CODEX_HOOK;
    return spawnHook(hook, { hook_event_name: "PreCompact", session_id: session, trigger: "auto" });
  }
  if (host === "cursor") {
    return spawnHook(CURSOR_HOOK, {
      hook_event_name: "preCompact",
      conversation_id: session,
      trigger: "auto",
    });
  }
  if (host === "opencode") {
    // OpenCode 1.x: server() returns the event hook.
    const hooks = await (await loadOpencode()).server();
    await hooks.event({ event: { type: "session.compacted", properties: { sessionID: session } } });
    return {};
  }
  throw new Error(`${host} has no compaction signal`);
}

/** Tells the host the conversation was summarised. */
async function compact(host: Host, session: string): Promise<void> {
  expect(await sendCompactSignal(host, session)).toEqual({});
}

// ---------------------------------------------------------------------------
// The behaviour table — every row asserted on every host
// ---------------------------------------------------------------------------

describe("readguard behaviour parity — repeat reads", () => {
  for (const host of HOSTS) {
    describe(host, () => {
      it("a first read is silent", async () => {
        const file = newFile();
        expect(await run(host, { session: newSession(), read: { file, start: 1, end: 40 } })).toBe(
          "",
        );
      });

      it("the same range again, file unchanged, gets the note naming file and lines", async () => {
        const session = newSession();
        const file = newFile();
        await run(host, { session, read: { file, start: 10, end: 40 } });
        const note = await run(host, { session, read: { file, start: 10, end: 40 } });
        expect(note).toContain("[bkit ReadGuard]");
        expect(note).toContain(`${path.basename(file)}\` lines 10-40`);
        expect(note).toContain(
          "If that output is no longer in your context (summarised, or read by another agent), re-read the lines.",
        );
      });

      it("a range inside earlier reads gets the note", async () => {
        const session = newSession();
        const file = newFile();
        await run(host, { session, read: { file, start: 1, end: 30 } });
        await run(host, { session, read: { file, start: 31, end: 60 } });
        expect(await run(host, { session, read: { file, start: 20, end: 50 } })).toContain(
          "lines 20-50",
        );
      });

      it("a range reaching past earlier reads is silent", async () => {
        const session = newSession();
        const file = newFile();
        await run(host, { session, read: { file, start: 1, end: 30 } });
        expect(await run(host, { session, read: { file, start: 20, end: 60 } })).toBe("");
      });

      it("a changed file is silent and starts a fresh log", async () => {
        const session = newSession();
        const file = newFile();
        await run(host, { session, read: { file, start: 1, end: 30 } });
        fs.appendFileSync(file, "line 101\n");
        expect(await run(host, { session, read: { file, start: 1, end: 30 } })).toBe("");
        expect(await run(host, { session, read: { file, start: 1, end: 30 } })).toContain(
          "lines 1-30",
        );
      });

      it("another session is silent", async () => {
        const file = newFile();
        await run(host, { session: newSession(), read: { file, start: 1, end: 30 } });
        expect(await run(host, { session: newSession(), read: { file, start: 1, end: 30 } })).toBe(
          "",
        );
      });

      it("BKIT_READGUARD=off is a total no-op", async () => {
        const session = newSession();
        const file = newFile();
        const env = { BKIT_READGUARD: "off" };
        await run(host, { session, read: { file, start: 1, end: 30 }, env });
        expect(await run(host, { session, read: { file, start: 1, end: 30 }, env })).toBe("");
      });
    });
  }
});

describe("readguard behaviour parity — shell reads", () => {
  // Each row: a first command, then a second one that repeats lines it already read.
  const cases: {
    name: string;
    first: (f: string) => string;
    second: (f: string) => string;
    lines: string;
  }[] = [
    {
      name: "cat then sed",
      first: (f) => `cat ${f}`,
      second: (f) => `sed -n '5,9p' ${f}`,
      lines: "5-9",
    },
    {
      name: "sed then head",
      first: (f) => `sed -n "1,50p" ${f}`,
      second: (f) => `head -n 20 ${f}`,
      lines: "1-20",
    },
    {
      name: "head -N twice",
      first: (f) => `head -30 ${f}`,
      second: (f) => `head -30 ${f}`,
      lines: "1-30",
    },
    {
      name: "tail twice",
      first: (f) => `tail -n 10 ${f}`,
      second: (f) => `tail -n 5 ${f}`,
      lines: "96-100",
    },
    {
      name: "sed to end then cat",
      first: (f) => `sed -n '1,$p' ${f}`,
      second: (f) => `cat ${f}`,
      lines: "1-100",
    },
  ];
  for (const host of HOSTS) {
    for (const c of cases) {
      it(`${host}: ${c.name} is a repeat read`, async () => {
        const session = newSession();
        const file = newFile();
        expect(await run(host, { session, shell: c.first(file) })).toBe("");
        expect(await run(host, { session, shell: c.second(file) })).toContain(`lines ${c.lines}`);
      });
    }

    it(`${host}: a relative path resolves against the working directory`, async () => {
      const session = newSession();
      const file = newFile();
      await run(host, { session, shell: `cat ${path.basename(file)}` });
      expect(await run(host, { session, read: { file, start: 1, end: 10 } })).toContain(
        "lines 1-10",
      );
    });

    for (const [why, cmd] of [
      ["a pipe", (f: string) => `cat ${f} | head -n 5`],
      ["a list", (f: string) => `cat ${f}; echo done`],
      ["a glob", (f: string) => `cat ${path.dirname(f)}/*.ts`],
      ["a substitution", (f: string) => `cat $(echo ${f})`],
      ["another program", (f: string) => `grep -n line ${f}`],
    ] as const) {
      it(`${host}: a command with ${why} is not tracked`, async () => {
        const session = newSession();
        const file = newFile();
        expect(await run(host, { session, shell: cmd(file) })).toBe("");
        expect(await run(host, { session, shell: cmd(file) })).toBe("");
      });
    }
  }

  it("tracks a plain shell read whose path escapes spaces with backslashes", async () => {
    for (const host of HOSTS) {
      counter += 1;
      const file = path.join(WORK, `spaced file ${counter}.ts`);
      fs.writeFileSync(
        file,
        Array.from({ length: 40 }, (_, i) => `line ${i + 1}`).join("\n") + "\n",
      );
      const escaped = file.replace(/ /g, "\\ ");
      const session = newSession();
      expect(await run(host, { session, shell: `cat ${escaped}` })).toBe("");
      const note = await run(host, { session, shell: `sed -n '5,15p' ${escaped}` });
      expect(note).toContain("[bkit ReadGuard]");
      expect(note).toContain("lines 5-15");

      const pipedSession = newSession();
      expect(await run(host, { session: pipedSession, shell: `cat ${escaped} | head -n 5` })).toBe(
        "",
      );
      expect(await run(host, { session: pipedSession, shell: `cat ${escaped} | head -n 5` })).toBe(
        "",
      );
    }
  });

  it("ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads", async () => {
    for (const host of HOSTS) {
      for (const nonRead of [
        (f: string) => `cat '${f}`,
        (f: string) => `cat ${f} >&-`,
        (f: string) => `cat ${f} &`,
        (f: string) => `cat ${f} |`,
      ]) {
        const session = newSession();
        const file = newFile();
        expect(
          await run(host, { session, shell: nonRead(file) }),
          `${host}: ${nonRead(file)}`,
        ).toBe("");
        expect(
          await run(host, { session, read: { file, start: 1, end: 20 } }),
          `${host} follow-up read after: ${nonRead(file)}`,
        ).toBe("");
      }
    }
  });
});

describe("readguard behaviour parity — compaction", () => {
  for (const host of ["claude", "cursor", "codex", "opencode"] as const) {
    it(`${host}: a summary forgets the session's reads`, async () => {
      const session = newSession();
      const file = newFile();
      await run(host, { session, read: { file, start: 1, end: 30 } });
      await compact(host, session);
      expect(await run(host, { session, read: { file, start: 1, end: 30 } })).toBe("");
    });
  }
});

// ---------------------------------------------------------------------------
// State folders — per user, and fail-open when they cannot be written
// ---------------------------------------------------------------------------

const UID = process.getuid!();

/** A private temp root (the hook's TMPDIR) whose folders `unwritable` exist read-only. */
function stateRoot(...unwritable: string[]): string {
  const root = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
  for (const name of unwritable) fs.mkdirSync(path.join(root, name), { mode: 0o555 });
  return root;
}

describe("readguard behaviour parity — state folders", () => {
  for (const host of HOSTS) {
    it(`${host}: read logs live in a per-user folder`, async () => {
      const tmp = stateRoot();
      const file = newFile();
      await run(host, {
        session: newSession(),
        read: { file, start: 1, end: 10 },
        env: { TMPDIR: tmp },
      });
      expect(fs.readdirSync(tmp)).toContain(`bkit-readguard-${UID}`);
    });

    it(`${host}: another user's shared folder does not cost the repeat-read note`, async () => {
      // On a shared Linux /tmp the first user to create the plain-named folder owns it.
      const env = { TMPDIR: stateRoot("bkit-readguard", "bkit-antigravity-retry") };
      const session = newSession();
      const file = newFile();
      await run(host, { session, read: { file, start: 1, end: 30 }, env });
      expect(await run(host, { session, read: { file, start: 1, end: 30 }, env })).toContain(
        "lines 1-30",
      );
    });
  }

  it("opencode: an unwritable state folder keeps the read log in-process", async () => {
    // opencode is one long-lived process, so its memory stands in for the log file.
    const env = { TMPDIR: stateRoot("bkit-readguard", `bkit-readguard-${UID}`) };
    const session = newSession();
    const file = newFile();
    await run("opencode", { session, read: { file, start: 1, end: 30 }, env });
    expect(await run("opencode", { session, read: { file, start: 1, end: 30 }, env })).toContain(
      "lines 1-30",
    );
  });

  it("opencode: a summary forgets the in-process read log too", async () => {
    const env = { TMPDIR: stateRoot("bkit-readguard", `bkit-readguard-${UID}`) };
    const session = newSession();
    const file = newFile();
    await run("opencode", { session, read: { file, start: 1, end: 30 }, env });
    await compact("opencode", session);
    expect(await run("opencode", { session, read: { file, start: 1, end: 30 }, env })).toBe("");
  });
});

describe("readguard parity — secret files and Codex subagents", () => {
  it("a secret-file read is never logged as read", async () => {
    // A `.env` or private-key read is refused by guardrails and never recorded, so the
    // identical retry gets no repeat-read note on any host.
    for (const name of [".env", "id_rsa"]) {
      for (const host of HOSTS) {
        counter += 1;
        const dir = path.join(WORK, `secrets-${counter}`);
        fs.mkdirSync(dir);
        const file = path.join(dir, name);
        fs.writeFileSync(file, Array.from({ length: 100 }, (_, i) => `K${i}=v`).join("\n") + "\n");
        const session = newSession();
        const call: Call = { session, read: { file, start: 1, end: 30 } };
        expect(await run(host, call), `${host} ${name} first read`).toBe("");
        expect(await run(host, call), `${host} ${name} identical second read`).toBe("");
      }
    }
  });

  it("a repeated .env.example read is still flagged on each host", async () => {
    // Example files hold no secrets: only `.env` and key files are skipped, so the repeat
    // detection of an example file stays.
    for (const host of HOSTS) {
      counter += 1;
      const dir = path.join(WORK, `example-${counter}`);
      fs.mkdirSync(dir);
      const file = path.join(dir, ".env.example");
      fs.writeFileSync(file, Array.from({ length: 100 }, (_, i) => `K${i}=`).join("\n") + "\n");
      const session = newSession();
      const call: Call = { session, read: { file, start: 1, end: 30 } };
      expect(await run(host, call), `${host} .env.example first read`).toBe("");
      expect(await run(host, call), `${host} .env.example second read`).toContain("lines 1-30");
    }
  });

  it("a Codex subagent's read log is separate from its parent's", async () => {
    // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
    // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
    const session = newSession();
    const file = newFile();
    await run("codex", { session, read: { file, start: 1, end: 30 } });
    expect(
      await run("codex", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
    ).toBe("");
    expect(
      await run("codex", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
    ).toContain("lines 1-30");
    expect(await run("codex", { session, read: { file, start: 1, end: 30 } })).toContain(
      "lines 1-30",
    );
  });

  it("a multi-file shell read containing a secret file logs none of its operands", async () => {
    // Guardrails refuses the whole command when any operand is a secret file, so ReadGuard must
    // skip every operand of that call and leave non-secret siblings unlogged.
    const body = Array.from({ length: 100 }, (_, i) => `K${i}=v`).join("\n") + "\n";
    for (const [ordinary, secret] of [
      [".env.example", ".env"],
      ["notes.txt", "id_rsa"],
    ] as const) {
      for (const host of HOSTS) {
        counter += 1;
        const dir = path.join(WORK, `multi-secret-${counter}`);
        fs.mkdirSync(dir);
        const ordinaryPath = path.join(dir, ordinary);
        const secretPath = path.join(dir, secret);
        fs.writeFileSync(ordinaryPath, body);
        fs.writeFileSync(secretPath, body);
        const session = newSession();
        const shell = `cat ${ordinaryPath} ${secretPath}`;
        expect(await run(host, { session, shell }), `${host} ${shell} first`).toBe("");
        expect(await run(host, { session, shell }), `${host} ${shell} retry`).toBe("");
        expect(
          await run(host, { session, read: { file: ordinaryPath, start: 1, end: 30 } }),
          `${host} ${ordinary} first real read`,
        ).toBe("");
      }
    }
  });

  /**
   * Milliseconds each of five ReadGuard calls takes on `name`, which grows by one `z` per call.
   * The fastest is the one to hold against a limit: a pattern whose run time explodes is slow on
   * every call, a cold start or a busy machine is not. The names must differ: V8 caches a compiled
   * RegExp by its source, so repeats of one name would skip the slow compile.
   *
   * The calls run in one plain `node` process, because coverage slows every call in this one. The
   * child times the hook call alone, so starting node does not count.
   */
  function promptReadTimes(name: string): number[] {
    const child = `
      import { readFileSync } from "node:fs";
      const { plugin, reads } = JSON.parse(readFileSync(0, "utf-8"));
      const hooks = {};
      await (await import(plugin)).default.setup({
        tool: { hook: async (name, cb) => { hooks[name] = cb; } },
      });
      const calls = [];
      for (const { file, session } of reads) {
        const result = { content: [] };
        const event = {
          tool: "read",
          sessionID: session,
          id: "rg-parity-call",
          input: { path: file, offset: 1, limit: 20 },
          status: "completed",
          result,
        };
        const start = performance.now();
        await hooks["execute.after"](event);
        const ms = performance.now() - start;
        calls.push({ ms, out: result.content.map((part) => part.text).join("") });
      }
      process.stdout.write(JSON.stringify(calls));
    `;
    const env = { ...process.env };
    for (const key of ["NODE_V8_COVERAGE", "NODE_OPTIONS", "BKIT_READGUARD"]) delete env[key];
    const res = spawnSync(process.execPath, ["--input-type=module", "-e", child], {
      input: JSON.stringify({
        plugin: pathToFileURL(OPENCODE_PLUGIN).href,
        reads: Array.from({ length: 5 }, (_, i) => ({
          file: path.join(WORK, name + "z".repeat(i)),
          session: newSession(),
        })),
      }),
      encoding: "utf-8",
      env,
    });
    expect(res.status, res.stderr).toBe(0);
    const calls = JSON.parse(res.stdout) as { ms: number; out: string }[];
    expect(calls.map((call) => call.out)).toEqual(["", "", "", "", ""]);
    return calls.map((call) => call.ms);
  }

  it("ReadGuard returns promptly on a wildcard-heavy non-secret filename", () => {
    const times = promptReadTimes("*".repeat(15) + "z");
    expect(Math.min(...times), `all times in ms: ${times.join(", ")}`).toBeLessThan(100);
  });

  it("ReadGuard returns promptly on a large brace-bracket non-secret filename", () => {
    const times = promptReadTimes("{" + "*[,".repeat(40000) + "}");
    expect(Math.min(...times), `all times in ms: ${times.join(", ")}`).toBeLessThan(200);
  });

  it("ReadGuard returns promptly on a brace-separated unclosed-bracket filename", () => {
    const times = promptReadTimes("{" + "*[,".repeat(17000) + "}");
    expect(Math.min(...times), `all times in ms: ${times.join(", ")}`).toBeLessThan(100);
  });

  it("ReadGuard skips uppercase .env reads as secret files", async () => {
    for (const host of HOSTS) {
      counter += 1;
      const dir = path.join(WORK, `upper-env-${counter}`);
      fs.mkdirSync(dir);
      const file = path.join(dir, ".ENV");
      fs.writeFileSync(file, Array.from({ length: 100 }, (_, i) => `K${i}=v`).join("\n") + "\n");
      const session = newSession();
      const call: Call = { session, read: { file, start: 1, end: 30 } };
      expect(await run(host, call), `${host} .ENV first read`).toBe("");
      expect(await run(host, call), `${host} .ENV second read`).toBe("");
    }
  });
});

describe("readguard parity — documented deviations", () => {
  it("Claude separates a subagent sharing its parent's session id", async () => {
    const session = newSession();
    const file = newFile();
    await run("claude", { session, read: { file, start: 1, end: 30 } });
    expect(
      await run("claude", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
    ).toBe("");
    expect(
      await run("claude", { session, agentId: "sub-1", read: { file, start: 1, end: 30 } }),
    ).toContain("lines 1-30");
  });

  it("every host except Antigravity registers ReadGuard on its compaction signal", () => {
    const shared = (rel: string) => fs.readFileSync(path.resolve(".bkit/shared", rel), "utf-8");
    const claude = JSON.parse(shared(".claude/settings.json")).hooks;
    expect(JSON.stringify(claude.PreCompact)).toContain("bkit-readguard.cjs");
    expect(JSON.stringify(claude.PreToolUse)).toContain('"matcher":"Read|Bash"');
    const cursor = JSON.parse(shared(".cursor/hooks.json")).hooks;
    expect(JSON.stringify(cursor.preCompact)).toContain("bkit-readguard.cjs");
    expect(JSON.stringify(cursor.preToolUse)).toContain('"matcher":"Read|Shell"');
    const codex = JSON.parse(shared(".codex/hooks.json")).hooks;
    expect(JSON.stringify(codex.PreCompact)).toContain("bkit-readguard.cjs");
    const antigravity = JSON.parse(shared(".agents/plugins/bkit/hooks.json")).hooks;
    expect(Object.keys(antigravity).sort()).toEqual(["PreToolUse", "SessionStart"]);
    expect(JSON.stringify(antigravity.PreToolUse)).toContain(
      '"matcher":"view_file|read_file|run_command"',
    );
    expect(JSON.stringify(antigravity.SessionStart)).toContain("bkit-rules.cjs");
    expect(JSON.parse(shared(".opencode/opencode.json")).plugin).toContain(
      "./plugin/bkit-readguard.js",
    );
  });

  it("Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes", () => {
    const session = newSession();
    const file = newFile();
    const read: Call = { session, read: { file, start: 1, end: 10 } };
    expect(spawnHook(ANTIGRAVITY_HOOK, antigravityPayload(read))).toEqual({ decision: "allow" });
    const repeat = spawnHook(ANTIGRAVITY_HOOK, antigravityPayload(read));
    expect(repeat.decision).toBe("deny");
    expect(repeat.reason).toContain("lines 1-10");
    expect(repeat.reason).toContain("Repeat the same call to proceed.");
    expect(spawnHook(ANTIGRAVITY_HOOK, antigravityPayload(read))).toEqual({ decision: "allow" });

    // App 2.0 `read_file` with `Path`, `StartLine`, `EndLine` tracks the same repeat-read range.
    const app2Session = newSession();
    const app2File = newFile();
    const app2Payload = {
      conversationId: app2Session,
      toolCall: { name: "read_file", args: { Path: app2File, StartLine: 1, EndLine: 10 } },
      workspacePaths: [WORK],
    };
    expect(spawnHook(ANTIGRAVITY_HOOK, app2Payload)).toEqual({ decision: "allow" });
    const app2Repeat = spawnHook(ANTIGRAVITY_HOOK, app2Payload);
    expect(app2Repeat.decision).toBe("deny");
    expect(app2Repeat.reason).toContain("lines 1-10");
    expect(app2Repeat.reason).toContain("Repeat the same call to proceed.");
    expect(spawnHook(ANTIGRAVITY_HOOK, app2Payload)).toEqual({ decision: "allow" });
  });

  it("OpenCode reads the whole file when neither offset nor limit is given", async () => {
    const session = newSession();
    const file = newFile();
    await run("opencode", { session, shell: `sed -n '90,100p' ${file}` });
    const plugin = await loadOpencode();
    const hooks = await plugin.server();
    const output = { output: "", args: { filePath: file } };
    await hooks["tool.execute.after"]({ tool: "read", sessionID: session, callID: "v1" }, output);
    expect(output.output).toBe("");
    await hooks["tool.execute.after"]({ tool: "read", sessionID: session, callID: "v1" }, output);
    expect(output.output).toContain("lines 1-100");
  });

  it("CJS hooks fail open on malformed stdin", () => {
    for (const hook of [CLAUDE_HOOK, CODEX_HOOK]) {
      const res = spawnSync("node", [hook], { input: "{not json", encoding: "utf-8" });
      expect(res.status).toBe(0);
      expect(res.stdout).toBe("");
    }
    const cursor = spawnSync("node", [CURSOR_HOOK], { input: "{not json", encoding: "utf-8" });
    expect(cursor.status).toBe(0);
    expect(JSON.parse(cursor.stdout)).toEqual({ permission: "allow" });
    const ag = spawnSync("node", [ANTIGRAVITY_HOOK], { input: "{not json", encoding: "utf-8" });
    expect(ag.status).toBe(0);
    expect(JSON.parse(ag.stdout)).toEqual({ decision: "allow" });
  });

  it("read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat", () => {
    const session = newSession();
    const largeFile = newFile(2500);
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: { name: "read_file", args: { Path: largeFile } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 801, EndLine: 1600 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    const repeatFirstPage = spawnHook(ANTIGRAVITY_HOOK, {
      conversationId: session,
      toolCall: { name: "read_file", args: { Path: largeFile } },
      workspacePaths: [WORK],
    });
    expect(repeatFirstPage.decision).toBe("deny");
    expect(repeatFirstPage.reason).toContain("lines 1-800");

    // Genuine repeat reads of small files without StartLine/EndLine still trigger ReadGuard.
    const smallSession = newSession();
    const smallFile = newFile(100);
    const smallPayload = {
      conversationId: smallSession,
      toolCall: { name: "read_file", args: { Path: smallFile } },
      workspacePaths: [WORK],
    };
    expect(spawnHook(ANTIGRAVITY_HOOK, smallPayload)).toEqual({ decision: "allow" });
    const smallRepeat = spawnHook(ANTIGRAVITY_HOOK, smallPayload);
    expect(smallRepeat.decision).toBe("deny");
    expect(smallRepeat.reason).toContain("lines 1-100");

    // view_file and Read retain the 2000-line default cap.
    const viewSession = newSession();
    const viewFile = newFile(2500);
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: viewSession,
        toolCall: { name: "view_file", args: { AbsolutePath: viewFile } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    const viewWithin2000 = spawnHook(ANTIGRAVITY_HOOK, {
      conversationId: viewSession,
      toolCall: {
        name: "view_file",
        args: { AbsolutePath: viewFile, StartLine: 801, EndLine: 1600 },
      },
      workspacePaths: [WORK],
    });
    expect(viewWithin2000.decision).toBe("deny");
    expect(viewWithin2000.reason).toContain("lines 801-1600");

    const claudeSession = newSession();
    const claudeFile = newFile(2500);
    expect(
      claudeShaped(
        spawnHook(CLAUDE_HOOK, {
          tool_name: "Read",
          tool_input: { file_path: claudeFile },
          session_id: claudeSession,
          cwd: WORK,
          hook_event_name: "PreToolUse",
        }),
      ),
    ).toBe("");
    expect(
      claudeShaped(
        spawnHook(CLAUDE_HOOK, {
          tool_name: "Read",
          tool_input: { file_path: claudeFile, offset: 801, limit: 800 },
          session_id: claudeSession,
          cwd: WORK,
          hook_event_name: "PreToolUse",
        }),
      ),
    ).toContain("lines 801-1600");
  });

  it("read_file with ByteOffset > 0 is not flagged as a repeat read", () => {
    counter += 1;
    const wideFile = path.join(WORK, `wide-${counter}.ts`);
    fs.writeFileSync(
      wideFile,
      Array.from({ length: 200 }, (_, i) => `line ${i + 1}: ${"x".repeat(300)}`).join("\n") + "\n",
    );
    expect(fs.statSync(wideFile).size).toBeGreaterThan(46080);

    const session = newSession();
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: { name: "read_file", args: { Path: wideFile, StartLine: 1, EndLine: 200 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });

    // Byte-offset continuation on the same >46,080-byte slice passes without warning.
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: {
          name: "read_file",
          args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 46080 },
        },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });

    // A positive ByteOffset call returns null without recording the range in a fresh session.
    const freshSession = newSession();
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: freshSession,
        toolCall: {
          name: "read_file",
          args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 46080 },
        },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: freshSession,
        toolCall: { name: "read_file", args: { Path: wideFile, StartLine: 1, EndLine: 200 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });

    // ByteOffset: 0 is not a continuation and still triggers the repeat-read advisory.
    const zeroOffsetRepeat = spawnHook(ANTIGRAVITY_HOOK, {
      conversationId: session,
      toolCall: {
        name: "read_file",
        args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 0 },
      },
      workspacePaths: [WORK],
    });
    expect(zeroOffsetRepeat.decision).toBe("deny");
    expect(zeroOffsetRepeat.reason).toContain("lines 1-200");
  });

  it("read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat", () => {
    const session = newSession();
    const largeFile = newFile(2500);
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 1, EndLine: 1600 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: session,
        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 801, EndLine: 1600 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });

    const repeatClampedFirstPage = spawnHook(ANTIGRAVITY_HOOK, {
      conversationId: session,
      toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 1, EndLine: 800 } },
      workspacePaths: [WORK],
    });
    expect(repeatClampedFirstPage.decision).toBe("deny");
    expect(repeatClampedFirstPage.reason).toContain("lines 1-800");

    // Non-1 StartLine with wide EndLine also clamps to StartLine + 799.
    const offsetSession = newSession();
    const offsetFile = newFile(2500);
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: offsetSession,
        toolCall: { name: "read_file", args: { Path: offsetFile, StartLine: 201, EndLine: 1500 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: offsetSession,
        toolCall: { name: "read_file", args: { Path: offsetFile, StartLine: 1001, EndLine: 1500 } },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });

    // view_file and Read keep their uncapped explicit range behavior.
    const viewSession = newSession();
    const viewFile = newFile(2500);
    expect(
      spawnHook(ANTIGRAVITY_HOOK, {
        conversationId: viewSession,
        toolCall: {
          name: "view_file",
          args: { AbsolutePath: viewFile, StartLine: 1, EndLine: 1600 },
        },
        workspacePaths: [WORK],
      }),
    ).toEqual({ decision: "allow" });
    const viewWithinExplicit = spawnHook(ANTIGRAVITY_HOOK, {
      conversationId: viewSession,
      toolCall: {
        name: "view_file",
        args: { AbsolutePath: viewFile, StartLine: 801, EndLine: 1600 },
      },
      workspacePaths: [WORK],
    });
    expect(viewWithinExplicit.decision).toBe("deny");
    expect(viewWithinExplicit.reason).toContain("lines 801-1600");

    const claudeSession = newSession();
    const claudeFile = newFile(2500);
    expect(
      claudeShaped(
        spawnHook(CLAUDE_HOOK, {
          tool_name: "Read",
          tool_input: { file_path: claudeFile, offset: 1, limit: 2200 },
          session_id: claudeSession,
          cwd: WORK,
          hook_event_name: "PreToolUse",
        }),
      ),
    ).toBe("");
    expect(
      claudeShaped(
        spawnHook(CLAUDE_HOOK, {
          tool_name: "Read",
          tool_input: { file_path: claudeFile, offset: 2001, limit: 200 },
          session_id: claudeSession,
          cwd: WORK,
          hook_event_name: "PreToolUse",
        }),
      ),
    ).toContain("lines 2001-2200");
  });
});

describe("readguard structural parity", () => {
  const files: Record<Host, string> = {
    claude: CLAUDE_HOOK,
    cursor: CURSOR_HOOK,
    opencode: OPENCODE_PLUGIN,
    codex: CODEX_HOOK,
    antigravity: ANTIGRAVITY_HOOK,
  };
  function block(file: string): string {
    const src = fs.readFileSync(file, "utf-8");
    return src.slice(src.indexOf("// bkit:start"), src.indexOf("// bkit:end"));
  }

  for (const host of HOSTS) {
    it(`${host}: carries slash-comment markers with start before end`, () => {
      const src = fs.readFileSync(files[host], "utf-8");
      expect(src.indexOf("// bkit:start")).toBeGreaterThan(-1);
      expect(src.indexOf("// bkit:end")).toBeGreaterThan(src.indexOf("// bkit:start"));
    });

    it(`${host}: the managed block never emits or reads stdin`, () => {
      const b = block(files[host]);
      expect(b).not.toContain("process.stdout.write");
      expect(b).not.toContain("process.stderr.write");
      expect(b).not.toContain("readFileSync(0");
    });

    it(`${host}: read logs live in the OS temp dir, never in the consumer repo`, () => {
      expect(block(files[host])).toContain("os.tmpdir()");
    });

    it(`${host}: the generated block carries the shared engine verbatim`, () => {
      const engine = fs.readFileSync(path.resolve(".bkit/core/hooks/readguard-engine.js"), "utf-8");
      expect(block(files[host])).toContain(engine.trim());
    });
  }

  it("the claude, cursor and codex blocks are byte-identical", () => {
    const claude = block(CLAUDE_HOOK);
    for (const hook of [CURSOR_HOOK, CODEX_HOOK]) expect(block(hook)).toBe(claude);
  });

  it("the antigravity block adds only the Antigravity contract to the shared parts", () => {
    const b = block(ANTIGRAVITY_HOOK);
    for (const part of ["readguard-payload.js", "antigravity-hook.js"]) {
      const text = fs.readFileSync(path.resolve(".bkit/core/hooks", part), "utf-8");
      expect(b).toContain(text.trim());
    }
  });

  it("readguard-engine uses lexShell and defines no separate shellWords tokenizer", () => {
    const engine = fs.readFileSync(path.resolve(".bkit/core/hooks/readguard-engine.js"), "utf-8");
    expect(engine).toContain("lexShell(");
    expect(engine).not.toContain("shellWords");
    expect(engine).not.toContain("SHELL_COMPLEX_CHARS");
    const shellLexPath = path.resolve(".bkit/core/hooks/shell-lex.js");
    expect(fs.existsSync(shellLexPath)).toBe(true);
    const shellLex = fs.readFileSync(shellLexPath, "utf-8");
    for (const host of HOSTS) {
      expect(block(files[host])).toContain(shellLex.trim());
    }
  });
});
