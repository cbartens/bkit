#!/usr/bin/env node
// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
/**
 * bkit-text-ceiling.mjs — #1028: one word ceiling per source of agent-read text
 * (`.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, `.bkit/core/.agents/rules.md`),
 * kept in a committed record.
 *   check   exit 1 when a total is above or below its ceiling, 0 when equal
 *   lower   rewrite both ceilings to the current totals; refuses when a total is above its ceiling;
 *           --worktree counts the *.md files on disk instead of the index, so unstaged edits need no git add
 *   update  --reason "<why>": rewrite both ceilings to the current totals, up or down.
 *           The first try writes nothing: it prints each old ceiling, change and new ceiling to
 *           show the owner, and the command to run after the owner's yes in chat, which adds
 *           --approved <source>=<new ceiling>,... ; refuses when those are not the current totals.
 *           Refuses when no total is above its ceiling, and names each other worktree of the repo
 *           whose total on disk is above its own record, with a cd command.
 *           --manager-issue <N> marks a raise the manager approves for issue N's in-scope wording:
 *           the words added are counted per issue in the record's managerRaises, and a raise that
 *           would take that count past 250 is refused
 * Counted text: check counts the *.md files on disk. Inside a git work tree, lower and update count
 *   them as staged in the index, name each file whose unstaged changes they leave out and each
 *   counted file whose staged change is not yet in HEAD, and refuse before any count while a
 *   counted *.md file is unmerged; outside one, they count disk.
 * A record the index holds unmerged is a conflict, whatever the file holds:
 *   check and update refuse it and name lower.
 *   lower refuses when the record is outside --root.
 *   lower reads index stages 1 (base), 2 (ours) and 3 (theirs) and refuses when one is missing or
 *   lacks a whole-number ceiling.
 *   Merge rule, only when git runs a merge or a rebase (no REVERT_HEAD or CHERRY_PICK_HEAD) and
 *   stage 3 is the record of that operation's own commit (MERGE_HEAD or REBASE_HEAD): each source
 *   may hold min(ours + theirs - base, max(ours, theirs)) words.
 *   A side without a ceiling for a source takes the other side's ceiling; a base without one takes
 *   the smaller of the two sides.
 *   Every other conflict (revert, cherry-pick with or without -n, git am, git apply -3, stash pop,
 *   merge --squash, checkout -m, any of these while a rebase is paused unless it replays REBASE_HEAD,
 *   anything unknown):
 *   min(ours, ours + theirs - base) words.
 *   managerRaises: a merge or rebase adds up what both sides added to each issue (ours + theirs -
 *   base); every other conflict takes min(ours, ours + theirs - base).
 *   A total at most that becomes the ceiling, with the reason of the higher side in a merge or
 *   rebase (ours on a tie) and of ours otherwise; above it, lower refuses. lower never runs git add.
 * Options: --root <dir> (default: repo root), --record <file> (default: scripts/gate/bkit-text-ceiling.json).
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * What each ceiling counts: every *.md file directly in `folder`, or the one `file`.
 * This order is the order of the printed rows and of the record's entries.
 */
const SOURCES = {
  rules: { file: ".bkit/core/.agents/rules.md" },
  prompts: { folder: ".bkit/core/prompts" },
  workflows: { folder: ".bkit/core/workflows" },
};
/** The path a source is named by in messages. */
const where = (source) => source.folder ?? source.file;
/** The git pathspec of the files a source counts. */
const pathspec = (source) =>
  source.folder ? `:(glob)${source.folder}/*.md` : `:(literal)${source.file}`;
/** True when the repo-relative `rel` is a file a source counts. */
const counted = (rel) =>
  Object.values(SOURCES).some((s) =>
    s.folder ? path.posix.dirname(rel) === s.folder && rel.endsWith(".md") : rel === s.file,
  );
const UPDATE = 'pnpm bkit:text:ceiling update --reason "<why>"';
/** The most words the manager may add to the ceilings for one issue. */
const MANAGER_CAP = 250;
const RAISE = `Only the owner approves a raise, except that in an active managed run the manager may approve one for in-scope wording, up to ${MANAGER_CAP} words per issue. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason`;
const RECORD_REL = "scripts/gate/bkit-text-ceiling.json";

class CeilingError extends Error {}

const countWords = (text) => text.split(/\s+/).filter(Boolean).length;

function listFiles(root, source) {
  if (source.file) {
    const p = path.join(root, source.file);
    if (!fs.existsSync(p)) return [];
    return [{ rel: source.file, words: countWords(fs.readFileSync(p, "utf-8")) }];
  }
  const { folder } = source;
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((n) => n.endsWith(".md"))
    .sort()
    .map((n) => ({
      rel: `${folder}/${n}`,
      words: countWords(fs.readFileSync(path.join(dir, n), "utf-8")),
    }));
}

/** Runs git in the repo that holds `root`, never one that the caller's GIT_* variables name. */
function git(root, args) {
  const env = { ...process.env };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  const r = spawnSync("git", args, {
    cwd: root,
    encoding: "utf-8",
    env,
    maxBuffer: 64 * 1024 * 1024,
  });
  return r.status === 0 ? r.stdout : null;
}

const names = (out) => out.split("\0").filter(Boolean);

/**
 * Inside a git work tree, a lister of one source's counted files as staged in the index,
 * with `unstaged` (changed on disk against the index after git's filters, or untracked) and
 * `uncommitted` (staged changes not in HEAD; every staged file before the first commit).
 * Refuses while a counted file is unmerged, before any count. Outside a work tree, null.
 */
function requireNoUnmergedText(root, command) {
  if (git(root, ["rev-parse", "--is-inside-work-tree"])?.trim() !== "true") return;
  const text = unmergedText(root);
  if (text.length > 0) {
    throw new CeilingError(
      `${command} refused: ${text.join(", ")} still unmerged; resolve the text conflicts first, because conflict markers would be counted as words. The record is unchanged.`,
    );
  }
}

function stagedLister(root, command) {
  if (git(root, ["rev-parse", "--is-inside-work-tree"])?.trim() !== "true") return null;
  requireNoUnmergedText(root, command);
  const read = (args) => {
    const out = git(root, args);
    if (out === null) {
      throw new CeilingError(`${command} refused: git ${args.join(" ")} failed in ${root}.`);
    }
    return out;
  };
  const head = git(root, ["rev-parse", "-q", "--verify", "HEAD"]) !== null;
  return (source) => {
    const spec = ["--", pathspec(source)];
    const files = names(read(["ls-files", "-z", "--cached", ...spec]))
      .sort()
      .map((rel) => ({ rel, words: countWords(read(["show", `:./${rel}`])) }));
    const unstaged = [
      ...names(read(["diff", "--relative", "--name-only", "-z", ...spec])),
      ...names(read(["ls-files", "-z", "--others", ...spec])),
    ];
    const uncommitted = head
      ? names(read(["diff", "--cached", "--relative", "--name-only", "-z", "HEAD", ...spec]))
      : files.map((f) => f.rel);
    return { files, unstaged, uncommitted };
  };
}

/** True when `root` is a shallow clone and `sha` is one of its shallow boundary commits. */
function isShallowBoundary(root, sha) {
  if (git(root, ["rev-parse", "--is-shallow-repository"])?.trim() !== "true") return false;
  const rel = git(root, ["rev-parse", "--git-path", "shallow"])?.trim();
  if (!rel) return false;
  const shallowFile = path.resolve(root, rel);
  if (!fs.existsSync(shallowFile)) return false;
  const boundaries = fs
    .readFileSync(shallowFile, "utf-8")
    .split(/\r?\n/)
    .map((l) => l.trim());
  return boundaries.includes(sha);
}

/** Files of one source that grew since the record's last commit; the five largest without one. */
function grownFiles(root, recordPath, files) {
  const rawSha = git(root, ["log", "-1", "--format=%H", "--", recordPath])?.trim();
  const sha = rawSha && !isShallowBoundary(root, rawSha) ? rawSha : null;
  let rows;
  if (sha) {
    rows = files.map((f) => {
      const old = git(root, ["show", `${sha}:${f.rel}`]);
      return { ...f, delta: f.words - (old === null ? 0 : countWords(old)) };
    });
    rows = rows.filter((r) => r.delta > 0);
  } else {
    rows = files.map((f) => ({ ...f, delta: f.words }));
  }
  return rows.sort((a, b) => b.delta - a.delta || a.rel.localeCompare(b.rel)).slice(0, 5);
}

const CONFLICT = Symbol("record in a merge conflict");

/** `recordPath` relative to `root` in git's `/` form, or null when it is outside `root`. */
function insideRel(root, recordPath) {
  const rel = path.relative(root, recordPath);
  if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return null;
  return rel.split(path.sep).join("/");
}

/** The record as `root` names it: relative when inside `root`, else absolute. */
const shownPath = (root, recordPath) => insideRel(root, recordPath) ?? recordPath;

/** Paths under `pathspecs` that the index of the repo at `root` holds unmerged; none outside a repo. */
function unmergedPaths(root, pathspecs) {
  const out = git(root, ["ls-files", "-u", "-z", "--", ...pathspecs]);
  if (out === null) return [];
  const paths = out
    .split("\0")
    .filter(Boolean)
    .map((l) => l.slice(l.indexOf("\t") + 1));
  return [...new Set(paths)];
}

/** Unmerged files the totals count. */
function unmergedText(root) {
  return unmergedPaths(root, Object.values(SOURCES).map(where)).filter(counted);
}

/**
 * True only when git runs a merge or a rebase and the record's stage 3 is that operation's own
 * incoming record: no REVERT_HEAD or CHERRY_PICK_HEAD, and stage 3 has the object id of the
 * record in MERGE_HEAD (a merge) or REBASE_HEAD (`rebase-merge/` or `rebase-apply/rebasing`;
 * `git am` writes `rebase-apply/applying`).
 */
function isMergeOrRebase(root, rel) {
  const id = (rev) => git(root, ["rev-parse", "-q", "--verify", rev])?.trim() || null;
  const exists = (name) => {
    const p = git(root, ["rev-parse", "--git-path", name])?.trim();
    return Boolean(p) && fs.existsSync(path.resolve(root, p));
  };
  if (id("REVERT_HEAD") || id("CHERRY_PICK_HEAD")) return false;
  const rebase = exists("rebase-merge") || exists("rebase-apply/rebasing");
  const incoming = rebase ? "REBASE_HEAD" : "MERGE_HEAD";
  if (!id(incoming)) return false;
  const stage3 = id(`:3:./${rel}`);
  return stage3 !== null && stage3 === id(`${incoming}:./${rel}`);
}

const validCeiling = (x) => Number.isSafeInteger(x) && x >= 0;

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    if (!(e instanceof SyntaxError)) throw e;
    return undefined;
  }
}

/**
 * The parsed record, null when absent, or CONFLICT when `allowConflict` and the index holds it
 * unmerged, whatever the file on disk holds.
 */
function loadRecord(root, recordPath, allowConflict) {
  const shown = shownPath(root, recordPath);
  if (unmergedPaths(root, [recordPath]).length > 0) {
    if (allowConflict) return CONFLICT;
    throw new CeilingError(
      `${shown} is in a merge conflict; resolve the text files, stage them with git add, then run: pnpm bkit:text:ceiling lower`,
    );
  }
  if (!fs.existsSync(recordPath)) return null;
  const parsed = parseJson(fs.readFileSync(recordPath, "utf-8"));
  if (parsed !== undefined) return parsed;
  throw new CeilingError(
    `${shown} is not valid JSON; restore it from a commit where it is valid, stage your text edits with git add, then run: pnpm bkit:text:ceiling lower`,
  );
}

/**
 * Settles a record the index holds unmerged. Each source may hold min(ours + theirs - base,
 * max(ours, theirs)) words in a merge or rebase, and min(ours, ours + theirs - base) otherwise.
 * A side without a ceiling for a source takes the other side's; a base without one takes the
 * smaller side's. Writes only when every total fits.
 */
function settleConflict(root, recordPath, ctx) {
  const shown = insideRel(root, recordPath);
  if (shown === null) {
    throw new CeilingError(
      `lower refused: ${recordPath} is outside the repository the script was pointed at (--root ${root}); the record is unchanged.`,
    );
  }
  const sides = {};
  for (const [side, stage] of [
    ["merge base", 1],
    ["ours", 2],
    ["theirs", 3],
  ]) {
    const text = git(root, ["show", `:${stage}:./${shown}`]);
    const rec = text === null ? undefined : parseJson(text);
    const valid =
      rec !== null &&
      typeof rec === "object" &&
      Object.keys(SOURCES).every((n) => rec[n] === undefined || validCeiling(rec[n]?.ceiling)) &&
      validRaises(rec.managerRaises);
    if (!valid) {
      throw new CeilingError(
        `lower refused: the ${side} side of ${shown} is missing or holds a ceiling or a managerRaises count that is not a whole number; the record is unchanged.`,
      );
    }
    sides[side] = rec;
  }
  const { "merge base": base, ours, theirs } = sides;
  const unheld = Object.keys(SOURCES).filter((n) => !ours[n] && !theirs[n]);
  if (unheld.length > 0) {
    throw new CeilingError(
      `lower refused: neither side of ${shown} holds a ceiling for ${unheld.join(", ")}; the record is unchanged.`,
    );
  }
  const merge = isMergeOrRebase(root, shown);
  const rec = {};
  const over = [];
  for (const name of Object.keys(SOURCES)) {
    const o = (ours[name] ?? theirs[name]).ceiling;
    const t = (theirs[name] ?? ours[name]).ceiling;
    const b = base[name]?.ceiling ?? Math.min(o, t);
    const sum = `ours ${o} + theirs ${t} - base ${b} = ${o + t - b}`;
    const allowed = merge ? Math.min(o + t - b, Math.max(o, t)) : Math.min(o, o + t - b);
    const how = merge
      ? `the smaller of ${sum} and the higher side ${Math.max(o, t)}`
      : `the smaller of ours ${o} and ${sum}`;
    const total = ctx.state[name].total;
    if (total > allowed) {
      over.push(
        `${name}: ${total} words is above the allowed ${allowed}, ${how}.\n` +
          `  Shorten the text, or ask for a raise. ${RAISE}`,
      );
    }
    const kept = (merge && t > o ? theirs[name] : ours[name]) ?? theirs[name] ?? ours[name];
    rec[name] = { ceiling: total, reason: typeof kept.reason === "string" ? kept.reason : "" };
  }
  if (over.length > 0) {
    const what = merge
      ? "the merged text is above what both sides of the merge allow"
      : "this conflict is not a merge or a rebase bringing in its own commit, and only a merge or a rebase carries a raise from the other side";
    throw new CeilingError(`lower refused: ${what}; the record is unchanged.\n${over.join("\n")}`);
  }
  const raises = {};
  for (const issue of Object.keys({ ...ours.managerRaises, ...theirs.managerRaises })) {
    const [b, o, t] = [base, ours, theirs].map((r) => r.managerRaises?.[issue] ?? 0);
    const count = merge ? o + t - b : Math.min(o, o + t - b);
    if (count > 0) raises[issue] = count;
  }
  writeRecord(recordPath, withRaises(rec, raises));
  return { shown, merge };
}

/** True for an absent managerRaises, or one whole number per issue. */
const validRaises = (raises) =>
  raises === undefined ||
  (raises !== null && typeof raises === "object" && Object.values(raises).every(validCeiling));

/** `rec` with `raises` as its managerRaises; without the key when no issue has a count. */
const withRaises = (rec, raises) =>
  Object.keys(raises ?? {}).length > 0 ? { ...rec, managerRaises: raises } : rec;

function writeRecord(recordPath, rec) {
  const ordered = {};
  const known = Object.keys(SOURCES).filter((n) => rec[n]);
  const other = Object.keys(rec)
    .filter((n) => !(n in SOURCES) && n !== "managerRaises")
    .sort();
  for (const k of [...known, ...other]) {
    ordered[k] = { ceiling: rec[k].ceiling, reason: rec[k].reason };
  }
  if (rec.managerRaises) ordered.managerRaises = rec.managerRaises;
  fs.mkdirSync(path.dirname(recordPath), { recursive: true });
  fs.writeFileSync(recordPath, `${JSON.stringify(ordered, null, 2)}\n`);
}

/**
 * `staged` names the command (lower, update) that counts the index inside a git work tree and the
 * files on disk outside one; without it, the files on disk.
 */
function load(root, recordPath, { allowConflict = false, staged, rejectUnmerged } = {}) {
  const record = loadRecord(root, recordPath, allowConflict);
  if (rejectUnmerged) requireNoUnmergedText(root, rejectUnmerged);
  const lister = staged ? stagedLister(root, staged) : null;
  const state = {};
  const empty = [];
  const noneStaged = [];
  const unstaged = [];
  const uncommitted = [];
  for (const [name, source] of Object.entries(SOURCES)) {
    const disk = listFiles(root, source);
    const listed = lister ? lister(source) : { files: disk, unstaged: [], uncommitted: [] };
    const { files } = listed;
    unstaged.push(...listed.unstaged);
    uncommitted.push(...listed.uncommitted);
    if (files.length === 0) (disk.length > 0 ? noneStaged : empty).push(where(source));
    state[name] = { files, total: files.reduce((a, f) => a + f.words, 0) };
  }
  return { record, state, empty, noneStaged, unstaged, uncommitted };
}

/** The notes of lower and update: unstaged changes left out, and counted changes not yet in HEAD. */
function noteStaged(ctx) {
  if (ctx.unstaged.length > 0) {
    console.log(
      `[bkit:text:ceiling] not counted, because only the staged text is counted: the unstaged changes in ${ctx.unstaged.join(", ")}. Stage them with git add to count them.`,
    );
  }
  if (ctx.uncommitted.length > 0) {
    console.log(
      `[bkit:text:ceiling] counted staged changes not yet committed: ${ctx.uncommitted.join(", ")}; the record holds only on a commit that carries them with the record.`,
    );
  }
}

function requireFolders(ctx) {
  const out = [];
  if (ctx.noneStaged.length > 0) {
    out.push(
      `${ctx.noneStaged.join(", ")} holds *.md files on disk but none staged; lower and update count the staged text, so stage them with git add, then run the command again.`,
    );
  }
  if (ctx.empty.length > 0) {
    out.push(
      `${ctx.empty.join(", ")} is missing or holds no *.md file; the ceiling cannot be counted. Restore it, or move the record's path with the text.`,
    );
  }
  if (out.length > 0) throw new CeilingError(out.join(" "));
}

function problems(root, recordPath, ctx) {
  const { record, state } = ctx;
  const out = [];
  let above = false;
  for (const name of Object.keys(SOURCES)) {
    const total = state[name].total;
    const ceiling = record?.[name]?.ceiling;
    if (typeof ceiling !== "number") {
      out.push(`${name}: no ceiling in ${recordPath}.`);
      above = true;
      continue;
    }
    if (total > ceiling) {
      above = true;
      const grown = grownFiles(root, recordPath, state[name].files)
        .map((f) => `    ${f.rel} (+${f.delta}, ${f.words} words)`)
        .join("\n");
      out.push(
        `${name}: ${total} words is above the ceiling of ${ceiling}, over the ceiling by ${total - ceiling} words. Files that grew most:\n${grown}\n` +
          `  Shorten the text, or ask for a raise. ${RAISE}`,
      );
    } else if (total < ceiling) {
      out.push(
        `${name}: ${total} words is below the ceiling of ${ceiling}. Stage the text edits with git add, then lower the ceiling in this change: pnpm bkit:text:ceiling lower`,
      );
    }
  }
  return { out, above };
}

function next(ctx, reasonFor) {
  const rec = {};
  for (const name of Object.keys(SOURCES)) {
    const old = ctx.record?.[name];
    const total = ctx.state[name].total;
    rec[name] = {
      ceiling: total,
      reason: old && old.ceiling === total ? old.reason : (reasonFor ?? old?.reason ?? ""),
    };
  }
  return withRaises(rec, ctx.record?.managerRaises);
}

/** `s` quoted for a POSIX shell. */
const shellQuote = (s) => `'${s.replaceAll("'", "'\\''")}'`;

/**
 * Other worktrees of the repo at `root` where a source's total on disk is above the ceiling in
 * that worktree's own record, with how far above; unreadable ones are left out.
 */
function worktreesAbove(root) {
  const out = git(root, ["worktree", "list", "--porcelain", "-z"]);
  if (out === null) return [];
  const self = fs.realpathSync(root);
  const found = [];
  for (const entry of names(out)) {
    if (!entry.startsWith("worktree ")) continue;
    const wt = entry.slice("worktree ".length);
    if (!fs.existsSync(wt) || fs.realpathSync(wt) === self) continue;
    let ctx;
    try {
      ctx = load(wt, path.join(wt, RECORD_REL));
    } catch (e) {
      if (e instanceof CeilingError) continue;
      throw e;
    }
    const over = Object.keys(SOURCES)
      .map((n) => ({ n, ceiling: ctx.record?.[n]?.ceiling, total: ctx.state[n].total }))
      .filter((r) => typeof r.ceiling === "number" && r.total > r.ceiling)
      .map((r) => `${r.n} +${r.total - r.ceiling}`);
    if (over.length > 0) found.push({ wt: fs.realpathSync(wt), over });
  }
  return found;
}

/** The refusal of an `update` that would raise nothing in `root`. */
function nothingToRaise(root, ctx, why) {
  const totals = Object.keys(SOURCES)
    .map((n) => `${n} ${ctx.state[n].total} of ${ctx.record[n].ceiling}`)
    .join(", ");
  const lines = [
    `update refused: nothing to raise in ${root}; no total is above its ceiling: ${totals} words. The record is unchanged.`,
  ];
  if (Object.keys(SOURCES).some((n) => ctx.state[n].total < ctx.record[n].ceiling)) {
    lines.push(
      "A total below its ceiling needs no owner: stage the text edits, then run: pnpm bkit:text:ceiling lower",
    );
  }
  const elsewhere = worktreesAbove(root);
  if (elsewhere.length > 0) {
    lines.push("Above its ceiling in another folder of this repository; run update there:");
    for (const { wt, over } of elsewhere) {
      lines.push(
        `  ${wt} (${over.join(", ")}):`,
        `    cd ${shellQuote(wt)} && pnpm bkit:text:ceiling update --reason ${shellQuote(why)}`,
      );
    }
  }
  return lines.join("\n");
}

/**
 * The write path of `update`. Refuses when no total is above its ceiling, and names any other
 * worktree of the repo where one is. Refuses with the counts and the command to run next unless
 * `approved` names every changed source's new ceiling. Returns one aligned line per source with its
 * old ceiling, the signed change and the new ceiling. With `managerIssue`, the words added also go
 * to that issue's managerRaises count, which may not pass MANAGER_CAP.
 */
export function updateCeilings({ root, record, reason, approved, managerIssue }) {
  const recordPath = path.resolve(record ?? path.join(root, RECORD_REL));
  const ctx = load(path.resolve(root), recordPath, { staged: "update" });
  noteStaged(ctx);
  requireFolders(ctx);
  const why = (reason ?? "").trim();
  if (!why) {
    throw new CeilingError(`update refused: a non-empty --reason is required. Usage: ${UPDATE}`);
  }
  const rising = Object.keys(SOURCES).filter((n) => {
    const old = ctx.record?.[n]?.ceiling;
    return typeof old !== "number" || ctx.state[n].total > old;
  });
  if (rising.length === 0) {
    throw new CeilingError(nothingToRaise(path.resolve(root), ctx, why));
  }
  if (managerIssue !== undefined && !/^[1-9][0-9]*$/.test(managerIssue)) {
    throw new CeilingError(
      `update refused: --manager-issue takes the issue number, not "${managerIssue}".`,
    );
  }
  const proposed = next(ctx, why);
  let counted = "";
  if (managerIssue !== undefined) {
    const raises = ctx.record?.managerRaises;
    if (!validRaises(raises)) {
      throw new CeilingError(
        "update refused: the record's managerRaises holds a count that is not a whole number; the record is unchanged.",
      );
    }
    const before = raises?.[managerIssue] ?? 0;
    const added = rising.reduce(
      (sum, n) => sum + ctx.state[n].total - (ctx.record?.[n]?.ceiling ?? 0),
      0,
    );
    counted = `Manager words for issue ${managerIssue}: ${before} + ${added} = ${before + added} of ${MANAGER_CAP}`;
    if (before + added > MANAGER_CAP) {
      throw new CeilingError(
        `update refused: the manager may add at most ${MANAGER_CAP} words per issue. ${counted}. The record is unchanged. Shorten the text, or ask the owner and run without --manager-issue.`,
      );
    }
    proposed.managerRaises = { ...raises, [managerIssue]: before + added };
  }
  const rows = Object.keys(SOURCES).map((n) => {
    const old = ctx.record?.[n]?.ceiling;
    const now = proposed[n].ceiling;
    const delta = typeof old === "number" ? now - old : null;
    return {
      name: `${n}:`,
      old: String(old ?? "none"),
      delta: delta === null ? "new" : `${delta < 0 ? "-" : "+"}${Math.abs(delta)}`,
      now: String(now),
    };
  });
  const width = (key) => Math.max(...rows.map((r) => r[key].length));
  const shown = rows
    .map(
      (r) =>
        `${r.name.padEnd(width("name"))} ceiling ${r.old.padStart(width("old"))} -> ` +
        `${r.delta.padStart(width("delta"))} -> ${r.now.padStart(width("now"))}`,
    )
    .join("\n");
  const counts = Object.keys(SOURCES)
    .filter((n) => ctx.record?.[n]?.ceiling !== proposed[n].ceiling)
    .map((n) => `${n}=${proposed[n].ceiling}`)
    .join(",");
  if (approved !== counts) {
    const cause = approved
      ? `the counts differ from the approved ones: approved ${approved}, now ${counts}`
      : "the owner approves the counts first";
    const issueFlag = managerIssue === undefined ? "" : ` --manager-issue ${managerIssue}`;
    throw new CeilingError(
      `update refused: ${cause}. The record is unchanged.\n${shown}\n${counted === "" ? "" : `${counted}\n`}` +
        `Show the owner these counts and ask for approval. In an active managed run, the manager may approve the counts for in-scope wording, up to ${MANAGER_CAP} words per issue, with --manager-issue <N>; a raise whose added wording all carries out an owner decision has no cap, passes no --manager-issue, and --reason names that decision. After approval (the owner's yes in chat, or the manager's), run:\n` +
        `  pnpm bkit:text:ceiling update --reason ${shellQuote(why)}${issueFlag} --approved ${counts}`,
    );
  }
  writeRecord(recordPath, proposed);
  return counted === "" ? shown : `${shown}\n${counted}`;
}

function main(argv) {
  const command = argv[0];
  const opt = (name) => {
    const i = argv.indexOf(`--${name}`);
    return i === -1 ? undefined : (argv[i + 1] ?? "");
  };
  const root = path.resolve(opt("root") ?? path.resolve(import.meta.dirname, "..", ".."));
  const recordPath = path.resolve(opt("record") ?? path.join(root, RECORD_REL));

  if (command === "check") {
    const ctx = load(root, recordPath);
    requireFolders(ctx);
    const { out } = problems(root, recordPath, ctx);
    if (out.length > 0) {
      out.push(
        "Check that each edited workflow, prompt or rules file follows the applicable rules in .bkit/authoring.md.",
      );
      console.error(`[bkit:text:ceiling] FAIL\n${out.join("\n")}`);
      process.exit(1);
    }
    console.log(
      `[bkit:text:ceiling] ok — ${Object.keys(SOURCES)
        .map((n) => `${n} ${ctx.state[n].total}`)
        .join(", ")}`,
    );
  } else if (command === "lower") {
    const worktree = argv.includes("--worktree");
    const ctx = load(root, recordPath, {
      allowConflict: true,
      staged: worktree ? undefined : "lower",
      rejectUnmerged: worktree ? "lower" : undefined,
    });
    noteStaged(ctx);
    requireFolders(ctx);
    if (ctx.record === CONFLICT) {
      const { shown, merge } = settleConflict(root, recordPath, ctx);
      const how = merge
        ? "settled from both sides of the merge"
        : "settled against this branch's own ceiling";
      console.log(`[bkit:text:ceiling] record ${how}; stage it with: git add ${shown}`);
      return;
    }
    const { above } = problems(root, recordPath, ctx);
    const grew = Object.keys(SOURCES).some(
      (n) =>
        typeof ctx.record?.[n]?.ceiling !== "number" || ctx.state[n].total > ctx.record[n].ceiling,
    );
    if (above || grew) {
      console.error(
        `[bkit:text:ceiling] lower refused: a total is above its ceiling or the record is missing. ${RAISE}`,
      );
      process.exit(1);
    }
    writeRecord(recordPath, next(ctx, undefined));
    console.log("[bkit:text:ceiling] ceilings lowered to the current totals");
  } else if (command === "update") {
    if (argv.some((arg) => arg.startsWith("--manager-issue="))) {
      throw new CeilingError(
        "update refused: write the issue number as its own argument, --manager-issue <N>.",
      );
    }
    const shown = updateCeilings({
      root,
      record: recordPath,
      reason: opt("reason"),
      approved: opt("approved"),
      managerIssue: opt("manager-issue"),
    });
    console.log(`[bkit:text:ceiling] ceilings updated to the current totals\n${shown}`);
  } else {
    console.error(
      "Usage: bkit-text-ceiling.mjs check|lower|update [--worktree] [--reason <why>] [--approved <counts>] [--manager-issue <N>] [--root <dir>] [--record <file>]",
    );
    process.exit(1);
  }
}

function isEntryScript() {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch (e) {
    if (e.code === "ENOENT") return false;
    throw e;
  }
}

if (isEntryScript()) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    if (!(e instanceof CeilingError)) throw e;
    console.error(`[bkit:text:ceiling] ${e.message}`);
    process.exit(1);
  }
}
