// audits/repo/no-node-modules-symlink.test.ts — tests and scripts must not symlink a whole
// `node_modules` directory into a scratch folder, because a package manager running inside that
// scratch folder would prune or mutate the repo's real `node_modules`.
//
// The 4 existing read-only sites are allowlisted explicitly and guarded against invoking any
// package manager (`pnpm`, `npm`, `yarn`, `bun`).

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SELF = ".bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts";

const ALLOWLIST = [
  ".bkit/core/engine/audits/repo/check-dist.integration.test.ts",
  ".bkit/templates/scripts/graphify/bkit-graphify.sh",
  "scripts/gate/bkit-check-dist.mjs",
  "scripts/graphify/bkit-graphify.sh",
].sort();

const PACKAGE_MANAGERS = new Set(["pnpm", "npm", "yarn", "bun"]);
const SHELL_RUNNERS = new Set(["sh", "bash", "zsh", "cmd", "corepack"]);
const PM_WORD_RE = /\b(?:pnpm|npm|yarn|bun)\b/;
const SHELL_CONTROL_WORDS = new Set([
  "if",
  "then",
  "else",
  "elif",
  "do",
  "while",
  "until",
  "!",
  "exec",
  "nohup",
  "time",
  "sudo",
]);

function isExcludedPath(rel: string): boolean {
  return (
    rel === SELF ||
    rel.startsWith("node_modules/") ||
    rel.includes("/node_modules/") ||
    rel.startsWith("dist/") ||
    rel.startsWith("tmp/") ||
    rel.startsWith("docs/")
  );
}

function isTargetPath(rel: string): boolean {
  return (
    /\.test\.[^/]+$/.test(rel) ||
    /\.spec\.[^/]+$/.test(rel) ||
    rel.startsWith("tests/") ||
    rel.startsWith("scripts/") ||
    rel.startsWith(".bkit/templates/scripts/")
  );
}

function trackedTargetFiles(): string[] {
  // The file list is larger than Node's default 1 MiB output limit. Past the limit Node sets
  // `error` and may cut the list, even when git itself exits 0.
  const res = spawnSync("git", ["ls-files", "-z"], {
    cwd: ROOT,
    encoding: "utf-8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (res.error || res.status !== 0) {
    throw new Error(`git ls-files failed: ${res.error?.message ?? res.stderr}`);
  }
  return res.stdout
    .split("\0")
    .filter((rel) => {
      if (!rel || isExcludedPath(rel) || !isTargetPath(rel)) return false;
      const abs = path.join(ROOT, rel);
      return fs.existsSync(abs) && fs.lstatSync(abs).isFile();
    })
    .sort();
}

function stripJsComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
}

function stripShellHeredocs(source: string): string {
  const lines = source.split("\n");
  const out: string[] = [];
  let terminator: string | null = null;
  for (const line of lines) {
    if (terminator !== null) {
      if (line.trim() === terminator) terminator = null;
      continue;
    }
    const trimmed = line.trimStart();
    if (trimmed.startsWith("#")) continue;
    const heredoc = /<<-?\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\1/.exec(line);
    if (heredoc) {
      terminator = heredoc[2] ?? null;
      out.push(line.slice(0, heredoc.index));
      continue;
    }
    out.push(line);
  }
  return out.join("\n");
}

interface ExtractedCall {
  name: string;
  argsText: string;
}

/** Extracts balanced argument lists for every call matching `callPattern` (ending at `(`). */
function extractCalls(source: string, callPattern: RegExp): ExtractedCall[] {
  const results: ExtractedCall[] = [];
  const re = new RegExp(callPattern.source, callPattern.flags);
  let match: RegExpExecArray | null;
  while ((match = re.exec(source)) !== null) {
    const openIdx = match.index + match[0].length - 1;
    let depth = 1;
    let quote: string | null = null;
    let i = openIdx + 1;
    while (i < source.length && depth > 0) {
      const ch = source[i];
      if (quote) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === "'" || ch === '"' || ch === "`") {
        quote = ch;
      } else if (ch === "(") {
        depth += 1;
      } else if (ch === ")") {
        depth -= 1;
      }
      i += 1;
    }
    if (depth === 0) {
      results.push({
        name: match[1] ?? "",
        argsText: source.slice(openIdx + 1, i - 1),
      });
    }
  }
  return results;
}

function splitTopLevelArgs(argsText: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  for (let i = 0; i < argsText.length; i += 1) {
    const ch = argsText[i];
    if (quote) {
      if (ch === "\\") {
        i += 1;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      quote = ch;
    } else if (ch === "(" || ch === "[" || ch === "{") {
      depth += 1;
    } else if (ch === ")" || ch === "]" || ch === "}") {
      depth -= 1;
    } else if (ch === "," && depth === 0) {
      args.push(argsText.slice(start, i).trim());
      start = i + 1;
    }
  }
  const tail = argsText.slice(start).trim();
  if (tail) args.push(tail);
  return args;
}

/** A quoted string that is, or ends in, the whole `node_modules` folder. */
const WHOLE_NODE_MODULES_LITERAL = /^(["'`])(?:[^"'`]*\/)?node_modules\/?\1$/;

function isWholeNodeModulesJsExpr(rawExpr: string): boolean {
  const expr = rawExpr.trim();
  if (!expr) return false;
  if (WHOLE_NODE_MODULES_LITERAL.test(expr)) return true;
  if (/\+\s*(["'`])(?:[^"'`]*\/)?node_modules\/?\1$/.test(expr)) return true;

  const unwrapMatch = /^(?:(?:fs\.)?realpathSync|fileURLToPath)\s*\(([\s\S]*)\)$/.exec(expr);
  if (unwrapMatch?.[1]) {
    return isWholeNodeModulesJsExpr(unwrapMatch[1]);
  }

  const joinMatch = /^(?:path(?:\.(?:posix|win32))?\.)?(?:join|resolve)\s*\(([\s\S]*)\)$/.exec(
    expr,
  );
  if (joinMatch?.[1]) {
    const parts = splitTopLevelArgs(joinMatch[1]);
    const last = parts.at(-1);
    return last !== undefined && WHOLE_NODE_MODULES_LITERAL.test(last);
  }
  return false;
}

function hasJsNodeModulesSymlink(source: string): boolean {
  const cleaned = stripJsComments(source);
  const calls = extractCalls(cleaned, /\b(symlink(?:Sync)?)\s*\(/g);
  for (const call of calls) {
    const [target, linkPath] = splitTopLevelArgs(call.argsText);
    if (
      (target !== undefined && isWholeNodeModulesJsExpr(target)) ||
      (linkPath !== undefined && isWholeNodeModulesJsExpr(linkPath))
    ) {
      return true;
    }
  }
  return false;
}

function stripOuterQuotes(token: string): string {
  if (
    (token.startsWith('"') && token.endsWith('"')) ||
    (token.startsWith("'") && token.endsWith("'"))
  ) {
    return token.slice(1, -1);
  }
  return token;
}

/**
 * Splits shell code into simple-command token arrays and recursively collects commands inside
 * `$(...)` and backtick command substitutions.
 */
function parseShellCommands(source: string): string[][] {
  const commands: string[][] = [];
  const embedded: string[] = [];
  let current: string[] = [];
  let token = "";
  let inSingle = false;
  let inDouble = false;

  const flushToken = () => {
    if (token.length > 0) {
      current.push(token);
      token = "";
    }
  };
  const flushCommand = () => {
    flushToken();
    if (current.length > 0) {
      commands.push(current);
      current = [];
    }
  };

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i]!;
    const next = source[i + 1];

    if (inSingle) {
      token += ch;
      if (ch === "'") inSingle = false;
      continue;
    }

    if (ch === "\\" && next !== undefined) {
      if (next === "\n") {
        i += 1;
        continue;
      }
      token += ch + next;
      i += 1;
      continue;
    }

    if (ch === "$" && next === "(") {
      let depth = 1;
      let j = i + 2;
      let subSingle = false;
      let subDouble = false;
      while (j < source.length && depth > 0) {
        const sc = source[j]!;
        if (sc === "\\" && !subSingle && j + 1 < source.length) {
          j += 2;
          continue;
        }
        if (subSingle) {
          if (sc === "'") subSingle = false;
        } else if (subDouble) {
          if (sc === '"') subDouble = false;
        } else if (sc === "'") {
          subSingle = true;
        } else if (sc === '"') {
          subDouble = true;
        } else if (sc === "(") {
          depth += 1;
        } else if (sc === ")") {
          depth -= 1;
        }
        j += 1;
      }
      const subText = source.slice(i + 2, depth === 0 ? j - 1 : j);
      embedded.push(subText);
      token += source.slice(i, j);
      i = j - 1;
      continue;
    }

    if (ch === "`") {
      let j = i + 1;
      while (j < source.length && source[j] !== "`") {
        if (source[j] === "\\" && j + 1 < source.length) j += 2;
        else j += 1;
      }
      embedded.push(source.slice(i + 1, j));
      token += source.slice(i, j + 1);
      i = j;
      continue;
    }

    if (inDouble) {
      token += ch;
      if (ch === '"') inDouble = false;
      continue;
    }

    if (ch === "'") {
      inSingle = true;
      token += ch;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      token += ch;
      continue;
    }
    if (ch === "#" && token.length === 0) {
      while (i < source.length && source[i] !== "\n") i += 1;
      flushCommand();
      continue;
    }
    if (ch === "\n" || ch === ";" || ch === "(" || ch === ")" || ch === "{" || ch === "}") {
      flushCommand();
      continue;
    }
    if ((ch === "&" && next === "&") || (ch === "|" && next === "|")) {
      flushCommand();
      i += 1;
      continue;
    }
    if (ch === "|") {
      flushCommand();
      continue;
    }
    if (/\s/.test(ch)) {
      flushToken();
      continue;
    }
    token += ch;
  }
  flushCommand();

  for (const sub of embedded) {
    commands.push(...parseShellCommands(sub));
  }
  return commands;
}

/** Strips leading env assignments and wrapper commands (`env`, `command`, `exec`, keywords). */
function unwrapShellCommand(tokens: string[]): string[] {
  let idx = 0;
  while (idx < tokens.length) {
    const raw = stripOuterQuotes(tokens[idx]!);
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(raw)) {
      idx += 1;
      continue;
    }
    if (SHELL_CONTROL_WORDS.has(raw)) {
      idx += 1;
      continue;
    }
    if (raw === "env") {
      idx += 1;
      while (idx < tokens.length) {
        const arg = stripOuterQuotes(tokens[idx]!);
        if (arg === "-u" || arg === "--unset" || arg === "-C") {
          idx += 2;
        } else if (arg.startsWith("-") || /^[A-Za-z_][A-Za-z0-9_]*=/.test(arg)) {
          idx += 1;
        } else {
          break;
        }
      }
      continue;
    }
    if (raw === "command") {
      const nextArg = tokens[idx + 1] ? stripOuterQuotes(tokens[idx + 1]!) : "";
      if (nextArg === "-v" || nextArg === "-V") return tokens.slice(idx);
      idx += 1;
      while (idx < tokens.length && stripOuterQuotes(tokens[idx]!).startsWith("-")) {
        idx += 1;
      }
      continue;
    }
    break;
  }
  return tokens.slice(idx);
}

function hasShellNodeModulesSymlink(source: string): boolean {
  const cleaned = stripShellHeredocs(source);
  for (const rawTokens of parseShellCommands(cleaned)) {
    const tokens = unwrapShellCommand(rawTokens);
    const cmd = tokens[0] ? path.posix.basename(stripOuterQuotes(tokens[0])) : "";
    if (cmd !== "ln") continue;
    let symbolic = false;
    let parsingFlags = true;
    const operands: string[] = [];
    for (const rawArg of tokens.slice(1)) {
      const arg = stripOuterQuotes(rawArg);
      if (parsingFlags && arg === "--") {
        parsingFlags = false;
        continue;
      }
      if (parsingFlags && arg.startsWith("-") && arg.length > 1) {
        if (arg === "--symbolic" || /^-[a-zA-Z]*s[a-zA-Z]*$/.test(arg)) {
          symbolic = true;
        }
        continue;
      }
      operands.push(arg);
    }
    if (!symbolic) continue;
    if (operands.some((operand) => /(?:^|\/)node_modules\/?$/.test(operand))) {
      return true;
    }
  }
  return false;
}

/** Detects whole `node_modules` symlinks in JS/TS (`symlink`/`symlinkSync`) or shell (`ln -s`). */
function linksWholeNodeModules(source: string): boolean {
  if (!source.includes("node_modules")) return false;
  return (
    (source.includes("symlink") && hasJsNodeModulesSymlink(source)) ||
    (/\bln\b/.test(source) && hasShellNodeModulesSymlink(source))
  );
}

function isJsCommandName(expr: string, names: Set<string>, source: string): boolean {
  const trimmed = expr.trim();
  const literalMatch = /^(["'`])(?:[^"'`]*\/)?([^/"'`]+)\1$/.exec(trimmed);
  if (literalMatch?.[2] && names.has(literalMatch[2])) {
    return true;
  }
  const joinMatch = /^(?:path(?:\.(?:posix|win32))?\.)?(?:join|resolve)\s*\(([\s\S]*)\)$/.exec(
    trimmed,
  );
  if (joinMatch?.[1]) {
    const last = splitTopLevelArgs(joinMatch[1]).at(-1);
    if (last) return isJsCommandName(last, names, source);
  }
  if (/^[A-Za-z_$][\w$]*$/.test(trimmed)) {
    const binding = new RegExp(
      String.raw`\b(?:const|let|var)\s+${trimmed}\s*=\s*(["'\x60])(?:[^"'\x60]*\/)?([^/"'\x60]+)\1`,
    ).exec(source);
    if (binding?.[2] && names.has(binding[2])) {
      return true;
    }
  }
  return false;
}

function invokesPackageManagerJs(source: string): boolean {
  const cleaned = stripJsComments(source);
  const calls = extractCalls(
    cleaned,
    /\b(spawn|spawnSync|exec|execSync|execFile|execFileSync|execa|execaSync)\s*\(/g,
  );
  for (const call of calls) {
    const args = splitTopLevelArgs(call.argsText);
    const cmdArg = args[0] ?? "";
    if (call.name === "exec" || call.name === "execSync") {
      if (PM_WORD_RE.test(cmdArg)) return true;
      continue;
    }
    if (isJsCommandName(cmdArg, PACKAGE_MANAGERS, cleaned)) {
      return true;
    }
    if (isJsCommandName(cmdArg, SHELL_RUNNERS, cleaned)) {
      const rest = args.slice(1).join(",");
      if (PM_WORD_RE.test(rest)) return true;
    }
  }
  return false;
}

function invokesPackageManagerShell(source: string): boolean {
  const cleaned = stripShellHeredocs(source);
  for (const rawTokens of parseShellCommands(cleaned)) {
    const tokens = unwrapShellCommand(rawTokens);
    const cmd = tokens[0] ? path.posix.basename(stripOuterQuotes(tokens[0])) : "";
    if (PACKAGE_MANAGERS.has(cmd)) return true;
    if (cmd === "corepack") {
      if (tokens.slice(1).some((arg) => PACKAGE_MANAGERS.has(stripOuterQuotes(arg)))) {
        return true;
      }
    }
    if (cmd === "sh" || cmd === "bash" || cmd === "zsh") {
      const cIdx = tokens.findIndex((t, i) => i > 0 && stripOuterQuotes(t) === "-c");
      const script = cIdx >= 0 ? tokens[cIdx + 1] : undefined;
      if (script && invokesPackageManagerShell(stripOuterQuotes(script))) {
        return true;
      }
    }
  }
  return false;
}

function invokesPackageManager(source: string, filePath: string): boolean {
  return /\.(?:sh|bash|bats)$/.test(filePath)
    ? invokesPackageManagerShell(source)
    : invokesPackageManagerJs(source);
}

describe("whole node_modules symlinks are confined to the read-only allowlist", () => {
  it("tracked test files and scripts linking a whole node_modules folder equal the exact allowlist", () => {
    const files = trackedTargetFiles();
    expect(files.length).toBeGreaterThan(50);

    const found = files.filter((rel) =>
      linksWholeNodeModules(fs.readFileSync(path.join(ROOT, rel), "utf-8")),
    );
    expect(found).toEqual(ALLOWLIST);
  });

  it("no allowlisted file invokes a package manager (pnpm, npm, yarn, bun)", () => {
    const offenders = ALLOWLIST.filter((rel) => {
      const abs = path.join(ROOT, rel);
      expect(fs.existsSync(abs), `missing allowlisted file: ${rel}`).toBe(true);
      return invokesPackageManager(fs.readFileSync(abs, "utf-8"), rel);
    });
    expect(offenders).toEqual([]);
  });

  it("CONTROL — symlink detector catches JS and shell whole node_modules links and ignores single-file or .bin links", () => {
    expect(
      linksWholeNodeModules(
        'fs.symlinkSync(path.join(root, "node_modules"), path.join(tmp, "node_modules"));',
      ),
    ).toBe(true);
    expect(
      linksWholeNodeModules(
        'await fs.promises.symlink(path.resolve(root, "node_modules"), `${tmp}/node_modules`);',
      ),
    ).toBe(true);
    expect(linksWholeNodeModules('ln -s "$ROOT/node_modules" "$TMP/node_modules"')).toBe(true);
    expect(
      linksWholeNodeModules(
        'ln -sfn "$(git rev-parse --show-toplevel)/node_modules" "$AT_DIR/node_modules"',
      ),
    ).toBe(true);

    expect(
      linksWholeNodeModules(
        'fs.symlinkSync(path.join(root, "package.json"), path.join(tmp, "package.json"));',
      ),
    ).toBe(false);
    expect(
      linksWholeNodeModules('fs.symlinkSync(BKIT_BIN, path.join(repo, "node_modules/.bin/bkit"));'),
    ).toBe(false);
    expect(
      linksWholeNodeModules(
        'fs.symlinkSync(fs.realpathSync(path.resolve("node_modules/cross-spawn")), path.join(cwd, "node_modules", "cross-spawn"), "dir");',
      ),
    ).toBe(false);
    expect(linksWholeNodeModules('ln -s "$ROOT/node_modules/.bin/tsc" "$TMP/tsc"')).toBe(false);
    expect(linksWholeNodeModules('ln -s "$ROOT/tsconfig.json" "$TMP/tsconfig.json"')).toBe(false);
  });

  it("CONTROL — package-manager detector catches JS spawns and shell commands and ignores prose strings", () => {
    expect(invokesPackageManager('spawnSync("pnpm", ["install"]);', "probe.ts")).toBe(true);
    expect(invokesPackageManager('execSync("npm ci");', "probe.mjs")).toBe(true);
    expect(invokesPackageManager('spawn("yarn", ["add", "pkg"]);', "probe.ts")).toBe(true);
    expect(invokesPackageManager('execFileSync("bun", ["install"]);', "probe.ts")).toBe(true);
    expect(invokesPackageManager('spawnSync("sh", ["-c", "pnpm prune"]);', "probe.ts")).toBe(true);
    expect(
      invokesPackageManager(
        'const MSG = "[bkit] run pnpm build";\nspawnSync("git", ["status"]);',
        "probe.mjs",
      ),
    ).toBe(false);

    expect(invokesPackageManager("pnpm install", "probe.sh")).toBe(true);
    expect(invokesPackageManager('(cd "$TMP" && npm prune)', "probe.sh")).toBe(true);
    expect(invokesPackageManager("env -u CI yarn --frozen-lockfile", "probe.sh")).toBe(true);
    expect(invokesPackageManager("bun install --frozen-lockfile", "probe.sh")).toBe(true);
    expect(
      invokesPackageManager(
        [
          "# run pnpm build to refresh",
          "cat <<'EOF'",
          "Usage: pnpm bkit:graph",
          "EOF",
          'echo "[graph] Fix: pnpm bkit:graph:refresh && git commit"',
        ].join("\n"),
        "probe.sh",
      ),
    ).toBe(false);
  });
});
