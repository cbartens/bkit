// --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
// hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
// opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
// `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
// `dedupKey` from `gateguard-engine.js` when the bundle has it.

/**
 * The read tier for a file path (`/` or `\` separated), first match wins:
 *   `{ tier: "hard", path }`        — a private-key file (`mayNameKeyFile`);
 *   `{ tier: "refuse-once", path }` — an env / secrets file: `.env`, `.env.*` except
 *                                     `.env.example`;
 *   null                            — nothing to say.
 */
function classifyRead(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  const kind = secretFileKind(p);
  if (kind === "key") return { tier: "hard", path: p };
  if (kind === "env") return { tier: "refuse-once", path: p };
  return null;
}

/**
 * `{ allow, reason }` for a classified read: a key file is refused on every call; an env file
 * is refused on the first call and runs on the identical retry by the same agent of the same
 * session, which is logged. `call` is `{ hookCtx, session, agent }` (`hookCtx` from `hookContext`). On the retry
 * `reason` is empty unless the retry log failed.
 */
function readVerdict(v, host, call) {
  const label = ADVICE_HOST_LABELS[host] || host;
  if (v.tier === "hard") {
    return {
      allow: false,
      reason: `Blocked by bkit ${label} guardrails: reading private-key material is denied.\nNEVER read ${v.path}.\nAsk the user to supply what you need without putting the key in this conversation.`,
    };
  }
  const ctx = withGuardContext(call.hookCtx);
  const text = `bkit ${label} guardrails: reading ${v.path} may expose secrets.\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.`;
  // One hold per agent where the host names it; a bundle without `dedupKey` (OpenCode, whose
  // subagents run in their own session) holds per session.
  const holdKey =
    typeof dedupKey === "function" ? dedupKey(call.session, call.agent) : call.session;
  return holdOrRetry(
    "guardrails",
    holdKey,
    JSON.stringify(["read", ctx.cwd || "", v.path]),
    text,
    {
      host,
      session: call.session,
      agent: call.agent,
      cwd: ctx.cwd,
      fid: ctx.guard.fid,
      rule: "env-read",
      command: `read ${v.path}`,
    },
    ctx.guard,
  );
}
