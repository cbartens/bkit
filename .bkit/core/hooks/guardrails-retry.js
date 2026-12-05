// --- Guard retry log: shared across all five guardrails hooks (bkit renders it from one
// source). Holds a refused command once through `adviseOnceDelivery` (`antigravity-hook.js`)
// and logs each identical retry privately under the git common dir. Needs `fs` and `path`
// from the host and `guardContext`'s result (`guardrails-context.js`). Never writes a
// tracked file, and a failed write never blocks the retry.

const RETRY_COMMAND_CHARS = 300;
const RETRY_SECRET_NAME = /TOKEN|SECRET|KEY|PASSWORD|PASSWD|PWD|CREDENTIAL|AUTH/i;
const RETRY_REDACTIONS = [
  [/([a-z][a-z0-9+.-]*:\/\/)[^\s@]+@/gi, "$1[redacted]@"],
  [/(Bearer\s+)[^\s'"]+/gi, "$1[redacted]"],
  [/\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{20,}/g, "[redacted]"],
  [/\bsk-[A-Za-z0-9_-]{16,}/g, "[redacted]"],
  [/\b[0-9a-fA-F]{32,}\b/g, "[redacted]"],
  [/\b[A-Za-z0-9_-]{40,}\b/g, "[redacted]"],
];

/** `command` with secrets replaced by `[redacted]`, cut to 300 characters. */
function redactCommand(command) {
  let out = String(command || "");
  for (const [pattern, replacement] of RETRY_REDACTIONS) out = out.replace(pattern, replacement);
  out = out.replace(/\b([A-Za-z_][A-Za-z0-9_]*)=("[^"]*"|'[^']*'|\S+)/g, (whole, name) =>
    /^[A-Z][A-Z0-9_]*$/.test(name) || RETRY_SECRET_NAME.test(name) ? `${name}=[redacted]` : whole,
  );
  return Array.from(out).slice(0, RETRY_COMMAND_CHARS).join("");
}

/** Appends `line` to `file` in one write, creating its folder `0700` and the file `0600`. */
function retryAppend(file, line) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const flags =
    fs.constants.O_WRONLY |
    fs.constants.O_APPEND |
    fs.constants.O_CREAT |
    (fs.constants.O_NOFOLLOW ?? 0);
  const fd = fs.openSync(file, flags, 0o600);
  try {
    fs.writeSync(fd, line);
  } finally {
    fs.closeSync(fd);
  }
}

/** The manage run folders under `outbox` that hold an `active` marker. */
function retryManagedDirs(outbox) {
  const root = path.join(outbox, "manage");
  let parents = [];
  try {
    parents = fs.readdirSync(root);
  } catch {
    // no manage folder: no run to tell
  }
  return parents
    .map((parent) => path.join(root, parent))
    .filter((dir) => fs.lstatSync(path.join(dir, "active"), { throwIfNoEntry: false }));
}

/**
 * Logs one retry: a line in `<git-common>/bkit-outbox/guard/retries.jsonl`, and in each
 * active manage run's `inbox.jsonl`. `entry` is `{ host, session, agent, cwd, fid, rule,
 * command, hold? }`. Returns `{ logged: true }`, `{ logged: false, skipped: true }` outside a
 * git repository (no log to write), or `{ logged: false, problem }` when the write failed.
 */
function logRetry(entry, guard) {
  try {
    if (!guard || !guard.commonDir) return { logged: false, skipped: true };
    const at = new Date().toISOString();
    const command = redactCommand(entry.command);
    const row = { at, ...entry, command };
    const outbox = path.join(guard.commonDir, "bkit-outbox");
    retryAppend(path.join(outbox, "guard", "retries.jsonl"), `${JSON.stringify(row)}\n`);
    for (const dir of retryManagedDirs(outbox)) {
      const inbox = {
        at,
        worker: entry.agent || entry.session,
        fid: entry.fid,
        line: `guard retry ${entry.rule}: ${command}`,
      };
      retryAppend(path.join(dir, "inbox.jsonl"), `${JSON.stringify(inbox)}\n`);
    }
    return { logged: true };
  } catch (err) {
    // the log is a record, never a gate: the retry runs without it
    return { logged: false, problem: String((err && err.message) || err) };
  }
}

/**
 * Refuses a command once, then runs its identical retry and logs it. Returns
 * `{ allow, reason }`: `allow` false with `text` as the reason on the first call; on the
 * retry `allow` true, with a note in `reason` when the log write failed. An unusable
 * hold-once store lets the call run and logs it with `hold: "store-error"`.
 */
function holdOrRetry(hook, key, signature, text, entry, guard) {
  const held = adviseOnceDelivery(hook, key, signature, text);
  if (held.delivered) return { allow: false, reason: held.decision.reason };
  const hold = held.retried ? "retried" : "store-error";
  const logged = logRetry({ ...entry, hold }, guard);
  if (logged.logged || logged.skipped) return { allow: true, reason: "" };
  return { allow: true, reason: `bkit guardrails: retry not logged (${logged.problem})` };
}
