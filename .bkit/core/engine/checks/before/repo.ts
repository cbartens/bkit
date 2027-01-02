// checks/before/repo.ts — repo preconditions: package.json present and parseable, a git repo,
// valid plan caps, a Task or legacy change issue form showing them, plans in task-block form, bkit on PATH.

import * as fs from "node:fs";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import type { ModuleFlag } from "../../cli.js";
import { detectMarkerStyle } from "../../install/managed-block.js";
import { parsePlanBlocks } from "../../commands/workflow/plan-blocks.js";
import { parseJson, readJsonFile } from "../../shared/json.js";
import {
  ASK_POINTS,
  AUTO_COMPACT_WINDOW_MAX,
  AUTO_COMPACT_WINDOW_MIN,
  CONFIG_DEFAULTS,
  ESCALATE_WORKFLOWS,
  SEEDED_ESCALATE_DEFAULTS,
  invalidAskSettings,
  invalidAutoCompactWindow,
  invalidBuildPublish,
  invalidEscalateSettings,
  invalidTaskCaps,
  isPlanAskPoint,
  limitKey,
  readBkitConfig,
  type TaskCaps,
} from "../../shared/settings.js";
import type { PreflightFinding } from "./index.js";
import { isCloudOrCi } from "./env.js";

// ---------------------------------------------------------------------------
// Blocker detectors
// ---------------------------------------------------------------------------

export function detectNoPackageJson(cwd: string): PreflightFinding | null {
  if (fs.existsSync(path.join(cwd, "package.json"))) return null;
  return {
    id: "no-package-json",
    severity: "blocker",
    detect: "package.json not found in the current directory.",
    action:
      "Run `npm init -y` to create a minimal package.json, or copy one from an existing project, then re-run `pnpm bkit install`.",
  };
}

export function detectMalformedPackageJson(cwd: string): PreflightFinding | null {
  const pkgPath = path.join(cwd, "package.json");
  if (!fs.existsSync(pkgPath)) return null;
  if (readJsonFile(pkgPath).ok) return null;
  return {
    id: "malformed-package-json",
    severity: "blocker",
    detect: "package.json exists but contains invalid JSON.",
    action:
      "Fix the JSON syntax error in package.json (run `node -e \"JSON.parse(require('fs').readFileSync('package.json','utf8'))\"` to locate the error), then re-run `pnpm bkit install`.",
  };
}

export function detectNotGitRepo(cwd: string, modules: Set<ModuleFlag>): PreflightFinding | null {
  if (!modules.has("core")) return null;
  if (fs.existsSync(path.join(cwd, ".git"))) return null;
  return {
    id: "not-git-repo",
    severity: "blocker",
    detect: "core install requested but .git/ directory not found — this is not a git repository.",
    action:
      "Run `git init` to initialise a git repo, then re-run. bkit installs into a git repository — its managed .gitignore/.gitattributes blocks require one (core is implicit; there is no --core flag to omit).",
  };
}

/**
 * Blocker for `bkit upgrade` only: no bkit install here. An install is recorded in
 * `.bkit/version`; one without that record still has bkit's managed block in
 * `.agents/rules.md`.
 */
export function detectNotInstalled(cwd: string): PreflightFinding | null {
  if (fs.existsSync(path.join(cwd, ".bkit", "version"))) return null;
  const rules = path.join(cwd, ".agents", "rules.md");
  if (fs.existsSync(rules) && detectMarkerStyle(fs.readFileSync(rules, "utf-8")) !== null) {
    return null;
  }
  return {
    id: "bkit-not-installed",
    severity: "blocker",
    detect: "bkit is not installed in the current directory: it has no .bkit/version.",
    action:
      "Run `pnpm bkit install --claude` (or another host: `--codex`, `--cursor`, `--antigravity`, `--opencode=<provider>`) to install it here. If bkit is installed in another directory, such as the repo root, run `pnpm bkit upgrade` there.",
  };
}

/**
 * Advisory: `package.json` `bkit.providers.autoCompactWindow` holds a value outside the integer range
 * 100,000-1,000,000. `readBkitConfig` falls back to the default `300000`.
 */
export function detectInvalidAutoCompactWindow(cwd: string): PreflightFinding | null {
  const bkit = bkitBlock(cwd);
  if (bkit === null) return null;
  const raw = (bkit.providers as { autoCompactWindow?: unknown } | null | undefined)
    ?.autoCompactWindow;
  if (!invalidAutoCompactWindow(raw)) return null;
  const min = AUTO_COMPACT_WINDOW_MIN.toLocaleString("en-US");
  const max = AUTO_COMPACT_WINDOW_MAX.toLocaleString("en-US");
  const fallback = CONFIG_DEFAULTS.autoCompactWindow;
  return {
    id: "bkit-auto-compact-window-invalid",
    severity: "advisory",
    detect: `package.json \`bkit.providers.autoCompactWindow\` is ${JSON.stringify(raw)}, which is not a whole number from ${min} to ${max}, so the default ${fallback} is used instead.`,
    action: `Set \`bkit.providers.autoCompactWindow\` in package.json to a whole number from ${min} to ${max}, or delete it to use the default ${fallback}.`,
  };
}

/**
 * Advisory: `package.json` `bkit.workflows.plan.tasks` holds a plan cap that is not an integer >= 1.
 * Each such key falls back to its default in `readBkitConfig`.
 */
export function detectInvalidTaskCaps(cwd: string): PreflightFinding | null {
  const workflows = bkitWorkflows(cwd);
  if (workflows === null) return null;
  const bad = invalidTaskCaps((workflows.plan as { tasks?: unknown } | null | undefined)?.tasks);
  if (bad.length === 0) return null;
  const caps = CONFIG_DEFAULTS.tasks;
  const keys = bad[0] === "tasks" ? (Object.keys(caps) as (keyof typeof caps)[]) : bad;
  const named = bad
    .map((k) => `\`bkit.workflows.plan.${k === "tasks" ? k : `tasks.${k}`}\``)
    .join(", ");
  return {
    id: "bkit-tasks-invalid",
    severity: "advisory",
    detect: `package.json ${named} is not a whole number of 1 or more, so the plan check uses the default instead.`,
    action: `Set each to a whole number of 1 or more in package.json, or delete it to keep the default: ${keys
      .map((k) => `\`bkit.workflows.plan.tasks.${k}\` (default ${caps[k as keyof typeof caps]})`)
      .join(", ")}.`,
  };
}

/**
 * Advisory: `package.json` `bkit.workflows.build.publish` holds a refused or invalid value.
 * `remote: false` is refused (a cloud run always publishes); a non-object block or a
 * non-boolean `local` falls back to its default. One finding per key.
 */
export function detectBuildPublish(cwd: string): PreflightFinding[] {
  const workflows = bkitWorkflows(cwd);
  if (workflows === null) return [];
  const out: PreflightFinding[] = [];
  const publish = (workflows.build as { publish?: unknown } | null | undefined)?.publish;
  if (
    publish !== null &&
    typeof publish === "object" &&
    !Array.isArray(publish) &&
    (publish as { remote?: unknown }).remote !== undefined &&
    (publish as { remote?: unknown }).remote !== true
  ) {
    out.push({
      id: "bkit-build-publish-remote",
      severity: "advisory",
      detect:
        "package.json `bkit.workflows.build.publish.remote` is not `true`, so a cloud or CI run still publishes.",
      action:
        "Delete `bkit.workflows.build.publish.remote` or set it to `true`; hold a local build with `bkit.workflows.build.publish.local` set to `false`.",
    });
  }
  const bad = invalidBuildPublish(workflows.build);
  if (bad.length > 0) {
    out.push({
      id: "bkit-build-publish-invalid",
      severity: "advisory",
      detect: `package.json ${bad.map((k) => `\`bkit.workflows.${k}\``).join(", ")} is not ${bad[0] === "build.publish.local" ? "a boolean" : "an object"}, so the default (publish) is used instead.`,
      action:
        "Set `bkit.workflows.build.publish.local` to `true` or `false`, or delete the block to keep the default (`true`).",
    });
  }
  return out;
}

const TASK_CAP_KEY = /`bkit\.workflows\.plan\.tasks\.(\w+)`/g;

/**
 * Each `bkit.workflows.plan.tasks.<key>` the text names with a `(default N)` after it, on the same
 * line and before the next named key.
 */
export function taskCapDefaultsNamed(text: string): { key: string; value: number }[] {
  const hits = [...text.matchAll(TASK_CAP_KEY)];
  return hits.flatMap((m, i) => {
    const from = m.index + m[0].length;
    const lineEnd = text.indexOf("\n", from);
    const end = Math.min(hits[i + 1]?.index ?? text.length, lineEnd === -1 ? text.length : lineEnd);
    const n = /\(default (\d+)\)/.exec(text.slice(from, end));
    return n ? [{ key: m[1]!, value: Number(n[1]) }] : [];
  });
}

const TASK_CAP_FORMS = [
  ".github/ISSUE_TEMPLATE/bkit-task.yml",
  ".github/ISSUE_TEMPLATE/bkit-change.yml",
] as const;

/**
 * Advisory: an adopted Task or legacy change issue form names a plan cap with a `(default N)`
 * that differs from the value `readBkitConfig` gives for that key.
 */
export function detectTaskCapFormStale(cwd: string): PreflightFinding | null {
  const caps = readBkitConfig(cwd).tasks;
  const isCap = (k: string): k is keyof TaskCaps => Object.hasOwn(caps, k);
  const staleByForm: Array<{ form: string; rows: Array<[keyof TaskCaps, number]> }> = [];
  for (const form of TASK_CAP_FORMS) {
    const file = path.join(cwd, form);
    if (!fs.existsSync(file)) continue;
    const stale = new Map<keyof TaskCaps, number>();
    for (const { key, value } of taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"))) {
      if (isCap(key) && caps[key] !== value) stale.set(key, value);
    }
    if (stale.size > 0) staleByForm.push({ form, rows: [...stale] });
  }
  if (staleByForm.length === 0) return null;
  const detect = staleByForm
    .map(
      ({ form, rows }) =>
        `${form} shows plan caps that differ from package.json: ${rows
          .map(([k, v]) => `\`bkit.workflows.plan.tasks.${k}\` (default ${v}) is ${caps[k]}`)
          .join(", ")}.`,
    )
    .join(" ");
  const edits = staleByForm
    .map(
      ({ form, rows }) =>
        `In ${form}, change the number in each "(default N)" after the key: ${rows
          .map(
            ([k, v]) =>
              `\`bkit.workflows.plan.tasks.${k}\` "(default ${v})" → "(default ${caps[k]})"`,
          )
          .join(", ")}.`,
    )
    .join(" ");
  const plural = staleByForm.length > 1 ? "the forms show" : "the form shows";
  return {
    id: "bkit-tasks-form-stale",
    severity: "advisory",
    detect,
    action: `${edits} Or set the key in package.json \`bkit.workflows.plan.tasks\` to the number ${plural}.`,
  };
}

/** `package.json` `bkit` as an object; null when the file or block is unusable. */
function bkitBlock(cwd: string): Record<string, unknown> | null {
  const read = readJsonFile(path.join(cwd, "package.json"));
  if (!read.ok) return null;
  const bkit = (read.value as { bkit?: unknown } | null)?.bkit;
  return bkit !== null && typeof bkit === "object" && !Array.isArray(bkit)
    ? (bkit as Record<string, unknown>)
    : null;
}

/** `package.json` `bkit.workflows` as an object; null when the file or block is unusable. */
function bkitWorkflows(cwd: string): Record<string, unknown> | null {
  const bkit = bkitBlock(cwd);
  if (bkit === null) return null;
  const workflows = bkit.workflows;
  return workflows !== null && typeof workflows === "object" && !Array.isArray(workflows)
    ? (workflows as Record<string, unknown>)
    : {};
}

/**
 * Advisory when a `bkit.workflows.<workflow>.<point>` block holds an `ask` that is not
 * true/false, a limit that is not a whole number of 1 or more, or is not an object. Each such
 * key falls back to its default in `readBkitConfig`.
 */
export function detectInvalidAskSettings(cwd: string): PreflightFinding | null {
  const workflows = bkitWorkflows(cwd);
  if (workflows === null) return null;
  const bad = invalidAskSettings(workflows);
  if (bad.length === 0) return null;
  const defaults = bad.map((k) => {
    const point = ASK_POINTS.find((p) => k === p || k.startsWith(`${p}.`))!;
    const d = CONFIG_DEFAULTS.asks[point];
    const fields = isPlanAskPoint(point)
      ? `"ask": ${d.ask}`
      : `"ask": ${d.ask}, "${limitKey(point)}": ${CONFIG_DEFAULTS.asks[point].max}`;
    return `\`bkit.workflows.${point}\` (default \`{ ${fields} }\`)`;
  });
  return {
    id: "bkit-ask-settings-invalid",
    severity: "advisory",
    detect: `package.json ${bad.map((k) => `\`bkit.workflows.${k}\``).join(", ")} is not valid (\`ask\` takes true or false, a limit a whole number of 1 or more), so the default is used instead.`,
    action: `Fix or delete each in package.json: ${[...new Set(defaults)].join(", ")}.`,
  };
}

/**
 * Advisory when a `bkit.workflows.<workflow>.escalate` block holds a non-object, a non-boolean
 * `ask`, or a `maxEscalate` that is not a whole number of 0 or more. Managed runs fail loudly on
 * invalid or missing escalate settings rather than falling back to a default.
 */
export function detectInvalidEscalateSettings(cwd: string): PreflightFinding | null {
  const workflows = bkitWorkflows(cwd);
  if (workflows === null) return null;
  const bad = invalidEscalateSettings(workflows);
  if (bad.length === 0) return null;
  const fixes = bad.map((k) => {
    const wf = ESCALATE_WORKFLOWS.find(
      (w) => k === `${w}.escalate` || k.startsWith(`${w}.escalate.`),
    )!;
    const d = SEEDED_ESCALATE_DEFAULTS[wf];
    return `\`bkit.workflows.${wf}.escalate\` (e.g. \`{ "ask": ${d.ask}, "maxEscalate": ${d.maxEscalate} }\`)`;
  });
  return {
    id: "bkit-escalate-settings-invalid",
    severity: "advisory",
    detect: `package.json ${bad.map((k) => `\`bkit.workflows.${k}\``).join(", ")} is not valid (\`ask\` takes true or false, \`maxEscalate\` a whole number of 0 or more), so managed runs will fail loudly.`,
    action: `Fix each in package.json: ${[...new Set(fixes)].join(", ")}.`,
  };
}

const PLAN_FILE = /^(.+)-plan\.md$/;

/** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
export function fidShipped(monthDir: string, fid: string): boolean {
  const file = path.join(monthDir, "logs", fid, "status.jsonl");
  if (!fs.existsSync(file)) return false;
  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .some((line) => {
      const row = parseJson(line);
      if (!row.ok || typeof row.value !== "object" || row.value === null) return false;
      const { type, workflow } = row.value as { type?: unknown; workflow?: unknown };
      return type === "workflow-done" && workflow === "ship";
    });
}

/**
 * Advisory: a `docs/plans/{YYYYMM}/{FID}-plan.md` whose FID has not shipped holds no task
 * blocks, so `/bkit-build` Step 3 converts it on the FID's next build. `archive/` and
 * `logs/` sit below the month folder and are not read.
 */
export function detectUnmarkedPlans(cwd: string): PreflightFinding | null {
  const plans = path.join(cwd, "docs", "plans");
  if (!fs.existsSync(plans)) return null;
  const unmarked: string[] = [];
  for (const month of fs.readdirSync(plans, { withFileTypes: true })) {
    if (!month.isDirectory()) continue;
    const monthDir = path.join(plans, month.name);
    for (const entry of fs.readdirSync(monthDir, { withFileTypes: true })) {
      const fid = entry.isFile() ? PLAN_FILE.exec(entry.name)?.[1] : undefined;
      if (fid === undefined) continue;
      const text = fs.readFileSync(path.join(monthDir, entry.name), "utf-8");
      if (parsePlanBlocks(text).tasks.length > 0 || fidShipped(monthDir, fid)) continue;
      unmarked.push(`docs/plans/${month.name}/${entry.name}`);
    }
  }
  if (unmarked.length === 0) return null;
  unmarked.sort();
  const one = unmarked.length === 1;
  return {
    id: "plan-task-markers-missing",
    severity: "advisory",
    detect: `${unmarked.length} ${one ? "plan has" : "plans have"} no task markers and will be converted to group and task blocks on the next \`/bkit-build\` of ${one ? "its" : "their"} FID: ${unmarked
      .map((p) => `\`${p}\``)
      .join(", ")}.`,
    action:
      "Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.",
  };
}

/**
 * Advisory: `bkit` is not on PATH.
 * bkit is a devDependency — without a shell alias, every invocation requires
 * `pnpm bkit <verb>` or `pnpm exec bkit <verb>`. Suggest the one-line alias.
 * Short-circuits in CI / cloud environments where the alias is irrelevant.
 */
export function detectBkitNotOnPath(): PreflightFinding | null {
  if (isCloudOrCi()) return null;
  const result = spawnSync("which", ["bkit"], { encoding: "utf-8" });
  if (result.status === 0 && result.stdout.trim()) return null;
  return {
    id: "bkit-not-on-path",
    severity: "advisory",
    detect:
      "`bkit` is not on PATH — commands must be run as `pnpm bkit <verb>` or `pnpm exec bkit <verb>`.",
    action:
      "[bkit] Add a shell alias so you can type `bkit <verb>` directly. Add to ~/.zshrc (or ~/.bashrc), then reload:\n\n" +
      "    alias bkit='pnpm bkit'\n" +
      "    source ~/.zshrc\n\n" +
      "For `bkit cursor` / `bkit opencode` (GUI app launchers), run from the repo root in\n" +
      "an external terminal (Terminal.app / iTerm2) — not from inside the running app.",
  };
}
