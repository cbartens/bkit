// --- Shell deny tier: identical in every host's guardrails hook (bkit renders it from one
// source). Reads the parsed commands `shellCommands` (`guardrails-cmd.js`) returns, and
// splits their words with `operands` from the same file.
//
// git commands are classified by their parsed words — subcommand, flag set (any order,
// short clusters such as `-fdx` expanded), positionals, `+refspec` — never by a literal
// prefix, so `git reset -q --hard` and `git push origin +dev` land in the same tier as
// `git reset --hard` and `git push --force`.

/**
 * Declarative deny-tier rule table shared by runtime `denyRule` and install-time
 * `.bkit/core/engine/install/shell-permissions.ts`.
 */
function shellDenyTable() {
  return [
    {
      id: "force-push",
      kind: "git",
      sub: "push",
      longFlags: ["--force"],
      shortFlags: ["f"],
      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
      refspecPrefix: "+",
      leaseFlag: "--force-with-lease",
      what: "git force-push",
      fix: "NEVER force-push (--force, -f or a +refspec). Use a normal push, or --force-with-lease only when the user explicitly asks for it on a personal branch.",
    },
    {
      id: "root-delete",
      kind: "rm-root",
      program: "rm",
      shortAll: [["r", "R"], ["f"]],
      longAll: [["--recursive"], ["--force"]],
      flagClusters: ["-rf", "-fr"],
      rootGlobs: ["/*", "~", "~/*", "$HOME", "$HOME/*", "${HOME}", "${HOME}/*"],
      what: "recursive delete of a filesystem root",
      fix: "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
    },
    {
      id: "root-chmod",
      kind: "chmod-root",
      program: "chmod",
      shortFlags: ["R"],
      longFlags: ["--recursive"],
      sampleMode: "777",
      rootPath: "/",
      what: "world-writable chmod -R on the filesystem root",
      fix: "NEVER make the filesystem root world-writable.",
    },
  ];
}

const SHELL_DENY_TABLE = shellDenyTable();

/** git global options that take the next word as their value (`git -C dir push`). */
const GIT_GLOBAL_VALUE_OPTS = new Set([
  "-C",
  "-c",
  "--git-dir",
  "--work-tree",
  "--namespace",
  "--config-env",
  "--super-prefix",
  "--attr-source",
]);

/**
 * Per subcommand, the options that take a value: `short` letters consume the rest of their
 * cluster or the next word, `long` names consume the next word when written without `=`.
 * A value is never read as a flag or a positional (`git commit -m "drop -n"`).
 */
const GIT_VALUE_OPTS = {
  push: { short: "o", long: ["--push-option", "--repo", "--receive-pack", "--exec"] },
  clean: { short: "e", long: ["--exclude"] },
  checkout: { short: "bB", long: ["--orphan"] },
  restore: { short: "s", long: ["--source"] },
  rebase: { short: "xsXC", long: ["--onto", "--exec", "--strategy", "--strategy-option"] },
  commit: {
    short: "mFCct",
    long: [
      "--message",
      "--file",
      "--author",
      "--date",
      "--reuse-message",
      "--reedit-message",
      "--fixup",
      "--squash",
      "--template",
      "--cleanup",
      "--trailer",
    ],
  },
};

/**
 * A git invocation's parsed words, or null when `words` does not run git:
 * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[] }`. Words after `--`
 * are positionals.
 */
function parseGit(words) {
  if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
  let i = 1;
  while (i < words.length && words[i].startsWith("-")) {
    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
  }
  const sub = words[i];
  if (!sub) return null;
  const spec = GIT_VALUE_OPTS[sub] || { short: "", long: [] };
  const long = new Set();
  const short = new Set();
  const args = [];
  let positionalOnly = false;
  for (let j = i + 1; j < words.length; j++) {
    const w = words[j];
    if (positionalOnly || w === "-" || !w.startsWith("-")) {
      args.push(w);
    } else if (w === "--") {
      positionalOnly = true;
    } else if (w.startsWith("--")) {
      const name = w.split("=")[0];
      long.add(name);
      if (!w.includes("=") && spec.long.includes(name)) j++;
    } else {
      for (let k = 1; k < w.length; k++) {
        short.add(w[k]);
        if (spec.short.includes(w[k])) {
          if (k === w.length - 1) j++;
          break;
        }
      }
    }
  }
  return { sub, long, short, args };
}

/** `{ what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
function gitDenyRule(words) {
  const g = parseGit(words);
  if (!g) return null;
  for (const rule of SHELL_DENY_TABLE) {
    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
    const hasLong = rule.longFlags.some((f) => g.long.has(f));
    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
    if (hasLong || hasShort || hasRefspec) {
      return { what: rule.what, fix: rule.fix };
    }
  }
  return null;
}

/**
 * A filesystem root an operand names: `/` (also `//`, `/.`), or `~`, `$HOME` or `${HOME}` bare
 * or followed by such slashes and dots, with an optional trailing `*`.
 */
const ROOT_OPERAND = /^(?:\/[/.]*|(?:~|\$HOME|\$\{HOME\})(?:\/[/.]*)?)\*?$/;

/** The system root itself: `/`, `//`, `/.`, `/*`. */
const SYSTEM_ROOT = /^\/[/.]*\*?$/;

/** A chmod mode that makes a file world-writable: octal `777` / `0777` / `666`, or `a+w` / `o=rwx`. */
function worldWritable(mode) {
  if (/^[0-7]{3,4}$/.test(mode)) return /[2367]$/.test(mode);
  return mode.split(",").some((clause) => /^[ugoa]*[ao][ugoa]*[+=][rwxXst]*w/.test(clause));
}

/** The short letters and long names of the options before `--`, and the operands, of `words`. */
function optionsAndOperands(words) {
  const args = words.slice(1);
  const end = args.includes("--") ? args.indexOf("--") : args.length;
  const opts = args.slice(0, end).filter((w) => w.length > 1 && w.startsWith("-"));
  return {
    short: new Set(opts.filter((w) => w[1] !== "-").flatMap((w) => [...w.slice(1)])),
    long: new Set(opts.filter((w) => w[1] === "-").map((w) => w.split("=")[0])),
    operands: operands(args),
  };
}

/**
 * Deny tier — driven by `SHELL_DENY_TABLE` (which also generates Claude's settings.json deny
 * rows and OpenCode's bash deny map). `cmds` are the parsed commands (`shellCommands`).
 * `{ what, fix }` for a blocked command, else null.
 */
function denyRule(cmds) {
  for (const c of cmds) {
    const denied = gitDenyRule(c.words);
    if (denied) return denied;
    const { short, long, operands: ops } = optionsAndOperands(c.words);
    for (const rule of SHELL_DENY_TABLE) {
      // rm with both -r and -f (-rf, -fr, -Rf, -r -f, --recursive --force) on /, ~ or $HOME
      // itself. A path below them (~/projects/x) is not matched.
      if (
        rule.kind === "rm-root" &&
        c.program === rule.program &&
        rule.shortAll.every(
          (group, idx) =>
            group.some((ch) => short.has(ch)) || rule.longAll[idx].some((lf) => long.has(lf)),
        ) &&
        ops.some((o) => ROOT_OPERAND.test(o))
      ) {
        return { what: rule.what, fix: rule.fix };
      }
      if (
        rule.kind === "chmod-root" &&
        c.program === rule.program &&
        (rule.shortFlags.some((ch) => short.has(ch)) ||
          rule.longFlags.some((lf) => long.has(lf))) &&
        worldWritable(ops[0] || "") &&
        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
      ) {
        return { what: rule.what, fix: rule.fix };
      }
    }
  }
  return null;
}
