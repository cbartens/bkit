// bkit-guardrails.js — bkit shell deny, ask and secret gates for opencode.
//
// Fires before every terminal command (`shell` in v2, `bash` before v2) and evaluates
// `deny`, `ask` and `secret` tiers through `classifyShell` using the shared quote-aware
// parser (`shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`).
// Deny-tier commands throw every time; ask-tier and secret-read commands hold once per
// `(sessionID, workdir, command)` with the retry line so wrapped destructive or secret
// commands stop on the first call and allow an intentional retry.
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

import * as path from "node:path";

// opencode terminal tool names: `shell` in v2, `bash` before v2.
const SHELL_TOOLS = new Set(["shell", "bash"]);

// {{BKIT_PART guardrails-advice.js}}

// {{BKIT_PART shell-lex.js}}

// {{BKIT_PART guardrails-cmd.js}}

// {{BKIT_PART guardrails-deny.js}}

// {{BKIT_PART guardrails-tiers.js}}

if (typeof lexShell !== "function") {
  throw new Error("bkit: unrendered hook template");
}

const OC_RETRY_SUFFIX =
  "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
const OC_HOLD_MAX = 256;
const ocPendingHolds = new Set();

function holdOnceKey(sessionID, workdir, command) {
  const sid = typeof sessionID === "string" && sessionID ? sessionID : "no-session";
  const dir = typeof workdir === "string" && workdir ? path.resolve(workdir) : process.cwd();
  return JSON.stringify([sid, dir, command]);
}

/**
 * Takes the tool name, its arguments and optional session id; returns the refusal text
 * for a command `classifyShell` blocks or holds once, or null when allowed.
 */
function bkitGuardrails(toolName, args, sessionID) {
  if (!SHELL_TOOLS.has(toolName)) return null;
  const input = args && typeof args === "object" ? args : null;
  if (!input) return null;
  const cmd = shellCommandText(input.command);
  if (typeof cmd !== "string") return null;
  const c = cmd.trim();
  if (!c) return null;
  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
  const ctx = hookContext({ cwd: workdir });
  const v = classifyShell(c, "opencode", ctx);
  if (!v) return null;
  const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, { command: c, ctx });
  if (v.tier === "deny") return advice.text;
  if (v.tier !== "ask" && v.tier !== "secret") return null;
  const key = holdOnceKey(sessionID, workdir, c);
  if (ocPendingHolds.delete(key)) return null;
  if (ocPendingHolds.size >= OC_HOLD_MAX) {
    ocPendingHolds.delete(ocPendingHolds.values().next().value);
  }
  ocPendingHolds.add(key);
  return `${advice.text}${OC_RETRY_SUFFIX}`;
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
function refuseDenied(tool, args, sessionID) {
  const reason = bkitGuardrails(tool, args, sessionID);
  if (reason) throw new BkitGuardrailsDeny(reason);
}

/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
async function bkitGuardrailsBeforeV1(hookInput, output) {
  try {
    refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

/** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
async function bkitGuardrailsBeforeV2(event) {
  try {
    refuseDenied(event?.tool, event?.input, event?.sessionID);
  } catch (err) {
    if (isDenyThrow(err)) throw err;
  }
}

const bkitGuardrailsPlugin = {
  id: "bkit-guardrails",
  async setup(ctx) {
    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
  },
  async server() {
    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
  },
};

export default bkitGuardrailsPlugin;
