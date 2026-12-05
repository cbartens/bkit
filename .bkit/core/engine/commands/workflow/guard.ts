// commands/workflow/guard.ts — `bkit guard retries`: roll the guard's retry log up into friction.
//
// A refused-once command is retried by the agent and then runs. The guard hooks append one
// line per retry to `<git common dir>/bkit-outbox/guard/retries.jsonl`. This command lists the
// lines since a time and counts each line once into `.bkit/friction.jsonl`: one row per rule,
// keyed `guard-retry-{rule}`, carrying the count and never the command text.

import * as fs from "node:fs";
import * as path from "node:path";

import { appendFrictionRow, pinnedVersion } from "../../ledgers/journal.js";
import { withTargetLock } from "../../ledgers/status.js";
import { parseJson, readJsonFile } from "../../shared/json.js";
import { SCHEMA, mintTs, resolveRepoSlug } from "../../ledgers/telemetry.js";
import { CommandError, EXIT, outboxRoot, sessionCheckout, type CommandSpec } from "../lib.js";
import { replaceFile } from "./context.js";

/** One line of `retries.jsonl`, as the guard hooks write it. */
interface RetryLine {
  at: string;
  rule: string;
  [key: string]: unknown;
}

/** What one roll-up did: the lines it listed and the new retries it counted per rule. */
export interface GuardRollup {
  retries: RetryLine[];
  counted: Record<string, number>;
}

const RULE_KEY_LIMIT = 48;
const ISO_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

function parseSince(value: string): number {
  const ms = ISO_TIME.test(value) ? Date.parse(value) : Number.NaN;
  if (!Number.isFinite(ms)) {
    throw new CommandError(EXIT.USAGE, `--since "${value}" is not an ISO 8601 time with a zone`);
  }
  return ms;
}

function readRetries(file: string): RetryLine[] {
  if (!fs.existsSync(file)) return [];
  const rows: RetryLine[] = [];
  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
    if (line.trim() === "") continue;
    // A torn or foreign line is not a retry; skipped.
    const read = parseJson(line);
    if (!read.ok || typeof read.value !== "object" || read.value === null) continue;
    const row = read.value as Record<string, unknown>;
    if (typeof row["at"] === "string" && typeof row["rule"] === "string") {
      rows.push(row as RetryLine);
    }
  }
  return rows;
}

/** The counted lines: every index below `lines`, and each index in `extra` (all at or above it). */
interface Cursor {
  lines: number;
  extra: number[];
}

const isIndex = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n) && n >= 0;

function readCursor(file: string): Cursor {
  const none: Cursor = { lines: 0, extra: [] };
  if (!fs.existsSync(file)) return none;
  const read = readJsonFile(file);
  if (!read.ok || typeof read.value !== "object" || read.value === null) return none;
  const { lines, extra } = read.value as { lines?: unknown; extra?: unknown };
  if (!isIndex(lines)) return none;
  return {
    lines,
    extra: Array.isArray(extra) ? extra.filter((n): n is number => isIndex(n) && n >= lines) : [],
  };
}

const ruleKey = (rule: string) =>
  `guard-retry-${rule.replace(/[^a-z0-9-]/gi, "-").slice(0, RULE_KEY_LIMIT)}`;

function frictionFor(bookRoot: string, rule: string): Record<string, unknown> {
  const key = ruleKey(rule);
  return {
    schema: SCHEMA,
    ts: mintTs(),
    kind: "friction",
    key,
    repo: resolveRepoSlug(bookRoot) || "unknown/repo",
    bkit: { version: pinnedVersion(bookRoot) },
    by: { workflow: "utility", step: "guard-retries" },
    category: "permission-prompt",
    scope: "bkit-repo",
    severity: "LOW",
    summary: `The guard refused ${rule} once and the agent retried it`,
    description: `The guard refuses a ${rule} command once; an agent retried it and it ran. recurrenceCount counts those retries. The retry log in the git common dir's bkit-outbox/guard holds the commands.`,
    source: "orchestrator",
    status: "OPEN",
  };
}

/**
 * List the retries at or after `sinceMs` and count each retry line once into friction. The
 * cursor in `rollup.json` is `lines` (every line below it counted) plus `extra` (counted lines
 * above a line `sinceMs` left out); it moves past lines counted and lines whose `at` does not
 * parse (they can never be counted), and only after the
 * friction rows landed, under the lock on `rollup.json`.
 */
export function rollupGuardRetries(cwd: string, sinceMs: number): GuardRollup {
  const root = outboxRoot(cwd);
  if (root === null) throw new CommandError(EXIT.USAGE, "not inside a git repository");
  const dir = path.join(root, "guard");
  const retriesFile = path.join(dir, "retries.jsonl");
  const rollupFile = path.join(dir, "rollup.json");
  const bookRoot = sessionCheckout(cwd);
  if (!fs.existsSync(retriesFile)) return { retries: [], counted: {} };

  return withTargetLock(rollupFile, () => {
    const all = readRetries(retriesFile);
    const since = all.filter((r) => Date.parse(r.at) >= sinceMs);
    const cursor = readCursor(rollupFile);
    const done = new Set(cursor.extra);
    const counted: Record<string, number> = {};
    const fresh: number[] = [];
    for (let i = cursor.lines; i < all.length; i += 1) {
      if (done.has(i)) continue;
      const at = Date.parse(all[i]!.at);
      if (Number.isNaN(at)) {
        fresh.push(i);
        continue;
      }
      if (!(at >= sinceMs)) continue;
      counted[all[i]!.rule] = (counted[all[i]!.rule] ?? 0) + 1;
      fresh.push(i);
    }
    for (const [rule, amount] of Object.entries(counted)) {
      const res = appendFrictionRow(bookRoot, frictionFor(bookRoot, rule), { amount });
      if (!res.ok) throw new Error(`friction row for ${rule} not written: ${res.error}`);
    }
    if (fresh.length > 0) {
      for (const i of fresh) done.add(i);
      let lines = cursor.lines;
      while (done.has(lines)) {
        done.delete(lines);
        lines += 1;
      }
      const failed = replaceFile(
        rollupFile,
        `${rollupFile}.${process.pid}.tmp`,
        Buffer.from(`${JSON.stringify({ lines, extra: [...done].sort((a, b) => a - b) })}\n`),
      );
      if (failed !== undefined) throw new Error(`rollup cursor not written: ${failed}`);
    }
    return { retries: since, counted };
  });
}

export const guardCommand: CommandSpec = {
  noun: "guard",
  summary: "Roll the guard's refused-once retries up into friction rows.",
  verbs: {
    retries: {
      summary:
        "List the guard retries since a time and count each new retry once into .bkit/friction.jsonl, one row per rule.",
      use: "workflow",
      flags: [
        {
          name: "since",
          type: "string",
          required: true,
          help: "ISO 8601 time with a zone; earlier retries are neither listed nor counted",
        },
      ],
      output: {
        since: "The --since time as given",
        retries: "The retry lines at or after --since",
        counted: "Rule -> new retries counted into friction by this run",
      },
      run: (ctx) => {
        const since = String(ctx.flags.since);
        const rollup = rollupGuardRetries(ctx.cwd, parseSince(since));
        ctx.emit({ since, retries: rollup.retries, counted: rollup.counted });
        return EXIT.OK;
      },
    },
  },
};
