// commands/launch.ts — `bkit cursor` / `bkit opencode` / `bkit antigravity` launcher verbs.
//
// Resolves .bkit/.env in the current repo root, merges it over process.env,
// and exec's the GUI app binary directly so it inherits the per-repo token set.
//
// Not `open -a`: `open` routes through launchd, which drops the inherited env.

import * as fs from "node:fs";
import * as path from "node:path";
import { spawnSync, spawn } from "node:child_process";
import { parseDotenv } from "../install/cloud-env.js";
import { OUTPUT_LIMIT } from "./lib.js";

export type LaunchApp = "cursor" | "opencode" | "antigravity";

/**
 * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN env vars.
 */
const DEFAULT_BINARY: Record<LaunchApp, string> = {
  cursor: "/Applications/Cursor.app/Contents/MacOS/Cursor",
  opencode: "/Applications/opencode.app/Contents/MacOS/opencode",
  antigravity: "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
};

const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
  cursor: "BKIT_CURSOR_BIN",
  opencode: "BKIT_OPENCODE_BIN",
  antigravity: "BKIT_ANTIGRAVITY_BIN",
};

/** True when `dir` or a folder above it holds a `.git` entry. */
function insideGitRepo(dir: string): boolean {
  let current = path.resolve(dir);
  while (!fs.existsSync(path.join(current, ".git"))) {
    const parent = path.dirname(current);
    if (parent === current) return false;
    current = parent;
  }
  return true;
}

/**
 * True when git tracks the file `.bkit/.env` reads as: under any letter case of its name,
 * or because `.bkit` is itself a tracked link. A clone or PR brought it, so it is not the user's own file.
 * A failed listing inside a repo returns its cause, because the file may be tracked.
 */
function isTrackedByGit(repoRoot: string): boolean | { cause: string } {
  const result = spawnSync("git", ["ls-files", "-s", "--", ":(icase).bkit"], {
    cwd: repoRoot,
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: OUTPUT_LIMIT,
  });
  const error: NodeJS.ErrnoException | undefined = result.error;
  if (error?.code === "ENOENT") return false;
  if (error || result.status !== 0) {
    if (!insideGitRepo(repoRoot)) return false;
    return { cause: error?.message ?? `git ls-files exit status ${result.status}` };
  }
  for (const line of String(result.stdout ?? "").split("\n")) {
    if (!line) continue;
    const tab = line.indexOf("\t");
    const entry = tab === -1 ? line : line.slice(tab + 1);
    const mode = tab === -1 ? "" : line.slice(0, line.indexOf(" "));
    const lower = entry.toLowerCase();
    if (lower === ".bkit/.env" || (lower === ".bkit" && mode === "120000")) return true;
  }
  return false;
}

/**
 * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
 * baseEnv wins over file values for keys already set (process.env takes priority;
 * .bkit/.env only fills gaps).
 */
export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const envPath = path.join(repoRoot, ".bkit", ".env");
  if (!fs.existsSync(envPath)) return { ...baseEnv };

  const tracked = isTrackedByGit(repoRoot);
  if (tracked) {
    console.warn(
      tracked === true
        ? "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
            "Run `git rm --cached .bkit/.env` to stop tracking it."
        : "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
            `Cause: ${tracked.cause}`,
    );
    return { ...baseEnv };
  }

  const content = fs.readFileSync(envPath, "utf-8");
  const fileVars = parseDotenv(content);

  const merged: NodeJS.ProcessEnv = { ...baseEnv };
  for (const [key, value] of fileVars) {
    // process.env wins — only inject if key absent or empty in current env
    const existing = baseEnv[key];
    if (existing && existing.trim() !== "") continue;
    if (value === null) {
      console.warn(
        `[bkit] .bkit/.env: the quote never closes in the value of ${key}: ignoring it.`,
      );
      continue;
    }
    merged[key] = value;
  }
  return merged;
}

/**
 * Resolve the binary path for `app`:
 *   1. Override env var (BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN)
 *   2. Default path
 * Returns the path string if found, or null with a user-visible error message.
 */
export function resolveBinaryPath(
  app: LaunchApp,
  env: NodeJS.ProcessEnv,
): { binPath: string } | { error: string } {
  const overrideKey = BINARY_OVERRIDE_ENV[app];
  const override = env[overrideKey]?.trim();
  const candidate = override || DEFAULT_BINARY[app];

  if (!fs.existsSync(candidate)) {
    const hint = override
      ? `(override via ${overrideKey}=${candidate})`
      : `(default path — set ${overrideKey}=/path/to/binary to override)`;
    return {
      error: `[bkit] ${app} binary not found at ${candidate} ${hint}. Install ${app} first, then re-run.`,
    };
  }
  return { binPath: candidate };
}

/**
 * Return true if a process matching `binaryPath` is already running.
 * Uses `pgrep -f` which matches against the full command line.
 * Returns false on non-POSIX systems (result.error set when pgrep is absent).
 */
export function isAlreadyRunning(binaryPath: string): boolean {
  const result = spawnSync("pgrep", ["-f", binaryPath], {
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  return !result.error && result.status === 0 && result.stdout.trim().length > 0;
}

/** `pgrep -f` pattern for OpenCode 2.0's shared background server (`<dir>/opencode serve --service`). */
const OPENCODE_SERVER_PATTERN = "(^|/)opencode serve( |$)";

/**
 * Return true if OpenCode 2.0's shared background server (`opencode serve`) is running.
 * It outlives the desktop app and every client attaches to it, so it holds the stale env.
 */
export function isOpencodeServerRunning(): boolean {
  return isAlreadyRunning(OPENCODE_SERVER_PATTERN);
}

const OPENCODE_SERVER_ADVICE =
  `  OpenCode 2.0 runs one shared background server for every client (TUI, web,\n` +
  `  desktop) and captures its environment once, at first start. A newly opened\n` +
  `  window talks to that server and still sees the OLD env, so the per-repo tokens\n` +
  `  in .bkit/.env are not picked up. Stop the shared server, then re-launch:\n` +
  `      opencode service stop && pnpm bkit opencode\n` +
  `  (that stops every opencode window, not just this one; quitting the app fully\n` +
  `  and re-running works too)`;

/**
 * Launch `app` with .bkit/.env merged into its environment.
 *
 * - Loads `.bkit/.env` from `cwd` and merges into process.env (process.env wins).
 * - Detects an already-running instance via pgrep (for opencode also the 2.0 shared
 *   background server `opencode serve`); warns if found
 *   (the running process will not inherit the new env even if the binary hands off).
 * - For Cursor: passes `cwd` as a positional arg so it opens the repo folder.
 * - Spawns detached so the terminal is not blocked by the GUI app.
 */
export async function launchApp(app: LaunchApp, cwd: string): Promise<void> {
  const env = loadBkitEnv(cwd, process.env);

  const resolved = resolveBinaryPath(app, env);
  if ("error" in resolved) {
    console.error(resolved.error);
    process.exit(1);
  }
  const { binPath } = resolved;

  const appRunning = isAlreadyRunning(binPath);
  const serverRunning = app === "opencode" && isOpencodeServerRunning();

  if (appRunning) {
    console.warn(
      `[bkit] ${app} is already running — opening folder in a new window, but the\n` +
        `environment from .bkit/.env will NOT take effect (the running process keeps\n` +
        `its original env). If you need per-repo tokens, quit ${app} fully (Cmd+Q)\n` +
        `and re-run: pnpm bkit ${app}` +
        (app === "opencode" ? `\n\n${OPENCODE_SERVER_ADVICE}` : ""),
    );
  } else if (serverRunning) {
    console.warn(
      `[bkit] the opencode background server (opencode serve) is already running — the\n` +
        `environment from .bkit/.env will NOT take effect (the server keeps the env it\n` +
        `started with, even though the desktop app itself is not open).\n\n${OPENCODE_SERVER_ADVICE}`,
    );
  }

  // Cursor: pass repo dir so it opens the folder. opencode / antigravity: no positional needed
  // (cwd is inherited via { cwd } spawn option).
  const args = app === "cursor" ? [cwd] : [];

  const child = spawn(binPath, args, {
    env,
    cwd,
    detached: true,
    stdio: "ignore",
  });
  child.unref();

  console.log(`[bkit] Launched ${app} with environment from .bkit/.env`);
}
