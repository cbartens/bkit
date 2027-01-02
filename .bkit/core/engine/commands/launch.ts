// commands/launch.ts — `bkit cursor` / `bkit opencode` / `bkit antigravity` launcher verbs.
//
// Resolves .bkit/.env in the current repo root, merges it over process.env,
// and exec's the GUI app binary directly so it inherits the per-repo token set.
//
// Not `open -a`: `open` routes through launchd, which drops the inherited env.

import { createHash } from "node:crypto";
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

/** The nearest folder, from `dir` upwards, that holds a `.git` entry; undefined when none does. */
function gitRoot(dir: string): string | undefined {
  let current = path.resolve(dir);
  while (!fs.existsSync(path.join(current, ".git"))) {
    const parent = path.dirname(current);
    if (parent === current) return undefined;
    current = parent;
  }
  return current;
}

/** Device and inode of the entry at `file` (of a link itself), or undefined when nothing is there. */
function diskIdentity(file: string): string | undefined {
  // `lstatSync` throws ENOTDIR for a path under a file, so test existence first.
  if (!fs.existsSync(file)) return undefined;
  const stat = fs.lstatSync(file, { bigint: true });
  return `${stat.dev}:${stat.ino}`;
}

function spawnGit(cwd: string, args: string[], input = "", env = process.env) {
  return spawnSync("git", args, {
    cwd,
    env,
    input,
    encoding: "utf-8",
    stdio: ["pipe", "pipe", "ignore"],
    maxBuffer: OUTPUT_LIMIT,
  });
}

/** Runs `git` in the repo root `cwd`, whatever the shell exports, with `input` on its stdin. */
function runGit(cwd: string, args: string[], input = "") {
  // The shell's `GIT_*` variables can point git at another repo or change how it reads patterns.
  const env = Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_"));
  // `safe.bareRepository=explicit`: with a broken `.git`, git would else answer for files beside it
  // that look like a bare repo.
  const git = (gitArgs: string[]) =>
    spawnGit(cwd, ["-c", "safe.bareRepository=explicit", ...gitArgs], input, {
      ...Object.fromEntries(env),
      // The ceiling stops git's search at `cwd`, unless a folder name above it holds `:`.
      GIT_CEILING_DIRECTORIES: path.dirname(cwd),
      // A partial clone would else fetch an object that it is asked about and does not hold.
      GIT_NO_LAZY_FETCH: "1",
    });
  const result = git(args);
  if (result.error || result.status !== 0) return result;
  // The answer counts only when it comes from the repo's own Git folder and is for `cwd`:
  // `--git-dir` prints `.` when git reads `cwd` itself as the Git folder, and `--show-prefix` ends
  // in `/` below another root.
  const at = git(["rev-parse", "--git-dir", "--show-prefix"]);
  if (at.status === 0 && at.stdout !== ".\n\n" && !at.stdout.endsWith("/\n")) return result;
  return { ...result, error: new Error("git did not answer for the repo root it was asked about") };
}

type Tracked = { root: string; path: string; isLink: boolean };
type Unlisted = { root: string; cause: string };
const NO_INDEX = "git has no index, so it cannot tell which files are tracked";

/**
 * The first of `files` (paths below `root`) that git tracks in `root`: a file, link or submodule
 * under any spelling the disk treats as the same name. A clone or PR brought it, so it is not the
 * user's own file. Returns its path as git lists it, and whether it is a link. A failed listing
 * inside a repo returns its cause, because the file may be tracked. With `forShell`, git answers as
 * the shell has it set up, `GIT_DIR` included, and a failed listing counts only where a `.git` lies
 * on disk.
 */
function findTracked(root: string, files: string[], forShell = false): false | Tracked | Unlisted {
  // One pattern per depth: git lists every entry as deep as each file, and the disk compares them.
  const globs = files.map((file) => `:(glob)${file.split(path.sep).fill("*").join("/")}`);
  const result = forShell
    ? spawnGit(root, ["-c", "core.fsmonitor=false", "ls-files", "-z", "--", ":(icase).bkit"], "", {
        ...process.env,
        GIT_NO_LAZY_FETCH: "1",
      })
    : runGit(root, ["ls-files", "-z", "--", ...globs]);
  const error: NodeJS.ErrnoException | undefined = result.error;
  if (error?.code === "ENOENT") return false;
  // `-z` ends each path with NUL. The unit tests' stand-in for git ends its one path with a newline,
  // which `trimEnd` drops.
  const listed = String(result.stdout ?? "")
    .trimEnd()
    .split("\0")
    .filter(Boolean)
    .map((entry) => ({ path: entry, identity: diskIdentity(path.join(root, entry)) }));
  for (const name of files) {
    const file = path.join(root, name);
    const own = diskIdentity(file);
    const match = own && listed.find((entry) => entry.identity === own);
    if (match) return { root, path: match.path, isLink: fs.lstatSync(file).isSymbolicLink() };
  }
  // A failed listing can still name the file, so what it lists is compared first.
  if (error || result.status !== 0) {
    if (!gitRoot(root)) return false;
    return { root, cause: error?.message ?? `git ls-files exit status ${result.status}` };
  }
  // Without an index git lists nothing with exit 0, as after a clone whose checkout failed. A bare
  // repo never has one.
  if (forShell || listed.length) return false;
  const asked = runGit(root, ["rev-parse", "--is-bare-repository", "--git-path", "index"]);
  const [bare, index = ""] = String(asked.stdout).split("\n");
  if (bare === "true" || fs.existsSync(path.resolve(root, index))) return false;
  return runGit(root, ["ls-tree", "HEAD"]).stdout ? { root, cause: NO_INDEX } : false;
}

/**
 * Whether `root` stores the content of `file`, as it is or as it was before a checkout changed line
 * ends or `$Id$`: then it may have come with a branch. The ids are made here, because git can run
 * the repo's filters. For a repo that the shell's `GIT_DIR` names, the printed `git rm --cached` is
 * enough, so only the repos on disk are asked.
 */
function findStored(root: string, file: string): boolean | Unlisted {
  const bytes = fs.readFileSync(file);
  // A file without a value has nothing to load.
  if (!parseDotenv(bytes.toString("utf-8")).some(([, value]) => value)) return false;
  const text = bytes.toString("latin1");
  const contents = [text, text.replaceAll("\r\n", "\n")].map((c) => `blob ${c.length}\0${c}`);
  // A repo uses one of the two formats, and reports an id of the other one as missing.
  const ids = ["sha1", "sha256"].flatMap((format) =>
    contents.map((content) => createHash(format).update(content, "latin1").digest("hex")),
  );
  // A checkout writes the id of the stored content into `$Id$`.
  for (const [, id] of text.matchAll(/\$Id: ([\da-f]{40}|[\da-f]{64}) \$/g)) ids.push(id!);
  const result = runGit(root, ["cat-file", "--batch-check"], `${ids.join("\n")}\n`);
  const error: NodeJS.ErrnoException | undefined = result.error;
  if (error?.code === "ENOENT") return false;
  if (error || result.status !== 0) {
    return { root, cause: error?.message ?? `git cat-file exit status ${result.status}` };
  }
  return / blob \d+$/m.test(result.stdout);
}

/** The nearest repo above the folder `root`; undefined when none holds it. */
function repoAbove(root: string): string | undefined {
  const parent = path.dirname(root);
  return parent === root ? undefined : gitRoot(parent);
}

/** The repo that holds the folder `folder`, or the folder itself when none does. */
function startRoot(folder: string): string {
  return gitRoot(folder) ?? folder;
}

/**
 * The other checkout that the link `.bkit/.env` in `folder` leads to, when the link ends in the
 * `.bkit/.env` at the root of a checkout of the same repo; undefined for any other link. When git
 * cannot say which repo a checkout belongs to, returns the cause.
 */
function linkedCheckout(folder: string): string | Unlisted | undefined {
  const start = gitRoot(folder);
  const to = fs.readlinkSync(path.join(folder, ".bkit", ".env"));
  // Joined as text, because the disk follows a link before it applies a `..` after it.
  const target = path.isAbsolute(to) ? to : `${folder}/.bkit/${to}`;
  if (!start || !target.endsWith("/.bkit/.env")) return undefined;
  const linked = fs.realpathSync.native(target.slice(0, -".bkit/.env".length));
  if (gitRoot(linked) !== linked) return undefined;
  const gitDirs = new Set<string>();
  for (const root of [start, linked]) {
    const result = runGit(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    if (result.error || result.status !== 0) {
      return { root, cause: result.error?.message ?? `git rev-parse exit status ${result.status}` };
    }
    gitDirs.add(fs.realpathSync.native(result.stdout.replace(/\n$/, "")));
  }
  return gitDirs.size === 1 ? linked : undefined;
}

/**
 * The `.bkit/.env` of `folder` when it is the user's own file, else the warning that says why not.
 * A link to another checkout is judged there, with the same rule and no second link. `start` is the
 * folder that the launcher started in.
 */
function ownEnvFile(folder: string, start = folder): { file: string } | { warning: string } {
  const root = startRoot(folder);
  const dir = path.join(folder, ".bkit");
  const file = path.join(dir, ".env");
  const isLink = (entry: string) => fs.lstatSync(entry).isSymbolicLink();
  const forShell = findTracked(folder, [".bkit", ".bkit/.env"], true);
  if (forShell && "path" in forShell) return { warning: trackedWarning(start, forShell) };
  if (forShell && folder === start) return { warning: unlistedWarning(start, forShell) };
  let storedWarning = "";
  for (let repo = gitRoot(folder); repo; repo = repoAbove(repo)) {
    const tracked = findTracked(repo, [path.relative(repo, dir), path.relative(repo, file)]);
    if (tracked && "path" in tracked) return { warning: trackedWarning(start, tracked) };
    // A repo above counts only at the output limit, which its content alone can reach.
    if (tracked && (repo === root || tracked.cause.includes("ENOBUFS")))
      return { warning: unlistedWarning(start, tracked, repo !== root) };
    const stored = !storedWarning && !isLink(dir) && !isLink(file) && findStored(repo, file);
    if (stored === true) storedWarning = STORED_WARNING;
    else if (stored && repo === root) storedWarning = unlistedWarning(start, stored);
  }
  // A tracked file in any of the repos comes first, because its warning is the more exact one.
  if (storedWarning) return { warning: storedWarning };
  if (!isLink(dir)) {
    if (fs.existsSync(path.join(dir, ".git"))) return { warning: ownGitWarning(folder === start) };
    // Git refuses with 128 a path below a submodule entry: the repo lists the folder, not its files.
    const below = `./${path.relative(root, file)}`;
    const inRepo = folder === root || runGit(root, ["check-ignore", "-q", below]).status !== 128;
    // It refuses every path with 128 in a bare repo, which has no submodule folders.
    const isBare = () => runGit(root, ["rev-parse", "--is-bare-repository"]).stdout === "true\n";
    if (!inRepo && !isBare()) return { warning: SUBMODULE_WARNING };
    if (!isLink(file)) return { file };
    const linked = folder === start ? linkedCheckout(folder) : undefined;
    if (typeof linked === "string") return ownEnvFile(linked, start);
    if (linked) return { warning: unlistedWarning(start, linked) };
  }
  return { warning: LINK_WARNING };
}

const LINK_WARNING =
  "[bkit] .bkit/.env leads through a link that bkit does not follow: ignoring it. Only a link " +
  "straight to a real .bkit/.env in another checkout of this repo loads. Put your own file in " +
  "place of the link.";

const STORED_WARNING =
  "[bkit] .bkit/.env may have come with a branch, because the Git repo around it stores the same " +
  "content: ignoring it. Look at what it holds. If you did not write it, delete it or write your " +
  "own. If it is your own and you committed it, its tokens are in the Git history: replace them. " +
  "If you only stashed or staged it, change the file, for example add a comment line: new content " +
  "loads. If it is an unchanged copy of an example file, fill in your values.";

const SUBMODULE_WARNING =
  "[bkit] .bkit/.env is in a submodule without a .git, so it may not be your own: ignoring it. " +
  "Run `git submodule update --init` in the repo that holds the submodule. If Git refuses because " +
  "the folder is not empty, move the files out first and put your own .bkit/.env back afterwards.";

function ownGitWarning(isStart: boolean): string {
  const dir = isStart ? ".bkit" : "the .bkit folder that the link leads to";
  return (
    `[bkit] .bkit/.env: ignoring it, because ${dir} holds its own .git, so it may be a ` +
    `submodule that came with a repo. Look at what ${dir} holds, and delete the folder if you ` +
    "did not make it."
  );
}

function trackedWarning(start: string, tracked: Tracked): string {
  return (
    "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. " +
    (tracked.isLink
      ? "It is reached through a link. Remove the link, then create your own .bkit/.env: "
      : "Check what the file holds, or delete it if you did not write it. Then stop tracking " +
        "it: ") +
    untrackStep(start, tracked)
  );
}

function unlistedWarning(start: string, unlisted: Unlisted, above = false): string {
  const behind = above ? unlisted.root : "the folder of the file behind .bkit/.env";
  const where = [start, startRoot(start)].includes(unlisted.root) ? "this folder" : behind;
  const step =
    unlisted.cause === NO_INDEX
      ? `\`git reset\` in ${where} to rebuild the index, then launch again.`
      : `\`git status\` in ${where} to see why git fails, fix it and launch again.`;
  return (
    "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. " +
    `Cause: ${unlisted.cause}. Run ${step}`
  );
}

/** The end of the warning: the command that untracks the file, run from `folder`. */
function untrackStep(folder: string, tracked: Tracked): string {
  const here = [folder, startRoot(folder)].includes(tracked.root);
  // `git rm` reads a path from the folder that it runs in.
  const below = here ? path.relative(tracked.root, folder).split(path.sep).join("/") : "";
  const listed = below ? path.posix.relative(below, tracked.path) : tracked.path;
  const words = here ? [listed] : [tracked.root, listed];
  // Git reads these as a pattern, or the terminal hides or acts on them.
  if (
    words.some((word) => /^:|[*?[\\\p{C}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}]/u.test(word))
  ) {
    return "its path holds special characters, so find it with `git ls-files`";
  }
  const [file, root] = words.map((word) => `'${word.replaceAll("'", "'\\''")}'`).reverse();
  return `git ${root ? `-C ${root} ` : ""}rm ${tracked.isLink ? "" : "--cached "}-- ${file}`;
}

/**
 * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
 * baseEnv wins over file values for keys already set (process.env takes priority;
 * .bkit/.env only fills gaps).
 */
export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const envPath = path.join(repoRoot, ".bkit", ".env");
  if (!fs.existsSync(envPath)) return { ...baseEnv };

  const own = ownEnvFile(fs.realpathSync.native(repoRoot));
  if ("warning" in own) {
    console.warn(own.warning);
    return { ...baseEnv };
  }

  const content = fs.readFileSync(own.file, "utf-8");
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
