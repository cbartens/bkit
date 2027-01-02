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
      longFlags: ["--force", "--force-with-lease", "--force-if-includes"],
      shortFlags: ["f"],
      clusterPrefixes: ["u", "v", "q", "n", "d", "4", "6"],
      refspecPrefix: "+",
      what: "git force-push",
      fix: "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
    },
    {
      id: "no-verify",
      kind: "git-no-verify",
      longFlag: "--no-verify",
      commitSub: "commit",
      commitShortFlag: "n",
      envAssign: "HUSKY=0",
      configKey: "core.hookspath",
      what: "skipping git hooks",
      fix: "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
    },
    {
      id: "privileged",
      kind: "priv",
      programs: ["sudo", "doas"],
      what: "privilege escalation",
      fix: "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
    },
    {
      id: "package-publish",
      kind: "program-ops",
      programs: ["pnpm", "npm", "bun"],
      operand: "publish",
      what: "package publish",
      fix: "NEVER publish a package from a run. Ask the user to publish it.",
    },
    {
      id: "gh-repo-delete",
      kind: "gh-ops",
      program: "gh",
      subcommands: ["repo delete"],
      what: "gh repo delete",
      fix: "NEVER delete a repository from a run.",
    },
    {
      id: "manage-end",
      kind: "words",
      heads: ["bkit", "cli.js", "cli.ts"],
      subwords: ["manage", "end"],
      commands: ["bkit manage end", "pnpm bkit manage end"],
      what: "bkit manage end",
      fix: "NEVER end a manage run from the shell. The owner ends it.",
    },
    {
      id: "opencode-permission-reply",
      kind: "opencode-permission-reply",
      route: "/api/session/*/permission/*/reply",
      what: "submitting an OpenCode permission reply",
      fix: "NEVER submit a permission reply from a run. Ask the owner to answer it.",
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
 * `{ sub, long: Set<"--name">, short: Set<letter>, args: string[], dashdash: boolean, tree }`.
 * Words after `--` are positionals; `dashdash` says a `--` was present. `tree` is the global
 * options that move git off the cwd: `{ dirs: string[] (every -C), workTree, gitDir }`.
 */
function parseGit(words) {
  if ((words[0] || "").replace(/^.*\//, "") !== "git") return null;
  let i = 1;
  const tree = { dirs: [], workTree: null, gitDir: null };
  while (i < words.length && words[i].startsWith("-")) {
    const w = words[i];
    const next = words[i + 1];
    if (w === "-C" && next !== undefined) tree.dirs.push(next);
    else if (w === "--work-tree" && next !== undefined) tree.workTree = next;
    else if (w.startsWith("--work-tree=")) tree.workTree = w.slice("--work-tree=".length);
    else if (w === "--git-dir" && next !== undefined) tree.gitDir = next;
    else if (w.startsWith("--git-dir=")) tree.gitDir = w.slice("--git-dir=".length);
    i += GIT_GLOBAL_VALUE_OPTS.has(w) ? 2 : 1;
  }
  const sub = words[i];
  if (!sub) return null;
  const spec = GIT_VALUE_OPTS[sub] || { short: "", long: [] };
  const long = new Set();
  const short = new Set();
  const args = [];
  let positionalOnly = false;
  let dashdash = false;
  for (let j = i + 1; j < words.length; j++) {
    const w = words[j];
    if (positionalOnly || w === "-" || !w.startsWith("-")) {
      args.push(w);
    } else if (w === "--") {
      positionalOnly = true;
      dashdash = true;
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
  return { sub, long, short, args, dashdash, tree };
}

/** `{ id, what, fix }` when a parsed command's words match a git rule in `SHELL_DENY_TABLE`, else null. */
function gitDenyRule(words) {
  const g = parseGit(words);
  if (!g) return null;
  for (const rule of SHELL_DENY_TABLE) {
    if (rule.kind !== "git" || g.sub !== rule.sub) continue;
    const hasLong = rule.longFlags.some((f) => g.long.has(f));
    const hasShort = rule.shortFlags.some((f) => g.short.has(f));
    const hasRefspec = rule.refspecPrefix && g.args.some((a) => a.startsWith(rule.refspecPrefix));
    if (hasLong || hasShort || hasRefspec) {
      return { id: rule.id, what: rule.what, fix: rule.fix };
    }
  }
  return null;
}

/** The values of git's global `-c key=value` and `--config-env=key=env` options before the subcommand. */
function gitGlobalConfigs(words) {
  const out = [];
  let i = 1;
  while (i < words.length && words[i].startsWith("-")) {
    if (words[i] === "-c" && i + 1 < words.length) out.push(words[i + 1]);
    else if (words[i].startsWith("--config-env=")) out.push(words[i].slice("--config-env=".length));
    i += GIT_GLOBAL_VALUE_OPTS.has(words[i]) ? 2 : 1;
  }
  return out;
}

/** Whether a parsed command skips git hooks, per the `git-no-verify` row of `SHELL_DENY_TABLE`. */
function skipsGitHooks(rule, c, g) {
  if (!g) return false;
  if (g.long.has(rule.longFlag)) return true;
  if (g.sub === rule.commitSub && g.short.has(rule.commitShortFlag)) return true;
  if (c.prefix.includes(rule.envAssign)) return true;
  const isKey = (w) => w.split("=")[0].toLowerCase() === rule.configKey;
  if (gitGlobalConfigs(c.words).some(isKey)) return true;
  return g.sub === "config" && g.args.some(isKey);
}

/** Whether one of the first words runs a `head` of a `words` row followed by its `subwords`. */
function runsWords(rule, words) {
  for (let i = 0; i < Math.min(words.length, 4); i++) {
    if (!rule.heads.includes(words[i].replace(/^.*\//, ""))) continue;
    if (rule.subwords.every((sw, k) => words[i + 1 + k] === sw)) return true;
  }
  return false;
}

/**
 * The options of each program a permission reply is submitted with whose value is the next
 * word, in the `VALUE_OPTIONS` row form, so that value is not read as a flag or as a bare
 * target.
 */
const REPLY_VALUE_OPTIONS = {
  opencode: ["dH", ["--data", "--header", "--param", "--server"]],
  curl: [
    "ACDEFHKPQTUXYbcdemortuwxyz",
    [
      "--cacert",
      "--cert",
      "--config",
      "--connect-timeout",
      "--cookie",
      "--cookie-jar",
      "--data",
      "--data-ascii",
      "--data-binary",
      "--data-raw",
      "--data-urlencode",
      "--dump-header",
      "--form",
      "--form-string",
      "--header",
      "--json",
      "--key",
      "--max-time",
      "--output",
      "--proxy",
      "--range",
      "--referer",
      "--request",
      "--retry",
      "--upload-file",
      "--user",
      "--user-agent",
      "--write-out",
    ],
  ],
  wget: [
    "ABDIOPQRTUXaeilotw",
    [
      "--body-data",
      "--body-file",
      "--directory-prefix",
      "--execute",
      "--header",
      "--method",
      "--output-document",
      "--output-file",
      "--password",
      "--post-data",
      "--post-file",
      "--referer",
      "--timeout",
      "--tries",
      "--user",
      "--user-agent",
    ],
  ],
};

/**
 * Whether a curl / wget call names the reply route: any word that is an `http(s)` URL of it,
 * or a target operand or `--url=` value of it whose host may lack a scheme or be a variable.
 */
function targetsReplyRoute(route, c) {
  const url = new RegExp(`^https?://[^/]+${route}(?:\\?.*)?$`);
  if (c.words.some((word) => url.test(word))) return true;
  const base = "(?:\\$\\{[^}]*\\}|\\$(?!\\{)|[^/?#$])+";
  const bare = new RegExp(`^(?:https?://)?${base}${route}(?:[?#].*)?$`);
  return operands(c.words.slice(1), REPLY_VALUE_OPTIONS[c.program])
    .concat(c.words.filter((w) => w.startsWith("--url=")).map((w) => w.slice("--url=".length)))
    .some((target) => bare.test(target));
}

/** Match permission reply submissions while leaving GET and HEAD inspection unchanged. */
function submitsOpencodePermissionReply(rule, c) {
  const route = rule.route.replace(/\*/g, "[^/\\s?]+");
  if (c.program === "opencode") {
    const [head, method, target] = operands(c.words.slice(1), REPLY_VALUE_OPTIONS.opencode);
    return (
      head === "api" &&
      (method || "").toLowerCase() === "post" &&
      new RegExp(`^${route}(?:\\?.*)?$`).test(target || "")
    );
  }
  if (c.program !== "curl" && c.program !== "wget") return false;
  if (!targetsReplyRoute(route, c)) return false;
  const spec = REPLY_VALUE_OPTIONS[c.program];
  let method = "";
  let body = false;
  let inspect = false;
  for (let i = 1; i < c.words.length; i++) {
    const word = c.words[i];
    if (c.program === "curl" && /^-[^-]/.test(word)) {
      // a short cluster: flags up to the first letter that takes a value (`-sX`, `-sd`)
      const letters = word.slice(1);
      const at = [...letters].findIndex((ch) => spec[0].includes(ch));
      if (/[GI]/.test(at < 0 ? letters : letters.slice(0, at))) inspect = true;
      if (at < 0) continue;
      const value = letters.slice(at + 1) || c.words[++i] || "";
      if (letters[at] === "X") method = value;
      else if (letters[at] === "d" || letters[at] === "F") body = true;
      continue;
    }
    if (c.program === "curl") {
      if (word === "--request") method = c.words[i + 1] || "";
      else if (word.startsWith("--request=")) method = word.slice("--request=".length);
      else if (word === "--get" || word === "--head") inspect = true;
      else if (
        /^--(?:data(?:-ascii|-binary|-raw|-urlencode)?|json|form(?:-string)?)(?:=|$)/.test(word)
      ) {
        body = true;
      }
    } else if (word === "--method") method = c.words[i + 1] || "";
    else if (word.startsWith("--method=")) method = word.slice("--method=".length);
    else if (/^--post-(?:data|file)(?:=|$)/.test(word)) body = true;
    if (takesValue(spec, word)) i++;
  }
  return method ? method.toUpperCase() === "POST" : body && !inspect;
}

/**
 * `{ id, what, fix }` when a parsed command matches a non-force-push, non-root row of
 * `SHELL_DENY_TABLE`, else null.
 */
function hardRule(c) {
  const g = parseGit(c.words);
  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
  for (const rule of SHELL_DENY_TABLE) {
    let hit = false;
    if (rule.kind === "git-no-verify") hit = skipsGitHooks(rule, c, g);
    else if (rule.kind === "priv") {
      hit = rule.programs.some(
        (p) => c.program === p || c.prefix.some((w) => w.replace(/^.*\//, "") === p),
      );
    } else if (rule.kind === "program-ops") {
      hit = rule.programs.includes(c.program) && ops[0] === rule.operand;
    } else if (rule.kind === "gh-ops") {
      hit =
        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`);
    } else if (rule.kind === "words") hit = runsWords(rule, c.words);
    else if (rule.kind === "opencode-permission-reply") {
      hit = submitsOpencodePermissionReply(rule, c);
    }
    if (hit) return { id: rule.id, what: rule.what, fix: rule.fix };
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
 * `{ id, what, fix }` for a blocked command, else null.
 */
function denyRule(cmds) {
  for (const c of cmds) {
    const denied = gitDenyRule(c.words);
    if (denied) return denied;
    const { short, long, operands: ops } = optionsAndOperands(c.words);
    const hard = hardRule(c);
    if (hard) return hard;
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
        return { id: rule.id, what: rule.what, fix: rule.fix };
      }
      if (
        rule.kind === "chmod-root" &&
        c.program === rule.program &&
        (rule.shortFlags.some((ch) => short.has(ch)) ||
          rule.longFlags.some((lf) => long.has(lf))) &&
        worldWritable(ops[0] || "") &&
        ops.slice(1).some((o) => SYSTEM_ROOT.test(o))
      ) {
        return { id: rule.id, what: rule.what, fix: rule.fix };
      }
    }
  }
  return null;
}
