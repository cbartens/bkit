// audits/hooks/session-rules-advisory.integration.test.ts — the rules-read advisory on
// the hosts with no session-start event (opencode, Codex, Antigravity): it lands at the
// first tool call, once per session.
//
// The opencode plugin is imported as install generates it (shared part spliced in) and
// driven through the dual shape OpenCode 1.x (`server()`) and 2.0 (`setup(ctx)`) load.
// The Codex and Antigravity hooks are spawned as their host runs them: rendered hook,
// JSON on stdin, JSON on stdout.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { readTemplate } from "../../render/parts";

const HOOK_SOURCES = path.join(__dirname, "..", "..", "..", "..", "core");
const PARTS_DIR = path.join(HOOK_SOURCES, "hooks");

const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-rules-"));
afterAll(() => fs.rmSync(GENERATED, { recursive: true, force: true }));

// The plugin as install generates it. `.mjs`: it is an ES module and the temp dir has no
// package.json saying so.
const OPENCODE_PLUGIN = path.join(GENERATED, "bkit-rules.mjs");
fs.writeFileSync(
  OPENCODE_PLUGIN,
  readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
);

// ---------------------------------------------------------------------------
// Delivered-once state — the advisory is keyed by session id and lives in the OS temp
// dir, so tests use their own ids and clear them (plus the shared no-session bucket).
// ---------------------------------------------------------------------------

const STATE_DIR_NAME = `bkit-rules-advisory-${process.getuid!()}`;
const STATE_DIR = path.join(os.tmpdir(), STATE_DIR_NAME);

/** A temp root whose state dirs `names` exist and cannot be written. */
function unwritableStateRoot(...names: string[]): string {
  const root = fs.mkdtempSync(path.join(GENERATED, "tmp-"));
  for (const name of names) fs.mkdirSync(path.join(root, name), { mode: 0o555 });
  return root;
}
const safeKey = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128);

let sessionCounter = 0;
const usedSessions: string[] = [];
function newSession(): string {
  sessionCounter += 1;
  const id = `rules-test-${process.pid}-${sessionCounter}`;
  usedSessions.push(id);
  return id;
}

afterEach(() => {
  if (!fs.existsSync(STATE_DIR)) return;
  fs.rmSync(path.join(STATE_DIR, "no-session.json"), { force: true });
  for (const id of usedSessions.splice(0)) {
    fs.rmSync(path.join(STATE_DIR, `${safeKey(id)}.json`), { force: true });
  }
});

// ---------------------------------------------------------------------------
// The opencode plugin, driven the way each OpenCode release drives it.
// ---------------------------------------------------------------------------

interface RulesPlugin {
  id: string;
  setup: (ctx: object) => Promise<void>;
  server: () => Promise<Record<string, unknown>>;
}

async function loadPlugin(): Promise<RulesPlugin> {
  const { default: plugin } = await import(pathToFileURL(OPENCODE_PLUGIN).href);
  return plugin;
}

interface HookOutcome {
  threw: boolean;
  /** The text the host surfaces to the model in the tool result, or "". */
  advice: string;
}

type HookFn = (input: unknown, output: unknown) => Promise<void>;

/** How the 2.0 `execute.after` event is shaped when the call cannot carry the advisory. */
interface V2EventShape {
  /** Leave `result` off the event, as a call whose result never arrived. */
  omitResult?: boolean;
  /** The event's status; `"completed"` unless a test asks for another. */
  status?: string;
}

/** Drive the plugin as OpenCode 2.0 does: `setup()`, then `execute.after` with a result. */
async function runV2(
  plugin: RulesPlugin,
  hookInput: unknown,
  shape: V2EventShape = {},
): Promise<HookOutcome> {
  const hooks: Record<string, HookFn> = {};
  const ctx = {
    tool: {
      hook: async (name: string, cb: HookFn) => {
        hooks[name] = cb;
      },
    },
  };
  try {
    await plugin.setup(ctx);
  } catch {
    return { threw: true, advice: "" };
  }
  const after = hooks["execute.after"];
  if (typeof after !== "function") return { threw: false, advice: "" };
  const result: { content: { type: string; text: string }[] } = { content: [] };
  const event: Record<string, unknown> = {
    ...(typeof hookInput === "object" && hookInput !== null ? hookInput : {}),
    status: shape.status ?? "completed",
  };
  if (shape.omitResult !== true) event.result = result;
  try {
    await after(event, {});
  } catch {
    return { threw: true, advice: "" };
  }
  return { threw: false, advice: result.content.map((part) => part.text).join("") };
}

/** The result text a 1.x `output` carries, or "" when it is no result object at all. */
function outputText(output: unknown): string {
  if (typeof output !== "object" || output === null) return "";
  const text = "output" in output ? output.output : undefined;
  return typeof text === "string" ? text : "";
}

/**
 * Drive the plugin as OpenCode 1.x does: `server()`, then `tool.execute.after`. `output`
 * defaults to a well-formed result object; a test passes its own to drive a call whose
 * output is not an object.
 */
async function runV1(
  plugin: RulesPlugin,
  hookInput: unknown,
  output: unknown = { title: "", output: "", metadata: {} },
): Promise<HookOutcome> {
  let hooks: Record<string, HookFn>;
  try {
    hooks = (await plugin.server()) as Record<string, HookFn>;
  } catch {
    return { threw: true, advice: "" };
  }
  const after = hooks["tool.execute.after"];
  if (typeof after !== "function") return { threw: false, advice: "" };
  try {
    await after(hookInput ?? {}, output);
  } catch {
    return { threw: true, advice: "" };
  }
  return { threw: false, advice: outputText(output) };
}

function requireHookFn(
  fn: unknown,
  label: string,
): (input: unknown, output?: unknown) => Promise<void> {
  if (typeof fn !== "function") throw new Error(`expected ${label} hook function`);
  return async (input: unknown, output?: unknown) => {
    await Reflect.apply(fn, undefined, [input, output]);
  };
}

/**
 * OpenCode v2.6.5's event stream as `ctx.event.subscribe({ types })` returns it: an async
 * iterable of `{ type, data }` events. `emit` hands one event to the plugin's reader and
 * settles once the reader asks for the next one (it has handled this one) or after a short
 * wait (it never reads the stream).
 */
function makeEventStream(): {
  stream: AsyncIterable<unknown>;
  emit: (event: unknown) => Promise<void>;
} {
  const queue: unknown[] = [];
  let waiting: ((r: IteratorResult<unknown>) => void) | undefined;
  let handled: (() => void) | undefined;
  const stream: AsyncIterable<unknown> = {
    [Symbol.asyncIterator]() {
      return {
        next() {
          handled?.();
          handled = undefined;
          const event = queue.shift();
          if (event !== undefined) return Promise.resolve({ value: event, done: false });
          return new Promise<IteratorResult<unknown>>((resolve) => {
            waiting = resolve;
          });
        },
        return() {
          return Promise.resolve({ value: undefined, done: true });
        },
      };
    },
  };
  const emit = async (event: unknown): Promise<void> => {
    const done = new Promise<void>((resolve) => {
      handled = resolve;
    });
    if (waiting) {
      const resolve = waiting;
      waiting = undefined;
      resolve({ value: event, done: false });
    } else {
      queue.push(event);
    }
    await Promise.race([done, new Promise<void>((resolve) => setTimeout(resolve, 300))]);
  };
  return { stream, emit };
}

async function setupV2WithEvents(plugin: RulesPlugin): Promise<{
  after: (input: unknown, output?: unknown) => Promise<void>;
  compactListeners: Array<(payload: unknown) => unknown>;
  emit: (event: unknown) => Promise<void>;
}> {
  const hooks: Record<string, HookFn> = {};
  const events: Record<string, Array<(payload: unknown) => unknown>> = {};
  const { stream, emit } = makeEventStream();
  await plugin.setup({
    tool: {
      hook: async (name: string, cb: HookFn) => {
        hooks[name] = cb;
      },
    },
    event: {
      subscribe: async (options?: { types?: string[] }) => {
        for (const type of options?.types ?? []) {
          // a listener plays one v2.6.5 event for `{ sessionID }` through the stream
          const list = events[type] ?? [];
          list.push((payload: unknown) =>
            emit({ type, data: { sessionID: (payload as { sessionID?: string }).sessionID } }),
          );
          events[type] = list;
        }
        return stream;
      },
    },
  });
  return {
    after: requireHookFn(hooks["execute.after"], "execute.after"),
    compactListeners: events["session.compaction.ended"] ?? [],
    emit,
  };
}

describe("opencode plugin — the rules-read advisory", () => {
  let plugin: RulesPlugin;
  beforeEach(async () => {
    plugin = await loadPlugin();
  });

  it("opencode plugin appends the rules advisory to the first tool result", async () => {
    const result = await runV2(plugin, {
      tool: "read",
      sessionID: newSession(),
      id: "call-1",
      input: { path: "src/index.ts" },
    });
    expect(result.threw).toBe(false);
    expect(result.advice).toContain(".agents/rules.md");
  });

  it("opencode plugin appends nothing on the second call in the same session", async () => {
    const call = {
      tool: "read",
      sessionID: newSession(),
      id: "call-1",
      input: { path: "src/index.ts" },
    };
    const first = await runV2(plugin, call);
    expect(first.threw).toBe(false);
    expect(first.advice).toContain(".agents/rules.md");

    const second = await runV2(plugin, { ...call, id: "call-2" });
    expect(second.threw).toBe(false);
    expect(second.advice).toBe("");
  });

  it("opencode plugin fails open on a malformed hook input", async () => {
    const result = await runV2(plugin, null);
    expect(result.threw).toBe(false);
    expect(result.advice).toContain(".agents/rules.md");
  });

  it("opencode plugin keeps the advisory for the next call when the first result is missing", async () => {
    const call = {
      tool: "read",
      sessionID: newSession(),
      id: "call-1",
      input: { path: "src/index.ts" },
    };
    // No result to append to: nothing to deliver, and the session's one advisory must
    // stay unspent so the next call — the one that can carry it — still gets it.
    const first = await runV2(plugin, call, { omitResult: true });
    expect(first.threw).toBe(false);
    expect(first.advice).toBe("");

    const second = await runV2(plugin, { ...call, id: "call-2" });
    expect(second.threw).toBe(false);
    expect(second.advice).toContain(".agents/rules.md");
  });

  it("the 1.x driver delivers the same advisory once per session", async () => {
    const call = { tool: "read", sessionID: newSession(), callID: "call-1", args: {} };
    const first = await runV1(plugin, call);
    expect(first.threw).toBe(false);
    expect(first.advice).toContain(".agents/rules.md");
    const second = await runV1(plugin, { ...call, callID: "call-2" });
    expect(second.threw).toBe(false);
    expect(second.advice).toBe("");
  });

  it("the 1.x driver keeps the advisory when the first output is not an object", async () => {
    const call = { tool: "read", sessionID: newSession(), callID: "call-1", args: {} };
    // A call whose `output` is no result object cannot carry the advisory either, so the
    // session's one advisory stays unspent for the next call.
    const first = await runV1(plugin, call, null);
    expect(first.threw).toBe(false);
    expect(first.advice).toBe("");

    const second = await runV1(plugin, { ...call, callID: "call-2" });
    expect(second.threw).toBe(false);
    expect(second.advice).toContain(".agents/rules.md");
  });

  it("opencode plugin advises once per session when no state dir can be written", async () => {
    vi.stubEnv("TMPDIR", unwritableStateRoot("bkit-rules-advisory", STATE_DIR_NAME));
    try {
      const call = { tool: "read", sessionID: newSession(), id: "call-1", input: {} };
      const advice: string[] = [];
      for (let i = 0; i < 5; i += 1) advice.push((await runV2(plugin, call)).advice);
      expect(advice.filter((a) => a.includes(".agents/rules.md"))).toHaveLength(1);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("opencode bkit-rules re-arms post-compaction advisory for v2.6.5 compaction events", async () => {
    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(compactMatch).not.toBeNull();
    const compactAdvisory = compactMatch![1]!;

    const freshPath = path.join(GENERATED, `bkit-rules-v265-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshPath,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
    // setupV2WithEvents resolves although the event stream never ends: setup does not wait on it
    const { after, emit } = await setupV2WithEvents(loaded.default);

    const adviceOf = async (sessionID: string): Promise<string> => {
      const res: { content: { type: string; text: string }[] } = { content: [] };
      await after({ tool: "read", sessionID, status: "completed", result: res }, {});
      return res.content.map((p) => p.text).join("");
    };

    const armed = newSession();
    const other = newSession();
    expect(await adviceOf(armed)).toBe(shellAdvisory());
    expect(await adviceOf(other)).toBe(shellAdvisory());
    expect(await adviceOf(armed)).toBe("");

    // an event of another type, and a compaction event without a session id, re-arm nothing
    await emit({ type: "session.compaction.started", data: { sessionID: armed } });
    await emit({ type: "session.compaction.ended", data: {} });
    expect(await adviceOf(armed)).toBe("");

    await emit({ type: "session.compaction.ended", data: { sessionID: armed } });
    expect(await adviceOf(armed)).toBe(compactAdvisory);
    expect(await adviceOf(armed)).toBe("");
    // only the compacted session is re-armed
    expect(await adviceOf(other)).toBe("");

    // the stream keeps being read: a second compaction re-arms again
    await emit({ type: "session.compaction.ended", data: { sessionID: armed } });
    expect(await adviceOf(armed)).toBe(compactAdvisory);
  });

  it("opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended", async () => {
    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(compactMatch).not.toBeNull();
    const compactAdvisory = compactMatch![1]!;

    const freshPath = path.join(GENERATED, `bkit-rules-compact-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshPath,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
    const freshPlugin = loaded.default;

    const v1Hooks = await freshPlugin.server();
    expect(typeof v1Hooks["tool.execute.after"]).toBe("function");
    expect(typeof v1Hooks["event"]).toBe("function");
    const v1After = requireHookFn(v1Hooks["tool.execute.after"], "tool.execute.after");
    const v1Event = requireHookFn(v1Hooks["event"], "event");

    const s1 = newSession();
    const out1 = { title: "", output: "", metadata: {} };
    await v1After({ tool: "read", sessionID: s1, callID: "1", args: {} }, out1);
    expect(out1.output).toBe(shellAdvisory());

    const out2 = { title: "", output: "", metadata: {} };
    await v1After({ tool: "read", sessionID: s1, callID: "2", args: {} }, out2);
    expect(out2.output).toBe("");

    await v1Event({ event: { type: "session.compacted", properties: { sessionID: s1 } } });

    await v1After({ tool: "read", sessionID: s1, callID: "3", args: {} }, null);

    const out3 = { title: "", output: "", metadata: {} };
    await v1After({ tool: "read", sessionID: s1, callID: "4", args: {} }, out3);
    expect(out3.output).toContain("Your context was just summarised");
    expect(out3.output).toBe(compactAdvisory);

    const out4 = { title: "", output: "", metadata: {} };
    await v1After({ tool: "read", sessionID: s1, callID: "5", args: {} }, out4);
    expect(out4.output).toBe("");

    const { after: v2After, compactListeners: v2CompactListeners } =
      await setupV2WithEvents(freshPlugin);
    expect(v2CompactListeners.length).toBeGreaterThan(0);

    const s2 = newSession();
    const res1: { content: { type: string; text: string }[] } = { content: [] };
    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res1 }, {});
    expect(res1.content.map((p) => p.text).join("")).toBe(shellAdvisory());

    const res2: { content: { type: string; text: string }[] } = { content: [] };
    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res2 }, {});
    expect(res2.content.map((p) => p.text).join("")).toBe("");

    for (const listener of v2CompactListeners) {
      await listener({ sessionID: s2 });
    }

    await v2After({ tool: "read", sessionID: s2, status: "completed" }, {});

    const res3: { content: { type: string; text: string }[] } = { content: [] };
    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res3 }, {});
    const v2CompactText = res3.content.map((p) => p.text).join("");
    expect(v2CompactText).toContain("Your context was just summarised");
    expect(v2CompactText).toBe(compactAdvisory);

    const res4: { content: { type: string; text: string }[] } = { content: [] };
    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res4 }, {});
    expect(res4.content.map((p) => p.text).join("")).toBe("");
  });
});

// ---------------------------------------------------------------------------
// Codex and Antigravity — rendered hooks, spawned as their host runs them: the hook file
// install writes, the host's JSON payload on stdin, the host's JSON decision on stdout.
// ---------------------------------------------------------------------------

/**
 * The hook as install generates it (shared parts spliced in), in the temp dir. The host
 * path is flattened into the file name: both hosts' hooks are called `bkit-rules.cjs`.
 */
function renderHook(rel: string): string {
  const out = path.join(GENERATED, rel.replace(/^\./, "").split(path.sep).join("-"));
  fs.writeFileSync(out, readTemplate(path.join(HOOK_SOURCES, rel)));
  return out;
}

const CODEX_HOOK = renderHook(path.join(".codex", "hooks", "bkit-rules.cjs"));
const ANTIGRAVITY_HOOK = renderHook(
  path.join(".agents", "plugins", "bkit", "hooks", "bkit-rules.cjs"),
);

function runHook(
  hook: string,
  input: string,
  env: NodeJS.ProcessEnv = process.env,
): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(process.execPath, [hook], {
    input,
    env,
    encoding: "utf-8",
    timeout: 10_000,
  });
  return {
    status: result.status,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
  };
}

/** The advisory a rendered hook surfaces to the model, in its host's own envelope. */
function emittedAdvisory(stdout: string): string {
  const doc = JSON.parse(stdout);
  return (
    doc.hookSpecificOutput?.additionalContext ??
    doc.injectSteps?.[0]?.systemMessage?.systemMessage ??
    doc.reason
  );
}

describe("codex hook — the rules-read advisory", () => {
  it("codex hook writes the rules advisory as additionalContext once per session", () => {
    const payload = JSON.stringify({
      tool_name: "apply_patch",
      session_id: newSession(),
      cwd: "/w",
    });
    const first = runHook(CODEX_HOOK, payload);
    expect(first.status).toBe(0);
    expect(JSON.parse(first.stdout).hookSpecificOutput.additionalContext).toContain(
      ".agents/rules.md",
    );

    const second = runHook(CODEX_HOOK, payload);
    expect(second.status).toBe(0);
    expect(second.stdout.trim()).toBe("");
  });

  it("codex hook fails open on an empty payload", () => {
    const result = runHook(CODEX_HOOK, "");
    expect(result.status).toBe(0);
    expect(result.stdout).toBe("");
  });

  it("an unknown session id still yields the advisory once and never throws", () => {
    // No session id: the advisory must still reach the model (fail-open), and must not
    // repeat on the next call.
    const payload = JSON.stringify({ tool_name: "Bash", cwd: "/w" });
    const first = runHook(CODEX_HOOK, payload);
    expect(first.status).toBe(0);
    expect(JSON.parse(first.stdout).hookSpecificOutput.additionalContext).toContain(
      ".agents/rules.md",
    );

    const second = runHook(CODEX_HOOK, payload);
    expect(second.status).toBe(0);
    expect(second.stdout.trim()).toBe("");
  });

  it("an unwritable state dir returns the advisory once per session, not on every call", () => {
    // Another user's state dir on a shared temp dir (Linux `/tmp`) cannot be written.
    const env = { ...process.env, TMPDIR: unwritableStateRoot("bkit-rules-advisory") };
    const payload = JSON.stringify({ tool_name: "Bash", session_id: newSession(), cwd: "/w" });
    const runs = Array.from({ length: 5 }, () => runHook(CODEX_HOOK, payload, env));
    expect(runs.map((r) => r.status)).toEqual([0, 0, 0, 0, 0]);
    expect(runs.filter((r) => r.stdout.includes(".agents/rules.md"))).toHaveLength(1);
  });

  it("codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise", () => {
    const hooksJsonPath = path.join(HOOK_SOURCES, "..", "shared", ".codex", "hooks.json");
    const hooksDoc = JSON.parse(fs.readFileSync(hooksJsonPath, "utf-8")) as {
      hooks: Record<string, unknown>;
    };
    expect(Array.isArray(hooksDoc.hooks.SessionStart)).toBe(true);
    expect(JSON.stringify(hooksDoc.hooks.SessionStart)).toContain(".codex/hooks/bkit-rules.cjs");

    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(compactMatch).not.toBeNull();
    const compactAdvisory = compactMatch![1]!;

    const freshCodexHook = renderHook(path.join(".codex", "hooks", "bkit-rules.cjs"));
    const session = newSession();

    const startup = runHook(
      freshCodexHook,
      JSON.stringify({
        hook_event_name: "SessionStart",
        source: "startup",
        session_id: session,
        cwd: "/w",
      }),
    );
    expect(startup.status).toBe(0);
    expect(JSON.parse(startup.stdout)).toEqual({
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: shellAdvisory(),
      },
    });

    const preTool = runHook(
      freshCodexHook,
      JSON.stringify({
        hook_event_name: "PreToolUse",
        tool_name: "Bash",
        session_id: session,
        cwd: "/w",
      }),
    );
    expect(preTool.status).toBe(0);
    expect(preTool.stdout.trim()).toBe("");

    const compact = runHook(
      freshCodexHook,
      JSON.stringify({
        hook_event_name: "SessionStart",
        source: "compact",
        session_id: session,
        cwd: "/w",
      }),
    );
    expect(compact.status).toBe(0);
    expect(JSON.parse(compact.stdout)).toEqual({
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: compactAdvisory,
      },
    });
  });
});

describe("antigravity hook — the rules-read advisory", () => {
  it("antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse", () => {
    const session = newSession();
    const sessionStartPayload = JSON.stringify({
      conversationId: session,
      hookEventName: "SessionStart",
      workspacePaths: ["/w"],
    });
    const first = runHook(ANTIGRAVITY_HOOK, sessionStartPayload);
    expect(first.status).toBe(0);
    const out = JSON.parse(first.stdout);
    expect(out.injectSteps?.[0]?.systemMessage?.systemMessage).toContain(".agents/rules.md");

    const second = runHook(ANTIGRAVITY_HOOK, sessionStartPayload);
    expect(second.status).toBe(0);
    expect(JSON.parse(second.stdout)).toEqual({});

    // If an upgraded install also fires PreToolUse for the same conversation, it allows without denying.
    const preTool = runHook(
      ANTIGRAVITY_HOOK,
      JSON.stringify({
        conversationId: session,
        hookEventName: "PreToolUse",
        toolCall: { name: "read_file", args: { Path: "/tmp/x.ts" } },
        workspacePaths: ["/w"],
      }),
    );
    expect(preTool.status).toBe(0);
    expect(JSON.parse(preTool.stdout)).toEqual({ decision: "allow" });
  });

  it("antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run", () => {
    const payload = JSON.stringify({
      conversationId: newSession(),
      toolCall: { name: "view_file", args: { AbsolutePath: "/tmp/x.ts" } },
      workspacePaths: ["/w"],
    });
    const first = runHook(ANTIGRAVITY_HOOK, payload);
    expect(first.status).toBe(0);
    const decision = JSON.parse(first.stdout);
    expect(decision.decision).toBe("deny");
    expect(decision.reason).toContain(".agents/rules.md");

    const retry = runHook(ANTIGRAVITY_HOOK, payload);
    expect(retry.status).toBe(0);
    expect(JSON.parse(retry.stdout).decision).toBe("allow");
  });

  it("the antigravity retry store never persists a raw command line", () => {
    const session = newSession();
    const marker = `AWS_SECRET_ACCESS_KEY=secret-${session}`;
    const payload = JSON.stringify({
      conversationId: session,
      toolCall: { name: "run_command", args: { CommandLine: `export ${marker}`, Cwd: "/w" } },
      workspacePaths: ["/w"],
    });
    const retryFile = path.join(
      os.tmpdir(),
      `bkit-antigravity-retry-${process.getuid!()}`,
      `rules.${safeKey(session)}.json`,
    );
    try {
      const first = runHook(ANTIGRAVITY_HOOK, payload);
      expect(first.status).toBe(0);
      expect(JSON.parse(first.stdout).decision).toBe("deny");

      // The deny-once store is world-readable, has no TTL and is left behind when the
      // agent rephrases instead of retrying, so it must hold a one-way digest of the
      // call signature — never the command line, which can carry an inline secret.
      const stored = fs.readFileSync(retryFile, "utf-8");
      expect(stored).not.toContain(marker);
      expect(stored).not.toContain("AWS_SECRET_ACCESS_KEY");

      const retry = runHook(ANTIGRAVITY_HOOK, payload);
      expect(retry.status).toBe(0);
      expect(JSON.parse(retry.stdout).decision).toBe("allow");
    } finally {
      fs.rmSync(retryFile, { force: true });
    }
  });
});

describe("every rendered advisory hook", () => {
  it("every rendered advisory hook names .agents/rules.md and not AGENTS.md", () => {
    const sessions: Array<[string, string]> = [
      [
        CODEX_HOOK,
        JSON.stringify({ tool_name: "apply_patch", session_id: newSession(), cwd: "/w" }),
      ],
      [
        ANTIGRAVITY_HOOK,
        JSON.stringify({ conversationId: newSession(), toolCall: { name: "view_file", args: {} } }),
      ],
    ];
    for (const [hook, payload] of sessions) {
      expect(fs.readFileSync(hook, "utf-8"), hook).not.toContain("AGENTS.md");
      const result = runHook(hook, payload);
      expect(result.status, hook).toBe(0);
      const advisory = emittedAdvisory(result.stdout);
      expect(advisory, hook).toContain(".agents/rules.md");
      expect(advisory, hook).not.toContain("AGENTS.md");
    }
  });
});

// ---------------------------------------------------------------------------
// The shared advisory text — one sentence, declared once per language, held together by
// these two assertions.
// ---------------------------------------------------------------------------

/** The advisory sentence the shell part declares. */
function shellAdvisory(): string {
  const src = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
  const m = /^BKIT_RULES_ADVISORY='([^']*)'$/m.exec(src);
  expect(m, "BKIT_RULES_ADVISORY not found in preflight-rules.sh").not.toBeNull();
  return m![1]!;
}

/** The advisory sentence the JS part declares. */
function jsAdvisory(): string {
  const src = fs.readFileSync(path.join(PARTS_DIR, "session-rules-advisory.js"), "utf-8");
  const m = /^const RULES_READ_ADVISORY =\s*"([^"]*)";$/m.exec(src);
  expect(m, "RULES_READ_ADVISORY not found in session-rules-advisory.js").not.toBeNull();
  return m![1]!;
}

describe("the shared rules-read advisory", () => {
  it("the shared advisory names .agents/rules.md and not AGENTS.md", () => {
    for (const [name, advisory] of [
      ["shell", shellAdvisory()],
      ["js", jsAdvisory()],
    ] as const) {
      expect(advisory, name).toContain(".agents/rules.md");
      expect(advisory, name).not.toContain("AGENTS.md");
    }
  });

  it("the shell part and the JS part hold the byte-identical advisory string", () => {
    expect(jsAdvisory()).toBe(shellAdvisory());
  });

  it("RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte", () => {
    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const shellMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(
      shellMatch,
      "BKIT_RULES_COMPACT_ADVISORY not found in preflight-rules.sh",
    ).not.toBeNull();

    const jsSrc = fs.readFileSync(path.join(PARTS_DIR, "session-rules-advisory.js"), "utf-8");
    const jsMatch = /^const RULES_COMPACT_ADVISORY =\s*"([^"]*)";$/m.exec(jsSrc);
    expect(jsMatch, "RULES_COMPACT_ADVISORY not found in session-rules-advisory.js").not.toBeNull();

    expect(shellMatch![1]).toContain(".agents/rules.md");
    expect(jsMatch![1]).toContain(".agents/rules.md");
    expect(jsMatch![1]).not.toContain("AGENTS.md");
    expect(jsMatch![1]).toBe(shellMatch![1]);
  });

  it("the post-compaction constant names the workflow file and the run record with no run-specific value", () => {
    const src = fs.readFileSync(path.join(PARTS_DIR, "session-rules-advisory.js"), "utf-8");
    const match = /^const RULES_COMPACT_ADVISORY =\s*"([^"]*)";$/m.exec(src);
    expect(match, "RULES_COMPACT_ADVISORY not found in session-rules-advisory.js").not.toBeNull();
    const advisory = match![1]!;

    for (const phrase of [
      "carry on from there without first running Steps 1-2 again",
      "`.agents/rules.md`",
      "If you are running a /bkit-* workflow",
      "read its workflow file again too, to its last line",
      "continuing from where a read stops early",
      "`status resume` command its **Resume** rule names",
      "in the manager notes for /bkit-manage",
    ]) {
      expect(advisory).toContain(phrase);
    }

    // Fixed text: no interpolation or placeholder, and no number beyond the step range.
    expect(advisory).not.toMatch(/\$|\{|\}|<|>|%[sd]/);
    expect(advisory.replace("Steps 1-2", "")).not.toMatch(/\d/);
  });
});

describe("group 2 — post-compaction advisory resilience and state-dir hardening", () => {
  it("delivers compact advisory once when an existing session state file cannot be overwritten", async () => {
    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(compactMatch).not.toBeNull();
    const compactAdvisory = compactMatch![1]!;

    const freshPathA = path.join(GENERATED, `bkit-rules-ro-a-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshPathA,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loadedA: { default: RulesPlugin } = await import(pathToFileURL(freshPathA).href);
    const { after: afterA, compactListeners: listenersA } = await setupV2WithEvents(
      loadedA.default,
    );

    const s1 = newSession();
    const stateFile1 = path.join(STATE_DIR, `${safeKey(s1)}.json`);

    const res1: { content: { type: string; text: string }[] } = { content: [] };
    await afterA({ tool: "read", sessionID: s1, status: "completed", result: res1 }, {});
    expect(res1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
    expect(fs.existsSync(stateFile1)).toBe(true);

    try {
      fs.chmodSync(stateFile1, 0o400);
      for (const listener of listenersA) {
        await listener({ sessionID: s1 });
      }

      const res2: { content: { type: string; text: string }[] } = { content: [] };
      await afterA({ tool: "read", sessionID: s1, status: "completed", result: res2 }, {});
      expect(res2.content.map((p) => p.text).join("")).toBe(compactAdvisory);

      const res3: { content: { type: string; text: string }[] } = { content: [] };
      await afterA({ tool: "read", sessionID: s1, status: "completed", result: res3 }, {});
      expect(res3.content.map((p) => p.text).join("")).toBe("");
    } finally {
      fs.chmodSync(stateFile1, 0o600);
    }

    const s2 = newSession();
    const stateFile2 = path.join(STATE_DIR, `${safeKey(s2)}.json`);
    const resB1: { content: { type: string; text: string }[] } = { content: [] };
    await afterA({ tool: "read", sessionID: s2, status: "completed", result: resB1 }, {});
    expect(resB1.content.map((p) => p.text).join("")).toBe(shellAdvisory());

    for (const listener of listenersA) {
      await listener({ sessionID: s2 });
    }
    expect(fs.readFileSync(stateFile2, "utf-8")).toContain('"compactPending":true');

    const freshPathB = path.join(GENERATED, `bkit-rules-ro-b-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshPathB,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loadedB: { default: RulesPlugin } = await import(pathToFileURL(freshPathB).href);
    const { after: afterB } = await setupV2WithEvents(loadedB.default);

    try {
      fs.chmodSync(stateFile2, 0o400);

      const resB2: { content: { type: string; text: string }[] } = { content: [] };
      await afterB({ tool: "read", sessionID: s2, status: "completed", result: resB2 }, {});
      expect(resB2.content.map((p) => p.text).join("")).toBe(compactAdvisory);

      const resB3: { content: { type: string; text: string }[] } = { content: [] };
      await afterB({ tool: "read", sessionID: s2, status: "completed", result: resB3 }, {});
      expect(resB3.content.map((p) => p.text).join("")).toBe("");
    } finally {
      fs.chmodSync(stateFile2, 0o600);
    }
  });

  it("refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks", async () => {
    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
    expect(compactMatch).not.toBeNull();
    const compactAdvisory = compactMatch![1]!;

    const freshCodex = path.join(GENERATED, `codex-bkit-rules-sec-${Date.now()}.cjs`);
    fs.writeFileSync(
      freshCodex,
      readTemplate(path.join(HOOK_SOURCES, ".codex", "hooks", "bkit-rules.cjs")),
    );

    const freshOpencodePath = path.join(GENERATED, `bkit-rules-sec-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshOpencodePath,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshOpencodePath).href);
    const { after: v2After, compactListeners } = await setupV2WithEvents(loaded.default);

    const tmpMode = fs.mkdtempSync(path.join(GENERATED, "tmp-mode-"));
    const tmpSym = fs.mkdtempSync(path.join(GENERATED, "tmp-sym-"));
    const tmpWorld = fs.mkdtempSync(path.join(GENERATED, "tmp-world-"));
    const stateDirWorld = path.join(tmpWorld, STATE_DIR_NAME);
    fs.mkdirSync(stateDirWorld, { mode: 0o700 });

    try {
      const sMode = newSession();
      const modeRun = runHook(
        freshCodex,
        JSON.stringify({
          hook_event_name: "SessionStart",
          source: "startup",
          session_id: sMode,
          cwd: "/w",
        }),
        { ...process.env, TMPDIR: tmpMode },
      );
      expect(modeRun.status).toBe(0);
      const stateDirMode = path.join(tmpMode, STATE_DIR_NAME);
      const stateFileMode = path.join(stateDirMode, `${safeKey(sMode)}.json`);
      expect(fs.lstatSync(stateDirMode).mode & 0o777).toBe(0o700);
      expect(fs.lstatSync(stateFileMode).mode & 0o777).toBe(0o600);

      const stateDirSym = path.join(tmpSym, STATE_DIR_NAME);
      fs.mkdirSync(stateDirSym, { mode: 0o700 });
      fs.chmodSync(stateDirSym, 0o700);
      const victimFile = path.join(tmpSym, "victim.txt");
      fs.writeFileSync(victimFile, "DO_NOT_CLOBBER", "utf-8");

      const sCodexCompact = newSession();
      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sCodexCompact)}.json`));
      const codexCompact = runHook(
        freshCodex,
        JSON.stringify({
          hook_event_name: "SessionStart",
          source: "compact",
          session_id: sCodexCompact,
          cwd: "/w",
        }),
        { ...process.env, TMPDIR: tmpSym },
      );
      expect(codexCompact.status).toBe(0);
      expect(emittedAdvisory(codexCompact.stdout)).toBe(compactAdvisory);
      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");

      const sCodexPre = newSession();
      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sCodexPre)}.json`));
      const codexPre = runHook(
        freshCodex,
        JSON.stringify({
          hook_event_name: "PreToolUse",
          tool_name: "Bash",
          session_id: sCodexPre,
          cwd: "/w",
        }),
        { ...process.env, TMPDIR: tmpSym },
      );
      expect(codexPre.status).toBe(0);
      expect(emittedAdvisory(codexPre.stdout)).toBe(shellAdvisory());
      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");

      vi.stubEnv("TMPDIR", tmpSym);
      const sOpen = newSession();
      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sOpen)}.json`));

      const symRes1: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes1 }, {});
      expect(symRes1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");

      const symRes2: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes2 }, {});
      expect(symRes2.content.map((p) => p.text).join("")).toBe("");

      for (const listener of compactListeners) {
        await listener({ sessionID: sOpen });
      }
      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");

      const symRes3: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes3 }, {});
      expect(symRes3.content.map((p) => p.text).join("")).toBe(compactAdvisory);
      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");

      const symRes4: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes4 }, {});
      expect(symRes4.content.map((p) => p.text).join("")).toBe("");

      fs.chmodSync(stateDirWorld, 0o777);
      expect(fs.lstatSync(stateDirWorld).mode & 0o777).toBe(0o777);

      vi.stubEnv("TMPDIR", tmpWorld);
      const sW = newSession();
      const wRes1: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes1 }, {});
      expect(wRes1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
      expect(fs.readdirSync(stateDirWorld)).toEqual([]);

      const wRes2: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes2 }, {});
      expect(wRes2.content.map((p) => p.text).join("")).toBe("");

      for (const listener of compactListeners) {
        await listener({ sessionID: sW });
      }
      expect(fs.readdirSync(stateDirWorld)).toEqual([]);

      const wRes3: { content: { type: string; text: string }[] } = { content: [] };
      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes3 }, {});
      expect(wRes3.content.map((p) => p.text).join("")).toBe(compactAdvisory);
      expect(fs.readdirSync(stateDirWorld)).toEqual([]);

      const codexWorld = runHook(
        freshCodex,
        JSON.stringify({
          hook_event_name: "SessionStart",
          source: "compact",
          session_id: newSession(),
          cwd: "/w",
        }),
        { ...process.env, TMPDIR: tmpWorld },
      );
      expect(codexWorld.status).toBe(0);
      expect(emittedAdvisory(codexWorld.stdout)).toBe(compactAdvisory);
      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
    } finally {
      vi.unstubAllEnvs();
      fs.chmodSync(stateDirWorld, 0o700);
    }
  });

  it("opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe", async () => {
    const freshPath = path.join(GENERATED, `bkit-rules-failopen-${Date.now()}.mjs`);
    fs.writeFileSync(
      freshPath,
      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
    );
    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
    const freshPlugin = loaded.default;

    const v1Hooks = await freshPlugin.server();
    const v1Event = requireHookFn(v1Hooks["event"], "event");
    await expect(v1Event(null)).resolves.toBeUndefined();

    const hooks: Record<string, HookFn> = {};
    await expect(
      freshPlugin.setup({
        tool: {
          hook: async (name: string, cb: HookFn) => {
            hooks[name] = cb;
          },
        },
        event: {
          subscribe: () => Promise.reject(new Error("boom")),
        },
      }),
    ).resolves.toBeUndefined();

    const after = requireHookFn(hooks["execute.after"], "execute.after");
    const res: { content: { type: string; text: string }[] } = { content: [] };
    await after({ tool: "read", sessionID: newSession(), status: "completed", result: res }, {});
    expect(res.content.map((p) => p.text).join("")).toBe(shellAdvisory());
  });
});

function evalNonPosixRulesOnce(
  vmMod: typeof import("node:vm"),
  advisorySrc: string,
  tmpRoot: string,
  sessionId: string,
): unknown {
  const winFs = {
    ...fs,
    lstatSync(target: fs.PathLike, options?: { throwIfNoEntry?: boolean }) {
      const realStat =
        options?.throwIfNoEntry === false
          ? fs.lstatSync(target, { throwIfNoEntry: false })
          : fs.lstatSync(target);
      if (!realStat) return undefined;
      const proto = Object.getPrototypeOf(realStat);
      const mode = (realStat.mode & ~0o777) | 0o777;
      return Object.assign(Object.create(proto), realStat, { mode });
    },
  };
  const winOs = { ...os, tmpdir: () => tmpRoot };
  const winProcess = { pid: process.pid, env: process.env };
  const script = `${advisorySrc}\nrulesReadAdviceOnce(${JSON.stringify(sessionId)});`;
  const sandbox = { Buffer, fs: winFs, os: winOs, path, process: winProcess };
  return vmMod.runInNewContext(script, sandbox);
}

describe("group 4 — non-POSIX rules advisory state persistence", () => {
  it("persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode", async () => {
    const vmMod = await import("node:vm");
    const advisoryPath = path.join(PARTS_DIR, "session-rules-advisory.js");
    const advisorySrc = fs.readFileSync(advisoryPath, "utf-8");
    const winTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-win-"));
    const stateFile = path.join(winTmp, "bkit-rules-advisory", "win-s1.json");

    const first = evalNonPosixRulesOnce(vmMod, advisorySrc, winTmp, "win-s1");
    expect(first).toBe(jsAdvisory());

    const second = evalNonPosixRulesOnce(vmMod, advisorySrc, winTmp, "win-s1");
    expect(second).toBeNull();
    expect(fs.existsSync(stateFile)).toBe(true);
  });

  it("tightens a pre-existing 0o775 uid-owned state dir to 0o700 and persists state across calls while rejecting 0o777", () => {
    const freshCodex = renderHook(path.join(".codex", "hooks", "bkit-rules.cjs"));
    const uid = process.getuid!();

    const tmpGroup = fs.mkdtempSync(path.join(GENERATED, "tmp-umask0002-"));
    const stateDirGroup = path.join(tmpGroup, `bkit-rules-advisory-${uid}`);
    fs.mkdirSync(stateDirGroup);
    fs.chmodSync(stateDirGroup, 0o775);
    expect(fs.lstatSync(stateDirGroup).mode & 0o777).toBe(0o775);

    const tmpWorld = fs.mkdtempSync(path.join(GENERATED, "tmp-world0777-"));
    const stateDirWorld = path.join(tmpWorld, `bkit-rules-advisory-${uid}`);
    fs.mkdirSync(stateDirWorld);
    fs.chmodSync(stateDirWorld, 0o777);
    expect(fs.lstatSync(stateDirWorld).mode & 0o777).toBe(0o777);

    try {
      const sGroup = newSession();
      const payloadGroup = JSON.stringify({
        hook_event_name: "PreToolUse",
        tool_name: "Bash",
        session_id: sGroup,
        cwd: "/w",
      });
      const firstGroup = runHook(freshCodex, payloadGroup, { ...process.env, TMPDIR: tmpGroup });
      expect(firstGroup.status).toBe(0);
      expect(emittedAdvisory(firstGroup.stdout)).toBe(shellAdvisory());
      expect(fs.lstatSync(stateDirGroup).mode & 0o777).toBe(0o700);

      const secondGroup = runHook(freshCodex, payloadGroup, { ...process.env, TMPDIR: tmpGroup });
      expect(secondGroup.status).toBe(0);
      expect(secondGroup.stdout.trim()).toBe("");

      const payloadWorld = JSON.stringify({
        hook_event_name: "PreToolUse",
        tool_name: "Bash",
        session_id: newSession(),
        cwd: "/w",
      });
      const firstWorld = runHook(freshCodex, payloadWorld, { ...process.env, TMPDIR: tmpWorld });
      expect(firstWorld.status).toBe(0);
      expect(fs.lstatSync(stateDirWorld).mode & 0o777).toBe(0o777);
      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
    } finally {
      fs.chmodSync(stateDirWorld, 0o700);
    }
  });
});

// ---------------------------------------------------------------------------
// The host record: at session start each host's hook writes its host name into the
// session's state file, so `bkit workflows start` in that chat can confirm its host.
// ---------------------------------------------------------------------------

describe("session-start host records", () => {
  const [CLAUDE_SHELL_HOOK, CURSOR_SHELL_HOOK] = ["claude", "cursor"].map((host) => {
    const out = path.join(GENERATED, `${host}-bkit-preflight.sh`);
    fs.writeFileSync(
      out,
      readTemplate(path.join(HOOK_SOURCES, `.${host}`, "hooks", "bkit-preflight.sh")),
    );
    return out;
  });

  /** Run a rendered shell hook with only PATH and TMPDIR set: no tracker issue, outside git. */
  function runShellHook(hook: string, input: string, tmpRoot: string) {
    const result = spawnSync("bash", [hook], {
      cwd: GENERATED,
      env: { PATH: process.env.PATH ?? "", TMPDIR: tmpRoot },
      input,
      encoding: "utf-8",
      timeout: 10_000,
    });
    return { status: result.status, stdout: result.stdout ?? "", stderr: result.stderr ?? "" };
  }

  /** The advisory text in any host's stdout envelope, or "" for none. */
  function adviceOf(stdout: string): string {
    const doc = JSON.parse(stdout);
    return String(
      doc.hookSpecificOutput?.additionalContext ??
        doc.additional_context ??
        doc.injectSteps?.[0]?.systemMessage?.systemMessage ??
        "",
    );
  }

  /** Start one session on each host's session-start hook under `tmpRoot`; returns each host's session id and advice. */
  async function startEveryHost(tmpRoot: string) {
    const ids = {
      "claude-code": newSession(),
      codex: newSession(),
      opencode: newSession(),
      cursor: newSession(),
      antigravity: newSession(),
    };
    const env = { ...process.env, TMPDIR: tmpRoot };
    const runs: Record<string, { status: number | null; advice: string }> = {};
    const claude = runShellHook(
      CLAUDE_SHELL_HOOK,
      JSON.stringify({
        session_id: ids["claude-code"],
        transcript_path: "/x.jsonl",
        cwd: "/w",
        permission_mode: "default",
        source: "startup",
      }),
      tmpRoot,
    );
    runs["claude-code"] = { status: claude.status, advice: adviceOf(claude.stdout) };
    const codex = runHook(
      CODEX_HOOK,
      JSON.stringify({
        hook_event_name: "SessionStart",
        source: "startup",
        session_id: ids.codex,
        cwd: "/w",
      }),
      env,
    );
    runs.codex = { status: codex.status, advice: adviceOf(codex.stdout) };
    // Cursor's session id is the composer's `conversation_id`, not `session_id`.
    const cursor = runShellHook(
      CURSOR_SHELL_HOOK,
      JSON.stringify({
        session_id: "cursor-other-id",
        conversation_id: ids.cursor,
        is_background_agent: false,
        composer_mode: "agent",
        model_id: "composer-2.5",
        model_params: [],
      }),
      tmpRoot,
    );
    runs.cursor = { status: cursor.status, advice: adviceOf(cursor.stdout) };
    const agy = runHook(
      ANTIGRAVITY_HOOK,
      JSON.stringify({
        conversationId: ids.antigravity,
        hookEventName: "SessionStart",
        workspacePaths: ["/w"],
      }),
      env,
    );
    runs.antigravity = { status: agy.status, advice: adviceOf(agy.stdout) };
    vi.stubEnv("TMPDIR", tmpRoot);
    try {
      const plugin = await loadPlugin();
      const opencode = await runV2(plugin, {
        tool: "read",
        sessionID: ids.opencode,
        id: "call-1",
        input: {},
      });
      runs.opencode = { status: opencode.threw ? 1 : 0, advice: opencode.advice };
    } finally {
      vi.unstubAllEnvs();
    }
    return { ids, runs };
  }

  /** The host a session's state file names under `tmpRoot`, or null when it names none. */
  function recordedHost(tmpRoot: string, id: string): unknown {
    const file = path.join(tmpRoot, STATE_DIR_NAME, `${safeKey(id)}.json`);
    if (!fs.existsSync(file)) return null;
    const body = JSON.parse(fs.readFileSync(file, "utf-8")) as Record<string, unknown>;
    return body.host ?? null;
  }

  it("each host's session-start hook records its host for its session id in the state dir", async () => {
    const tmpRoot = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
    const { ids, runs } = await startEveryHost(tmpRoot);
    for (const [host, id] of Object.entries(ids)) {
      expect(runs[host]?.status, host).toBe(0);
      expect(runs[host]?.advice, host).toContain(".agents/rules.md");
      expect(recordedHost(tmpRoot, id), host).toBe(host);
    }
    // Cursor keys its record by `conversation_id`, never by `session_id`.
    expect(recordedHost(tmpRoot, "cursor-other-id")).toBeNull();
  });

  it("a hook that cannot write its host record still emits the advisory and exits 0", async () => {
    const locked = unwritableStateRoot("bkit-rules-advisory", STATE_DIR_NAME);
    const { ids, runs } = await startEveryHost(locked);
    for (const [host, id] of Object.entries(ids)) {
      expect(runs[host]?.status, host).toBe(0);
      expect(runs[host]?.advice, host).toContain(".agents/rules.md");
      expect(recordedHost(locked, id), host).toBeNull();
    }
    // The same hooks do write the record once the state dir can be written.
    const open = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
    const again = await startEveryHost(open);
    for (const [host, id] of Object.entries(again.ids)) {
      expect(again.runs[host]?.status, host).toBe(0);
      expect(recordedHost(open, id), host).toBe(host);
    }
  });

  it("a consumer driver that names no host still records its host from the managed block", async () => {
    // The driver below `bkit:end` is consumer-owned and keeps its old calls on upgrade.
    const withoutHost = (rel: string, host: string) =>
      readTemplate(path.join(HOOK_SOURCES, rel)).replaceAll(`, ${JSON.stringify(host)})`, ")");
    const codexSrc = withoutHost(path.join(".codex", "hooks", "bkit-rules.cjs"), "codex");
    const opencodeSrc = withoutHost(path.join(".opencode", "plugin", "bkit-rules.js"), "opencode");
    expect(codexSrc).not.toContain('"codex")');
    expect(opencodeSrc).not.toContain('"opencode")');
    const codexHook = path.join(GENERATED, "codex-no-host-bkit-rules.cjs");
    fs.writeFileSync(codexHook, codexSrc);
    const opencodePlugin = path.join(GENERATED, `opencode-no-host-${Date.now()}.mjs`);
    fs.writeFileSync(opencodePlugin, opencodeSrc);

    const tmpRoot = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
    const codexId = newSession();
    const opencodeId = newSession();
    const codex = runHook(
      codexHook,
      JSON.stringify({ hook_event_name: "SessionStart", source: "startup", session_id: codexId }),
      { ...process.env, TMPDIR: tmpRoot },
    );
    expect(codex.status).toBe(0);
    vi.stubEnv("TMPDIR", tmpRoot);
    try {
      const { default: plugin } = (await import(pathToFileURL(opencodePlugin).href)) as {
        default: RulesPlugin;
      };
      const opencode = await runV2(plugin, { tool: "read", sessionID: opencodeId, id: "c1" });
      expect(opencode.threw).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(recordedHost(tmpRoot, codexId)).toBe("codex");
    expect(recordedHost(tmpRoot, opencodeId)).toBe("opencode");
  });
});
