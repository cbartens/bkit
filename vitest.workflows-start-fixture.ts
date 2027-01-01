// vitest.workflows-start-fixture.ts — a temporary checkout with a local `origin`, a recording `gh`
// stand-in and private session folders, for the tests that drive the whole `bkit workflows start`
// call from a session prompt.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { vi } from "vitest";
import { gatePackage } from "./vitest.gate-fixture";
import { dirs, git, repo, run, write } from "./vitest.workflows-fixture";
import { newSessionDir } from "./.bkit/core/engine/commands/workflow/repo";

export interface StubIssue {
  title: string;
  body?: string;
  state?: "open" | "closed";
  labels?: string[];
}

export interface GhState {
  issues: Record<string, StubIssue>;
  /** `gh pr list` answers these. */
  prs: object[];
  /** When not 0, `gh pr list` exits with it (4: gh is not signed in). */
  prExit: number;
  /** Comment bodies posted so far, per issue number. */
  comments: Record<string, string[]>;
}

const GH_STUB = `#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const argv = process.argv.slice(2);
const file = path.join(__dirname, "state.json");
const state = JSON.parse(fs.readFileSync(file, "utf-8"));
const piped = argv.includes("--input") ? fs.readFileSync(0, "utf-8") : "";
fs.appendFileSync(path.join(__dirname, "calls"), JSON.stringify(argv) + "\\n");
const out = (v) => process.stdout.write(typeof v === "string" ? v : JSON.stringify(v));
const line = argv.join(" ");
const jq = argv.includes("--jq") ? argv[argv.indexOf("--jq") + 1] : "";
const method = argv.includes("--method") ? argv[argv.indexOf("--method") + 1] : "GET";
const node = (body, i) => ({ id: "c" + i, databaseId: i + 1, body, url: "https://github.com/o/r/issues/1#c" + i, author: { __typename: "User", id: "u", databaseId: 1 }, createdAt: "2026-07-01T00:00:00Z", updatedAt: "2026-07-01T00:00:00Z" });
if (argv[0] === "auth") process.exit(0);
else if (argv[0] === "repo") out("o/r\\n");
else if (argv[0] === "pr" && argv[1] === "list") {
  if (state.prExit) { process.stderr.write("gh: not signed in\\n"); process.exit(state.prExit); }
  out(state.prs);
} else if (argv[1] === "graphql") {
  const n = (line.match(/ n=(\\d+)/) || [])[1];
  out({ data: { repository: { issue: { comments: { nodes: (state.comments[n] || []).map(node), pageInfo: { hasPreviousPage: false } } } } } });
} else if (argv[0] === "api") {
  const m = line.match(/issues\\/(\\d+)(\\/comments|\\/labels)?/);
  if (!m) { out({}); process.exit(0); }
  const [, n, sub] = m;
  const issue = state.issues[n];
  if (!issue) { process.stderr.write("gh: Not Found (HTTP 404)\\n"); process.exit(1); }
  if (sub === "/comments" && method === "POST") {
    (state.comments[n] ||= []).push(JSON.parse(piped).body);
    fs.writeFileSync(file, JSON.stringify(state));
    out({ id: 1, node_id: "c", html_url: "https://github.com/o/r/issues/" + n + "#c" });
  } else if (sub === "/comments") out("");
  else if (sub === "/labels") out([]);
  else if (jq === "[.labels[].name]") out(issue.labels || []);
  else if (jq === ".state") out((issue.state || "open") + "\\n");
  else out({ number: Number(n), title: issue.title, body: issue.body || "", state: issue.state || "open", html_url: "https://github.com/o/r/issues/" + n, labels: (issue.labels || []).map((name) => ({ name })) });
} else out({});
`;

export const thisMonth = () => new Date().toISOString().slice(0, 7).replace("-", "");

export const blockedBy = (...numbers: number[]) =>
  [
    "###### bkit:blocked-by start",
    ...numbers.map((n) => `- #${n}`),
    "###### bkit:blocked-by end",
  ].join("\n");

export interface StartOptions {
  tracker?: "github" | "linear" | "jira" | "none";
  issues?: Record<string, StubIssue>;
  /** Files committed on `dev` before it is pushed to `origin`. */
  files?: Record<string, string>;
  /** `BKIT_RUNTIME` for the calls. */
  runtime?: "LOCAL" | "GITHUB_ACTION";
}

export function startRepo(o: StartOptions = {}) {
  vi.stubEnv("BKIT_RUNTIME", o.runtime ?? "LOCAL");
  vi.stubEnv("BKIT_NO_UPDATE_CHECK", "1");
  vi.stubEnv("BKIT_LINEAR_API_KEY", "");
  const tracker = o.tracker ?? "github";
  const cwd = repo();
  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-gh-")));
  const remote = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-origin-")));
  dirs.push(bin, remote);
  const state: GhState = {
    issues: o.issues ?? {
      "101": { title: "Export CSV report" },
      "102": { title: "Import CSV report" },
    },
    prs: [],
    prExit: 0,
    comments: {},
  };
  const stateFile = path.join(bin, "state.json");
  fs.writeFileSync(stateFile, JSON.stringify(state));
  fs.writeFileSync(path.join(bin, "gh"), GH_STUB, { mode: 0o755 });
  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);

  write(
    cwd,
    "package.json",
    JSON.stringify({
      ...gatePackage,
      bkit: {
        tracker: { default: tracker, github: { project: false }, linear: { team: "ENG" } },
        workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
      },
    }),
  );
  write(cwd, ".gitignore", ".worktrees/\n**/.lock\n");
  for (const [rel, body] of Object.entries(o.files ?? {})) write(cwd, rel, body);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-qm", "start fixture");
  git(remote, "init", "-q", "--bare");
  git(cwd, "remote", "set-url", "origin", remote);
  git(cwd, "push", "-q", "origin", "dev");
  git(cwd, "fetch", "-q", "origin");

  const readState = () => JSON.parse(fs.readFileSync(stateFile, "utf-8")) as GhState;

  /** One session: its folder, its prompt and the `start` calls made from it. */
  const session = (workflow: string, prompt: string) => {
    const dir = newSessionDir(path.join(cwd, ".git", "bkit-outbox"));
    const promptFile = path.join(dir, "prompt.md");
    fs.writeFileSync(promptFile, `${prompt}\n`);
    const argv = (...extra: string[]) => [
      "workflows",
      "start",
      `--workflow=${workflow}`,
      `--prompt-file=${promptFile}`,
      `--session-dir=${dir}`,
      ...extra,
    ];
    return {
      dir,
      promptFile,
      argv,
      start: (...extra: string[]) => run(cwd, argv(...extra)),
      answer: (reply: string, ...extra: string[]) => {
        const file = path.join(dir, "owner-answer.md");
        fs.writeFileSync(file, `${reply}\n`);
        return run(cwd, argv(`--answer-file=${file}`, ...extra));
      },
      write: (name: string, body: string) => fs.writeFileSync(path.join(dir, name), body),
    };
  };

  return {
    cwd,
    remote,
    session,
    gh: readState,
    setGh: (change: Partial<GhState>) =>
      fs.writeFileSync(stateFile, JSON.stringify({ ...readState(), ...change })),
    /** Every `gh` call so far, its arguments joined by spaces. */
    ghCalls: () => {
      const file = path.join(bin, "calls");
      if (!fs.existsSync(file)) return [];
      return fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as string[]).join(" "));
    },
    /** Every workflow lock file of the main checkout. */
    locks: () => {
      const plans = path.join(cwd, "docs", "plans");
      return fs.readdirSync(plans).flatMap((month) => {
        const logs = path.join(plans, month, "logs");
        if (!fs.existsSync(logs)) return [];
        return fs
          .readdirSync(logs)
          .map((fid) => path.join(logs, fid, ".lock"))
          .filter((file) => fs.existsSync(file));
      });
    },
    /** A feature branch off `dev`, pushed to `origin`. */
    branch: (name: string) => {
      git(cwd, "branch", name, "dev");
      git(cwd, "push", "-q", "origin", name);
    },
    /** One more commit on `origin`'s `dev`, made from a scratch clone. */
    advanceDev: (files: Record<string, string>) => {
      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-clone-")));
      dirs.push(clone);
      git(clone, "clone", "-q", "-b", "dev", remote, ".");
      for (const [rel, body] of Object.entries(files)) write(clone, rel, body);
      git(clone, "add", "-A");
      git(clone, "commit", "-qm", "dev moved");
      git(clone, "push", "-q", "origin", "dev");
    },
  };
}
