// Ledger rows written before `schema: 2` rewritten in place into the schema-2 shape
// (`docs/migrations.md`). Each line goes through `normalize`; a line that already
// carries `schema`, does not parse, or is not a JSON object stays byte-for-byte,
// so a second run changes nothing. Readers still normalize: a union merge can
// bring an old line back from a branch that predates the rewrite, beside its
// rewritten copy. The next run drops such a line instead of rewriting it twice.
import * as fs from "node:fs";
import * as path from "node:path";
import { parseJson } from "../shared/json.js";
import { pendingLedgerIntentsFor, withTargetLock } from "./status.js";
import { normalize } from "./telemetry.js";
/** Every repo ledger whose rows carry the shared top section (`.bkit/jsonl.md`). */
export const SCHEMA_LEDGERS = [
    ".bkit/stats.jsonl",
    ".bkit/friction.jsonl",
    ".bkit/issues.jsonl",
    "docs/decisions.jsonl",
    "docs/deferrals.jsonl",
    "docs/failures.jsonl",
    "docs/knowledge.jsonl",
];
/** True for a repo ledger path: append-only data, never a bkit-managed file. */
export const isSchemaLedger = (relPath) => SCHEMA_LEDGERS.includes(relPath.split(path.sep).join("/"));
/** A line's row when it is a JSON object, else undefined. */
function rowOf(body) {
    const parsed = parseJson(body);
    const row = parsed.ok ? parsed.value : undefined;
    return row !== null && typeof row === "object" && !Array.isArray(row)
        ? row
        : undefined;
}
/**
 * `text` with every pre-schema row rewritten; `rewritten` counts the lines changed.
 * A pre-schema row whose rewrite is already a schema line of `text` is dropped and
 * counted in `dropped`: it is that row's copy from an unmigrated branch.
 */
export function migrateLedgerText(text) {
    let rewritten = 0;
    let dropped = 0;
    const bodies = text.split("\n").map((line) => line.replace(/\r$/, ""));
    const present = new Set(bodies.filter((b) => rowOf(b)?.["schema"] !== undefined));
    const lines = text.split("\n").flatMap((line, i) => {
        const body = bodies[i] ?? "";
        if (body.trim() === "")
            return [line];
        const row = rowOf(body);
        if (row === undefined || row["schema"] !== undefined)
            return [line];
        const next = JSON.stringify(normalize(row));
        if (present.has(next)) {
            dropped++;
            return [];
        }
        rewritten++;
        return [next + line.slice(body.length)];
    });
    return { text: lines.join("\n"), rewritten, dropped };
}
/**
 * Rewrite (or drop, as {@link migrateLedgerText} does) the pre-schema rows of every {@link SCHEMA_LEDGERS} file under `root`;
 * with `dryRun`, only count them. Returns the files that have (or had) such rows,
 * with their line counts. Writes via temp file + rename, so an interrupted run
 * never leaves a torn ledger.
 */
export function migrateLedgers(root, dryRun) {
    const out = [];
    for (const file of SCHEMA_LEDGERS) {
        const abs = path.join(root, file);
        if (!fs.lstatSync(abs, { throwIfNoEntry: false })?.isFile())
            continue;
        const migrate = () => {
            const { text, rewritten, dropped } = migrateLedgerText(fs.readFileSync(abs, "utf-8"));
            if (rewritten + dropped === 0)
                return undefined;
            if (!dryRun) {
                // A pending ledger operation holds an offset into the current bytes: refuse to move them.
                const pending = pendingLedgerIntentsFor(root, file);
                if (pending.length > 0)
                    throw new Error(`${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`);
                const tmp = `${abs}.bkit-migrate.tmp`;
                fs.writeFileSync(tmp, text, "utf-8");
                fs.renameSync(tmp, abs);
            }
            return { file, rewritten, dropped };
        };
        // Read and rewrite under the target lock, so a row appended meanwhile is never dropped.
        const done = dryRun ? migrate() : withTargetLock(abs, migrate);
        if (done !== undefined)
            out.push(done);
    }
    return out;
}
const STATUS_LOG = /^docs\/plans\/[^/]+\/logs\/[^/]+\/status\.jsonl$/;
/** True for a run's `docs/plans/{month}/logs/{FID}/status.jsonl`: append-only data a migration may rewrite. */
export const isStatusLog = (relPath) => STATUS_LOG.test(relPath.split(path.sep).join("/"));
/**
 * `text` with every `decision-answer` row's old `by` rewritten: `headless` becomes
 * `worker`; `rerun` becomes `owner` with `why: "rerun"`. Any other line stays byte for
 * byte. An old row whose rewrite is already a line of `text` is dropped and counted in
 * `dropped`: it is that row's copy from an unmigrated branch.
 */
export function migrateStatusAnswerText(text) {
    let rewritten = 0;
    let dropped = 0;
    const rewrite = (row) => {
        if (row["type"] !== "decision-answer")
            return undefined;
        if (row["by"] === "headless")
            return JSON.stringify({ ...row, by: "worker" });
        if (row["by"] === "rerun")
            return JSON.stringify({ ...row, by: "owner", why: "rerun" });
        return undefined;
    };
    const raw = text.split("\n");
    const bodies = raw.map((line) => line.replace(/\r$/, ""));
    const present = new Set(bodies);
    const lines = raw.flatMap((line, i) => {
        const body = bodies[i] ?? "";
        if (body.trim() === "")
            return [line];
        const row = rowOf(body);
        const next = row === undefined ? undefined : rewrite(row);
        if (next === undefined)
            return [line];
        if (present.has(next)) {
            dropped++;
            return [];
        }
        rewritten++;
        return [next + line.slice(body.length)];
    });
    return { text: lines.join("\n"), rewritten, dropped };
}
/**
 * Rewrite (or drop, as {@link migrateStatusAnswerText} does) the old `decision-answer`
 * `by` values of every run status log under `root`; with `dryRun`, only count them.
 * Returns the files changed, by checkout-relative path. Writes via temp file + rename.
 */
export function migrateStatusLogs(root, dryRun) {
    const out = [];
    const plans = path.join(root, "docs", "plans");
    const dirs = (dir) => {
        try {
            return fs
                .readdirSync(dir, { withFileTypes: true })
                .filter((d) => d.isDirectory())
                .map((d) => d.name)
                .sort();
        }
        catch (err) {
            const code = err.code;
            if (code === "ENOENT" || code === "ENOTDIR")
                return [];
            throw err;
        }
    };
    for (const month of dirs(plans)) {
        for (const fid of dirs(path.join(plans, month, "logs"))) {
            const file = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
            const abs = path.join(root, file);
            if (!fs.lstatSync(abs, { throwIfNoEntry: false })?.isFile())
                continue;
            const migrate = () => {
                const { text, rewritten, dropped } = migrateStatusAnswerText(fs.readFileSync(abs, "utf-8"));
                if (rewritten + dropped === 0)
                    return undefined;
                if (!dryRun) {
                    const pending = pendingLedgerIntentsFor(root, file);
                    if (pending.length > 0)
                        throw new Error(`${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`);
                    const tmp = `${abs}.bkit-migrate.tmp`;
                    try {
                        fs.writeFileSync(tmp, text, { encoding: "utf-8", flag: "wx" });
                    }
                    catch (err) {
                        if (err.code === "EEXIST")
                            throw new Error(`${file}: temporary path ${tmp} already exists; remove it before migrating`);
                        throw err;
                    }
                    fs.renameSync(tmp, abs);
                }
                return { file, rewritten, dropped };
            };
            const done = dryRun ? migrate() : withTargetLock(abs, migrate);
            if (done !== undefined)
                out.push(done);
        }
    }
    return out;
}
