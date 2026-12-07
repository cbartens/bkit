// install/project-docs.ts — the ten project documents bkit recommends (`docs/architecture.md` …
// `docs/setup.md`): the topic catalog, the legacy-starter digests, the ownership migration for a
// document an older release installed as a managed block, and the `Project Documents` index
// (`.agents/docs.md`, below the closing `bkit:end`) that lists the project's own copies.
//
// The starters ship in `.bkit/templates/docs/`; the project copies a starter to `docs/` and owns
// it. Nothing here creates a project document. Every write is one of two surgical edits: removing
// the exact ownership-wrapper lines of a legacy managed document, or inserting a table row into
// `Project Documents`. Anything ambiguous or unsafe is left byte-for-byte and reported.

import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { LOG_PREFIX } from "../shared/log-prefix.js";
import { getTemplatesRoot } from "../shared/package-roots.js";
import { findLineAnchoredMarkers, stripManagedWrapper } from "./managed-block.js";
import type { WrapperProblem } from "./managed-block.js";

// ---------------------------------------------------------------------------
// Topic catalog
// ---------------------------------------------------------------------------

/** Automatically registered topics, in the adoption order from .bkit/templates.md. */
export const PROJECT_DOC_TOPICS = [
  "technology",
  "design",
  "architecture",
  "setup",
  "security",
  "testing",
  "observability",
  "data-schema",
  "deployments",
  "noise",
] as const;

export type ProjectDocTopic = (typeof PROJECT_DOC_TOPICS)[number];

interface TopicInfo {
  /** Phase cells in the order Design, Plan, Build, Debug, Ship. */
  phases: readonly [string, string, string, string, string];
  scope: string;
}

const TOPIC_INFO: Record<ProjectDocTopic, TopicInfo> = {
  architecture: {
    phases: ["●", "●", "●", "○", "○"],
    scope:
      "How the system is built and where it runs: runtimes, package boundaries, file placement and environments.",
  },
  technology: {
    phases: ["●", "●", "○", "○", "○"],
    scope:
      "Which frameworks, libraries and styling systems the project uses, and the coding conventions a reviewer enforces. Why a choice was made goes in `decisions.jsonl`.",
  },
  security: {
    phases: ["●", "●", "●", "○", "○"],
    scope:
      "Authentication, authorization, input validation, rate limiting, secrets management and PII handling.",
  },
  "data-schema": {
    phases: ["○", "○", "●", "○", "○"],
    scope:
      "The active production schema: tables, fields, access policies, indices, functions and triggers.",
  },
  testing: {
    phases: ["○", "●", "●", "●", "—"],
    scope:
      "Testing strategy: tier boundaries, framework choices, naming conventions and the CI lane graph.",
  },
  deployments: {
    phases: ["○", "○", "○", "●", "●"],
    scope:
      "Deployment and CI/CD: environments, release path, secrets, branch protection, run-level tiers and rollback.",
  },
  observability: {
    phases: ["○", "○", "●", "●", "○"],
    scope:
      "Logging architecture, correlation tracing, telemetry pipelines, error tracking and alerts.",
  },
  design: {
    phases: ["○", "○", "○", "—", "—"],
    scope:
      "The project's design system: tokens, typography, spacing and layout, components and accessibility rules.",
  },
  noise: {
    phases: ["—", "—", "○", "●", "○"],
    scope:
      "Intentional signal downgrades: log levels, error-tracker archives and mutes, and alert thresholds, each with its trigger and reason.",
  },
  setup: {
    phases: ["—", "—", "○", "○", "—"],
    scope:
      "How a developer sets up and runs the project locally: prerequisites, first-time setup, environment variables, local services, everyday commands and troubleshooting.",
  },
};

/** The recommended repo-relative path of a topic's project document. */
export function projectDocPath(topic: ProjectDocTopic): string {
  return `docs/${topic}.md`;
}

/** Repo-relative path of the document index that holds the `Project Documents` table. */
export const PROJECT_INDEX_PATH = ".agents/docs.md";

/** Repo-relative path of a topic's starter copy under the consumer's `.bkit/`. */
export function starterPath(topic: ProjectDocTopic): string {
  return `.bkit/templates/docs/${topic}.md`;
}

/** The topic a repo-relative path is the recommended document of, or null. */
export function topicOfPath(rel: string): ProjectDocTopic | null {
  return PROJECT_DOC_TOPICS.find((t) => projectDocPath(t) === rel) ?? null;
}

// ---------------------------------------------------------------------------
// Legacy starter digests
//
// Releases up to 6.1.x installed these ten documents as managed blocks. Digests of that shipped
// text let a later check tell an untouched legacy starter from a document the project wrote.
//
//   Source revision : `.bkit/shared/docs/<topic>.md` as committed at 45f4254bd.
//   Rendering rules : install rendered `{{BKIT_MANAGED_MARKER}}` into the `bkit:managed` notice
//                     line and `{{DEFAULT_BRANCH}}` into the default branch (`main` here). The
//                     other `{{...}}` text in the sources is prose and stayed literal.
//   Normalization   : see `normalizeLegacyText`. Digests cover text a project may not have
//                     touched, never the ownership lines, line endings or blank-line runs.
//
// A copy rendered with another default branch does not match, so it reads as "differs", which
// callers treat as a candidate for assessment, never as proof of content.
// ---------------------------------------------------------------------------

/** Commit the legacy starter text was read from. */
export const LEGACY_STARTER_SOURCE_REVISION = "45f4254bd";

const LEGACY_NOTICE_RE =
  /^<!-- bkit:managed v\S+ — (?:.* — )?do (?:not|NOT) edit; run `bkit upgrade` to refresh -->$/;

const BRANCH = "[A-Za-z0-9._/-]+";
/** The contexts the shipped starters render the project's default branch into. */
const BRANCH_CONTEXTS: ReadonlyArray<[RegExp, string]> = [
  [new RegExp(`(\`dev\`\\s*(?:/|or)\\s*\`)${BRANCH}(\`)`, "g"), "$1main$2"],
  [new RegExp(`(push to \`)${BRANCH}(\`)`, "g"), "$1main$2"],
  [new RegExp(`(refs/heads/)${BRANCH}(')`, "g"), "$1main$2"],
  [new RegExp(`((?:On|queues on) \`)${BRANCH}(\`)`, "g"), "$1main$2"],
];
/** A rendered default branch in a starter's known contexts, replaced by `main`. */
function anyBranch(line: string): string {
  let out = line;
  for (const [re, to] of BRANCH_CONTEXTS) out = out.replace(re, to);
  return out;
}

/**
 * Normalize a document for comparison with a legacy starter: LF line endings, the former
 * ownership lines (`bkit:start`, `bkit:end`, the `bkit:managed` notice and the unrendered
 * `{{BKIT_MANAGED_MARKER}}` token) dropped, the default-branch token rendered as `main`,
 * leading and trailing whitespace trimmed per line, runs of inner spaces and tabs collapsed to one
 * space and runs of blank lines collapsed.
 */
export function normalizeLegacyText(text: string): string {
  const kept: string[] = [];
  for (const raw of text.replace(/\r\n?/g, "\n").split("\n")) {
    const line = anyBranch(raw.replace(/\{\{DEFAULT_BRANCH\}\}/g, "main"))
      .replace(/[ \t]+/g, " ")
      .trim();
    if (line === "<!-- bkit:start -->" || line === "<!-- bkit:end -->") continue;
    if (line === "{{BKIT_MANAGED_MARKER}}" || LEGACY_NOTICE_RE.test(line)) continue;
    kept.push(line);
  }
  return kept
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** sha256 of the normalized text. */
export function legacyDigest(text: string): string {
  return crypto.createHash("sha256").update(normalizeLegacyText(text)).digest("hex");
}

/** Digest of each topic's normalized legacy starter. */
export const LEGACY_STARTER_DIGESTS: Readonly<Record<ProjectDocTopic, string>> = {
  architecture: "b949b773e10f9d0a797189c942a5884a4c971805da43520883138118226ad845",
  technology: "723fd7fa4c001c1c3d562bd9de18f9830df3beebdcd45b54afeee159ce7bf2f0",
  security: "e125a3c7de63b5bb20a3a43b09b7381125339f8f0a5bafc597f6a146b27b04a1",
  "data-schema": "2cd1f2eedc508af1d609ce5b53b0e1836cc33c8fd4e67fb2ad4c821f83043c5f",
  testing: "1bfcabad6ebf8bb0a73ec0871f0d2e38ffd807fad8bb56bb3a5504ad3ffc254c",
  deployments: "dc2c717eab87bd46b44b45ee7b2563ddd25e4a4f91326c403a6d7394ef2c5cc8",
  observability: "bebf67757c55db829ed4c429cefadf28b31175361f40e253b014d50e73dd5a65",
  design: "2e680b2857679af9672b1112cf06d7e1282c75c739e36428e49cf13be33bfc92",
  noise: "64ddcda2d9ee14efbe1a210c1f5177e6cc4dfa10417d410825d8765628307773",
  setup: "174b5a0143c96470ee5c5e2bbe7b5f38d904ec98ba4fb27892b2b5030cfcd75e",
};

/** Digests of every released shipped starter text per topic (each tag that installed .bkit/shared/docs/) plus the recorded revision. */
export const LEGACY_STARTER_DIGEST_HISTORY: Readonly<Record<ProjectDocTopic, readonly string[]>> = {
  architecture: [
    "cba1e5a333c26b5a797c6b73aa1efd6d0d4644372482e5d8a697b34708257ac0",
    "1e52e99285ebe88454253965fedd92efad7e2c5fbfd95062f9dfecf77ac8995b",
    "b949b773e10f9d0a797189c942a5884a4c971805da43520883138118226ad845",
  ],
  technology: [
    "75446a8a702c822dfdfb24593c4807d30b0291e1e116b664ba7031f9af0530ba",
    "d8167d2e9ce3b1ab18fdeecf5f5b9480e4cac7361a9e7ace7e135ff4ec43f3a4",
    "723fd7fa4c001c1c3d562bd9de18f9830df3beebdcd45b54afeee159ce7bf2f0",
  ],
  security: [
    "be84dc3b19cc34a13cdfc58062970d00a3564eacbcf05a0336646efe84f54630",
    "752ae21e35128e17fc3a2fd6e009bf38751f6ccaa6c76d1723c1c99aff462335",
    "5627543777d4f0bd4b8885df23e32d9ff9cc03c8b706894943bb018ec71c8cab",
    "38bd66f0a66c7b2f3e454132df182b31538e045141f2fd6f761c57af2890c422",
    "040408ccd16e3872d5eced55d36172fc163dcde548e89f382eafa992282f027c",
    "26b8927e8df45b989422b417df8f406cd8b8c594811e42919756d26e807133c0",
    "e15f29264be7acaee091ed7c4681bb9d886782a9b7bd4f645adcbbfe0f0bc392",
    "e125a3c7de63b5bb20a3a43b09b7381125339f8f0a5bafc597f6a146b27b04a1",
  ],
  "data-schema": [
    "cc8f7b971e1714b9dde60a89738495fdf30b112536a94cd45e94a2e2cc5cc155",
    "6af1f76b57568dd1bbd9bd48dd5fe55ffb64c08f12ac2e361576131a912be32e",
    "2cd1f2eedc508af1d609ce5b53b0e1836cc33c8fd4e67fb2ad4c821f83043c5f",
  ],
  testing: [
    "bd8ebf504f7368725148f94374ce9ae9e849de8f993975a3a60f935da33516e8",
    "c4f910bd9265cb4e1c7503b8ef4b49ede5a7dccfc2ea0ae3d23df9c8ae2331b8",
    "9b6dbbf2dfbd3c8c41726c097caccf4183f06262b97d5cf64ea2cc2d2144c593",
    "2b91ac955b3fc9e0d606802637e3a99a98669ae6f88c20db6967e8e95b774c00",
    "7ad2f121f6e0c5eefb30e04032c1faf8314fe8c8260ccfc96a660e71a853f931",
    "9ae2b857908c5195b24ba7b23116367b81182189acd337293253117f6896d6ad",
    "1bfcabad6ebf8bb0a73ec0871f0d2e38ffd807fad8bb56bb3a5504ad3ffc254c",
  ],
  deployments: [
    "833c637328e0deec593fa2e4376071fc9eab36f22f96718160d43797e618cbda",
    "6210d30325754cb0cab79753d08a0f07f5c7b60eee663f47084fbd37c3be43ba",
    "8e70e44256ca5e92afeb38a87a464859d31434f88afcbf0ff03c0f3b4826dc20",
    "964064bd2162c776a7f5d6ae740bf43ab6cb60dd16e211470ee91f8bab462c9e",
    "f8f23501362f12a5dc70b8823b9c15399cc0df31d2183abe197ee2c2f4065ba7",
    "96c39c2ce3e9c29c862055611348558ad23896019503a076c89e7981964dbf83",
    "95e2a23dd8764c98965577285d5d181c393531819c900aa3b22004ed0f0880ea",
    "89425e45187d0e64d9c85c0451562b635531fd723d4f4dec44e85ad7a5195676",
    "5004275925310aedcbd82f88fdddaece64e3d6019485cb631d40d384c556dd4d",
    "1c3dc0b4139020853d2274bdd920b9f246b09ed6cec1392f084970917267a776",
    "cf24e7566f6b8440ad56d34882825db3f47e8a77b5b8dff2abdaff6ab5d2270f",
    "dc2c717eab87bd46b44b45ee7b2563ddd25e4a4f91326c403a6d7394ef2c5cc8",
  ],
  observability: [
    "3541333403d2f87f34c0846a533dbb2bd9d92af6e92937d094381bd25e3686c6",
    "793007002a287d51f77c4df4ec78ada5a04756d2047d938b315de51a491ec7f4",
    "bebf67757c55db829ed4c429cefadf28b31175361f40e253b014d50e73dd5a65",
  ],
  design: [
    "aba4ddee5522d53fa7f179d370bbab0764ee7f3976cf771f95ac008222926b34",
    "1b170ada4eafe88488f34e7f3ed943a6582948b642ecfcd72a6ded95ceb17c46",
    "2e680b2857679af9672b1112cf06d7e1282c75c739e36428e49cf13be33bfc92",
  ],
  noise: [
    "19506086100971104bb04f3a5fe7d1304f293193fa056d13d0bc1727af1f7f9f",
    "09d861b868b413f5d58edf097892f12d855aa72bae8ec5f02ed2bffb5d0aa2cb",
    "64ddcda2d9ee14efbe1a210c1f5177e6cc4dfa10417d410825d8765628307773",
  ],
  setup: [
    "b3827a1e70fcea5c9c12585a2e3f43cf895ad8eb3bf2bcf66ed8ac19783273b6",
    "d130a83010ddfb870f21f30a8b271880101ee2d103cc361d193262a1a3147e16",
    "a6114f7fc2a8d80460892d5892b6d9d2d59b6ed90974d094b0ddf9f68a2b26fa",
    "174b5a0143c96470ee5c5e2bbe7b5f38d904ec98ba4fb27892b2b5030cfcd75e",
  ],
};

/** The topic whose legacy starter `text` equals once normalized, or null. */
export function legacyStarterTopic(text: string): ProjectDocTopic | null {
  const digest = legacyDigest(text);
  return PROJECT_DOC_TOPICS.find((t) => LEGACY_STARTER_DIGEST_HISTORY[t].includes(digest)) ?? null;
}

// ---------------------------------------------------------------------------
// Safe file access
// ---------------------------------------------------------------------------

export type FileState = "absent" | "regular" | { unsafe: string };

/**
 * Whether `rel` under `root` is a regular file bkit may read or edit. A symlink (to anywhere), a
 * directory, anything other than a regular file, and a path whose parent directory resolves
 * outside the repository are `unsafe` with the reason.
 */
export function inspectRepoFile(root: string, rel: string): FileState {
  try {
    const abs = path.join(root, rel);
    const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
    if (stat === undefined) return "absent";
    if (stat.isSymbolicLink()) return { unsafe: "it is a symbolic link" };
    if (!stat.isFile()) return { unsafe: "it is not a regular file" };
    const realRoot = fs.realpathSync(root);
    const realParent = fs.realpathSync(path.dirname(abs));
    if (realParent !== realRoot && !realParent.startsWith(realRoot + path.sep)) {
      return { unsafe: "it resolves outside the repository" };
    }
    return "regular";
  } catch (error) {
    return { unsafe: `it could not be inspected (${errorReason(error)})` };
  }
}

/** A short, path-free reason for a filesystem error. */
function errorReason(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" ? code : "filesystem error";
}

/** True when `rel` is a repo-relative path with no parent or absolute segments. */
export function isInTreePath(rel: string): boolean {
  if (rel === "" || path.isAbsolute(rel) || /^[A-Za-z]:/.test(rel)) return false;
  for (const ch of rel) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code === 0x7f) return false;
  }
  return !rel.split(/[\\/]/).includes("..");
}

// ---------------------------------------------------------------------------
// The Project Documents index
// ---------------------------------------------------------------------------

/** One data row of the `Project Documents` table. */
export interface IndexRow {
  /** First cell's path: backticks or Markdown link removed. */
  path: string;
  /** Last non-empty cell after the path. */
  scope: string;
}

export type ProjectIndex =
  | { status: "missing" }
  | { status: "unreadable"; reason: string }
  | {
      status: "ok";
      text: string;
      eol: string;
      rows: (IndexRow & { offset: number })[];
      /** Table rows whose first cell holds no readable path (backticked, a Markdown link or a bare path). */
      unparsed?: string[];
      /** Offset just past the last table line (including its terminator, when it has one). */
      insertAt: number;
      /** True when the last table line has no terminator. */
      needsEol: boolean;
    };

/** Split a table row on unescaped pipes; the empty edges of a leading or trailing pipe are dropped. */
function splitRow(line: string): string[] {
  const cells = line.split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, "|").trim());
  if (cells[0] === "") cells.shift();
  if (cells.length > 0 && cells[cells.length - 1] === "") cells.pop();
  return cells;
}

/** The path a row's first cell names: backticked, a Markdown link target or a bare path; else null. */
function cellPath(cell: string): string | null {
  const tick = /^`([^`]+)`$/.exec(cell);
  if (tick) return tick[1]!.trim() || null;
  const link = /^\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)$/.exec(cell);
  if (link) return link[1]!;
  return /^[^\s`|()[\]*~]+$/.test(cell) ? cell : null;
}

/** The `Project Documents` table of the index: the heading below the last `bkit:end`, then the first table. */
export function readProjectIndex(root: string): ProjectIndex {
  const state = inspectRepoFile(root, PROJECT_INDEX_PATH);
  if (state === "absent") return { status: "missing" };
  if (state !== "regular") {
    return { status: "unreadable", reason: `${PROJECT_INDEX_PATH} is not a safe regular file` };
  }
  let text: string;
  try {
    text = fs.readFileSync(path.join(root, PROJECT_INDEX_PATH), "utf-8");
  } catch (error) {
    return {
      status: "unreadable",
      reason: `${PROJECT_INDEX_PATH} could not be read (${errorReason(error)})`,
    };
  }
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const ends = findLineAnchoredMarkers(text.replace(/\r/g, ""), "<!-- bkit:end -->");
  if (ends.length === 0) {
    return { status: "unreadable", reason: "no closing `bkit:end` marker above Project Documents" };
  }
  const lines = text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  let offset = 0;
  let afterEnd = false;
  let headingSeen = false;
  let tableStart = -1;
  let tableEnd = -1;
  let needsEol = false;
  const rows: (IndexRow & { offset: number })[] = [];
  const unparsed: string[] = [];
  for (const line of lines) {
    const bare = line.replace(/\r?\n$/, "");
    const lineEnd = offset + line.length;
    if (!afterEnd) {
      if (bare === "<!-- bkit:end -->") afterEnd = true;
    } else if (!headingSeen) {
      if (bare === "## Project Documents") headingSeen = true;
    } else if (tableEnd === -1) {
      if (bare.startsWith("|")) {
        if (tableStart === -1) tableStart = offset;
        const cells = splitRow(bare);
        const separator = cells.length > 0 && cells.every((c) => /^:?-+:?$/.test(c));
        if (tableStart !== offset && !separator) {
          const rowPath = cells.length > 0 ? cellPath(cells[0]!) : null;
          if (rowPath === null) unparsed.push(bare);
          else {
            const rest = cells.slice(1).filter((c) => c !== "");
            rows.push({ path: rowPath, scope: rest[rest.length - 1] ?? "", offset });
          }
        }
        needsEol = !line.endsWith("\n");
        // The table ends at the first non-table line, so keep scanning.
        offset = lineEnd;
        continue;
      } else if (tableStart !== -1) {
        tableEnd = offset;
      } else if (bare.startsWith("## ")) {
        break;
      }
    }
    offset = lineEnd;
  }
  if (!headingSeen || tableStart === -1) {
    return {
      status: "unreadable",
      reason: "no `## Project Documents` heading with a table below the closing `bkit:end`",
    };
  }
  if (tableEnd === -1) tableEnd = offset;
  return { status: "ok", text, eol, rows, unparsed, insertAt: tableEnd, needsEol };
}

/** Row text for a project document, in the table's column order. */
export function projectDocRow(topic: ProjectDocTopic): string {
  const info = TOPIC_INFO[topic];
  return `| \`${projectDocPath(topic)}\` | ${info.phases.join(" | ")} | ${info.scope} |`;
}

/** Insert new topics before the first later topic, keeping existing rows and their text intact. */
function insertProjectDocRows(
  index: Extract<ProjectIndex, { status: "ok" }>,
  topics: ProjectDocTopic[],
): string {
  const anchors = index.rows.map((row) => {
    // Components precedes every automatic topic. Capabilities follows them all.
    if (row.path === "docs/capabilities.md")
      return { offset: row.offset, rank: PROJECT_DOC_TOPICS.length };
    const topic =
      topicOfPath(row.path) ?? PROJECT_DOC_TOPICS.find((t) => findIndexedEquivalent([row], t));
    return { offset: row.offset, rank: topic ? PROJECT_DOC_TOPICS.indexOf(topic) : -1 };
  });

  let result = "";
  let cursor = 0;
  for (const topic of topics) {
    const rank = PROJECT_DOC_TOPICS.indexOf(topic);
    const offset = anchors.find((anchor) => anchor.rank > rank)?.offset ?? index.insertAt;
    result += index.text.slice(cursor, offset);
    if (offset === index.insertAt && cursor !== offset && index.needsEol) result += index.eol;
    result += projectDocRow(topic) + index.eol;
    cursor = offset;
  }
  return result + index.text.slice(cursor);
}

/**
 * The indexed document that already covers `topic` at another path: a same-basename row, or a
 * row whose Scope affirms the recommended path as its equivalent (`Equivalent to docs/x.md`).
 */
export function findIndexedEquivalent(
  rows: readonly IndexRow[],
  topic: ProjectDocTopic,
  usable: (rel: string) => boolean = () => true,
): string | null {
  return listIndexedEquivalents(rows, topic).find(usable) ?? null;
}

/** Every indexed row that claims to cover `topic` at another path, in table order. */
export function listIndexedEquivalents(
  rows: readonly IndexRow[],
  topic: ProjectDocTopic,
): string[] {
  const recommended = projectDocPath(topic);
  const base = `${topic}.md`;
  // Affirmative only (no `not` / `non` before it), and the path ends at a non-word character,
  // so `docs/x.mdx` and `docs/x.md.bak` name no equivalent.
  const mentions = new RegExp(
    `(?<!\\b(?:not|non)[-\\s]*)equivalent\\s+to\\s+\`?${recommended.replace(".", "\\.")}(?![\\w-]|\\.\\w)`,
    "i",
  );
  const found: string[] = [];
  for (const row of rows) {
    if (row.path === recommended) continue;
    if (path.posix.basename(row.path) === base || mentions.test(row.scope)) found.push(row.path);
  }
  return found;
}

/**
 * Where the project keeps its copy of `topic`'s starter: the recommended path when it is a
 * regular file, else the indexed equivalent that is an in-tree regular file, else null. A missing
 * or unreadable index leaves only the recommended-path check.
 */
export function adoptedProjectDocPath(root: string, topic: ProjectDocTopic): string | null {
  const recommended = projectDocPath(topic);
  if (inspectRepoFile(root, recommended) === "regular") return recommended;
  const index = readProjectIndex(root);
  if (index.status !== "ok") return null;
  return findIndexedEquivalent(
    index.rows,
    topic,
    (rel) => isInTreePath(rel) && inspectRepoFile(root, rel) === "regular",
  );
}

// ---------------------------------------------------------------------------
// Synchronisation: migrate legacy wrappers, then register present documents
// ---------------------------------------------------------------------------

export interface ProjectDocsReport {
  /** Documents whose ownership wrapper was removed (or would be, on a dry run). */
  migrated: string[];
  /** Documents with markers that could not be removed safely, and why. */
  ambiguous: Array<{ path: string; problem: WrapperProblem }>;
  /** Documents bkit refused to read or register, and why. */
  unsafe: Array<{ path: string; reason: string }>;
  /** Documents registered (or that would be) in `Project Documents`. */
  registered: string[];
  /** Present default documents left alone because an indexed equivalent covers the topic. */
  equivalent: Array<{ path: string; indexed: string }>;
  /** Why the index could not take rows, when a row was due. */
  indexProblem: string | null;
}

const PROBLEM_TEXT: Record<WrapperProblem, string> = {
  "missing-partner": "one of `bkit:start` / `bkit:end` is missing",
  inverted: "`bkit:end` comes before `bkit:start`",
  multiple: "more than one `bkit:start` / `bkit:end` marker",
  "inside-fence": "a marker line sits inside a code fence",
  "multiple-notices": "more than one generated `bkit:managed` notice",
};

/**
 * Bring the project documents under the project's ownership and into its index, for install
 * and upgrade. Per present default document:
 *   1. a legacy `bkit:start` / `bkit:end` wrapper and its `bkit:managed` notice are removed,
 *      every other byte kept; an unclear wrapper is left as it is and reported;
 *   2. the path gets a `Project Documents` row when no row names that exact path, unless a
 *      different indexed document already covers the topic. A document migrated in this run
 *      gets its own row either way.
 * Missing documents stay missing. An index that cannot be read as a table is left untouched and
 * reported. A dry run writes nothing and prints what a real run would do. Safe to repeat.
 */
export function syncProjectDocs(root: string, opts: { dryRun: boolean }): ProjectDocsReport {
  const report: ProjectDocsReport = {
    migrated: [],
    ambiguous: [],
    unsafe: [],
    registered: [],
    equivalent: [],
    indexProblem: null,
  };
  const tag = opts.dryRun ? "[dry-run] " : "";
  const present: ProjectDocTopic[] = [];

  for (const topic of PROJECT_DOC_TOPICS) {
    const rel = projectDocPath(topic);
    const state = inspectRepoFile(root, rel);
    if (state === "absent") continue;
    if (state !== "regular") {
      report.unsafe.push({ path: rel, reason: state.unsafe });
      continue;
    }
    const abs = path.join(root, rel);
    try {
      const before = fs.readFileSync(abs, "utf-8");
      const result = stripManagedWrapper(before);
      present.push(topic);
      if (result.status === "ambiguous") {
        report.ambiguous.push({ path: rel, problem: result.problem });
      } else if (result.status === "removed") {
        if (!opts.dryRun) fs.writeFileSync(abs, result.content, "utf-8");
        report.migrated.push(rel);
      }
    } catch (error) {
      const at = present.indexOf(topic);
      if (at !== -1) present.splice(at, 1);
      report.unsafe.push({
        path: rel,
        reason: `it could not be read or written (${errorReason(error)})`,
      });
    }
  }

  const index = readProjectIndex(root);
  const edits: ProjectDocTopic[] = [];
  const migrated = new Set(report.migrated);
  for (const topic of present) {
    const rel = projectDocPath(topic);
    if (report.ambiguous.some((a) => a.path === rel)) continue;
    if (index.status === "ok") {
      if (index.rows.some((r) => r.path === rel)) continue;
      const indexed = findIndexedEquivalent(
        index.rows,
        topic,
        (row) => isInTreePath(row) && inspectRepoFile(root, row) === "regular",
      );
      if (indexed !== null && !migrated.has(rel)) {
        report.equivalent.push({ path: rel, indexed });
        continue;
      }
    }
    edits.push(topic);
  }

  if (edits.length > 0) {
    if (index.status !== "ok") {
      report.indexProblem =
        index.status === "missing"
          ? `${PROJECT_INDEX_PATH} does not exist`
          : `${PROJECT_INDEX_PATH} has no readable Project Documents table (${index.reason})`;
    } else if ((index.unparsed ?? []).length > 0) {
      report.indexProblem = `${PROJECT_INDEX_PATH} has a Project Documents row bkit cannot read (${(index.unparsed ?? [])[0]!.slice(0, 80)}), so it may already list the document`;
    } else {
      const next = insertProjectDocRows(index, edits);
      try {
        if (!opts.dryRun) fs.writeFileSync(path.join(root, PROJECT_INDEX_PATH), next, "utf-8");
        report.registered.push(...edits.map(projectDocPath));
      } catch (error) {
        report.indexProblem = `${PROJECT_INDEX_PATH} could not be written (${errorReason(error)})`;
      }
    }
  }

  logReport(report, tag);
  return report;
}

function logReport(report: ProjectDocsReport, tag: string): void {
  for (const rel of report.migrated) {
    console.log(
      `${LOG_PREFIX} ${tag}migrate: ${rel} — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)`,
    );
  }
  for (const rel of report.registered) {
    console.log(
      `${LOG_PREFIX} ${tag}register: ${rel} in ${PROJECT_INDEX_PATH} (Project Documents)`,
    );
  }
  for (const e of report.equivalent) {
    console.log(
      `${LOG_PREFIX} ${tag}skip: ${e.path} — ${PROJECT_INDEX_PATH} already lists ${e.indexed} for this topic, so no row was added. Add a row by hand if both documents matter.`,
    );
  }
  for (const a of report.ambiguous) {
    console.warn(
      `${LOG_PREFIX} ${a.path}: left as it is — ${PROBLEM_TEXT[a.problem]}, so bkit cannot tell its wrapper from your text. Delete any \`bkit:start\` / \`bkit:end\` / \`bkit:managed\` lines by hand; the file is yours.`,
    );
  }
  for (const u of report.unsafe) {
    console.warn(
      `${LOG_PREFIX} ${u.path}: skipped — ${u.reason}. bkit neither reads nor indexes it.`,
    );
  }
  if (report.indexProblem !== null) {
    console.warn(
      `${LOG_PREFIX} ${PROJECT_INDEX_PATH}: not edited — ${report.indexProblem}. Add a row for ${report.migrated.length + report.registered.length > 0 ? "each project document" : "the project documents you copied"} under a \`## Project Documents\` table below \`<!-- bkit:end -->\` by hand.`,
    );
  }
}

// ---------------------------------------------------------------------------
// Universal area-map migration (`docs/components.md` → `docs/areas.md`)
// ---------------------------------------------------------------------------

export interface AreaMapMigrationOptions {
  dryRun: boolean;
  onAfterRead?: () => void;
  failAtStep?: "after-dest" | "after-link" | "before-delete";
}

export interface AreaMapMigrationReport {
  outcome: "migrated" | "preserved" | "starter-created" | "conflict" | "unsafe" | "incomplete";
  written: string[];
  deleted: string[];
  linksUpdated: string[];
  registered: boolean;
  conflicts: string[];
  errors: string[];
  skipped: string[];
  leftAlone: string[];
}

const LEGACY_MAP_PURPOSE_LINE = "A purpose-based view of what the repository does";
/** Section headings every shipped version of bkit's `docs/components.md` starter carried. */
const LEGACY_MAP_SECTIONS = ["repository purpose", "component map", "component breakdown"] as const;

/**
 * True for a bkit responsibility map: first heading `# Components`, plus either bkit's purpose
 * sentence or all of `LEGACY_MAP_SECTIONS` as `##` headings (projects often rewrite the sentence).
 */
function isLegacyAreaMap(text: string): boolean {
  const unwrapped = stripManagedWrapper(text);
  const base = unwrapped.status === "removed" ? unwrapped.content : text;
  const firstHeading = base.split(/\r\n?|\n/).find((l) => /^#{1,6}\s/.test(l));
  if (firstHeading === undefined || !/^#\s+Components\s*$/i.test(firstHeading)) return false;
  if (base.includes(LEGACY_MAP_PURPOSE_LINE)) return true;
  const sections = new Set(
    parseAreaMap(base).sections.map((s) =>
      s.headingLine
        .replace(/^##\s+/, "")
        .trim()
        .toLowerCase(),
    ),
  );
  return LEGACY_MAP_SECTIONS.every((h) => sections.has(h));
}

const OLD_AREA_MAP_PATH = "docs/components.md";
/** Repo-relative path of the area map install seeds. */
export const CANONICAL_AREA_MAP_PATH = "docs/areas.md";
const CANONICAL_AREA_ROW =
  "| `docs/areas.md` | ○ | ● | ○ | ○ | ○ | A purpose-based view of what the repository does, its major responsibilities and how they work together, readable without inspecting the code. |";
const FALLBACK_AREA_STARTER =
  "> Starter document. `bkit install` and `bkit upgrade` create this starter at `docs/areas.md` when neither map exists, and never overwrite an existing copy. Fill it in, then delete this introduction.\n\n# Areas\n\n## Repository purpose\n\n[The intended users, problem, result and main limits of the repository.]\n\n## Open questions\n\n[Each unresolved fact, who can answer it and which section it affects.]\n";
const LINK_SCAN_SKIP_DIRS = [".git", "node_modules", ".bkit", ".worktrees"] as const;

function sha256Text(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function readAreaStarter(root: string): string {
  for (const candidate of [
    path.join(getTemplatesRoot(), "docs", "areas.md"),
    path.join(root, ".bkit", "templates", "docs", "areas.md"),
  ]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return fs.readFileSync(candidate, "utf-8");
    }
  }
  return FALLBACK_AREA_STARTER;
}

/** True when `docs/areas.md` is a regular file still byte-equal to the starter install writes. */
export function isPristineAreaMap(root: string): boolean {
  if (inspectRepoFile(root, CANONICAL_AREA_MAP_PATH) !== "regular") return false;
  const text = fs.readFileSync(path.join(root, CANONICAL_AREA_MAP_PATH), "utf-8");
  return text === readAreaStarter(root);
}

/** `text` without each line that is exactly the `docs/areas.md` row bkit registers; other lines stay. */
export function removeAreaIndexRow(text: string): string {
  const lines = text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  return lines.filter((line) => line.replace(/[ \t\r\n]+$/, "") !== CANONICAL_AREA_ROW).join("");
}

function headingSlug(rawHeading: string): string {
  return rawHeading
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function collectMarkdownAnchors(markdown: string): Set<string> {
  const slugs = new Set<string>();
  let fence: string | null = null;
  for (const line of markdown.replace(/\r\n?/g, "\n").split("\n")) {
    const fm = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fm) {
      const mark = fm[1]!;
      if (fence === null) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const heading = /^#{1,6}\s+(.+?)\s*$/.exec(line);
    if (heading) {
      const slug = headingSlug(heading[1]!);
      if (slug) slugs.add(slug);
    }
    for (const attr of line.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)) {
      if (attr[1]) slugs.add(attr[1]);
    }
  }
  return slugs;
}

interface ParsedMapSection {
  headingLine: string;
  slug: string;
  raw: string;
  normalizedBody: string;
}

interface ParsedAreaMap {
  preamble: string;
  normalizedPreambleProse: string;
  sections: ParsedMapSection[];
}

function normalizeMapComparisonText(text: string): string {
  const unified = text
    .replace(/\r\n?/g, "\n")
    .replace(/\bdocs\/components\.md\b/g, "docs/areas.md");
  const collapsed = unified.split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim());
  return collapsed
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseAreaMap(text: string): ParsedAreaMap {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const preambleLines: string[] = [];
  const rawSections: Array<{ headingLine: string; slug: string; bodyLines: string[] }> = [];
  let fence: string | null = null;
  for (const line of lines) {
    const fm = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fm) {
      const mark = fm[1]!;
      if (fence === null) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
    }
    if (fence === null && /^##\s+\S/.test(line)) {
      const title = line.replace(/^##\s+/, "").trim();
      rawSections.push({ headingLine: line, slug: headingSlug(title), bodyLines: [] });
      continue;
    }
    if (rawSections.length === 0) preambleLines.push(line);
    else rawSections[rawSections.length - 1]!.bodyLines.push(line);
  }
  const preamble = preambleLines.join("\n");
  const proseLines = preambleLines.filter((l) => {
    const trimmed = l.trim();
    return (
      trimmed !== "" &&
      !/^#\s+/.test(trimmed) &&
      !trimmed.startsWith(">") &&
      !/^<a id="components"><\/a>$/.test(trimmed)
    );
  });
  return {
    preamble,
    normalizedPreambleProse: normalizeMapComparisonText(proseLines.join("\n")),
    sections: rawSections.map((s) => {
      const rawBody = s.bodyLines.join("\n");
      return {
        headingLine: s.headingLine,
        slug: s.slug,
        raw: `${s.headingLine}\n${rawBody}`.replace(/\n+$/, "\n"),
        normalizedBody: normalizeMapComparisonText(rawBody),
      };
    }),
  };
}

function adaptOldMapToCanonical(oldText: string, needsComponentsAnchor: boolean): string {
  const unwrapped = stripManagedWrapper(oldText);
  const base = unwrapped.status === "removed" ? unwrapped.content : oldText;
  const eol = base.includes("\r\n") ? "\r\n" : "\n";
  const lines = base.replace(/\r\n?/g, "\n").split("\n");
  let replacedTitle = false;
  const adapted = lines.map((line) => {
    if (!replacedTitle && /^#\s+Components\s*$/i.test(line)) {
      replacedTitle = true;
      return needsComponentsAnchor ? '<a id="components"></a>\n\n# Areas' : "# Areas";
    }
    return line;
  });
  return adapted.join("\n").replace(/\n/g, eol);
}

function oldIntroProse(preamble: string): string {
  const lines = preamble.split("\n");
  const isProse = (l: string): boolean => {
    const t = l.trim();
    return t !== "" && !/^#\s+/.test(t) && !/^<a id="components"><\/a>$/.test(t);
  };
  const first = lines.findIndex(isProse);
  let last = lines.length - 1;
  while (last > first && !isProse(lines[last]!)) last--;
  return lines.slice(first, last + 1).join("\n");
}

function reconcileBothMaps(
  oldText: string,
  newText: string,
): { ok: true; merged: string } | { ok: false; conflicts: string[] } {
  const oldParsed = parseAreaMap(oldText);
  const newParsed = parseAreaMap(newText);
  const conflicts: string[] = [];

  if (
    oldParsed.normalizedPreambleProse !== "" &&
    newParsed.normalizedPreambleProse !== "" &&
    oldParsed.normalizedPreambleProse !== newParsed.normalizedPreambleProse
  ) {
    conflicts.push(
      `${CANONICAL_AREA_MAP_PATH} and ${OLD_AREA_MAP_PATH} define conflicting introductory scope text above the first section`,
    );
  }

  if (oldParsed.sections.length === 0 && newParsed.sections.length === 0) {
    const oldNorm = normalizeMapComparisonText(oldText.replace(/^#\s+Components\b/im, "# Areas"));
    const newNorm = normalizeMapComparisonText(newText);
    if (oldNorm !== newNorm) {
      conflicts.push(
        `${CANONICAL_AREA_MAP_PATH} and ${OLD_AREA_MAP_PATH} define conflicting body content`,
      );
    }
    return conflicts.length > 0 ? { ok: false, conflicts } : { ok: true, merged: newText };
  }

  const newBySlug = new Map<string, ParsedMapSection>();
  for (const s of newParsed.sections) newBySlug.set(s.slug, s);
  const newAnchors = collectMarkdownAnchors(newText);
  const uniqueOldSections: ParsedMapSection[] = [];

  for (const oldSec of oldParsed.sections) {
    const matchingNew = newBySlug.get(oldSec.slug);
    if (matchingNew !== undefined) {
      if (oldSec.normalizedBody !== matchingNew.normalizedBody) {
        conflicts.push(
          `${CANONICAL_AREA_MAP_PATH} and ${OLD_AREA_MAP_PATH} define conflicting boundaries for "${oldSec.headingLine}" (#${oldSec.slug})`,
        );
      }
      continue;
    }
    for (const anchor of collectMarkdownAnchors(oldSec.raw)) {
      if (newAnchors.has(anchor)) {
        conflicts.push(
          `${OLD_AREA_MAP_PATH} section "${oldSec.headingLine}" collides with existing anchor #${anchor} in ${CANONICAL_AREA_MAP_PATH}`,
        );
      }
    }
    uniqueOldSections.push(oldSec);
  }

  if (conflicts.length > 0) return { ok: false, conflicts };
  const carryOldProse =
    oldParsed.normalizedPreambleProse !== "" && newParsed.normalizedPreambleProse === "";
  if (uniqueOldSections.length === 0 && !carryOldProse) return { ok: true, merged: newText };

  const eol = newText.includes("\r\n") ? "\r\n" : "\n";
  const mergedSections: string[] = [];
  const openQuestionsIdx = newParsed.sections.findIndex((s) => s.slug === "open-questions");
  const beforeIdx = openQuestionsIdx === -1 ? newParsed.sections.length : openQuestionsIdx;
  for (const sec of newParsed.sections.slice(0, beforeIdx)) {
    mergedSections.push(sec.raw.trimEnd());
  }
  for (const sec of uniqueOldSections) {
    mergedSections.push(sec.raw.trimEnd());
  }
  for (const sec of newParsed.sections.slice(beforeIdx)) {
    mergedSections.push(sec.raw.trimEnd());
  }
  let head = newParsed.preamble.trimEnd();
  if (carryOldProse) {
    const prose = oldIntroProse(oldParsed.preamble);
    const headLines = head.split("\n");
    const titleIdx = headLines.findIndex((l) => /^#\s+/.test(l.trim()));
    head =
      titleIdx === -1
        ? [...(head === "" ? [] : [head, ""]), prose].join("\n")
        : [...headLines.slice(0, titleIdx + 1), "", prose, ...headLines.slice(titleIdx + 1)]
            .join("\n")
            .trimEnd();
  }
  const joined = (head === "" ? "" : `${head}\n\n`) + mergedSections.join("\n\n") + "\n";
  return { ok: true, merged: joined.replace(/\n/g, eol) };
}

function writeFileAtomic(target: string, content: string): void {
  const tmp = path.join(
    path.dirname(target),
    `${path.basename(target)}.${process.pid}.${Date.now()}.tmp`,
  );
  try {
    fs.writeFileSync(tmp, content, "utf-8");
    fs.renameSync(tmp, target);
  } catch (error) {
    fs.rmSync(tmp, { force: true });
    throw error;
  }
}

function readRepoTags(root: string): Set<string> {
  const tags = new Set<string>();
  const listed = spawnSync("git", ["for-each-ref", "--format=%(refname:strip=2)", "refs/tags"], {
    cwd: root,
    encoding: "utf-8",
  });
  if (listed.status === 0 && typeof listed.stdout === "string") {
    for (const line of listed.stdout.split("\n")) {
      if (line.trim() !== "") tags.add(line.trim());
    }
    return tags;
  }
  const walk = (dir: string, prefix: string): void => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name), `${prefix}${e.name}/`);
      else if (e.isFile()) tags.add(`${prefix}${e.name}`);
    }
  };
  walk(path.join(root, ".git", "refs", "tags"), "");
  const packedPath = path.join(root, ".git", "packed-refs");
  if (fs.existsSync(packedPath)) {
    const packed = fs.readFileSync(packedPath, "utf-8");
    for (const m of packed.matchAll(/^[0-9a-f]+ refs\/tags\/(\S+)$/gim)) tags.add(m[1]!);
  }
  return tags;
}

function isRevisionPinnedRef(rev: string, tags: ReadonlySet<string>): boolean {
  if (tags.has(rev)) return true;
  if (/^[0-9a-f]{7,40}$/i.test(rev)) return true;
  if (/^v?\d+\.\d+(?:\.\d+)?(?:[-+][0-9A-Za-z.-]+)?$/i.test(rev)) return true;
  return false;
}

function parseRepoSlug(url: string): string | null {
  const m =
    /^(?:[a-z+]+:\/\/(?:[^@/]+@)?[^/:]+(?::\d+)?\/|[^@/\s]+@[^:/\s]+:)([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/i.exec(
      url.trim(),
    );
  return m ? m[1]!.toLowerCase() : null;
}

function readOriginSlug(root: string): string | null {
  const res = spawnSync("git", ["config", "--get", "remote.origin.url"], {
    cwd: root,
    encoding: "utf-8",
  });
  if (res.status === 0 && res.stdout.trim() !== "") return parseRepoSlug(res.stdout);
  try {
    const cfg = fs.readFileSync(path.join(root, ".git", "config"), "utf-8");
    const sec = /\[remote "origin"\]([^[]*)/.exec(cfg);
    const url = sec ? /^\s*url\s*=\s*(.+)$/m.exec(sec[1]!) : null;
    return url ? parseRepoSlug(url[1]!) : null;
  } catch {
    return null;
  }
}

function rewriteMapHref(
  fromRel: string,
  href: string,
  ownSlug: string | null,
  tags: ReadonlySet<string>,
): string | null {
  const remoteMatch =
    /^(https?:\/\/[^/]+\/([^/]+\/[^/]+)\/(?:blob|tree)\/)([^/]+)\/docs\/components\.md$/.exec(href);
  if (remoteMatch) {
    const [, prefix, slug, rev] = remoteMatch;
    if (ownSlug === null || slug!.toLowerCase() !== ownSlug) return null;
    if (isRevisionPinnedRef(rev!, tags)) return null;
    return `${prefix}${rev}/docs/areas.md`;
  }
  if (href === "/docs/components.md") return "/docs/areas.md";
  if (href.includes("://") || href.startsWith("#") || href.startsWith("mailto:")) return null;
  const fromDir = path.posix.dirname(fromRel);
  const resolved = path.posix.normalize(fromDir === "." ? href : `${fromDir}/${href}`);
  if (resolved !== OLD_AREA_MAP_PATH) return null;
  return href.replace(/components\.md$/, "areas.md");
}

function rewriteMarkdownLinksToAreaMap(
  rel: string,
  content: string,
  ownSlug: string | null,
  tags: ReadonlySet<string>,
): { updated: string; referencedFragments: string[] } | null {
  const eol = content.includes("\r\n") ? "\r\n" : "\n";
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  let fence: string | null = null;
  let changed = false;
  const referencedFragments: string[] = [];

  const nextLines = lines.map((line) => {
    const fm = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fm) {
      const mark = fm[1]!;
      if (fence === null) fence = mark;
      else if (mark[0] === fence[0] && mark.length >= fence.length) fence = null;
      return line;
    }
    if (fence !== null) return line;

    let out = line.replace(
      /(\[[^\]]*\]\(\s*<?)([^)\s>#]+)(#[^)\s>]*)?(>?(?:\s+"[^"]*")?\s*\))/g,
      (full, pre: string, href: string, frag: string | undefined, post: string) => {
        const nextHref = rewriteMapHref(rel, href, ownSlug, tags);
        if (nextHref === null) return full;
        changed = true;
        if (frag && frag.length > 1) referencedFragments.push(frag.slice(1));
        return `${pre}${nextHref}${frag ?? ""}${post}`;
      },
    );
    out = out.replace(
      /^(\s*\[[^\]]+\]:\s*<?)([^\s>#]+)(#[^\s>]*)?(>?(?:\s+"[^"]*")?\s*)$/,
      (full, pre: string, href: string, frag: string | undefined, post: string) => {
        const nextHref = rewriteMapHref(rel, href, ownSlug, tags);
        if (nextHref === null) return full;
        changed = true;
        if (frag && frag.length > 1) referencedFragments.push(frag.slice(1));
        return `${pre}${nextHref}${frag ?? ""}${post}`;
      },
    );
    return out;
  });

  if (!changed) return null;
  return { updated: nextLines.join(eol), referencedFragments };
}

function listConsumerMarkdownFiles(root: string, skipped: string[]): string[] {
  const skip = new Set<string>(LINK_SCAN_SKIP_DIRS);
  const out: string[] = [];
  const walk = (sub: string): void => {
    const absDir = sub === "" ? root : path.join(root, sub);
    let entries: fs.Dirent[] = [];
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      skipped.push(sub === "" ? "." : sub);
    }
    for (const ent of entries) {
      const rel = sub === "" ? ent.name : `${sub}/${ent.name}`;
      if (ent.isSymbolicLink()) {
        if (ent.name.endsWith(".md")) skipped.push(rel);
        continue;
      }
      if (ent.isDirectory()) {
        if (!skip.has(ent.name)) walk(rel);
      } else if (ent.isFile() && ent.name.endsWith(".md")) {
        if (
          rel === OLD_AREA_MAP_PATH ||
          rel === CANONICAL_AREA_MAP_PATH ||
          rel === PROJECT_INDEX_PATH
        ) {
          continue;
        }
        if (inspectRepoFile(root, rel) === "regular") out.push(rel);
        else skipped.push(rel);
      }
    }
  };
  walk("");
  return out.sort();
}

function buildUpdatedAreaIndex(
  index: Extract<ProjectIndex, { status: "ok" }>,
  oldMapLeftAlone: boolean,
): { text: string; registered: boolean } | null {
  const hasAreas = index.rows.some((r) => r.path === CANONICAL_AREA_MAP_PATH);
  const hasComponents = !oldMapLeftAlone && index.rows.some((r) => r.path === OLD_AREA_MAP_PATH);
  if (hasAreas && !hasComponents) return null;
  if (!hasComponents && (index.unparsed ?? []).length > 0) return null;

  const lines = index.text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  if (hasComponents) {
    let afterEnd = false;
    let inTable = false;
    let keptAreas = hasAreas;
    const rewritten: string[] = [];
    for (const line of lines) {
      const bare = line.replace(/\r?\n$/, "");
      const lineEol = line.endsWith("\r\n") ? "\r\n" : line.endsWith("\n") ? "\n" : "";
      if (!afterEnd) {
        if (bare === "<!-- bkit:end -->") afterEnd = true;
        rewritten.push(line);
        continue;
      }
      if (!inTable) {
        if (bare === "## Project Documents") inTable = true;
        rewritten.push(line);
        continue;
      }
      if (bare.startsWith("|")) {
        const cells = splitRow(bare);
        const firstPath = cells.length > 0 ? cellPath(cells[0]!) : null;
        if (firstPath === OLD_AREA_MAP_PATH) {
          if (!keptAreas) {
            keptAreas = true;
            rewritten.push(
              bare.replace(/docs\/components\.md/g, CANONICAL_AREA_MAP_PATH) + lineEol,
            );
          }
          continue;
        }
      } else if (bare.startsWith("## ")) {
        inTable = false;
      }
      rewritten.push(line);
    }
    const nextText = rewritten.join("");
    return nextText === index.text ? null : { text: nextText, registered: !hasAreas };
  }

  const anchors = index.rows.map((row) => {
    if (row.path === "docs/capabilities.md") {
      return { offset: row.offset, rank: PROJECT_DOC_TOPICS.length };
    }
    const topic =
      topicOfPath(row.path) ?? PROJECT_DOC_TOPICS.find((t) => findIndexedEquivalent([row], t));
    return { offset: row.offset, rank: topic ? PROJECT_DOC_TOPICS.indexOf(topic) : -1 };
  });
  const offset = anchors.find((a) => a.rank >= 0)?.offset ?? index.insertAt;
  let nextText = index.text.slice(0, offset);
  if (offset === index.insertAt && offset > 0 && index.needsEol) nextText += index.eol;
  nextText += CANONICAL_AREA_ROW + index.eol + index.text.slice(offset);
  return { text: nextText, registered: true };
}

/**
 * Establish and maintain one canonical responsibility map at `docs/areas.md` across install and
 * upgrade, independently of tracker configuration:
 *   - Old-only (`docs/components.md`): preserves authored content and anchors at `docs/areas.md`,
 *     updates current-checkout Markdown links, updates `.agents/docs.md`, then deletes the old path.
 *   - New-only (`docs/areas.md`): preserves existing bytes and ensures one canonical index row.
 *   - Neither present: writes the starter to `docs/areas.md` and registers one canonical index row.
 *   - Both present: deduplicates identical sections, combines compatible unique sections, or keeps
 *     both files untouched on conflicting boundaries / anchor collisions (`outcome: "conflict"`).
 *   - Unsafe symlinks, non-regular files, concurrent edits and partial write failures retain
 *     recoverable originals without deleting `docs/components.md`.
 */
export function syncAreaMap(root: string, opts: AreaMapMigrationOptions): AreaMapMigrationReport {
  const report: AreaMapMigrationReport = {
    outcome: "preserved",
    written: [],
    deleted: [],
    linksUpdated: [],
    registered: false,
    conflicts: [],
    errors: [],
    skipped: [],
    leftAlone: [],
  };
  const tag = opts.dryRun ? "[dry-run] " : "";

  try {
    const docsDirStat = fs.lstatSync(path.join(root, "docs"), { throwIfNoEntry: false });
    if (docsDirStat !== undefined && (docsDirStat.isSymbolicLink() || !docsDirStat.isDirectory())) {
      report.outcome = "unsafe";
      report.errors.push("docs is not a safe directory inside the repository");
      console.warn(`${LOG_PREFIX} ${CANONICAL_AREA_MAP_PATH}: skipped — ${report.errors[0]}.`);
      return report;
    }
  } catch (error) {
    report.outcome = "unsafe";
    report.errors.push(`docs could not be inspected (${errorReason(error)})`);
    console.warn(`${LOG_PREFIX} ${CANONICAL_AREA_MAP_PATH}: skipped — ${report.errors[0]}.`);
    return report;
  }

  const oldState = inspectRepoFile(root, OLD_AREA_MAP_PATH);
  if (oldState !== "absent" && oldState !== "regular") {
    report.outcome = "unsafe";
    report.errors.push(`${OLD_AREA_MAP_PATH}: ${oldState.unsafe}`);
  }
  const newState = inspectRepoFile(root, CANONICAL_AREA_MAP_PATH);
  if (newState !== "absent" && newState !== "regular") {
    report.outcome = "unsafe";
    report.errors.push(`${CANONICAL_AREA_MAP_PATH}: ${newState.unsafe}`);
  }
  if (report.errors.length > 0) {
    for (const err of report.errors) console.warn(`${LOG_PREFIX} area migration refused — ${err}.`);
    return report;
  }

  const expectedHashes = new Map<string, string | null>();
  let oldRaw: string | null = null;
  let newRaw: string | null = null;

  if (oldState === "regular") {
    try {
      oldRaw = fs.readFileSync(path.join(root, OLD_AREA_MAP_PATH), "utf-8");
      expectedHashes.set(OLD_AREA_MAP_PATH, sha256Text(oldRaw));
      if (!isLegacyAreaMap(oldRaw)) {
        report.leftAlone.push(OLD_AREA_MAP_PATH);
        oldRaw = null;
      }
    } catch (error) {
      report.outcome = "unsafe";
      report.errors.push(`${OLD_AREA_MAP_PATH} could not be read (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[0]}.`);
      return report;
    }
  } else {
    expectedHashes.set(OLD_AREA_MAP_PATH, null);
  }

  if (newState === "regular") {
    try {
      newRaw = fs.readFileSync(path.join(root, CANONICAL_AREA_MAP_PATH), "utf-8");
      expectedHashes.set(CANONICAL_AREA_MAP_PATH, sha256Text(newRaw));
    } catch (error) {
      report.outcome = "unsafe";
      report.errors.push(`${CANONICAL_AREA_MAP_PATH} could not be read (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[0]}.`);
      return report;
    }
  } else {
    expectedHashes.set(CANONICAL_AREA_MAP_PATH, null);
  }

  const linkWrites: Array<{ rel: string; content: string }> = [];
  const referencedFragments = new Set<string>();
  const ownSlug = readOriginSlug(root);
  const repoTags = readRepoTags(root);
  for (const rel of listConsumerMarkdownFiles(root, report.skipped)) {
    if (report.leftAlone.length > 0) break;
    try {
      const content = fs.readFileSync(path.join(root, rel), "utf-8");
      const rewritten = rewriteMarkdownLinksToAreaMap(rel, content, ownSlug, repoTags);
      if (rewritten !== null) {
        expectedHashes.set(rel, sha256Text(content));
        linkWrites.push({ rel, content: rewritten.updated });
        for (const frag of rewritten.referencedFragments) referencedFragments.add(frag);
      }
    } catch {
      report.skipped.push(rel);
    }
  }
  report.skipped.sort();
  if (report.skipped.length > 0) {
    console.warn(
      `${LOG_PREFIX} ${tag}area migration skipped ${report.skipped.length} Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to ${OLD_AREA_MAP_PATH}: ${report.skipped.join(", ")}`,
    );
  }

  let plannedOutcome: AreaMapMigrationReport["outcome"];
  let destContent: string | null = null;
  let deleteOld = false;

  if (oldRaw === null && newRaw === null) {
    plannedOutcome = "starter-created";
    destContent = readAreaStarter(root);
  } else if (oldRaw === null && newRaw !== null) {
    plannedOutcome = "preserved";
    destContent = null;
  } else if (oldRaw !== null && newRaw === null) {
    plannedOutcome = "migrated";
    destContent = adaptOldMapToCanonical(oldRaw, referencedFragments.has("components"));
    deleteOld = true;
  } else {
    const reconciled = reconcileBothMaps(oldRaw!, newRaw!);
    if (!reconciled.ok) {
      report.outcome = "conflict";
      report.conflicts.push(...reconciled.conflicts);
      for (const c of report.conflicts) {
        console.warn(
          `${LOG_PREFIX} area migration conflict — ${c}. Reconcile ${CANONICAL_AREA_MAP_PATH}, remove ${OLD_AREA_MAP_PATH}, and rerun upgrade.`,
        );
      }
      return report;
    }
    plannedOutcome = "migrated";
    destContent = reconciled.merged === newRaw ? null : reconciled.merged;
    deleteOld = true;
  }

  const index = readProjectIndex(root);
  let indexWrite: { text: string; registered: boolean } | null = null;
  if (index.status === "ok") {
    indexWrite = buildUpdatedAreaIndex(index, report.leftAlone.length > 0);
    if (indexWrite !== null) expectedHashes.set(PROJECT_INDEX_PATH, sha256Text(index.text));
    else if (
      (index.unparsed ?? []).length > 0 &&
      !index.rows.some((r) => r.path === CANONICAL_AREA_MAP_PATH)
    ) {
      console.warn(
        `${LOG_PREFIX} ${PROJECT_INDEX_PATH}: not edited — it has a Project Documents row bkit cannot read (${(index.unparsed ?? [])[0]!.slice(0, 80)}), so it may already list ${CANONICAL_AREA_MAP_PATH}. Add a ${CANONICAL_AREA_MAP_PATH} row under \`## Project Documents\` by hand.`,
      );
    }
  } else if (index.status === "unreadable") {
    console.warn(
      `${LOG_PREFIX} ${PROJECT_INDEX_PATH}: not edited — ${PROJECT_INDEX_PATH} has no readable Project Documents table (${index.reason}).`,
    );
  }

  opts.onAfterRead?.();

  if (opts.dryRun) {
    report.outcome = plannedOutcome;
    if (destContent !== null) report.written.push(CANONICAL_AREA_MAP_PATH);
    for (const lw of linkWrites) {
      report.linksUpdated.push(lw.rel);
      report.written.push(lw.rel);
    }
    if (indexWrite !== null) {
      report.written.push(PROJECT_INDEX_PATH);
      report.registered = indexWrite.registered;
    }
    if (deleteOld) report.deleted.push(OLD_AREA_MAP_PATH);
    logAreaMapReport(report, tag);
    return report;
  }

  const hasMutation =
    destContent !== null || linkWrites.length > 0 || indexWrite !== null || deleteOld;
  if (hasMutation) {
    for (const [rel, expectedHash] of expectedHashes) {
      const currentState = inspectRepoFile(root, rel);
      if (expectedHash === null) {
        if (currentState !== "absent") {
          report.outcome = "incomplete";
          report.errors.push(`${rel} appeared concurrently before migration writes could apply`);
          console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
          return report;
        }
        continue;
      }
      if (currentState !== "regular") {
        report.outcome = "unsafe";
        report.errors.push(`${rel} became unsafe before migration writes could apply`);
        console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
        return report;
      }
      try {
        const currentHash = sha256Text(fs.readFileSync(path.join(root, rel), "utf-8"));
        if (currentHash !== expectedHash) {
          report.outcome = "incomplete";
          report.errors.push(`${rel} changed concurrently during migration; rerun to reconcile`);
          console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
          return report;
        }
      } catch (error) {
        report.outcome = "incomplete";
        report.errors.push(`${rel} could not be re-verified (${errorReason(error)})`);
        console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
        return report;
      }
    }
  }

  if (destContent !== null) {
    try {
      const absDest = path.join(root, CANONICAL_AREA_MAP_PATH);
      fs.mkdirSync(path.dirname(absDest), { recursive: true });
      writeFileAtomic(absDest, destContent);
      report.written.push(CANONICAL_AREA_MAP_PATH);
    } catch (error) {
      report.outcome = "incomplete";
      report.errors.push(`${CANONICAL_AREA_MAP_PATH} could not be written (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
      return report;
    }
  }
  if (opts.failAtStep === "after-dest") {
    report.outcome = "incomplete";
    report.errors.push("area migration interrupted after destination write");
    return report;
  }

  for (let i = 0; i < linkWrites.length; i++) {
    const lw = linkWrites[i]!;
    try {
      writeFileAtomic(path.join(root, lw.rel), lw.content);
      report.linksUpdated.push(lw.rel);
      report.written.push(lw.rel);
    } catch (error) {
      report.outcome = "incomplete";
      report.errors.push(`${lw.rel} could not be updated (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
      return report;
    }
    if (i === 0 && opts.failAtStep === "after-link") {
      report.outcome = "incomplete";
      report.errors.push("area migration interrupted after inbound link update");
      return report;
    }
  }
  if (linkWrites.length === 0 && opts.failAtStep === "after-link") {
    report.outcome = "incomplete";
    report.errors.push("area migration interrupted after inbound link update");
    return report;
  }

  if (indexWrite !== null) {
    try {
      writeFileAtomic(path.join(root, PROJECT_INDEX_PATH), indexWrite.text);
      report.written.push(PROJECT_INDEX_PATH);
      report.registered = indexWrite.registered;
    } catch (error) {
      report.outcome = "incomplete";
      report.errors.push(`${PROJECT_INDEX_PATH} could not be updated (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
      return report;
    }
  }

  if (opts.failAtStep === "before-delete") {
    report.outcome = "incomplete";
    report.errors.push("area migration interrupted before retiring legacy map");
    return report;
  }

  if (deleteOld) {
    try {
      if (inspectRepoFile(root, CANONICAL_AREA_MAP_PATH) !== "regular") {
        report.outcome = "incomplete";
        report.errors.push(
          `${CANONICAL_AREA_MAP_PATH} could not be verified before retiring ${OLD_AREA_MAP_PATH}`,
        );
        return report;
      }
      fs.unlinkSync(path.join(root, OLD_AREA_MAP_PATH));
      report.deleted.push(OLD_AREA_MAP_PATH);
    } catch (error) {
      report.outcome = "incomplete";
      report.errors.push(`${OLD_AREA_MAP_PATH} could not be deleted (${errorReason(error)})`);
      console.warn(`${LOG_PREFIX} ${report.errors[report.errors.length - 1]}.`);
      return report;
    }
  }

  report.outcome = plannedOutcome;
  logAreaMapReport(report, tag);
  return report;
}

function logAreaMapReport(report: AreaMapMigrationReport, tag: string): void {
  for (const left of report.leftAlone) {
    console.log(
      `${LOG_PREFIX} ${tag}${left}: left alone — it is not a bkit responsibility map, so it was not moved to ${CANONICAL_AREA_MAP_PATH}.`,
    );
  }
  if (report.outcome === "migrated") {
    console.log(`${LOG_PREFIX} ${tag}migrate: ${OLD_AREA_MAP_PATH} -> ${CANONICAL_AREA_MAP_PATH}`);
  } else if (report.outcome === "starter-created") {
    console.log(`${LOG_PREFIX} ${tag}create: ${CANONICAL_AREA_MAP_PATH} (starter)`);
  }
  if (report.registered) {
    console.log(
      `${LOG_PREFIX} ${tag}register: ${CANONICAL_AREA_MAP_PATH} in ${PROJECT_INDEX_PATH} (Project Documents)`,
    );
  }
}
