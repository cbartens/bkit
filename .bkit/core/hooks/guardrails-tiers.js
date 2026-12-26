// --- Shell tiers: shared across all five guardrails hooks (bkit renders them from one
// source). Each host maps a tier to its own output shape and wording. Needs `fs` and `path`
// in scope; `shellCommands`, `commandPlaces`, `newEvidence`, `checkoutTop`, `operands`,
// `VALUE_OPTIONS`, `ASSIGNING_HEADS`, `GIT_PLACE_ASSIGN`, `SHELLS`, `shellScriptSource`, `pathKind`,
// `nearestFolder`, `realPathOf` and `FRESH_FOLDER` from `guardrails-cmd.js` (plus optional
// `shellEditTargets` and `hasEditEvidence` from `guardrails-shell.js`); and `parseGit`,
// `runsWords` and `denyRule` from `guardrails-deny.js`, above it. Also holds the network-allowlist check for curl / wget and `webfetch`.

/** A pathspec naming the whole tree (or more): `.`, `./`, `..`, `:/`. */
const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;

/**
 * Declarative tier table shared by runtime `classifyShell` and install-time
 * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
 * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
 * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
 * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
 * then; with nothing at risk both run in a feature worktree and are refused once in the main
 * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
 * A failed or timed-out check counts as at risk, and so does an absent one, except that a
 * row's `noCheckTier` is the tier of a call that carries no check at all.
 */
const SHELL_TIER_TABLE = [
  {
    id: "git-reset-hard",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "reset",
    flags: { long: ["--hard"] },
    what: "git reset --hard",
  },
  {
    id: "git-clean",
    tier: "lost-work",
    backstop: false,
    kind: "git-clean",
    sub: "clean",
    forceShort: "f",
    forceLong: "--force",
    forced: true,
    dryRunShort: "n",
    dryRunLong: "--dry-run",
    commonClusters: ["-fd", "-fdx"],
    what: "git clean",
  },
  {
    id: "git-checkout-tree",
    tier: "lost-work",
    backstop: false,
    kind: "git-tree",
    sub: "checkout",
    canonical: "-- .",
    what: "git checkout of the whole tree",
  },
  {
    id: "git-restore-tree",
    tier: "lost-work",
    backstop: false,
    kind: "git-tree",
    sub: "restore",
    canonical: ".",
    stagedLong: "--staged",
    stagedShort: "S",
    worktreeLong: "--worktree",
    worktreeShort: "W",
    what: "git restore of the whole tree",
  },
  {
    id: "git-checkout-file",
    tier: "lost-work",
    backstop: false,
    kind: "git-path",
    sub: "checkout",
    what: "git checkout of a file",
  },
  {
    id: "git-checkout-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "checkout",
    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
    what: "git checkout --force",
  },
  {
    id: "git-switch-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "switch",
    flags: { long: ["--force", "--discard-changes"], short: ["f"] },
    what: "git switch --force",
  },
  {
    id: "git-restore-file",
    tier: "lost-work",
    backstop: false,
    kind: "git-path",
    sub: "restore",
    noCheckTier: "refuse-once",
    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
    what: "git restore of a file",
  },
  {
    id: "git-stash-drop",
    tier: "lost-work",
    always: true,
    kind: "git-sub",
    sub: "stash",
    arg0: ["drop", "clear"],
    what: "git stash drop",
  },
  {
    id: "git-worktree-remove-force",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "worktree",
    arg0: ["remove"],
    flags: { long: ["--force"], short: ["f"] },
    what: "git worktree remove --force",
  },
  {
    id: "git-branch-delete",
    tier: "lost-work",
    backstop: false,
    kind: "git-sub",
    sub: "branch",
    flags: { short: ["D"] },
    forcedDelete: true,
    what: "git branch -D",
  },
  {
    id: "git-stash-read",
    tier: "allow",
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    arg0: ["list", "show"],
    what: "git stash list",
  },
  {
    id: "git-clean-plain",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-clean",
    sub: "clean",
    forceShort: "f",
    forceLong: "--force",
    forced: false,
    dryRunShort: "n",
    dryRunLong: "--dry-run",
    commonClusters: [],
    what: "git clean",
  },
  {
    id: "git-restore",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "restore",
    unstageOnly: { long: "--staged", short: "S", worktreeLong: "--worktree", worktreeShort: "W" },
    what: "git restore",
  },
  {
    id: "git-reset",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "reset",
    what: "git reset",
  },
  {
    id: "git-stash-push",
    tier: "refuse-once",
    cleanup: true,
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    arg0: ["push", "save"],
    bare: true,
    what: "git stash push",
  },
  {
    id: "git-switch",
    tier: "refuse-once",
    onlyIn: "main",
    backstop: false,
    kind: "git-switch",
    sub: "switch",
    what: "a branch switch in the main checkout",
  },
  {
    id: "git-checkout-switch",
    tier: "refuse-once",
    onlyIn: "main",
    backstop: false,
    kind: "git-switch",
    sub: "checkout",
    what: "a branch switch in the main checkout",
  },
  {
    id: "decisions-apply-owner",
    tier: "ask",
    backstop: false,
    kind: "decisions-owner",
    programs: ["bkit"],
    cliScripts: ["cli.js", "cli.ts"],
    subwords: ["decisions", "apply"],
    flag: "--by",
    value: "owner",
    what: "bkit decisions apply --by=owner",
  },
  {
    id: "git-stash",
    tier: "refuse-once",
    backstop: false,
    kind: "git-sub",
    sub: "stash",
    what: "git stash",
  },
  {
    id: "git-push-production",
    tier: "production",
    backstop: false,
    kind: "git-sub",
    sub: "push",
    productionPush: true,
    what: "a git push to the default branch or a release tag",
  },
  {
    id: "push-fast",
    tier: "refuse-once",
    kind: "assigns",
    assignment: "BKIT_PUSH_FAST=1",
    what: "BKIT_PUSH_FAST=1, which makes every other test run on this machine wait",
  },
  {
    id: "git-push",
    tier: "refuse-once",
    kind: "git-sub",
    sub: "push",
    globalOpts: true,
    what: "git push",
  },
  {
    id: "git-rebase-interactive",
    tier: "refuse-once",
    kind: "git-rebase",
    sub: "rebase",
    shortFlag: "i",
    longFlag: "--interactive",
    what: "git rebase -i",
  },
  {
    id: "git-filter-branch",
    tier: "refuse-once",
    kind: "git-sub",
    sub: "filter-branch",
    colonOnly: true,
    what: "git filter-branch",
  },
  {
    id: "git-config-global",
    tier: "refuse-once",
    backstop: false,
    kind: "git-sub",
    sub: "config",
    flags: { long: ["--global", "--system"] },
    what: "git config --global",
  },
  {
    id: "brew-install",
    tier: "refuse-once",
    kind: "program-ops",
    programs: ["brew"],
    operand: "install",
    what: "brew install",
  },
  {
    id: "global-install",
    tier: "refuse-once",
    backstop: false,
    kind: "global-install",
    programs: ["npm", "pnpm", "yarn", "bun"],
    operands: ["install", "i", "add"],
    flags: ["-g", "--global"],
    what: "a global package install",
  },
  {
    id: "supabase-db-reset",
    tier: "refuse-once",
    backstop: false,
    kind: "words",
    heads: ["supabase"],
    subwords: ["db", "reset"],
    what: "supabase db reset",
  },
  {
    id: "docker-compose-down",
    tier: "refuse-once",
    backstop: false,
    kind: "words",
    heads: ["docker"],
    subwords: ["compose", "down"],
    what: "docker compose down",
  },
  {
    id: "broad-kill",
    tier: "refuse-once",
    backstop: false,
    kind: "kill",
    programs: ["pkill", "killall"],
    what: "a broad process kill",
  },
  {
    id: "gh-pr-close",
    tier: "refuse-once",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["pr close"],
  },
  {
    id: "gh-pr-merge",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["pr merge"],
  },
  {
    id: "gh-release-create",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["release create"],
  },
  {
    id: "gh-release-delete",
    tier: "production",
    kind: "gh-ops",
    program: "gh",
    subcommands: ["release delete"],
  },
  {
    id: "tests-jump",
    tier: "refuse-once",
    kind: "tests-jump",
    programs: ["bkit"],
    cliScripts: ["cli.js", "cli.ts"],
    subwords: ["tests", "jump"],
    what: "bkit tests jump",
  },
];

/** The basename of a word that names a program (`/usr/bin/sudo` -> `sudo`). */
function programName(word) {
  return String(word || "").replace(/^.*\//, "");
}

/** Whether a parsed command runs `bkit tests jump` (also `pnpm bkit ...`, `node dist/cli.js ...`). */
function isTestsJump(words) {
  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "tests-jump");
  if (!rule) return false;
  return words.some((w, i) => {
    const base = programName(w);
    const matchesHead = rule.programs.includes(base) || rule.cliScripts.includes(base);
    return matchesHead && rule.subwords.every((sw, offset) => words[i + 1 + offset] === sw);
  });
}

/** Whether a parsed git invocation carries one of a row's `flags` (`{ long, short }`). */
function gitHasFlag(g, flags) {
  return (
    (flags.long || []).some((f) => g.long.has(f)) || (flags.short || []).some((f) => g.short.has(f))
  );
}

/** Whether a parsed `git branch` forces a delete: `-D`, or `-d` / `--delete` with `-f` / `--force`. */
function forcedBranchDelete(g) {
  const del = g.short.has("d") || g.long.has("--delete");
  return g.short.has("D") || (del && (g.short.has("f") || g.long.has("--force")));
}

const PRODUCTION_BRANCH = "{{DEFAULT_BRANCH}}";

/** The default branch install rendered into this hook; an unrendered or empty render reads as `main`. */
function productionBranch() {
  return PRODUCTION_BRANCH === "" || PRODUCTION_BRANCH.startsWith("{{")
    ? "main"
    : PRODUCTION_BRANCH;
}

/**
 * Whether a parsed `git push` reaches production: a sweep (`--all`, `--mirror`, `--tags`), a
 * bare or remote-only push whose branch is not named, or a refspec whose target is the default
 * branch, a release tag (`v1.2`, `refs/tags/v1`), the current branch (`HEAD`, `@`), empty
 * (`:`) or a wildcard. `--follow-tags` also counts. A push upstream is not read, only the
 * refspec target.
 */
function pushIsProduction(g) {
  if (["--all", "--mirror", "--tags", "--follow-tags"].some((f) => g.long.has(f))) return true;
  if (g.args.length <= 1) return true;
  const branch = productionBranch();
  return g.args.slice(1).some((spec) => {
    const target = spec
      .replace(/^\+/, "")
      .split(":")
      .pop()
      .replace(/^refs\/heads\//, "");
    return (
      target === branch ||
      target === "" ||
      target === "HEAD" ||
      target === "@" ||
      target.includes("*") ||
      target.startsWith("refs/tags/v") ||
      /^v\d+\.\d+/.test(target)
    );
  });
}

/** Whether a parsed git invocation matches a git row of `SHELL_TIER_TABLE`. */
function gitRuleHits(rule, g, ctx, target) {
  if (rule.sub !== g.sub) return false;
  if (rule.productionPush) return pushIsProduction(g);
  if (rule.kind === "git-sub") {
    if (rule.flags && !gitHasFlag(g, rule.flags) && !(rule.forcedDelete && forcedBranchDelete(g))) {
      return false;
    }
    const u = rule.unstageOnly;
    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
      return g.long.has(u.worktreeLong) || g.short.has(u.worktreeShort);
    }
    return (
      !rule.arg0 || rule.arg0.includes(g.args[0]) || (rule.bare === true && g.args[0] === undefined)
    );
  }
  if (rule.kind === "git-path") {
    const u = rule.unstageOnly;
    if (u && (g.long.has(u.long) || g.short.has(u.short))) {
      if (!g.long.has(u.worktreeLong) && !g.short.has(u.worktreeShort)) return false;
    }
    if (g.args.length === 0) return false;
    // a checkout without `--` is a path restore only when an operand is a tracked path, else a branch switch
    if (rule.sub !== "checkout" || g.dashdash) return true;
    return (
      !ctx || typeof ctx.namesTracked !== "function" || ctx.namesTracked(g.args, target) !== false
    );
  }
  if (rule.kind === "git-switch")
    return rule.sub === "switch" || (!g.dashdash && g.args.length > 0);
  if (rule.kind === "git-clean") {
    if (g.short.has(rule.dryRunShort) || g.long.has(rule.dryRunLong)) return false;
    return (g.short.has(rule.forceShort) || g.long.has(rule.forceLong)) === rule.forced;
  }
  if (rule.kind === "git-tree") {
    if (!g.args.some((p) => WHOLE_TREE_PATH.test(p))) return false;
    if (!rule.stagedLong) return true;
    const staged = g.long.has(rule.stagedLong) || g.short.has(rule.stagedShort);
    const worktree = g.long.has(rule.worktreeLong) || g.short.has(rule.worktreeShort);
    return !staged || worktree;
  }
  return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
}

/**
 * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
 * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
 */
function flagValueIs(words, flag, value) {
  return words.some((w, i) => {
    let given = null;
    if (w === flag) given = words[i + 1];
    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
  });
}

/**
 * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
 * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
 * counts as bkit.
 */
function ownerAnswerHead(rule, c) {
  return c.words.findIndex((w, i) => {
    const base = programName(w);
    const head =
      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
  });
}

/** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
function tierRuleHits(rule, c, g, ops, ctx, target) {
  switch (rule.kind) {
    case "git-sub":
    case "git-clean":
    case "git-tree":
    case "git-path":
    case "git-switch":
    case "git-rebase":
      return Boolean(g) && gitRuleHits(rule, g, ctx, target);
    case "decisions-owner":
      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
    case "program-ops":
      return rule.programs.includes(c.program) && ops[0] === rule.operand;
    case "global-install":
      return (
        rule.programs.includes(c.program) &&
        rule.operands.includes(ops[0]) &&
        c.words.some((w) => rule.flags.includes(w))
      );
    case "kill":
      return rule.programs.includes(c.program);
    case "words":
      return runsWords(rule, c.words);
    case "gh-ops":
      return (
        c.program === rule.program && rule.subcommands.includes(`${ops[0] || ""} ${ops[1] || ""}`)
      );
    case "tests-jump":
      return isTestsJump(c.words);
    case "assigns":
      return (
        (c.prefix || []).includes(rule.assignment) ||
        (ASSIGNING_HEADS.has(c.program) && c.words.includes(rule.assignment))
      );
    default:
      return false;
  }
}

/**
 * `{ rule, g, target, made }` for the `SHELL_TIER_TABLE` row each parsed command matches
 * first, in command order, once per place it may run in. `g` is its git parse and `made` the
 * folders made before it (`commandPlaces`). `places` is `commandPlaces` for `cmds`, when the
 * caller has it.
 */
function tierHits(cmds, location, ctx, places = null) {
  const out = [];
  if (!places) {
    const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
    places = commandPlaces(cmds, { cwd, top: checkoutTop(ctx) });
  }
  cmds.forEach((c, i) => {
    const g = parseGit(c.words);
    const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
    // one hit per place the command may run in, so a place at risk makes the command at risk
    for (const dirs of places[i].options) {
      const at = { dirs };
      const base = gitTarget({}, c, g, at);
      const rule = SHELL_TIER_TABLE.find(
        (r) => (!r.onlyIn || r.onlyIn === location) && tierRuleHits(r, c, g, ops, ctx, base),
      );
      if (rule) out.push({ rule, g, target: gitTarget(rule, c, g, at), made: places[i].made });
    }
  });
  return out;
}

/** A path the guard cannot resolve to one directory: a variable, a command substitution, `~` or a glob. */
const UNRESOLVABLE_PATH = /[$`~*?]/;

/**
 * The tree a git row acts on: `undefined` for the cwd, `{ dirs }` (resolved in order against
 * the cwd) for the `cd` / `pushd` moves before it (`at`, one option of `commandPlaces`), a `-C` chain, a
 * `--work-tree`, or the path `git worktree remove` names, and `null` when the guard cannot
 * resolve it (an unresolved move, `--git-dir` alone, `GIT_DIR` or `GIT_WORK_TREE` set on
 * the command, a variable or a glob).
 */
function gitTarget(rule, c, g, at) {
  if (!g) return undefined;
  if (at.dirs === null) return null;
  const tree = g.tree;
  const dirs = [...at.dirs, ...tree.dirs];
  if (tree.workTree !== null) dirs.push(tree.workTree);
  else if (tree.gitDir !== null) return null;
  if ((c.prefix || []).some((w) => GIT_PLACE_ASSIGN.test(w))) return null;
  if (rule.id === "git-worktree-remove-force") {
    if (g.args[1] === undefined) return null;
    dirs.push(g.args[1]);
  }
  if (dirs.length === 0) return undefined;
  return dirs.some((d) => UNRESOLVABLE_PATH.test(d)) ? null : { dirs };
}

/** The folder git commands run in from `ctx` (the cwd `withGuardContext` checks from). */
function guardCwd(ctx) {
  return (ctx && (ctx.cwd || ctx.root)) || process.cwd();
}

/** The top folder of the checkout that holds the existing folder `dir` (a `.git` in it or above), else null. */
function checkoutHolding(dir) {
  for (let d = dir; ; d = path.dirname(d)) {
    if (pathKind(path.join(d, ".git")) !== "missing") return d;
    if (path.dirname(d) === d) return null;
  }
}

/**
 * The target a git row checks when its folder does not exist yet but the command makes it (a
 * `mktemp -d` folder, or one a literal `mkdir` before it makes: `made` from `commandPlaces`):
 * the nearest existing folder above it when a checkout holds that, as `{ dirs, whole: true }`
 * (the whole tree is checked), else false (no checkout, nothing to lose). Any other `target`
 * comes back unchanged.
 */
function madeTarget(target, ctx, made) {
  if (!target || typeof fs === "undefined") return target;
  const abs = path.resolve(guardCwd(ctx), ...target.dirs);
  if (pathKind(abs) !== "missing") return target;
  const near = nearestFolder(abs);
  let isMade = abs.includes(FRESH_FOLDER);
  for (let d = abs; !isMade && d !== near; d = path.dirname(d)) isMade = Boolean(made && made(d));
  if (!isMade) return target;
  return checkoutHolding(near) === null ? false : { dirs: [near], whole: true };
}

/** Whether the work a `lost-work` or `cleanup` row would touch is at risk; an absent or failed check counts as at risk. */
function rowAtRisk(hit, ctx) {
  const { rule, g } = hit;
  if (rule.always || !ctx) return true;
  if (hit.target === null) return true;
  const target = madeTarget(hit.target, ctx, hit.made);
  if (target === false) return false;
  // taking one side of a conflict (`--theirs` / `--ours`) of unmerged paths loses no finished work
  const side = g.long.has("--theirs") || g.long.has("--ours");
  if (
    rule.kind === "git-path" &&
    side &&
    typeof ctx.pathsUnmerged === "function" &&
    ctx.pathsUnmerged(g.args, target) === true
  ) {
    return false;
  }
  if (rule.id === "git-branch-delete") {
    return typeof ctx.branchAtRisk !== "function" || ctx.branchAtRisk(g.args, target) !== false;
  }
  if (typeof ctx.workAtRisk !== "function") return ctx.workAtRisk !== false;
  const flags = [...g.short].map((s) => "-" + s);
  // a checkout without `--` may name a branch or a path, so it checks the whole tree
  const named = rule.kind === "git-path" && (g.dashdash || rule.sub !== "checkout");
  const paths = named && !(target && target.whole) ? g.args : [];
  return ctx.workAtRisk(paths, flags, target) !== false;
}

/**
 * Where a hit acts: the call's `location`, or the location of the tree its `-C` / path names;
 * `feature` for a folder the command makes outside any checkout (`madeTarget`).
 */
function hitLocation(hit, location, ctx) {
  if (!hit.target || !ctx || typeof ctx.targetLocation !== "function") return location;
  const target = madeTarget(hit.target, ctx, hit.made);
  if (target === false) return "feature";
  return ctx.targetLocation(target) || location;
}

/**
 * `ctx` with `workAtRisk` asking each checkout once per call: a whole-tree check is keyed by the
 * checkout that holds the target folder (`checkoutHolding`), a check of named paths by the
 * folder they are relative to.
 */
function sharedChecks(ctx) {
  if (!ctx || typeof ctx.workAtRisk !== "function") return ctx;
  const asked = new Map();
  const workAtRisk = (paths, flags, target) => {
    const dir = path.resolve(guardCwd(ctx), ...((target && target.dirs) || []));
    const where = paths.length === 0 && pathKind(dir) === "folder" ? checkoutHolding(dir) : null;
    const key = JSON.stringify([where || dir, flags, paths]);
    if (!asked.has(key)) asked.set(key, ctx.workAtRisk(paths, flags, target));
    return asked.get(key);
  };
  return { ...ctx, workAtRisk };
}

/** The tier one hit takes at `location`: `hard`, `refuse-once`, `allow`, or the row's own tier. */
function hitTier(hit, location, ctx) {
  const rule = hit.rule;
  if (rule.tier !== "lost-work" && !rule.cleanup) return rule.tier;
  // a caller with no check at all gets the row's `noCheckTier`; a check that fails counts as at risk
  if (rule.noCheckTier && (!ctx || typeof ctx.workAtRisk !== "function")) return rule.noCheckTier;
  const risk = rowAtRisk(hit, ctx);
  if (rule.tier === "lost-work" && risk) return "hard";
  return risk || hitLocation(hit, location, ctx) === "main" ? "refuse-once" : "allow";
}

/**
 * `"key"` for a private-key file (`mayNameKeyFile`), `"env"` for an env / secrets file
 * (`.env`, `.env.*` except `.env.example`), else null. `/` or `\` separated.
 */
function secretFileKind(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  if (!p) return null;
  if (mayNameKeyFile(p)) return "key";
  const base = p.split("/").pop() || p;
  if (base === ".env" || (/^\.env[.*]/.test(base) && base !== ".env.example")) return "env";
  return null;
}

/** Programs that only stat, create or remove a file — naming a secret file reads nothing. */
const NON_READING_HEADS = new Set([
  "ls",
  "stat",
  "test",
  "[",
  "[[",
  "touch",
  "rm",
  "mv",
  "ln",
  "chmod",
  "chown",
  "mkdir",
  "echo",
  "printf",
  "realpath",
  "basename",
  "dirname",
]);

/** Programs whose last positional is the file they write (`cp .env.example .env`). */
const COPY_HEADS = new Set(["cp", "install", "rsync", "scp"]);
/** Programs whose first positional is a search pattern unless `-e` / `-f` supplies one. */
const PATTERN_HEADS = new Set(["grep", "egrep", "fgrep", "rg", "ag"]);
/** Programs whose first positional is a filter expression, never a file (`jq .key f.json`). */
const FILTER_HEADS = new Set(["jq", "yq"]);

/** Interpreter options whose value is inline code, never a file (`node -e 'r.key'`). */
const INLINE_CODE_OPTIONS = {
  node: ["-e", "--eval", "-p", "--print"],
  python: ["-c"],
  python3: ["-c"],
};

/** Whether a grep / sed / awk invocation takes its pattern or script from an option. */
function patternFromOption(words) {
  return words.some((w) => /^-[a-zA-Z]*[ef]/.test(w) || /^--(?:regexp|expression|file)\b/.test(w));
}

/**
 * The first secret file the parsed commands read (`cat .bkit/.env`, `grep KEY .env.local`,
 * `source .env`, `curl -d @.env ...`, `wc -l < .env`) as `{ path, kind }`, else null. Not
 * reads: a redirect target (`> .env`), a copy destination, a grep or `git grep` pattern
 * (`grep -rn ".env" docs`), a `jq` / `yq` filter, inline code (`node -e`, `python -c`, a
 * shell's `-c` script, whose commands are checked on their own), and anything
 * `NON_READING_HEADS` runs.
 */
function shellSecretRead(cmds) {
  for (const c of cmds) {
    const words = c.words;
    const head = c.program;
    if (!head || NON_READING_HEADS.has(head)) continue;
    if (c.stdinFile && secretFileKind(c.stdinFile)) {
      return { path: c.stdinFile, kind: secretFileKind(c.stdinFile) };
    }
    const positionals = words.flatMap((w, i) => (i > 0 && !w.startsWith("-") ? [i] : []));
    const skip = new Set();
    if (COPY_HEADS.has(head) && positionals.length > 1) skip.add(positionals.at(-1));
    // `git grep` reads its pattern the way `grep` does, from the word after `grep`.
    const g = head === "git" ? parseGit(words) : null;
    const at = g && g.sub === "grep" ? words.indexOf("grep", 1) : 0;
    const searcher = at ? "grep" : head;
    // The pattern or filter is the first operand, past option values (`grep -A 2 PATTERN`).
    if (FILTER_HEADS.has(head) || (PATTERN_HEADS.has(searcher) && !patternFromOption(words))) {
      skip.add(words.indexOf(operands(words.slice(at + 1), VALUE_OPTIONS[searcher])[0], at + 1));
    }
    // Inline code is not a file; a shell's `-c` script is parsed as commands of its own.
    const script = INLINE_CODE_OPTIONS[head]
      ? words.findIndex((w, i) => i > 0 && INLINE_CODE_OPTIONS[head].includes(words[i - 1]))
      : SHELLS.has(head)
        ? words.indexOf(shellScriptSource(words).script, 1)
        : -1;
    if (script > 0) skip.add(script);
    for (let i = 1; i < words.length; i++) {
      if (skip.has(i)) continue;
      // Then the whole word: a `{a,b}` glob holds a comma.
      for (const part of [...words[i].split(/[=:@,]/), words[i]]) {
        const kind = secretFileKind(part);
        if (kind) return { path: part, kind };
      }
    }
  }
  return null;
}

/** A private-key file: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`. */
const PRIVATE_KEY_RE = /(?:^|\/)id_(?:rsa|dsa|ecdsa|ed25519)(?:_sk)?$|\.(?:pem|p12|pfx|key)$/i;
/** Programs that print the content of the files they are given. */
const CONTENT_READERS = new Set(
  "cat tac nl head tail less more bat base64 base32 xxd od hexdump strings cut sort uniq fold rev paste column diff grep egrep fgrep rg ag sed awk".split(
    " ",
  ),
);
/** `openssl` subcommands that print the private key they read, unless told to print none. */
const OPENSSL_KEY_PRINTERS = new Set(["rsa", "dsa", "ec", "pkey", "pkcs8", "pkcs12", "storeutl"]);
/** `openssl` subcommands that print an encoding of whatever file they read with `-in`. */
const OPENSSL_ENCODERS = new Set(["base64", "enc", "asn1parse"]);
/** Names a key-file glob is tried against, and plain names a narrow glob must not match. */
const KEY_NAME_SAMPLES = ["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519", "id_ed25519_sk"].concat(
  ["pem", "p12", "pfx", "key"].map((ext) => "k." + ext),
);
const PLAIN_NAME_SAMPLES = ["k", "k.txt"];

/** Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`. */
function globClassSource(raw) {
  const negated = raw.startsWith("!") || raw.startsWith("^");
  const body = negated ? raw.slice(1) : raw;
  const esc = (c) => c.replace(/[\\\]^-]/g, "\\$&");
  if (!body) return "\\[" + esc(raw) + "\\]";
  let out = "";
  for (let i = 0; i < body.length; i++) {
    if (i + 2 < body.length && body[i + 1] === "-") {
      const lo = body[i];
      const hi = body[i + 2];
      if (lo.charCodeAt(0) <= hi.charCodeAt(0)) out += `${esc(lo)}-${esc(hi)}`;
      i += 2;
    } else {
      out += esc(body[i]);
    }
  }
  if (!out) return negated ? "." : "(?!.)";
  return `[${negated ? "^" : ""}${out}]`;
}

/** The regex source for one shell glob: `*`, `?`, `[...]` and `{a,b}`. */
function globSource(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const ch = glob[i];
    const close = ch === "[" ? glob.indexOf("]", i + 2) : ch === "{" ? glob.indexOf("}", i) : -1;
    if (ch === "*") re += ".*";
    else if (ch === "?") re += ".";
    else if (ch === "[" && close > 0) re += globClassSource(glob.slice(i + 1, close));
    else if (ch === "{" && close > 0) {
      re +=
        "(?:" +
        glob
          .slice(i + 1, close)
          .split(",")
          .map(globSource)
          .join("|") +
        ")";
    } else re += ch.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
    if (close > 0 && (ch === "[" || ch === "{")) i = close;
  }
  return re;
}

/**
 * Whether a file word names a private-key file, or is a glob that can match one: a glob
 * under a `.ssh/` folder that can match a key name (`~/.ssh/*`, not `~/.ssh/*.pub`), or one
 * that can match a key name and no plain name (`*.pem`, `id_rs?`, `id_{rsa,dsa}`, not `*`).
 */
function mayNameKeyFile(word) {
  const p = String(word || "").replace(/\\/g, "/");
  if (PRIVATE_KEY_RE.test(p)) return true;
  if (!/[*?[{]/.test(p)) return false;
  let base = null;
  try {
    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
  } catch {
    base = null;
  }
  if (!base) return false;
  if (!KEY_NAME_SAMPLES.some((n) => base.test(n))) return false;
  return /(?:^|\/)\.ssh\//.test(p) || !PLAIN_NAME_SAMPLES.some((n) => base.test(n));
}

/** Whether a file word names an env / secrets file (`.env`, `.env.*` except `.env.example`). */
function namesEnvFile(word) {
  return secretFileKind(word) === "env";
}

/** Options that upload the file named by their value (`curl -T`, `wget --post-file`). */
const UPLOAD_OPTIONS = new Set(["-T", "--upload-file", "--post-file", "--body-file"]);

/**
 * The file `names` accepts that one parsed command sends off the machine, else null: an
 * `@file` word of any program (`curl -d @key.pem`, `-F f=@key.pem`), a curl / wget upload
 * option's value, or a local source operand of `scp` / `rsync` whose destination is
 * `host:...`.
 */
function fileSentBy(c, names) {
  const words = c.words;
  for (let i = 1; i < words.length; i++) {
    const at = /(?:^-[A-Za-z]|^|=)@([^;]+)/.exec(words[i]);
    if (at && names(at[1])) return at[1];
    const eq = words[i].startsWith("--") ? words[i].indexOf("=") : -1;
    const [name, value] =
      eq > 0 ? [words[i].slice(0, eq), words[i].slice(eq + 1)] : [words[i], words[i + 1]];
    const uploads = (c.program === "curl" || c.program === "wget") && UPLOAD_OPTIONS.has(name);
    if (uploads && names(value)) return value;
  }
  if (c.program !== "scp" && c.program !== "rsync") return null;
  const remote = (w) => /^[^/]*:/.test(w);
  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
  if (ops.length < 2 || !remote(ops.at(-1))) return null;
  return ops.slice(0, -1).find((w) => !remote(w) && names(w)) || null;
}

/**
 * The key file one parsed `git` or `openssl` command prints, else null: `git show` /
 * `git cat-file` of `rev:path`, `git diff --no-index`, an `openssl` encoder's `-in` file, or
 * a key printer's input unless it prints only the public key or nothing (`-pubout`,
 * `-noout`, `pkcs12 -nokeys`, each without `-text`).
 */
function keyPrintedByTool(c) {
  const words = c.words;
  const g = parseGit(words);
  if (g && (g.sub === "show" || g.sub === "cat-file")) {
    const file = g.args.map((a) => a.slice(a.indexOf(":") + 1 || a.length)).find(mayNameKeyFile);
    return file || null;
  }
  if (g)
    return g.sub === "diff" && g.long.has("--no-index")
      ? g.args.find(mayNameKeyFile) || null
      : null;
  if (c.program !== "openssl") return null;
  const sub = words[1];
  const inAt = words.findIndex((w) => w === "-in" || w.startsWith("-in="));
  const named =
    inAt < 0 ? null : words[inAt].startsWith("-in=") ? words[inAt].slice(4) : words[inAt + 1];
  const input = sub === "storeutl" ? words.at(-1) : named;
  if (!mayNameKeyFile(input)) return null;
  if (OPENSSL_ENCODERS.has(sub)) return input;
  if (!OPENSSL_KEY_PRINTERS.has(sub)) return null;
  const has = (o) => words.includes(o);
  const quiet = has("-pubout") || has("-noout") || (sub === "pkcs12" && has("-nokeys"));
  return quiet && !has("-text") ? null : input;
}

/**
 * The key file one parsed content reader prints, else null: an operand of `cat`, `head`,
 * `grep` and the like (after a grep / sed / awk pattern unless an option supplies it, and
 * skipping option values such as `grep -A 2`), or `dd if=`. An in-place `sed -i` prints
 * nothing.
 */
function keyPrintedByReader(c) {
  const words = c.words;
  if (c.program === "dd") {
    const input = (words.find((w) => w.startsWith("if=")) || "").slice(3);
    return mayNameKeyFile(input) ? input : null;
  }
  if (!CONTENT_READERS.has(c.program)) return null;
  if (c.program === "sed" && words.some((w) => /^-[a-zA-Z]*i|^--in-place/.test(w))) return null;
  const ops = operands(words.slice(1), VALUE_OPTIONS[c.program]);
  const scripted = PATTERN_HEADS.has(c.program) || c.program === "sed" || c.program === "awk";
  const files = scripted && !patternFromOption(words) ? ops.slice(1) : ops;
  return files.find(mayNameKeyFile) || null;
}

/**
 * The private-key file whose content one of the parsed commands exposes, else null:
 * printed (a reader, a `<` input file, `git show`, `dd`, a key-printing `openssl`
 * subcommand) or sent off the machine (`curl -d @key`, `scp key host:`). A key passed to
 * a program that only uses it (`ssh -i`, `curl --cacert`, `openssl x509 -in`), a write
 * destination (`-out`, `-keyout`, `ssh-keygen -f`) and a word that only names it
 * (`git rm`, `git commit -m`, `ls`) does not expose it.
 */
function privateKeyContentRead(cmds) {
  for (const c of cmds) {
    if (mayNameKeyFile(c.stdinFile)) return c.stdinFile;
    const key = fileSentBy(c, mayNameKeyFile) || keyPrintedByTool(c) || keyPrintedByReader(c);
    if (key) return key;
  }
  return null;
}

/** Whether one parsed command is a curl / wget call that sends a request body (`-d`, `-F`, `--data*`, `--post-data`, `--json`). */
function sendsRequestBody(c) {
  if (c.program !== "curl" && c.program !== "wget") return false;
  return c.words.some(
    (w) =>
      /^-[A-Za-z]*[dFT]$/.test(w) || /^--(?:data|form|json|post-data|body-data|upload)/.test(w),
  );
}

/**
 * The env file one of the parsed commands sends off the machine, else null: a file operand
 * (`curl -T .env ...`, `scp .env host:`), or its values, read by one command of the line
 * and sent by another (`curl -d "$(cat .env)" ...`, `cat .env | curl -d @- ...`), or read
 * by a `$(…)` inside a curl / wget header or address (`curl "https://h/?k=$(cat .env)"`).
 */
function envSentOffMachine(cmds) {
  for (const c of cmds) {
    const file = fileSentBy(c, namesEnvFile);
    if (file) return file;
  }
  const sends = cmds.some(sendsRequestBody);
  for (const c of cmds) {
    const read = shellSecretRead([c]);
    if (!read || read.kind !== "env") continue;
    if (sends || substitutedIntoFetch(cmds, c)) return read.path;
  }
  return null;
}

/** Whether `inner` runs inside a `$(…)` substitution that is a word of a curl / wget call in `cmds`. */
function substitutedIntoFetch(cmds, inner) {
  return cmds.some(
    (c) =>
      (c.program === "curl" || c.program === "wget") &&
      c.words.some((w) => w.includes("\u0000")) &&
      c.scope.length < inner.scope.length &&
      c.scope.every((s, i) => inner.scope[i] === s),
  );
}

/** A variable name that holds a secret: one ending in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`, in any case. */
const SECRET_VAR_NAME = /_(?:TOKEN|KEY|SECRET|PASSWORD|PAT)$/i;

/** The first secret-named variable (`SECRET_VAR_NAME`) whose value one parsed command expands, else null. */
function secretVarIn(c) {
  return (c.vars || []).find((name) => SECRET_VAR_NAME.test(name)) || null;
}

/** A host name that is this machine: `localhost`, a `*.localhost` name or a `127.x.x.x` address. */
const LOOPBACK_HOST = /^(?:localhost|[a-z0-9.-]+\.localhost|127(?:\.\d{1,3}){3})$/i;

/** Whether a parsed curl / wget call names at least one URL host and every one is loopback (`LOOPBACK_HOST`). */
function fetchesOnlyLoopback(c) {
  const hosts = extractUrlHosts([c]);
  return hosts.length > 0 && hosts.every((h) => LOOPBACK_HOST.test(h));
}

/**
 * The secret-named variable whose value a curl / wget call would send to a host off the
 * network allowlist, or to a host it cannot read, else null: expanded by the call itself (a
 * word, here-string or heredoc: `curl -H "Authorization: Bearer $GH_TOKEN" ...`), by a
 * `$(…)` inside it, or by another command of the line when the call sends a request body
 * (`echo "$GH_TOKEN" | curl -d @- ...`). A call whose every host is on the list, or is this
 * machine (`fetchesOnlyLoopback`), may carry one. `dirs` locate the allowlist (`hookContext`).
 */
function secretVarSentOffList(cmds, dirs) {
  const fetches = cmds.filter((c) => usesFetch([c]));
  const offList = fetches.filter((c) => !curlWgetHostAllowed([c], dirs) && !fetchesOnlyLoopback(c));
  if (offList.length === 0) return null;
  for (const c of offList) {
    const name = secretVarIn(c);
    if (name) return name;
  }
  const sends = offList.some(sendsRequestBody);
  for (const c of cmds) {
    const name = fetches.includes(c) ? null : secretVarIn(c);
    if (name && (sends || substitutedIntoFetch(offList, c))) return name;
  }
  return null;
}

/**
 * True when some parsed command (`shellCommands`) INVOKES curl or wget, including inside
 * `sh -c '…'`, `$(…)`, backticks and `( … )`.
 *
 * A token that only appears as an argument (`grep -n 'curl' file`) is not a program.
 */
function usesFetch(cmds) {
  return cmds.some((c) => c.program === "curl" || c.program === "wget");
}

/** Repo-relative path of the install-written network allowlist every host's hook reads. */
const NETWORK_ALLOWLIST_FILE = path.join(".bkit", "allowlist.json");

/**
 * The network allowlist file for a hook call: walking up from each of `dirs` in turn,
 * the first `.bkit/allowlist.json` found. A directory holding `.git` (the repo root)
 * ends that walk. null when none is found.
 */
function findNetworkAllowlist(dirs) {
  for (const start of dirs) {
    let dir = path.resolve(start);
    for (;;) {
      const file = path.join(dir, NETWORK_ALLOWLIST_FILE);
      if (fs.existsSync(file)) return file;
      const parent = path.dirname(dir);
      if (parent === dir || fs.existsSync(path.join(dir, ".git"))) break;
      dir = parent;
    }
  }
  return null;
}

/**
 * Hosts come from `.bkit/allowlist.json`, the one install-written artifact carrying the
 * resolved network allowlist (the shipped egress registry union the consumer's
 * `allowed-domains`); every host's hook reads it, found from the hook call's
 * directories (`hookContext`). There is NO hardcoded fallback list: absent or unreadable,
 * this returns empty and every host is treated as unknown.
 */
function loadNetworkAllowlistBases(dirs) {
  const bases = new Set();
  try {
    const p = findNetworkAllowlist(dirs);
    if (p) {
      const doc = JSON.parse(fs.readFileSync(p, "utf8"));
      const domains = Array.isArray(doc.domains) ? doc.domains : [];
      for (const d of domains) {
        const b = String(d).replace(/^\*\./, "").trim();
        if (b) bases.add(b);
      }
    }
  } catch {
    /* corrupt allowlist → empty set: every host reads as unknown; never crashes */
  }
  return bases;
}

/**
 * The HOST of every `http(s)://…` URL in the words of the parsed curl / wget commands
 * (`usesFetch`); a URL in another command or inside its quoted text is not fetched.
 *
 * Strict: only an explicit scheme counts; a scheme-less token (`./deploy.sh`,
 * `pkg.json`) is never read as a URL.
 */
function extractUrlHosts(cmds) {
  const hosts = [];
  const words = cmds.filter((c) => usesFetch([c])).flatMap((c) => c.words);
  for (const m of words.join(" ").matchAll(/\bhttps?:\/\/([^\s"'`\\|;&<>()]+)/gi)) {
    // Authority ends at the first /, ? or #.
    let authority = m[1].split(/[/?#]/)[0];
    // Strip userinfo — `https://github.com@evil.tld/` is a request to evil.tld.
    const at = authority.lastIndexOf("@");
    if (at >= 0) authority = authority.slice(at + 1);
    // Strip port.
    authority = authority.split(":")[0];
    if (authority) hosts.push(authority.toLowerCase());
  }
  return hosts;
}

/** Suffix match on host labels — `github.com` covers `api.github.com`, not `github.com.evil.tld`. */
function hostMatchesBase(host, base) {
  const b = String(base).toLowerCase();
  return host === b || host.endsWith("." + b);
}

/**
 * True when EVERY URL the parsed commands fetch targets an allowlisted host.
 *
 * Only each URL's host is consulted, never the rest of the command (query params,
 * headers). No parseable URL, or any host off the list → false. `dirs` locate the
 * allowlist (`hookContext`).
 */
function curlWgetHostAllowed(cmds, dirs) {
  const hosts = extractUrlHosts(cmds);
  if (hosts.length === 0) return false;
  const bases = loadNetworkAllowlistBases(dirs);
  return hosts.every((h) => [...bases].some((b) => hostMatchesBase(h, b)));
}

/** A shell write target relative to `root` when absolute, `/` separated and normalized (`.` for the root). */
function rootRelative(target, root) {
  let rel = String(target || "").replace(/\\/g, "/");
  if (path.isAbsolute(rel) && root) rel = path.relative(root, rel).replace(/\\/g, "/");
  return path.posix.normalize(rel);
}

/**
 * Whether a shell write target is a ledger: a top-level `docs/*.jsonl` or `.bkit/*.jsonl` file
 * (relative to `root` when absolute). A deletion (`removes`) also counts for a folder that
 * holds one: `docs`, `.bkit` or the root itself. The edit-tool hooks carry the same file
 * pattern in `gateguard-engine.js`.
 */
function isLedgerTarget(target, root, removes) {
  const rel = rootRelative(target, root);
  if (/^(?:docs|\.bkit)\/[^/]+\.jsonl$/.test(rel)) return true;
  return removes === true && /^(?:\.|docs|\.bkit)\/?$/.test(rel);
}

// The live hook and permission files; `EDIT_LIVE_PATTERNS` in `gateguard-engine.js` carries the same patterns.
const LIVE_FILE_PATTERNS = [
  /^\.claude\/(?:settings(?:\.local)?\.json|hooks\/.+)$/,
  /^\.cursor\/(?:hooks\.json|hooks\/.+)$/,
  /^\.codex\/(?:hooks\.json|config\.toml|hooks\/.+|rules\/.+)$/,
  /^\.opencode\/(?:opencode\.jsonc?|plugins?\/.+)$/,
  /^\.agents\/plugins\/[^/]+\/(?:hooks\.json|hooks\/.+)$/,
];

/** The folders that hold a live file (`LIVE_FILE_PATTERNS`): deleting one deletes the files in it. */
const LIVE_FILE_FOLDERS = [
  /^\.claude(?:\/hooks)?\/?$/,
  /^\.cursor(?:\/hooks)?\/?$/,
  /^\.codex(?:\/hooks|\/rules)?\/?$/,
  /^\.opencode(?:\/plugins?)?\/?$/,
  /^\.agents(?:\/plugins(?:\/[^/]+(?:\/hooks)?)?)?\/?$/,
];

/**
 * Whether a shell write target is a live hook or permission file (relative to `root` when
 * absolute). A deletion (`removes`) also counts for a folder that holds one
 * (`LIVE_FILE_FOLDERS`, or the root itself).
 */
function isLiveFileTarget(target, root, removes) {
  const rel = rootRelative(target, root);
  if (LIVE_FILE_PATTERNS.some((re) => re.test(rel))) return true;
  return removes === true && (rel === "." || LIVE_FILE_FOLDERS.some((re) => re.test(rel)));
}

/**
 * The folders a shell write is checked against, each as spelled and with its symlinks resolved:
 * the evidence root, the workspace root, the cwd (so a project in a subfolder of a bigger
 * repository keeps its own) and the main checkout's top folder (`ctx.guard.commonDir`, so a
 * linked worktree cannot reach the main checkout's files).
 */
function protectedRoots(ctx, st) {
  const common = ctx && ctx.guard && ctx.guard.commonDir;
  const main = common && path.basename(common) === ".git" ? path.dirname(common) : null;
  const list = [st.root, ctx && ctx.root, ctx && ctx.cwd, main].filter(Boolean);
  return [...new Set(list.flatMap((r) => [path.resolve(r), realPathOf(path.resolve(r))]))];
}

/** The most folder entries one call reads to find a protected file in a deleted folder. */
const HOLDS_LIMIT = 2000;

/**
 * Whether the folder `abs` (under `root`) holds a file `isTarget` protects, searching only the
 * folders that can hold one. A folder that does not exist, or is a file, holds none; a folder
 * the guard cannot read, a search past `HOLDS_LIMIT` entries, or no file system counts as
 * holding one.
 */
function holdsProtected(abs, root, isTarget) {
  const kind = pathKind(abs);
  if (kind === "missing" || kind === "file") return false;
  if (kind === null) return true;
  const stack = [abs];
  let read = 0;
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      // a folder the guard cannot read may hold one
      return true;
    }
    read += entries.length;
    if (read > HOLDS_LIMIT) return true;
    for (const e of entries) {
      const p = path.join(dir, e.name);
      const isFile = isTarget(p, root, false);
      if (isFile && !e.isDirectory()) return true;
      if (e.isDirectory() && (isFile || isTarget(p, root, true))) stack.push(p);
    }
  }
  return false;
}

/** A path that can be a protected file or folder: it names a protected folder or is a `.jsonl` file. */
const PROTECTED_NAME =
  /(?:^|[\\/])(?:docs|\.bkit|\.claude|\.cursor|\.codex|\.opencode|\.agents)(?:[\\/]|$)|\.jsonl$/;

/**
 * The paths of `written` (`{ path, removes }`) that can match a protected file or folder under
 * `roots` (`protectedRoots`), each once, as spelled and with the symlinks of its folder resolved
 * (one look per folder): a `PROTECTED_NAME` path, or a deleted root folder.
 */
function protectedCandidates(written, roots) {
  const realDirs = new Map();
  const names = new Set(roots.map((r) => path.basename(r)));
  const seen = new Set();
  const out = [];
  for (const w of written) {
    const key = (w.removes ? "-" : "+") + w.path;
    if (seen.has(key)) continue;
    seen.add(key);
    const dir = path.dirname(w.path);
    let real = realDirs.get(dir);
    if (real === undefined) realDirs.set(dir, (real = realPathOf(dir)));
    const spellings = real === dir ? [w.path] : [w.path, path.join(real, path.basename(w.path))];
    for (const p of spellings) {
      const root = w.removes && (roots.includes(p) || names.has(path.basename(p)));
      if (root || PROTECTED_NAME.test(p)) out.push({ path: p, removes: w.removes });
    }
  }
  return out;
}

/**
 * The first of `candidates` (`protectedCandidates`) that `isTarget` (`isLedgerTarget`,
 * `isLiveFileTarget`) matches under `roots` (`protectedRoots`): `{ rel, folder, removes }`,
 * `folder` for a deleted folder that holds a protected file (`holdsProtected`); else null.
 */
function protectedWrite(candidates, roots, isTarget) {
  for (const { path: p, removes } of candidates) {
    const file = roots.find((r) => isTarget(p, r, false));
    if (file) return { rel: rootRelative(p, file), folder: false, removes };
    if (!removes) continue;
    const folder = roots.find((r) => isTarget(p, r, true) && holdsProtected(p, r, isTarget));
    if (folder) return { rel: rootRelative(p, folder), folder: true, removes: true };
  }
  return null;
}

/** The `what` of a protected write `hit` (`protectedWrite`): `one` names the file kind, `held` what a folder holds. */
function protectedWhat(hit, one, held) {
  if (!hit.folder) return `a shell ${hit.removes ? "deletion of" : "write to"} ${hit.rel}, ${one}`;
  if (hit.rel === ".")
    return `a shell deletion of the project's top folder, which holds the ${held}`;
  return `a shell deletion of ${hit.rel}, a folder that holds ${held}`;
}

/** Hosts that can show a prompt to the person in the chat. */
const PROMPTING_HOSTS = ["claude", "cursor"];

/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];

/**
 * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
 * words joined by `&&`, so any other command may run without a prompt.
 */
function codexReadsCommand(text) {
  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
}

/**
 * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
 * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
 * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
 */
function ownerAnswerGlobs(rule) {
  return rule.programs.flatMap((program) => {
    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
    return [answer, `cd * && ${answer}`];
  });
}

/**
 * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
 * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
 */
function opencodeOwnerPolicies(rule) {
  return ownerAnswerGlobs(rule).map((glob) => ({
    action: "experimental.tool.auto",
    resource: `shell:${glob}*`,
    effect: "deny",
  }));
}

/** The top folder of the checkout a call runs in. */
function callCheckout(ctx) {
  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
}

/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
function hostConfigText(file) {
  if (typeof fs === "undefined") return null;
  try {
    return fs.readFileSync(file, "utf8");
  } catch (err) {
    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
  }
}

/**
 * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
 * with no later row of the same action that has another effect: the last matching row wins. A
 * config that cannot be read or parsed does not.
 */
function opencodeConfigAsks(root) {
  let config;
  try {
    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
  } catch (err) {
    if (err instanceof SyntaxError) return false;
    throw err;
  }
  if (!config || !Array.isArray(config.policies)) return false;
  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
  const { action, effect } = wanted[0];
  const held = config.policies.filter((p) => p && p.action === action);
  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
  return wanted.every((row) => last.some((p) => p.resource === row.resource));
}

/**
 * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
 * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
 * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
 * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
 * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
 */
function opencodeOverride(root, cwd) {
  const env = process.env;
  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
  const above = (dir) =>
    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
  const files = [
    ...pair(
      env.OPENCODE_CONFIG_DIR ||
        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
    ),
    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
    ...[cwd, ...above(cwd)].flatMap(pair),
    ...above(root)
      .filter((dir) => !opencodeConfigAsks(dir))
      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
  ];
  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
  const found = files.find((file) => mayAllow(hostConfigText(file)));
  if (found) return found;
  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
}

/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
function codexRulesAsk(root) {
  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
}

/**
 * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
 * managed run, as the step that changes it; null when bkit's own hook asks there
 * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
 */
function ownerPromptGap(host, command, ctx) {
  if (OWNER_ASK_HOSTS.includes(host)) return null;
  if (host === "codex") {
    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
    if (!reviewer) {
      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
    }
    if (reviewer !== "user") {
      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
    }
    if (!codexRulesAsk(callCheckout(ctx))) {
      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
    }
    if (codexReadsCommand(command.trim())) return null;
    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
  }
  if (host === "opencode") {
    const root = callCheckout(ctx);
    if (!opencodeConfigAsks(root)) {
      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
    }
    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
    );
    if (skip) {
      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
    }
    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
    if (override) {
      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
    }
    // the rows' globs match the command as written, with one space between words
    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
  }
  return "No setting of this host lifts this.";
}

/**
 * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
 * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
 * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
 * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
 * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
 * pinned path.
 */
function ownerBkitPath(ctx) {
  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
  const canLook = typeof fs !== "undefined" && typeof require === "function";
  let common = ctx && ctx.guard && ctx.guard.commonDir;
  if (!common && canLook) {
    const env = { ...process.env };
    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
    const run = require("node:child_process").spawnSync(
      "git",
      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
    );
    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
  }
  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
  const pinned = path.join(main, "node_modules", ".bin", "bkit");
  if (!canLook || fs.existsSync(pinned)) return pinned;
  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
    if (dir === "") continue;
    const candidate = path.join(dir, "bkit");
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return candidate;
    } catch {
      // not executable here: try the next PATH folder
    }
  }
  return pinned;
}

/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
const OWNER_STANDARD_FORM =
  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;

/**
 * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
 * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
 */
function isStandardOwnerAnswer(text, cmds, bkit, host) {
  const m =
    host === "codex"
      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
          text,
        )
      : OWNER_STANDARD_FORM.exec(text);
  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
  const answer = cmds[cmds.length - 1];
  const lead = cmds.slice(0, -1);
  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
  return (
    Boolean(answer) &&
    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
    answer.prefix.length === 0
  );
}

/** A word that holds no shell syntax, so it needs no quotes. */
const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;

/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
function shellWord(word) {
  if (SHELL_PLAIN_WORD.test(word)) return word;
  return "'" + word.split("'").join("'\\''") + "'";
}

/**
 * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
 * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
 */
function ownerRetry(rule, cmds, bkit, host) {
  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
  const head = c ? ownerAnswerHead(rule, c) : -1;
  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
  const flags = rest.filter(
    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
  );
  return [
    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
    ...flags.map(shellWord),
  ].join(" ");
}

/** A hard-deny verdict: refused on every call, on every host. */
function hardVerdict(parts) {
  return { tier: "deny", table: "hard", ...parts };
}

/**
 * The tier a trimmed command falls in, first match wins:
 *   `{ tier: "deny", table: "hard", id, what, fix }` — blocked on every host, every call;
 *   `{ tier: "refuse-once", id, what, kind? }` — refused on the first call, run on the identical
 *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
 *                                   the same command's edit evidence `edits`);
 *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
 *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
 *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
 *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
 *                                   other hosts, whose own rule asks. In a managed run it is a
 *                                   hard deny where `ownerPromptGap` finds the host may not ask.
 *                                   An owner answer chained with another guarded command, or in
 *                                   any other form, is a hard deny whose `fix` names the
 *                                   standard form;
 *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
 *   null                          — nothing to say (the allow tier).
 * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
 * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
 * cleanup row runs in a feature worktree and is refused once in the main checkout
 * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
 * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
 * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
 * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
 */
function classifyShell(c, host, ctx) {
  if (!c) return null;
  const st = newEvidence(ctx);
  const cmds = shellCommands(c, st);
  const denied = denyRule(cmds);
  if (denied) return { tier: "deny", table: "hard", ...denied };
  const keyRead = privateKeyContentRead(cmds);
  if (keyRead) {
    return hardVerdict({
      id: "key-read",
      what: `a command that exposes the content of ${keyRead}, a private-key file`,
      fix: "NEVER read or send private keys through the shell. Ask the user to run the step that needs the key.",
    });
  }
  const envSent = envSentOffMachine(cmds);
  if (envSent) {
    return hardVerdict({
      id: "env-upload",
      what: `a command that sends ${envSent}, an env file, off the machine`,
      fix: "NEVER send a .env file or its values off the machine.",
    });
  }
  const secretVar = secretVarSentOffList(cmds, (ctx && ctx.dirs) || []);
  if (secretVar) {
    return hardVerdict({
      id: "secret-var-upload",
      what: `a curl / wget call that would send the secret value of $${secretVar} off the machine, to a host that is not on the network allowlist`,
      fix: "NEVER send a secret value to a host that is not on the network allowlist. Ask the user to run the step that needs it.",
    });
  }
  const guard = (ctx && ctx.guard) || { mode: "chat", location: "feature" };
  const places = commandPlaces(cmds, { cwd: st.baseCwd, top: st.top });
  const hits = tierHits(cmds, guard.location, ctx, places);
  const rows = hits.map((h) => h.rule);
  const checks = sharedChecks(ctx);
  const tiers = hits.map((h) => hitTier(h, guard.location, checks));
  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
  if (ownerApply) {
    const other =
      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
      shellSecretRead(cmds) ||
      st.limit ||
      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
    if (other) {
      return hardVerdict({
        id: ownerApply.id,
        what: `${ownerApply.what} chained with another guarded command`,
        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
      });
    }
    const bkit = ownerBkitPath(ctx);
    const text = String(c).trim();
    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
      return hardVerdict({
        id: ownerApply.id,
        what: `${ownerApply.what} not in the standard form`,
        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
      });
    }
    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
    if (gap !== null) {
      return hardVerdict({
        id: ownerApply.id,
        what: ownerApply.what,
        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
      });
    }
  }
  const lostAt = tiers.indexOf("hard");
  if (lostAt >= 0) {
    // every hard hit is hard only because its checkout is unknown: committing would not help
    const unresolved = hits.every(
      (h, k) => tiers[k] !== "hard" || (h.target === null && !h.rule.always),
    );
    const lost = { id: rows[lostAt].id, what: rows[lostAt].what };
    if (unresolved) {
      return hardVerdict({
        ...lost,
        fix: "The guard cannot tell which checkout this acts on (a `cd`, `-C`, `GIT_DIR` or `GIT_WORK_TREE` it cannot resolve), so it counts as at risk. Run this git step as a call of its own, with a literal path to a folder that exists: `git -C /path/to/checkout ...`.",
      });
    }
    return hardVerdict({
      ...lost,
      fix: "NEVER run this while uncommitted or unpushed work could be lost. Commit or push it first.",
    });
  }
  if (st.limit === "depth" || st.limit === "command-size") {
    return hardVerdict({
      id: "analysis-limit",
      what: `a command whose analysis hit a limit (${st.limit}), so it could hide a guarded command`,
      fix: "Split it into shorter commands, each within three levels of nesting and 256 KiB.",
    });
  }
  // The parse limit, read before the edit analysis can add its own.
  const limit = st.limit;
  // A ledger or live-file write is hard even when a production or refused-once command runs beside it.
  const edits =
    typeof shellEditTargets === "function"
      ? { ...shellEditTargets(cmds, st, places), root: st.root }
      : null;
  const found = edits !== null && hasEditEvidence(edits);
  const written = edits
    ? st.written
    : cmds.flatMap((c) =>
        (c.fdRedirects || [])
          .filter((t) => !t.startsWith("&"))
          .map((t) => ({ path: path.resolve(st.baseCwd, t), removes: false })),
      );
  const roots = protectedRoots(ctx, st);
  const candidates = protectedCandidates(written, roots);
  const ledger = protectedWrite(candidates, roots, isLedgerTarget);
  if (ledger) {
    return hardVerdict({
      id: "ledger-write",
      what: protectedWhat(ledger, "a ledger file", "ledger files"),
      fix: "NEVER write a ledger file through the shell. Add rows with `bkit ledgers append`.",
    });
  }
  const live = protectedWrite(candidates, roots, isLiveFileTarget);
  if (live) {
    return hardVerdict({
      id: "live-file-write",
      what: protectedWhat(live, "a live hook or permission file", "live hook and permission files"),
      fix: "NEVER write a live hook or permission file through the shell. Ask the user to change it.",
    });
  }
  const production = rows.find((r) => r.tier === "production");
  if (production) {
    const id = production.id;
    const what = production.what || `${production.program} ${production.subcommands[0]}`;
    if (guard.mode === "chat" && PROMPTING_HOSTS.includes(host)) return { tier: "ask", id, what };
    return hardVerdict({
      id,
      what,
      fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
    });
  }
  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
  }
  const once = rows[tiers.indexOf("refuse-once")];
  if (once) {
    return {
      tier: "refuse-once",
      id: once.id,
      what: once.what || `${once.program} ${once.subcommands[0]}`,
    };
  }
  const secret = shellSecretRead(cmds);
  if (secret) {
    return {
      tier: "refuse-once",
      id: "secret-read",
      kind: "secret",
      what: `a shell read of ${secret.path}`,
      path: secret.path,
    };
  }
  if (limit) {
    return {
      tier: "refuse-once",
      id: limit === "deadline" ? "analysis-deadline" : "analysis-limit-once",
      what: `a command whose analysis hit a limit (${limit}), so it could hide a guarded command`,
    };
  }
  const offList = usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs);
  if (offList) {
    const fetched = {
      tier: "refuse-once",
      id: "fetch",
      kind: "fetch",
      what: "an outbound fetch to a host off the network allowlist",
    };
    return found ? { ...fetched, edits } : fetched;
  }
  return found ? { tier: "edit", edits } : null;
}
