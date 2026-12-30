#!/usr/bin/env node
// Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
// Usage: node scripts/ci/bkit-test-awake.mjs command [args...]
// Chains: node scripts/ci/bkit-test-awake.mjs --shell 'first && second'
// Hold limit: node scripts/ci/bkit-test-awake.mjs --hold-s N [--grace-s G] [--stopped-file P] [--pass-fds 3,4] -- command [args...]

import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { existsSync, statSync, writeFile } from "node:fs";
import { constants } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

/** The first executable `ps` on PATH, else /bin/ps. */
function psBinary() {
  for (const dir of (process.env.PATH ?? "").split(":")) {
    const candidate = join(dir || ".", "ps");
    // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
    if (!existsSync(candidate)) continue;
    const stat = statSync(candidate, { throwIfNoEntry: false });
    if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
  }
  return "/bin/ps";
}

const TABLE_ARGS = "-A -o pid= -o ppid= -o pgid= -o stat= -o lstart=".split(" ");

/** The running processes in `ps` output, by pid, each with its parent, group and start time. */
function parseTable(stdout) {
  const processes = new Map();
  for (const row of stdout.split("\n")) {
    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
    if (!match || match[4].startsWith("Z")) continue;
    const [, pid, parent, group, , started] = match;
    processes.set(Number(pid), { parent: Number(parent), group: Number(group), started });
  }
  return processes;
}

function processTable(onFailure = () => {}) {
  const result = spawnSync(psBinary(), TABLE_ARGS, {
    encoding: "utf8",
    timeout: 1000,
    env: { ...process.env, LC_ALL: "C" },
  });
  if (result.error || result.status !== 0) {
    const stderr = String(result.stderr ?? "")
      .trim()
      .slice(-1024);
    onFailure(
      `status=${result.status} signal=${result.signal ?? "none"} error=${result.error?.code ?? "none"} stderr=${stderr}`,
    );
    return null;
  }
  return parseTable(result.stdout);
}

/**
 * The output of a `ps` run that does not block the event loop; resolves null on any error. The
 * `ps` runs in its own process group, so a Ctrl-C at the terminal does not end it.
 */
function readPs(args) {
  return new Promise((resolve) => {
    const ps = spawn(psBinary(), args, {
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 1000,
      detached: process.platform !== "win32",
      env: { ...process.env, LC_ALL: "C" },
    });
    let stdout = "";
    ps.stdout?.setEncoding("utf8");
    ps.stdout?.on("data", (chunk) => (stdout += chunk));
    ps.on("error", () => resolve(null));
    ps.on("close", (code) => resolve(code === 0 ? stdout : null));
  }).catch(() => null);
}

/** `processTable` without blocking the event loop; resolves null on any error. */
async function readTable() {
  const stdout = await readPs(TABLE_ARGS);
  return stdout === null ? null : parseTable(stdout);
}

/** One process, told apart from a later one with the same pid by its start time. */
const identity = (pid, entry) => `${pid}:${entry.started}`;

/** Note in `parents` which process started each tracked one, while both are tracked. */
function noteParents(parents, tracked) {
  for (const [pid, entry] of tracked) {
    const parent = tracked.get(entry.parent);
    // The first answer stays: once the parent exits, another process takes its child over.
    if (parent && !parents.has(identity(pid, entry)))
      parents.set(identity(pid, entry), identity(entry.parent, parent));
  }
}

const SHELL = /(?:^|\/)-?(?:|ba|da|z|k|a|fi)sh$/;

/**
 * Note in `shells` which of the `tracked` processes are shells now, by the first word of each
 * command line; no command line is kept. A failed call leaves none of them known as a shell. A
 * process that the answer lacks has exited, and keeps what was known of it.
 */
async function noteShells(shells, tracked) {
  if (tracked.size === 0) return;
  const pids = [...tracked.keys()].join(",");
  const stdout = await readPs(["-o", "pid=", "-o", "args=", "-p", pids]);
  const words = new Map();
  for (const row of (stdout ?? "").split("\n")) {
    const [, pid, word] = row.match(/^\s*(\d+)\s+(\S+)/) ?? [];
    // A process on its way out is listed by its name in brackets, which says nothing.
    if (word && !/^[[(<]/.test(word)) words.set(Number(pid), word);
  }
  for (const [pid, entry] of tracked) {
    const word = words.get(pid);
    if (stdout !== null && word === undefined) continue;
    if (word && SHELL.test(word)) shells.add(identity(pid, entry));
    else shells.delete(identity(pid, entry));
  }
}

function collectDescendants(processes, tracked) {
  let added;
  do {
    added = false;
    for (const [pid, entry] of processes) {
      if (!tracked.has(pid) && tracked.has(entry.parent) && pid !== process.pid) {
        tracked.set(pid, entry);
        added = true;
      }
    }
  } while (added);
}

/** Bring a tracked tree up to date: drop exited and reused pids, then add new descendants. */
function updateTree(processes, tracked) {
  for (const [pid, entry] of tracked) {
    const current = processes.get(pid);
    // A null entry is a command that no table has listed yet.
    if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
    else tracked.set(pid, current);
  }
  collectDescendants(processes, tracked);
}

/**
 * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
 * in the first second, then once a second. Resolves, once a record in flight is in it, to the tree,
 * to which process started which, and to which of them are shells.
 */
function recordTree(child) {
  const tree = new Map();
  const parents = new Map();
  const shells = new Set();
  const running = () => child.exitCode === null && child.signalCode === null;
  const from = Date.now();
  let pending;
  const record = async () => {
    while (running()) {
      pending = readTable().then(async (processes) => {
        if (!processes) return;
        // The command may have exited since `ps` listed it; its descendants are still recorded.
        if (!tree.has(child.pid) && processes.has(child.pid))
          tree.set(child.pid, processes.get(child.pid));
        updateTree(processes, tree);
        noteParents(parents, tree);
        await noteShells(shells, tree);
      });
      await pending;
      await delay(Date.now() - from < 1000 ? 100 : 1000, undefined, { ref: false });
    }
  };
  record();
  return async () => {
    await pending;
    return { tree, parents, shells };
  };
}

/** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code !== "ESRCH";
  }
}

/** Signal `pid`; a process that already exited is not an error. */
function signalPid(pid, signal) {
  try {
    process.kill(pid, signal);
  } catch (error) {
    if (error.code !== "ESRCH")
      console.error(`bkit-test-awake: could not signal command ${pid}: ${error.message}`);
  }
}

/**
 * True when this process is in its terminal's foreground group: a Ctrl-C there already reached
 * the command, so passing INT on would deliver it twice.
 */
function inTerminalForeground() {
  const result = spawnSync(psBinary(), ["-o", "tpgid=", "-o", "pgid=", "-p", String(process.pid)], {
    encoding: "utf8",
    timeout: 1000,
  });
  const [tpgid, pgid] = (result.stdout ?? "").trim().split(/\s+/).map(Number);
  return result.status === 0 && tpgid > 0 && tpgid === pgid;
}

/**
 * Cancel a shell chain and wait for its descendants, those `recorded` holds too. `signal` goes to
 * the shell, to its children and to each process whose parent has exited; a command that still runs
 * answers for its own descendants. A process that the chain left in the background counts as well,
 * even after its parent has exited.
 *
 * With `atTerminal`, a Ctrl-C has already reached the wrapper's process group, so `signal` is not
 * sent there, and a process whose parent has exited gets one TERM in its place. It is only waited
 * for, as it may be cleaning up, when it is in that group, its parent was a program and not a shell,
 * and that parent got no such TERM. A parent not known to be a shell counts as a program. The shell
 * itself gets no TERM.
 */
async function cancelShell(child, signal, recorded, atTerminal) {
  const failures = [];
  const recordFailure = (detail) => failures.push(detail);
  let processes = processTable(recordFailure);
  if (!processes) {
    if (child.exitCode !== null || child.signalCode !== null) return;
    await delay(50);
    if (child.exitCode !== null || child.signalCode !== null) return;
    processes = processTable(recordFailure);
  }
  const root = processes?.get(child.pid);
  const tracked = new Map(root ? [[child.pid, root]] : []);
  let parents = new Map();
  let shells = new Set();
  if (processes) {
    const record = await recorded();
    ({ parents, shells } = record);
    // A recorded process counts while the same pid still has the same start time.
    for (const [pid, entry] of record.tree) {
      const current = processes.get(pid);
      if (current?.started === entry.started) tracked.set(pid, current);
    }
    collectDescendants(processes, tracked);
    noteParents(parents, tracked);
  }
  if (tracked.size === 0) {
    if (!processes)
      console.error(
        `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
      );
    if (!atTerminal) child.kill(signal);
    return;
  }
  const reached = atTerminal ? processes?.get(process.pid)?.group : undefined;
  const signalled = new Set();
  const signalProcess = (pid, entry, sent = signal) => {
    const key = `${identity(pid, entry)}:${sent}`;
    if (signalled.has(key)) return;
    signalled.add(key);
    if (sent !== signal || entry.group !== reached) signalPid(pid, sent);
  };
  // Live command owners retain responsibility for their descendants and locks.
  for (const [pid, entry] of tracked) {
    if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
  }
  let inspectionReported = false;
  while (tracked.size > 0) {
    await delay(50);
    processes = processTable();
    if (!processes) {
      if (!inspectionReported)
        console.error(
          "bkit-test-awake: waiting to inspect cancelled commands before releasing the assertion",
        );
      inspectionReported = true;
      continue;
    }
    updateTree(processes, tracked);
    noteParents(parents, tracked);
    // An exited intermediary can leave a worker behind; cancel that orphan root. After a Ctrl-C
    // at a terminal it gets a TERM in place of the INT, which a shell's `&` job ignores, and
    // that setting is inherited by what the job starts.
    for (const [pid, entry] of tracked) {
      const orphan = !tracked.has(entry.parent);
      if (atTerminal && orphan && pid !== child.pid) {
        const parent = parents.get(identity(pid, entry));
        const mayBeCleaningUp =
          entry.group === reached && !shells.has(parent) && !signalled.has(`${parent}:SIGTERM`);
        if (!mayBeCleaningUp) signalProcess(pid, entry, "SIGTERM");
      } else if (orphan || entry.parent === child.pid) signalProcess(pid, entry);
    }
  }
}

/**
 * Stop `child` and every process started under it once `holdS` seconds pass: one TERM to each,
 * then KILL to those left after `graceS`. The tree is recorded every second, so a process whose
 * parent exited is still stopped; each is recorded with its start time, so a reused pid is never
 * signalled. Without a ps that lists start times, only the command itself can be stopped.
 * `stoppedFile`, when set, is created as the stop starts. Resolves true when it stopped the
 * command, false when the command finished first.
 */
async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state) {
  let closed = false;
  closing.then(() => (closed = true));
  const pause = (ms) => Promise.race([delay(ms, undefined, { ref: false }), closing]);
  const first = processTable();
  const tree = first !== null;
  if (!tree)
    console.error(
      "bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it",
    );
  // The command's start time is null when it was already gone from the first table.
  const tracked = new Map([[child.pid, first?.get(child.pid) ?? null]]);
  const refresh = () => {
    if (!tree) {
      for (const pid of tracked.keys()) if (!alive(pid)) tracked.delete(pid);
      return;
    }
    const processes = processTable();
    if (processes) updateTree(processes, tracked);
  };
  const end = Date.now() + holdS * 1000;
  while (!closed && Date.now() < end) {
    refresh();
    await pause(Math.min(1000, Math.max(0, end - Date.now())));
  }
  if (closed) return false;
  refresh();
  if (!tracked.has(child.pid) || !alive(child.pid)) return false;
  state.stopping = true;
  // The stop goes ahead without the file; the caller then reads the 124 as the command's own.
  if (stoppedFile)
    writeFile(stoppedFile, "", (error) => {
      if (error) console.error(`bkit-test-awake: could not write ${stoppedFile}: ${error.message}`);
    });
  // Each process gets one TERM, so a second one never cuts short its own shutdown.
  const termed = new Set();
  const term = () => {
    for (const [pid, entry] of tracked) {
      const identity = `${pid}:${entry?.started}`;
      if (termed.has(identity)) continue;
      termed.add(identity);
      signalPid(pid, "SIGTERM");
    }
  };
  term();
  const killAt = Date.now() + graceS * 1000;
  while (tracked.size > 0 && Date.now() < killAt) {
    await delay(100);
    refresh();
    term();
  }
  for (let round = 0; round < 20 && tracked.size > 0; round++) {
    for (const pid of tracked.keys()) signalPid(pid, "SIGKILL");
    await delay(100);
    refresh();
  }
  return true;
}

/**
 * Run a command with a macOS sleep assertion owned by this process. With `hold`, the command is
 * stopped once `hold.holdS` seconds pass (see `holdLimit`) and the result is 124, and the
 * descriptors in `hold.fds` are handed to the command too. `foreground` says whether this process
 * is in its terminal's foreground group.
 */
export async function runAwake(
  command,
  args,
  platform = process.platform,
  hold = null,
  foreground = inTerminalForeground,
) {
  const shell = command === "--shell" && platform !== "win32";
  if (command === "--shell") {
    command = shell ? "/bin/sh" : process.env.ComSpec || "cmd.exe";
    args = shell
      ? ["-c", `trap 'exit 130' INT\ntrap 'exit 143' TERM\ntrap 'exit 129' HUP\n${args[0]}`]
      : ["/d", "/s", "/c", args[0]];
  }
  let assertion;
  if (platform === "darwin") {
    assertion = spawn("/usr/bin/caffeinate", ["-is", "-w", String(process.pid)], {
      stdio: "ignore",
      detached: true,
    });
    try {
      await once(assertion, "spawn");
    } catch (error) {
      console.error(`bkit-test-awake: caffeinate could not run: ${error.message}`);
      return 127;
    }
  }

  // cross-spawn handles Windows command shims and argument escaping; elsewhere it is spawn.
  const spawnCommand = platform === "win32" ? (await import("cross-spawn")).default : spawn;
  // Descriptors above 2 reach the command only when listed in `hold.fds`, each at its own number.
  const fds = hold?.fds ?? [];
  const extra = Array.from({ length: Math.max(2, ...fds) - 2 }, (_, i) =>
    fds.includes(i + 3) ? i + 3 : "ignore",
  );
  let handlers = [];
  try {
    let child;
    const state = { stopping: false };
    let cleanup;
    let recorded;
    const forward = (signal) => {
      if (!child?.pid || state.stopping) return;
      // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
      // chain is still waited for, and `cancelShell` picks which of its processes get a signal.
      const atTerminal = signal === "SIGINT" && platform !== "win32" && foreground();
      if (shell) {
        cleanup ??= cancelShell(child, signal, recorded, atTerminal);
        return;
      }
      if (atTerminal) return;
      try {
        child.kill(signal);
      } catch (error) {
        if (error.code !== "ESRCH") throw error;
      }
    };
    // The handlers go in before the command starts: a signal without one ends this process and
    // leaves the command running. A handler runs only once the command has started.
    handlers = ["SIGINT", "SIGTERM", "SIGHUP"].map((signal) => {
      const handler = () => forward(signal);
      process.on(signal, handler);
      return [signal, handler];
    });
    child = spawnCommand(command, args, {
      stdio: ["inherit", "inherit", "inherit", ...extra],
    });
    if (shell && child.pid) recorded = recordTree(child);
    const held =
      hold && child.pid
        ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
        : Promise.resolve(false);
    const [code, signal] = await once(child, "close");
    await cleanup;
    if (await held) return 124;
    return code ?? 128 + (constants.signals[signal] ?? 1);
  } catch (error) {
    const reason = error.code === "ENOENT" ? "not found on PATH" : "could not run";
    console.error(`bkit-test-awake: ${command} ${reason}: ${error.message}`);
    return error.code === "EACCES" ? 126 : 127;
  } finally {
    for (const [signal, handler] of handlers) process.off(signal, handler);
    if (assertion && assertion.exitCode === null && assertion.signalCode === null) {
      const closed = once(assertion, "close");
      assertion.kill();
      await closed;
    }
  }
}

/**
 * `--hold-s N [--grace-s G] [--stopped-file P] [--pass-fds A,B] [--]` off the front of argv: the
 * limits, the file to create when the limit stops the command, the open descriptors above 2 to
 * hand the command, and the rest; null when a value is invalid.
 */
function holdOptions(argv) {
  const whole = (value, min) =>
    /^\d+$/.test(value ?? "") && Number(value) >= min ? Number(value) : null;
  const holdS = whole(argv[1], 1);
  let rest = argv.slice(2);
  let graceS = 10;
  if (rest[0] === "--grace-s") {
    graceS = whole(rest[1], 0);
    rest = rest.slice(2);
  }
  let stoppedFile = null;
  if (rest[0] === "--stopped-file") {
    stoppedFile = rest[1] || null;
    if (!stoppedFile) return null;
    rest = rest.slice(2);
  }
  let fds = [];
  if (rest[0] === "--pass-fds") {
    fds = (rest[1] ?? "")
      .split(",")
      .filter(Boolean)
      .map((fd) => whole(fd, 3));
    rest = rest.slice(2);
  }
  if (rest[0] === "--") rest = rest.slice(1);
  if (holdS === null || graceS === null) return null;
  if (fds.some((fd) => fd === null || !existsSync(`/dev/fd/${fd}`))) return null;
  return { hold: { holdS, graceS, stoppedFile, fds }, rest };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let argv = process.argv.slice(2);
  let hold = null;
  if (argv[0] === "--hold-s") {
    const options = holdOptions(argv);
    if (!options) {
      console.error(
        "bkit-test-awake: --hold-s needs a whole number of seconds of at least 1, --grace-s one of at least 0, --stopped-file a path, and --pass-fds open descriptor numbers of at least 3",
      );
      process.exit(2);
    }
    ({ hold, rest: argv } = options);
  }
  const [command, ...args] = argv;
  if (!command || (command === "--shell" && args.length !== 1)) {
    console.error("bkit-test-awake: name a command, or --shell followed by one command string");
    process.exitCode = 2;
  } else {
    process.exitCode = await runAwake(command, args, process.platform, hold);
  }
}
