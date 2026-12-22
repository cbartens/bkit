// bkit-guardrails.js — bkit shell deny and refuse-once gates for opencode.
//
// Fires before every `read` and `webfetch` call (an env file and a host off the network
// allowlist are refused once, a private-key file every time) and before every terminal
// command (`shell` in v2, `bash` before v2), and evaluates the
// tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
// production-tier commands throw every time; a refuse-once command throws on its first call
// and its identical retry in the same session runs, through the hold-once store
// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
// is held once the same way, carrying the shell-edit notice and the per-file authoring
// checklist (`gateguard-engine.js`), and its identical retry runs.
//
// CONTRACT — do not regress:
//   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
//     throw = block); the thrown message is the reason the model reads.
//   - FAIL OPEN: every other runtime error is swallowed and the command runs.
//
// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
// every `bkit install` / `bkit upgrade`. It is a decision engine with no client calls
// or throws, so it composes with your own checks in the exported plugin below.

// bkit:start

// {{BKIT_MANAGED_MARKER}}

import * as fs from "node:fs";
import { createRequire } from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import * as crypto from "node:crypto";

const require = createRequire(import.meta.url);

// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
// the repository, so this is the root when no directory arrives with the call.
const PLUGIN_PROJECT_ROOT = (() => {
  const dir =
    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
    ? path.resolve(dir, "..", "..")
    : undefined;
})();

// opencode terminal tool names: `shell` in v2, `bash` before v2.
const SHELL_TOOLS = new Set(["shell", "bash"]);

// The plugin process outlives a tool call, so a warned file whose state file cannot be
// written is remembered in process.
const GATEGUARD_PROCESS_PERSISTS = true;

// {{BKIT_PART guardrails-advice.js}}

// {{BKIT_PART gateguard-engine.js}}

// {{BKIT_PART shell-lex.js}}

// {{BKIT_PART guardrails-cmd.js}}

// {{BKIT_PART guardrails-shell.js}}

// {{BKIT_PART guardrails-deny.js}}

// {{BKIT_PART guardrails-tiers.js}}

// {{BKIT_PART guardrails-read.js}}

// {{BKIT_PART guardrails-context.js}}

// {{BKIT_PART antigravity-hook.js}}

// {{BKIT_PART guardrails-retry.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

/** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
function guardRead(input, sessionID, root) {
  const v = classifyRead(input.path ?? input.filePath ?? input.file_path);
  if (!v) return null;
  const read = readVerdict(v, "opencode", {
    hookCtx: hookContext({ cwd: root }),
    session: sessionID,
  });
  return read.allow ? null : read.reason;
}

/** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
function guardFetch(input, sessionID, root) {
  const url = String(input.url || "");
  const ctx = withGuardContext(hookContext({ cwd: root }));
  const cmds = [{ program: "curl", words: ["curl", url] }];
  if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
  const v = {
    tier: "refuse-once",
    id: "fetch",
    kind: "fetch",
    what: "an outbound fetch to a host off the network allowlist",
  };
  const command = `webfetch ${url}`;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
    command,
    ctx,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
  });
  const held = holdOrRetry(
    "guardrails",
    sessionID,
    JSON.stringify([root, command]),
    advice.text,
    {
      host: "opencode",
      session: sessionID,
      cwd: root,
      fid: ctx.guard.fid,
      rule: v.id,
      command,
    },
    ctx.guard,
  );
  return held.allow ? null : held.reason;
}

/**
 * Takes the tool name, its arguments and optional session id; returns the refusal text
 * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
 * `webfetch` it refuses, or null when allowed.
 */
function bkitGuardrails(toolName, args, sessionID, projectRoot) {
  const input = args && typeof args === "object" ? args : null;
  if (!input) return null;
  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
  const given = typeof projectRoot === "string" && projectRoot ? projectRoot : undefined;
  const root = path.resolve(workdir ?? given ?? PLUGIN_PROJECT_ROOT ?? process.cwd());
  if (toolName === "read") return guardRead(input, sessionID, root);
  if (toolName === "webfetch") return guardFetch(input, sessionID, root);
  if (!SHELL_TOOLS.has(toolName)) return null;
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const c = cmd.trim();
  if (!c) return null;
  const ctx = withGuardContext(hookContext({ cwd: root }));
  const v = classifyShell(c, "opencode", ctx);
  if (!v) return null;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
    command: c,
    ctx,
    session: sessionID,
    reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
  });
  if (v.tier === "deny") return advice.text;
  const dir = root;
  if (v.tier === "edit") {
    const sent = adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text);
    if (!sent.delivered) return null;
    acknowledgeSelected(advice.selected);
    return sent.decision.reason;
  }
  if (v.tier !== "refuse-once") return null;
  const held = holdOrRetry(
    "guardrails",
    sessionID,
    JSON.stringify([dir, c]),
    advice.text,
    { host: "opencode", session: sessionID, cwd: dir, fid: ctx.guard.fid, rule: v.id, command: c },
    ctx.guard,
  );
  if (held.allow) return null;
  acknowledgeSelected(advice.selected);
  return held.reason;
}

// bkit:end

// ---------------------------------------------------------------------------
// Driver — the one export shape OpenCode 1.x and 2.0 both load.
//
//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
//     `ctx.tool.hook("execute.before", …)`. The event carries the tool name and arguments
//     as `event.tool` / `event.input`.
//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
//     `"tool.execute.before"` hook, whose arguments are `(input, output)`, tool args on
//     `output.args`.
//
// The file imports NOTHING from `@opencode/plugin`: that package only exists on 2.0, and
// importing it would break the module load on 1.x.
// ---------------------------------------------------------------------------

/** Marks this plugin's own refusal, so fail-open swallows every other error. */
class BkitGuardrailsDeny extends Error {}

function isDenyThrow(err) {
  return err instanceof BkitGuardrailsDeny;
}

/** Throws the refusal for a denied or held command; returns for every other command. */
function refuseDenied(tool, args, sessionID, projectRoot) {
  const reason = bkitGuardrails(tool, args, sessionID, projectRoot);
  if (reason) throw new BkitGuardrailsDeny(reason);
}

/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
async function bkitGuardrailsBeforeV1(rememberedDirectory, hookInput, output) {
  try {
    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
async function bkitGuardrailsBeforeV2(rememberedDirectory, event) {
  try {
    refuseDenied(
      event?.tool,
      event?.input,
      event?.sessionID,
      event?.directory ?? rememberedDirectory,
    );
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

const bkitGuardrailsPlugin = {
  id: "bkit-guardrails",
  async setup(ctx) {
    const directory = ctx?.directory ?? ctx?.location?.directory;
    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2.bind(null, directory));
  },
  async server(input) {
    const directory = input?.directory;
    return { "tool.execute.before": bkitGuardrailsBeforeV1.bind(null, directory) };
  },
};

export default bkitGuardrailsPlugin;
