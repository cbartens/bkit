// bkit runtime detect|assert|row — which runtime this is, and what it may do.
//
// Four runtimes behave differently: a laptop, a GitHub Actions runner, a Cursor
// Cloud Agent, and a claude.ai cloud session. Detection maps env markers to a
// conservative DEFAULT capability table; only `runtimeGithubCli` is probed live
// (`gh auth status`). `runtimeDevPushes` is never probed: `git push --dry-run` sends
// no ref update, so a protected branch's hook never fires.
//
// Each command run is its own process, so nothing survives between workflow
// blocks. The durable record is the `runtime-resolved` row `row` writes once per
// run; later steps read it back with `assert` instead of re-probing.
//
// Detection, first match wins:
//   BKIT_RUNTIME=<enum>                    explicit override (invalid -> UNKNOWN)
//   <repo root>/.bkit/.runtime-cursor      CLOUD_CURSOR
//   any primitive neither truthy nor falsy UNKNOWN, least-capable, loud
//   CLAUDE_CODE_REMOTE truthy              CLOUD_CLAUDE
//   GITHUB_ACTIONS or CI truthy            GITHUB_ACTION
//   otherwise                              LOCAL
//
// `runtimeHeadless` (no human can reply into the session) is derived from `runtime`, never
// stored on the row.

import * as fs from "node:fs";
import * as path from "node:path";

import { parseStatusLines, statusTimestamp } from "../../ledgers/status.js";
import {
  CommandError,
  EXIT,
  git,
  parseWorktreeHolding,
  repoRoot,
  resolveFeatureWorktree,
  runTool,
  type CommandSpec,
  type FlagSpec,
  type FlagValue,
  type RunContext,
} from "../lib.js";

const EXIT_NO_STATUS = 3;
const FILE_FLAG: FlagSpec = {
  name: "file",
  type: "string",
  required: true,
  help: "path to status.jsonl (from `bkit status path`)",
};
const WORKFLOW_FLAG: FlagSpec = {
  name: "workflow",
  type: "string",
  required: true,
  help: "workflow name: design, plan, build, debug, ship",
};
const statusFile = (ctx: RunContext) => path.resolve(ctx.cwd, String(ctx.flags.file));
const str = (v: FlagValue) => (v === undefined ? undefined : String(v));

function readStatusEvents(file: string): ReadonlyArray<Record<string, unknown>> {
  if (!fs.existsSync(file)) throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
  const parsed = parseStatusLines(fs.readFileSync(file, "utf-8"), file);
  if ("line" in parsed)
    throw new CommandError(EXIT_NO_STATUS, `${file} line ${parsed.line} is ${parsed.problem}`);
  return parsed.rows;
}

export const RUNTIMES = [
  "LOCAL",
  "GITHUB_ACTION",
  "CLOUD_CLAUDE",
  "CLOUD_CURSOR",
  "UNKNOWN",
] as const;
export type Runtime = (typeof RUNTIMES)[number];

/** Exit code: status.jsonl has no `runtime-resolved` row (for --workflow, when given). */
export const EXIT_NO_RUNTIME_ROW = 4;
/** Exit code: the latest `runtime-resolved` row has a field that is not a valid literal. */
export const EXIT_UNRESOLVED = 5;

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Detection
// ---------------------------------------------------------------------------

/**
 * One detection primitive as true / false / ambiguous. Unset and an explicit
 * falsy literal (e.g. `CI=false`) both mean "not this runtime".
 */
export function normFlag(value: string | undefined): "true" | "false" | "ambiguous" {
  if (["true", "TRUE", "True", "1", "yes", "YES"].includes(value ?? "")) return "true";
  if (["", "false", "FALSE", "False", "0", "no", "NO"].includes(value ?? "")) return "false";
  return "ambiguous";
}

export interface RuntimeTable {
  runtime: Runtime;
  runtimeWorktrees: boolean;
  runtimeDevPushes: boolean;
  runtimeHeadless: boolean;
  runtimeGithubCli: boolean;
  runtimeGithubCliExit: number;
  runtimeGithubCliErr: string;
}

/** Classify the runtime from `env` and the repo root's Cursor marker. */
export function classify(env: NodeJS.ProcessEnv, root: string, log: (m: string) => void): Runtime {
  const override = env.BKIT_RUNTIME ?? "";
  if (override !== "") {
    if ((RUNTIMES as readonly string[]).includes(override)) return override as Runtime;
    log(
      `BKIT_RUNTIME='${override}' is not a valid runtime (${RUNTIMES.join(" | ")}) — defaulting runtime=UNKNOWN, least-capable`,
    );
    return "UNKNOWN";
  }
  // Cursor sets no variable that names a cloud session, so the `install` command in
  // .cursor/environment.json, which only its cloud Builds run, writes this gitignored marker.
  if (fs.existsSync(path.join(root, ".bkit", ".runtime-cursor"))) return "CLOUD_CURSOR";
  const cloud = normFlag(env.CLAUDE_CODE_REMOTE);
  const gha = normFlag(env.GITHUB_ACTIONS);
  const ci = normFlag(env.CI);
  if ([cloud, gha, ci].includes("ambiguous")) {
    log(
      `ambiguous detection primitives (CLAUDE_CODE_REMOTE='${env.CLAUDE_CODE_REMOTE ?? ""}' GITHUB_ACTIONS='${env.GITHUB_ACTIONS ?? ""}' CI='${env.CI ?? ""}') — defaulting runtime=UNKNOWN, least-capable`,
    );
    return "UNKNOWN";
  }
  if (cloud === "true") return "CLOUD_CLAUDE";
  if (gha === "true" || ci === "true") return "GITHUB_ACTION";
  return "LOCAL";
}

/**
 * Default capabilities per runtime. CLOUD_CURSOR matches GITHUB_ACTION on
 * purpose (isolated VM, real git, mints and pushes its own branch). A claude.ai
 * session gets neither: whether it may push dev can't be tested without making
 * that push, and a wrong guess strands the session on a dev checkout.
 */
const capable = (runtime: Runtime) =>
  runtime === "LOCAL" || runtime === "GITHUB_ACTION" || runtime === "CLOUD_CURSOR";

/** No human can reply into the session: a GitHub Actions run. */
const headless = (runtime: unknown) => runtime === "GITHUB_ACTION";

/**
 * `classify` for a process working in `cwd`, which may be a build worktree: the Cursor
 * marker sits in the main checkout (`repoRoot`), as `runtime detect` reads it. Outside a
 * git repo the marker is looked for under `cwd`.
 */
export function classifyAt(cwd: string): Runtime {
  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
  return classify(process.env, common ? path.dirname(common) : cwd, () => undefined);
}

/** Whether a process working in `cwd` runs headless, classified like `runtime detect`. */
export const headlessRun = (cwd: string): boolean => headless(classifyAt(cwd));

/** The full table: classification, default capabilities, and the one live gh probe. */
export function detect(cwd: string, root: string, log: (m: string) => void): RuntimeTable {
  const runtime = classify(process.env, root, log);
  const gh = runTool("gh", ["auth", "status"], cwd);
  const lines = gh.stderr.split("\n").filter((l) => l.trim() !== "");
  const err = gh.found ? (lines[lines.length - 1] ?? "") : gh.stderr;
  const ok = gh.status === 0;
  if (!ok) log(`gh-preflight: runtimeGithubCli=false (exit=${gh.status} err='${err}')`);
  return {
    runtime,
    runtimeWorktrees: capable(runtime),
    runtimeDevPushes: capable(runtime),
    runtimeHeadless: headless(runtime),
    runtimeGithubCli: ok,
    runtimeGithubCliExit: gh.status,
    runtimeGithubCliErr: err,
  };
}

export { parseWorktreeHolding, resolveFeatureWorktree };

/** Where the feature's work happens: a registered linked worktree, a minted worktree, or the checkout itself (adopt). */
export const worktreePath = (root: string, fid: string, worktrees: boolean) =>
  worktrees ? resolveFeatureWorktree(root, fid) : root;

/** The `runtime-resolved` status.jsonl row. */
export function runtimeRow(
  table: RuntimeTable,
  opts: { workflow: string; at: string; baseSha: string },
): Record<string, unknown> {
  return {
    type: "runtime-resolved",
    workflow: opts.workflow,
    at: opts.at,
    runtime: table.runtime,
    runtimeWorktrees: table.runtimeWorktrees,
    runtimeDevPushes: table.runtimeDevPushes,
    runtimeGithubCli: table.runtimeGithubCli,
    runtimeGithubCliExit: table.runtimeGithubCliExit,
    runtimeGithubCliErr: table.runtimeGithubCliErr,
    baseSha: opts.baseSha,
  };
}

/** Every field of a read-back row that is not a valid literal; empty = resolved. */
export function unresolvedFields(row: Record<string, unknown>): string[] {
  const bad: string[] = [];
  if (!(RUNTIMES as readonly unknown[]).includes(row.runtime)) bad.push("runtime");
  for (const key of ["runtimeWorktrees", "runtimeDevPushes", "runtimeGithubCli"]) {
    if (typeof row[key] !== "boolean") bad.push(key);
  }
  return bad;
}

// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------

const TABLE_OUTPUT = {
  runtime: RUNTIMES.join(" | "),
  runtimeWorktrees: "may mint git worktrees (default per runtime)",
  runtimeDevPushes: "may push dev (a default, never probed)",
  runtimeHeadless: "no human can reply into the session (GITHUB_ACTION only); derived from runtime",
  runtimeGithubCli: "gh auth status succeeded",
  runtimeGithubCliExit: "gh auth status exit code (127 when gh is not on PATH)",
  runtimeGithubCliErr: "last non-empty line of gh auth status stderr",
};

const FID_FLAG: FlagSpec = {
  name: "fid",
  type: "string",
  required: true,
  help: "feature id, for worktreePath",
};

export const runtimeCommand: CommandSpec = {
  noun: "runtime",
  summary:
    "Detect the runtime and its default capabilities; write and read the runtime-resolved row.",
  verbs: {
    detect: {
      summary: "Classify the runtime, its default capabilities, gh auth, and the worktree path.",
      use: "by-hand",
      flags: [FID_FLAG],
      output: {
        ...TABLE_OUTPUT,
        worktreePath:
          "registered linked worktree holding feat/<fid>, else <repo root>/.worktrees/<fid> when worktrees are allowed, else the repo root",
      },
      run: (ctx) => {
        const root = repoRoot(ctx.cwd);
        const table = detect(ctx.cwd, root, ctx.log);
        ctx.emit({
          ...table,
          worktreePath: worktreePath(root, String(ctx.flags.fid), table.runtimeWorktrees),
        });
        return EXIT.OK;
      },
    },
    row: {
      summary: "Detect, then build the runtime-resolved row (and append it with --file).",
      use: "workflow",
      flags: [
        WORKFLOW_FLAG,
        {
          name: "base-sha",
          type: "string",
          help: "merge-base the design/plan worktree branched from (git merge-base origin/dev HEAD)",
        },
        { ...FILE_FLAG, required: false, help: "status.jsonl to append the row to" },
      ],
      output: {
        row: "the runtime-resolved row",
        file: "where it was appended (null without --file)",
      },
      run: (ctx) => {
        const file = ctx.flags.file === undefined ? null : statusFile(ctx);
        const row = writeRuntimeRow(
          ctx.cwd,
          { workflow: String(ctx.flags.workflow), baseSha: str(ctx.flags.baseSha) ?? "", file },
          ctx.log,
        );
        ctx.emit({ row, file });
        return EXIT.OK;
      },
    },
    assert: {
      summary: "Read back the latest runtime-resolved row and fail unless every field is resolved.",
      use: "workflow",
      flags: [
        FILE_FLAG,
        { ...WORKFLOW_FLAG, required: false, help: "only rows written by this workflow" },
      ],
      output: {
        ...TABLE_OUTPUT,
        baseSha: "the row's baseSha (empty when the caller set none)",
        workflow: "workflow that wrote the row",
        at: "when the row was written",
      },
      exitCodes: {
        [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
        [EXIT_NO_RUNTIME_ROW]: "no runtime-resolved row (for --workflow, when given)",
        [EXIT_UNRESOLVED]: "the latest row has a field that is not a valid literal",
      },
      run: (ctx) => {
        const { code, out } = assertRuntime(statusFile(ctx), str(ctx.flags.workflow), ctx.log);
        if (out !== null) ctx.emit(out);
        return code;
      },
    },
  },
};

/** The latest `runtime-resolved` row, limited to `workflow` when given; undefined with none. */
export function latestRuntimeRow(
  events: ReadonlyArray<Record<string, unknown>>,
  workflow?: string,
): Record<string, unknown> | undefined {
  const rows = events
    .filter((r) => r.type === "runtime-resolved")
    .filter((r) => workflow === undefined || r.workflow === workflow);
  return rows[rows.length - 1];
}

/** Detect and build the runtime-resolved row, appended to `file` when given. */
export function writeRuntimeRow(
  cwd: string,
  input: { workflow: string; baseSha: string; file: string | null },
  log: (m: string) => void,
): Record<string, unknown> {
  const at = statusTimestamp();
  if (input.workflow === "") throw new CommandError(EXIT.USAGE, "--workflow must be non-empty");
  const row = runtimeRow(detect(cwd, repoRoot(cwd), log), {
    workflow: input.workflow,
    at,
    baseSha: input.baseSha,
  });
  if (input.file !== null) {
    if (!fs.existsSync(path.dirname(input.file))) {
      throw new CommandError(
        EXIT.USAGE,
        `log directory ${path.dirname(input.file)} does not exist`,
      );
    }
    fs.appendFileSync(input.file, `${JSON.stringify(row)}\n`);
  }
  return row;
}

/** Read back the latest runtime-resolved row; `out` is null when it is missing or unresolved. */
export function assertRuntime(
  file: string,
  workflow: string | undefined,
  log: (m: string) => void,
): { code: number; out: Record<string, unknown> | null } {
  const row = latestRuntimeRow(readStatusEvents(file), workflow);
  if (!row) {
    log(
      `no runtime-resolved row${workflow ? ` for ${workflow}` : ""} — Step 1 never recorded the runtime`,
    );
    return { code: EXIT_NO_RUNTIME_ROW, out: null };
  }
  const bad = unresolvedFields(row);
  if (bad.length > 0) {
    for (const key of bad) {
      log(`${key} is UNRESOLVED (got ${JSON.stringify(row[key] ?? "")}) — never default it`);
    }
    return { code: EXIT_UNRESOLVED, out: null };
  }
  return {
    code: EXIT.OK,
    out: {
      runtime: row.runtime,
      runtimeWorktrees: row.runtimeWorktrees,
      runtimeDevPushes: row.runtimeDevPushes,
      runtimeHeadless: headless(row.runtime),
      runtimeGithubCli: row.runtimeGithubCli,
      runtimeGithubCliExit:
        typeof row.runtimeGithubCliExit === "number" ? row.runtimeGithubCliExit : null,
      runtimeGithubCliErr:
        typeof row.runtimeGithubCliErr === "string" ? row.runtimeGithubCliErr : "",
      baseSha: typeof row.baseSha === "string" ? row.baseSha : "",
      workflow: row.workflow ?? null,
      at: row.at ?? null,
    },
  };
}
