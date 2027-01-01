import { isUtf8 } from "node:buffer";
import * as fs from "node:fs";
import * as path from "node:path";
import { tsCompare } from "../../ledgers/status.js";
import { CommandError } from "../lib.js";
import { checkoutRoot } from "./review-findings.js";
import { EXIT_NO_STATUS, readRuns } from "./status.js";
import { isResumable, WORKFLOW_STEPS } from "./step-table.js";
import { stepProgress } from "./steps.js";
/** Whether there is a log at `file`; exit 3 when it cannot be read or is not UTF-8. */
function hasLog(file) {
    let bytes;
    try {
        bytes = fs.readFileSync(file);
    }
    catch (error) {
        const code = error instanceof Error && "code" in error ? error.code : undefined;
        if (code === "ENOENT" || code === "ENOTDIR")
            return false;
        throw new CommandError(EXIT_NO_STATUS, `${file} is unreadable`);
    }
    if (!isUtf8(bytes))
        throw new CommandError(EXIT_NO_STATUS, `${file} is not valid UTF-8`);
    return true;
}
/** The time of a run's newest step row, or of its start without one. */
const lastRowAt = (run) => run.steps.at(-1)?.at ?? run.startedAt;
/**
 * The progress line of the newest finished step of the run in `file` with the newest start or step
 * row, or null without one.
 * A setup step's line stands only when no other step is done, because a resume runs setup again.
 */
export function latestProgress(file) {
    if (!hasLog(file))
        return null;
    const run = readRuns(file)
        .filter((item) => isResumable(item.workflow))
        .sort((a, b) => tsCompare(lastRowAt(a), lastRowAt(b)))
        .at(-1);
    if (run === undefined || !isResumable(run.workflow))
        return null;
    const table = WORKFLOW_STEPS[run.workflow];
    const done = run.steps.filter((s) => s.status === "DONE" && table.some((t) => t.step === s.step));
    const row = done.filter((s) => table.find((t) => t.step === s.step)?.setup !== true).at(-1) ?? done.at(-1);
    if (row === undefined)
        return null;
    // The plan is read from the checkout that holds the log, wherever the caller stands.
    const line = stepProgress(checkoutRoot(path.dirname(file)), {
        file,
        workflow: run.workflow,
        step: row.step,
        attempt: row.attempt,
        group: row.group,
        artifacts: row.artifacts,
        extras: { ...row },
        commit: "none",
    }, undefined, run.steps.slice(0, run.steps.indexOf(row)));
    return line ?? null;
}
