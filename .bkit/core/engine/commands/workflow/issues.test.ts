import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { runCommand } from "../lib";
import { auditEntries } from "./audit-report";
import {
  cutEarlier,
  headingAnchor,
  isGenerated,
  issueText,
  issuesCommand,
  sortOldestFirst,
  transitionLabels,
} from "./issues";
import { stampMarker } from "./tracker";
import { FENCE_CLOSE, FENCE_INSTRUCTION_LINES, FENCE_OPEN } from "./context";

const dirs: string[] = [];

describe("waiting question labels", () => {
  it("adds bkit:question while keeping the phase label and setting review state", async () => {
    for (const [tracker, state] of [
      ["github", null],
      ["linear", "In Review"],
      ["jira", "In Review"],
    ]) {
      const cwd = dir({ tracker: { default: tracker } });
      const result = await run(cwd, [
        "issues",
        "labels",
        "--question=on",
        "--label=customer",
        "--label=bkit:build",
      ]);
      expect(result.code, result.err).toBe(0);
      expect(result.json.add).toEqual(["bkit:question"]);
      expect(result.json.remove).toEqual([]);
      expect(result.json.labels).toEqual(["customer", "bkit:build", "bkit:question"]);
      expect(result.json.trackerState).toBe(state);
    }
  });

  it("clears bkit:question on phase start, failed, and next transitions", async () => {
    const cwd = dir();
    for (const flag of ["--phase=build", "--failed=on", "--next=ship", "--next=none"]) {
      const result = await run(cwd, [
        "issues",
        "labels",
        flag,
        "--label=customer",
        "--label=bkit:build",
        "--label=bkit:question",
      ]);
      expect(result.code, result.err).toBe(0);
      expect(result.json.remove, flag).toContain("bkit:question");
      expect(result.json.labels, flag).not.toContain("bkit:question");
      expect(result.json.labels, flag).toContain("customer");
    }
  });

  it("rejects --question=on combined with --phase, --failed=on, or --next", async () => {
    const cwd = dir();
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    try {
      for (const flag of ["--phase=build", "--failed=on", "--next=ship"]) {
        const result = await run(cwd, ["issues", "labels", "--question=on", flag]);
        expect(result.code, flag).toBe(2);
        expect(result.err, flag).not.toContain("unknown flag");
        expect(result.json, flag).toBeUndefined();
      }
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  async function checkQuestionProviderWrites() {
    const current = ["customer", "bkit:build"];
    for (const tracker of ["github", "linear", "jira"]) {
      const cwd = dir({
        tracker: {
          default: tracker,
          github: { project: false },
          jira: { site: "https://tracker.example", project: "ENG" },
        },
      });
      const calls: Array<{
        id?: number;
        query?: string;
        variables?: { input?: Record<string, unknown> };
        method?: string;
        params?: { name?: string; arguments?: Record<string, unknown> };
      }> = [];
      const bin = path.join(cwd, "bin");
      fs.mkdirSync(bin);
      fs.writeFileSync(
        path.join(bin, "gh"),
        `#!/bin/sh\ncase "$*" in\n*"--method POST"*) cat > "${cwd}/posted.json"; echo '{}' ;;\n*) echo '${JSON.stringify(current)}' ;;\nesac\n`,
        { mode: 0o755 },
      );
      const originalPath = process.env.PATH;
      const linearKey = process.env.BKIT_LINEAR_API_KEY;
      const jiraKey = process.env.BKIT_JIRA_API_KEY;
      process.env.PATH = `${bin}:${originalPath}`;
      process.env.BKIT_LINEAR_API_KEY = "test-key";
      process.env.BKIT_JIRA_API_KEY = "test-key";
      vi.stubGlobal(
        "fetch",
        vi.fn(async (_url: string, init: RequestInit) => {
          const request = JSON.parse(String(init.body)) as (typeof calls)[number];
          calls.push(request);
          if (tracker === "linear") {
            const data = request.query?.includes("issueUpdate")
              ? { issueUpdate: { success: true } }
              : request.query?.includes("issueLabels")
                ? {
                    issue: {
                      id: "issue",
                      team: {
                        id: "team",
                        states: { nodes: [{ id: "review", name: "In Review" }] },
                      },
                    },
                    issueLabels: { nodes: [{ id: "question", name: "bkit:question", team: null }] },
                  }
                : { issue: { labels: { nodes: current.map((name) => ({ name })) } } };
            return new Response(JSON.stringify({ data }));
          }
          if (request.method === "notifications/initialized")
            return new Response(null, { status: 202 });
          const result =
            request.method === "initialize"
              ? { protocolVersion: "2025-06-18", capabilities: {} }
              : {
                  content: [
                    {
                      type: "text",
                      text: JSON.stringify(
                        request.params?.name === "getJiraIssue"
                          ? { fields: { labels: current } }
                          : request.params?.arguments?.name === "listJiraIssueTransitions"
                            ? { transitions: [{ id: "review", to: { name: "In Review" } }] }
                            : {},
                      ),
                    },
                  ],
                };
          return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), {
            headers: { "content-type": "application/json", "mcp-session-id": "fixture" },
          });
        }),
      );
      try {
        const result = await run(cwd, [
          "issues",
          "labels",
          "--write",
          "--question=on",
          `--issue=${tracker === "github" ? "12" : "ENG-4"}`,
          "--owner-repo=o/r",
        ]);
        expect(result.code, result.err).toBe(0);
        expect(result.json.tracker, tracker).toMatchObject({ done: true });
        expect(result.json.labels, tracker).toEqual([...current, "bkit:question"]);
        const verify: Record<string, () => void> = {
          github: () => {
            expect(JSON.parse(fs.readFileSync(path.join(cwd, "posted.json"), "utf8"))).toEqual({
              labels: ["bkit:question"],
            });
          },
          linear: () => {
            expect(
              calls.filter((c) => c.query?.includes("issueUpdate")).map((c) => c.variables?.input),
            ).toEqual([
              { addedLabelIds: ["question"], removedLabelIds: [] },
              { stateId: "review" },
            ]);
          },
          jira: () => {
            expect(
              calls.find((c) => c.params?.name === "editJiraIssue")?.params?.arguments,
            ).toMatchObject({ fields: { labels: [...current, "bkit:question"] } });
            expect(calls.at(-1)?.params?.arguments).toMatchObject({ transitionId: "review" });
          },
        };
        verify[tracker]!();
      } finally {
        vi.unstubAllGlobals();
        restoreQueueEnvironment("PATH", originalPath);
        restoreQueueEnvironment("BKIT_LINEAR_API_KEY", linearKey);
        restoreQueueEnvironment("BKIT_JIRA_API_KEY", jiraKey);
      }
    }
  }

  it(
    "writes bkit:question with --write across github, linear, and jira",
    checkQuestionProviderWrites,
  );

  it("clears bkit:failed when --question=on is set", async () => {
    const result = await run(dir(), [
      "issues",
      "labels",
      "--question=on",
      "--label=bkit:build",
      "--label=bkit:failed",
    ]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.remove).toEqual(["bkit:failed"]);
    expect(result.json.labels).toEqual(["bkit:build", "bkit:question"]);
  });
});

describe("orthogonal workflow queues", () => {
  it("auto failure uses issues labels and preserves unrelated labels without next:debug", async () => {
    const cwd = dir({ tracker: { default: "linear" } });
    const key = process.env.BKIT_LINEAR_API_KEY;
    process.env.BKIT_LINEAR_API_KEY = "test-key";
    const calls: Array<{ query: string; variables: { input?: Record<string, unknown> } }> = [];
    const current = ["customer", "bkit:plan", "bkit:auto", "next:build"];
    const answers = [
      { data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } } },
      {
        data: {
          issue: {
            id: "issue",
            team: { id: "team", states: { nodes: [{ id: "review", name: "In Review" }] } },
          },
          issueLabels: {
            nodes: ["bkit:failed", "next:build"].map((name) => ({ id: name, name, team: null })),
          },
        },
      },
      { data: { issueUpdate: { success: true } } },
      { data: { issueUpdate: { success: true } } },
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_url: string, init: RequestInit) => {
        calls.push(JSON.parse(String(init.body)));
        return new Response(JSON.stringify(answers.shift()));
      }),
    );
    try {
      const result = await run(cwd, [
        "issues",
        "labels",
        "--write",
        "--failed=on",
        "--issue=ENG-4",
      ]);
      expect(result.code, result.err).toBe(0);
      expect(result.json.tracker).toMatchObject({ done: true });
      expect(result.json.labels).toEqual([
        "customer",
        "bkit:plan",
        "bkit:auto",
        "next:build",
        "bkit:failed",
      ]);
      expect(calls[2]!.variables.input?.addedLabelIds).toEqual(["bkit:failed"]);
      expect(JSON.stringify(calls[2]!.variables.input)).not.toContain("next:build");
      expect(calls[3]!.variables.input).toEqual({ stateId: "review" });
    } finally {
      vi.unstubAllGlobals();
      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
    }
  });
  it("issues labels --write --phase=merged prints the rule delta and no full set after a failed read", async () => {
    const cwd = dir({ tracker: { default: "linear" } });
    const key = process.env.BKIT_LINEAR_API_KEY;
    process.env.BKIT_LINEAR_API_KEY = "test-key";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("denied", { status: 403 })),
    );
    try {
      const result = await run(cwd, [
        "issues",
        "labels",
        "--write",
        "--phase=merged",
        "--issue=ENG-4",
        "--label=bkit:ship",
        "--label=bkit:auto",
        "--label=next:ship",
      ]);
      expect(result.code, result.err).toBe(0);
      expect(result.json.labels).toBeNull();
      expect(result.json.add).toEqual(["bkit:merged"]);
      expect(result.json.remove).toEqual(["bkit:ship", "next:ship"]);
    } finally {
      vi.unstubAllGlobals();
      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
    }
  });

  it("transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next", async () => {
    const current = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
    for (const [next, queued] of [
      ["design", ["next:design"]],
      ["plan", ["next:plan"]],
      ["build", ["next:build"]],
      ["debug", ["next:debug"]],
      ["ship", ["next:ship"]],
      [null, []],
    ] as const) {
      const transition = { phase: undefined, next };
      const result = transitionLabels(current, transition);
      expect(result.labels).toEqual(["customer", "bkit:plan", "bkit:auto", ...queued]);
      expect(transitionLabels(result.labels, transition).labels).toEqual(result.labels);
    }
    expect(transitionLabels([...current, "bkit:failed"], { phase: "build" }).labels).toEqual([
      "customer",
      "bkit:auto",
      "bkit:build",
    ]);
    expect(transitionLabels(current, { phase: "merged" }).labels).toEqual([
      "customer",
      "bkit:auto",
      "bkit:merged",
    ]);
    const cwd = dir();
    for (const flags of [["--phase=plan", "--next=build"], ["--next=invalid"], ["--next="]]) {
      expect((await run(cwd, ["issues", "labels", ...flags])).code).toBe(2);
    }
    const cleared = await run(cwd, [
      "issues",
      "labels",
      "--label=bkit:plan",
      "--label=next:build",
      "--next=none",
    ]);
    expect(cleared.code).toBe(0);
    expect(cleared.json.labels).toEqual(["bkit:plan"]);
  });

  it("bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira", async () => {
    expect(await checkNextProviderWrites()).toEqual(["github", "linear", "jira"]);
  });
});

function restoreQueueEnvironment(key: string, value: string | undefined) {
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}

async function checkNextProviderWrites() {
  const completed: string[] = [];
  const originalPath = process.env.PATH;
  const originalLinear = process.env.BKIT_LINEAR_API_KEY;
  const originalJira = process.env.BKIT_JIRA_API_KEY;
  const current = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
  try {
    for (const tracker of ["github", "linear", "jira"]) {
      const cwd = dir({
        tracker: {
          default: tracker,
          github: { project: false },
          jira: { site: "https://tracker.example", project: "ENG" },
        },
      });
      const calls: Array<{
        id?: number;
        query?: string;
        variables?: { input?: Record<string, unknown> };
        method?: string;
        params?: { name?: string; arguments?: Record<string, unknown> };
      }> = [];
      const bin = path.join(cwd, "bin");
      fs.mkdirSync(bin);
      fs.writeFileSync(
        path.join(bin, "gh"),
        `#!/bin/sh\ncase "$*" in\n*"--method POST"*) cat > "${cwd}/posted.json"; echo '{}' ;;\n*"--method DELETE"*) printf '%s' "$*" > "${cwd}/deleted.txt"; echo '{}' ;;\n*) echo '${JSON.stringify(current)}' ;;\nesac\n`,
        { mode: 0o755 },
      );
      process.env.PATH = `${bin}:${originalPath}`;
      process.env.BKIT_LINEAR_API_KEY = "test-key";
      process.env.BKIT_JIRA_API_KEY = "test-key";
      vi.stubGlobal(
        "fetch",
        vi.fn(async (_url: string, init: RequestInit) => {
          const request = JSON.parse(String(init.body)) as (typeof calls)[number];
          calls.push(request);
          if (tracker === "linear") {
            const query = request.query ?? "";
            const data = query.includes("issueUpdate")
              ? { issueUpdate: { success: true } }
              : query.includes("issueLabels")
                ? {
                    issue: {
                      id: "issue-id",
                      team: {
                        id: "team-id",
                        states: { nodes: [{ id: "review-id", name: "In Review" }] },
                      },
                    },
                    issueLabels: {
                      nodes: ["next:build", "next:plan"].map((name) => ({
                        id: name,
                        name,
                        team: null,
                      })),
                    },
                  }
                : { issue: { labels: { nodes: current.map((name) => ({ name })) } } };
            return new Response(JSON.stringify({ data }));
          }
          if (request.method === "notifications/initialized")
            return new Response(null, { status: 202 });
          const name = request.params?.name;
          const result =
            request.method === "initialize"
              ? { protocolVersion: "2025-06-18", capabilities: {} }
              : {
                  content: [
                    {
                      type: "text",
                      text: JSON.stringify(
                        name === "getJiraIssue"
                          ? { fields: { labels: current } }
                          : name === "executeRead" &&
                              request.params?.arguments?.name === "listJiraIssueTransitions"
                            ? { transitions: [{ id: "review-id", to: { name: "In Review" } }] }
                            : {},
                      ),
                    },
                  ],
                };
          return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), {
            headers: { "content-type": "application/json", "mcp-session-id": "fixture" },
          });
        }),
      );
      const result = await run(cwd, [
        "issues",
        "labels",
        "--write",
        "--next=build",
        "--board=review",
        `--issue=${tracker === "github" ? "12" : "ENG-4"}`,
        "--owner-repo=o/r",
      ]);
      expect(result.code, tracker).toBe(0);
      expect(result.json.labels, tracker).toEqual([
        "customer",
        "bkit:plan",
        "bkit:auto",
        "next:build",
      ]);
      expect(result.json.tracker, tracker).toMatchObject({ done: true });
      const verify: Record<string, () => void> = {
        github: () => {
          expect(JSON.parse(fs.readFileSync(path.join(cwd, "posted.json"), "utf8"))).toEqual({
            labels: ["next:build"],
          });
          expect(fs.readFileSync(path.join(cwd, "deleted.txt"), "utf8")).toContain("next%3Aplan");
        },
        linear: () => {
          expect(
            calls.filter((c) => c.query?.includes("issueUpdate")).map((c) => c.variables?.input),
          ).toEqual([
            { addedLabelIds: ["next:build"], removedLabelIds: ["next:plan"] },
            { stateId: "review-id" },
          ]);
        },
        jira: () => {
          expect(
            calls.find((c) => c.params?.name === "editJiraIssue")?.params?.arguments,
          ).toMatchObject({
            fields: { labels: ["customer", "bkit:plan", "bkit:auto", "next:build"] },
          });
          expect(calls.at(-1)?.params?.arguments).toMatchObject({ transitionId: "review-id" });
        },
      };
      verify[tracker]!();
      completed.push(tracker);
    }
  } finally {
    vi.unstubAllGlobals();
    for (const [key, value] of [
      ["PATH", originalPath],
      ["BKIT_LINEAR_API_KEY", originalLinear],
      ["BKIT_JIRA_API_KEY", originalJira],
    ] as const) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
  return completed;
}
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function dir(bkit?: unknown) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-issues-")));
  dirs.push(cwd);
  spawnSync("git", ["init", "-q", "-b", "main"], { cwd });
  if (bkit !== undefined)
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ bkit }));
  return cwd;
}

/** A `--session-dir` flag naming a session folder in `cwd`'s private outbox: a workflow-run proof. */
const proofFlag = (cwd: string, name = "s1") =>
  `--session-dir=${path.join(cwd, ".git", "bkit-outbox", "sessions", name)}`;

const write = (cwd: string, rel: string, body: string) => {
  fs.writeFileSync(path.join(cwd, rel), body);
  return rel;
};

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], [issuesCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

/**
 * A Linear GraphQL stub: `commentCreate` appends to the issue's comments and to the
 * returned `sent`; any other query answers the issue with those comments.
 */
function linearCommentServer(): string[] {
  const sent: string[] = [];
  const comments: Array<{ body: string; createdAt: string }> = [];
  const create = (body: string) => {
    sent.push(body);
    comments.push({ body, createdAt: "2026-10-24T00:00:00Z" });
    return { data: { commentCreate: { success: true, comment: { url: "https://l/c" } } } };
  };
  const read = () => ({
    data: {
      issue: {
        identifier: "ENG-4",
        title: "t",
        url: "u",
        description: "",
        state: { name: "Todo" },
        labels: { nodes: [] },
        comments: { nodes: comments },
      },
    },
  });
  const answers: Record<string, (q: { variables: any }) => object> = {
    create: (q) => create(q.variables.input.body),
    read,
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_u: string, init: RequestInit) => {
      const q = JSON.parse(String(init.body)) as { query: string; variables: any };
      const kind = ["read", "create"][Number(q.query.includes("commentCreate"))]!;
      return new Response(JSON.stringify(answers[kind]!(q)));
    }),
  );
  return sent;
}

// ---------------------------------------------------------------------------
// text
// ---------------------------------------------------------------------------

describe("bkit issues text", () => {
  const GEN = "###### bkit:generated";
  const CUT = "###### bkit:ignore-earlier";

  it("drops comments whose first line is the generated marker, keeps human ones", () => {
    const r = issueText("The ask.", [
      { body: `${GEN}\n### Step 1 — Start Workflow` },
      { body: "Please also cover X." },
      { body: `  \n${GEN}  \nleading blank line still counts` },
    ]);
    expect(r).toEqual({
      text: "The ask.\n\nPlease also cover X.",
      kept: 1,
      dropped: 2,
      cut: false,
    });
  });

  it("a comment that only MENTIONS the marker later on is human input", () => {
    expect(isGenerated(`See the ${GEN} comments above.`)).toBe(false);
    expect(isGenerated(`Note:\n${GEN}`)).toBe(false);
  });

  it("keeps only what follows the LAST whole-line cut marker, marker dropped", () => {
    const r = issueText("Old plan.", [
      { body: `${CUT}\nSecond plan.` },
      { body: `Revised again.\n  ${CUT}\t\nThird plan.` },
      { body: "Follow-up." },
    ]);
    expect(r.cut).toBe(true);
    expect(r.text).toBe("Third plan.\n\nFollow-up.");
  });

  it("a stamped marker and Jira's HTML <h6> markers count; HTML prose does not", () => {
    expect(isGenerated(`${GEN} 0123456789ab\n### Step 1`)).toBe(true);
    expect(isGenerated("<h6>bkit:generated</h6><p>x</p>")).toBe(true);
    expect(isGenerated('<h6 id="bkitgenerated">bkit:generated 0123456789ab</h6><p>x</p>')).toBe(
      true,
    );
    expect(isGenerated("<p>see <h6>bkit:generated</h6></p>")).toBe(false);
    expect(isGenerated(`${GEN} not-a-hash\nx`)).toBe(false);
    const r = issueText("Old plan.", [
      { body: "<p>first</p><h6>bkit:ignore-earlier</h6><p>Second plan.</p>" },
      { body: "Follow-up." },
    ]);
    expect(r).toMatchObject({ text: "<p>Second plan.</p>\n\nFollow-up.", cut: true });
  });

  it("an inline mention of the cut token does not cut", () => {
    const text = `Use \`${CUT}\` to restart; inline ${CUT} here.`;
    expect(cutEarlier(text)).toEqual({ text, cut: false });
  });

  it("drops generated comments BEFORE cutting, so a marker inside bkit's own comment never cuts", () => {
    const r = issueText("Keep me.", [{ body: `${GEN}\n${CUT}\nbkit output` }]);
    expect(r).toMatchObject({ text: "Keep me.", cut: false, dropped: 1 });
  });

  it("sorts oldest first when every comment has a timestamp, else keeps the given order", () => {
    const newestFirst = [
      { body: "b", createdAt: "2026-10-02T00:00:00Z" },
      { body: "a", createdAt: "2026-10-01T00:00:00Z" },
    ];
    expect(sortOldestFirst(newestFirst).comments.map((c) => c.body)).toEqual(["a", "b"]);
    expect(sortOldestFirst([{ body: "b" }, newestFirst[1]!]).sorted).toBe(false);
  });

  it("reads files: GitHub created_at array and Linear {comments} wrapper; cut honours sort order", async () => {
    const cwd = dir();
    write(cwd, "desc.md", "Desc.\n");
    write(
      cwd,
      "gh.json",
      JSON.stringify([
        { body: `${CUT}\nnewest`, created_at: "2026-10-03T00:00:00Z" },
        { body: "older", created_at: "2026-10-01T00:00:00Z" },
        { body: `${GEN}\nstep`, created_at: "2026-10-02T00:00:00Z" },
      ]),
    );
    const r = await run(cwd, [
      "issues",
      "text",
      "--description-file=desc.md",
      "--comments-file=gh.json",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ text: "newest", kept: 2, dropped: 1, cut: true });

    write(
      cwd,
      "lin.json",
      JSON.stringify({ comments: [{ body: "one", createdAt: "2026-10-01T00:00:00Z" }] }),
    );
    expect((await run(cwd, ["issues", "text", "--comments-file=lin.json"])).json.text).toBe("one");

    // Jira's listJiraIssueComments: a `data` envelope, `created` with a +hhmm offset.
    write(
      cwd,
      "jira.json",
      JSON.stringify({
        data: {
          appliedContentFormat: "markdown",
          comments: [
            { body: "new", created: "2026-10-21T15:06:23.863+1000" },
            { body: "old", created: "2026-10-21T15:06:23.398+1000" },
          ],
        },
      }),
    );
    expect((await run(cwd, ["issues", "text", "--comments-file=jira.json"])).json.text).toBe(
      "old\n\nnew",
    );
  });

  it("exits 3 on a missing or malformed file and 2 with no input at all", async () => {
    const cwd = dir();
    write(cwd, "bad.json", '[{"text":"no body"}]');
    expect((await run(cwd, ["issues", "text", "--comments-file=bad.json"])).code).toBe(3);
    expect((await run(cwd, ["issues", "text", "--comments-file=none.json"])).code).toBe(3);
    write(cwd, "nojson.json", "nope");
    expect((await run(cwd, ["issues", "text", "--comments-file=nojson.json"])).code).toBe(3);
    expect((await run(cwd, ["issues", "text"])).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// labels
// ---------------------------------------------------------------------------

describe("bkit issues labels", () => {
  const labels = (cwd: string, ...args: string[]) => run(cwd, ["issues", "labels", ...args]);

  it("a new phase drops the old phase, next:* and bkit:failed, keeps bkit:auto and foreign labels", async () => {
    const r = await labels(
      dir(),
      "--label=bug",
      "--label=bkit:design",
      "--label=bkit:auto",
      "--label=bkit:failed",
      "--label=next:plan",
      "--label=nextjs",
      "--phase=plan",
    );
    expect(r.json).toEqual({
      add: ["bkit:plan"],
      remove: ["bkit:design", "next:plan", "bkit:failed"],
      labels: ["bug", "bkit:auto", "nextjs", "bkit:plan"],
      changed: true,
      autoRouteSuffix: " bkit [auto route]",
      trackerState: null,
      board: null,
      boardSkipped: null,
    });
  });

  it("drops every other phase label, however many there are", () => {
    expect(
      transitionLabels(["bkit:design", "bkit:plan", "bkit:build"], { phase: "build" }),
    ).toEqual({
      add: [],
      remove: ["bkit:design", "bkit:plan"],
      labels: ["bkit:build"],
    });
  });

  it("debug is a phase: it replaces the phase it debugs and clears bkit:failed", async () => {
    const r = await labels(dir(), "--label=bkit:build", "--label=bkit:failed", "--phase=debug");
    expect(r.json).toMatchObject({
      add: ["bkit:debug"],
      remove: ["bkit:build", "bkit:failed"],
      labels: ["bkit:debug"],
      trackerState: null,
    });
    expect(transitionLabels(["bkit:debug"], { phase: "ship" }).labels).toEqual(["bkit:ship"]);
  });

  it("a Failure Path keeps the phase label and the waiting next workflow", () => {
    expect(transitionLabels(["bkit:build", "next:ship"], { failed: true })).toEqual({
      add: ["bkit:failed"],
      remove: [],
      labels: ["bkit:build", "next:ship", "bkit:failed"],
    });
  });

  it("failed on adds, failed off removes, and a no-op reports changed=false", async () => {
    expect((await labels(dir(), "--label=bkit:build", "--failed=on")).json.add).toEqual([
      "bkit:failed",
    ]);
    expect((await labels(dir(), "--label=bkit:failed", "--failed=off")).json.remove).toEqual([
      "bkit:failed",
    ]);
    const noop = await labels(dir(), "--label=bkit:build", "--phase=build");
    expect(noop.json).toMatchObject({ add: [], remove: [], changed: false });
  });

  it("merged drops every phase label and bkit:failed; refuses --failed=on with it", async () => {
    const r = await labels(
      dir(),
      "--label=bkit:ship",
      "--label=bkit:failed",
      "--label=bkit:auto",
      "--phase=merged",
    );
    expect(r.json).toMatchObject({
      add: ["bkit:merged"],
      remove: ["bkit:ship", "bkit:failed"],
      labels: ["bkit:auto", "bkit:merged"],
      trackerState: null,
    });
    expect((await labels(dir(), "--phase=merged", "--failed=on")).code).toBe(2);
    expect((await labels(dir(), "--phase=build", "--failed=on")).code).toBe(2);
  });

  it("autoRouteSuffix follows an exact bkit:auto label, with or without a transition", async () => {
    expect((await labels(dir(), "--label=bkit:build", "--label=bkit:auto")).json).toMatchObject({
      changed: false,
      autoRouteSuffix: " bkit [auto route]",
    });
    expect((await labels(dir(), "--label=bkit:build")).json.autoRouteSuffix).toBe("");
    expect((await labels(dir(), "--label=bkit:automatic")).json.autoRouteSuffix).toBe("");
    expect((await labels(dir())).json.autoRouteSuffix).toBe("");
  });

  it("refuses an unknown phase or on/off value", async () => {
    expect((await labels(dir(), "--phase=lite")).code).toBe(2);
    expect((await labels(dir(), "--failed=yes")).code).toBe(2);
    expect((await labels(dir(), "--board=done")).code).toBe(2);
  });

  const project = { project: "https://github.com/orgs/acme/projects/3/views/1" };

  it("builds the two board payloads from bkit.tracker.github.project", async () => {
    const cwd = dir({ tracker: { default: "github", github: project } });
    const r = await labels(
      cwd,
      "--label=bkit:plan",
      "--phase=build",
      "--board=progress",
      "--issue=12",
      "--owner-repo=acme/app",
    );
    expect(r.json.boardSkipped).toBeNull();
    expect(r.json.board).toEqual({
      addItem: {
        method: "add_project_item",
        owner: "acme",
        owner_type: "org",
        project_number: 3,
        item_type: "issue",
        item_owner: "acme",
        item_repo: "app",
        issue_number: 12,
      },
      updateItem: {
        method: "update_project_item",
        owner: "acme",
        owner_type: "org",
        project_number: 3,
        item_owner: "acme",
        item_repo: "app",
        issue_number: 12,
        updated_field: { name: "Status", value: "In progress" },
      },
    });
    const review = await labels(cwd, "--board=review", "--issue=12", "--owner-repo=acme/app");
    expect(review.json.board.updateItem.updated_field.value).toBe("In review");
    expect(review.json.trackerState).toBeNull();
  });

  it.each([
    [{ tracker: { default: "github", github: { project: false } } }, "opted-out"],
    [{ tracker: { default: "github" } }, "not-configured"],
    [{ tracker: { default: "github", github: { review: "QA" } } }, "not-configured"],
    [
      { tracker: { default: "github", github: { project: "https://github.com/acme/app" } } },
      "project-url-invalid",
    ],
    [{ tracker: { default: "linear", github: project } }, "tracker-linear"],
    [{ tracker: { default: "jira", github: project } }, "tracker-jira"],
    [{}, "tracker-none"],
  ])("board is null with a reason for %j", async (bkit, reason) => {
    const r = await labels(dir(bkit), "--board=progress", "--issue=12", "--owner-repo=acme/app");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ board: null, boardSkipped: reason });
  });

  it.each([
    [{ tracker: { default: "linear" } }, "started", "In Review"],
    [
      { tracker: { default: "linear", linear: { review: "Code Review" } } },
      "started",
      "Code Review",
    ],
    [{ tracker: { default: "jira" } }, "In Progress", "In Review"],
    [
      { tracker: { default: "jira", jira: { review: "Code Review" } } },
      "In Progress",
      "Code Review",
    ],
    [{ tracker: { default: "jira", jira: { progress: "Doing", review: "QA" } } }, "Doing", "QA"],
    [{ tracker: { default: "github" } }, null, null],
    [{}, null, null],
  ])("trackerState for %j: phase start %j, hand-off %j", async (bkit, progress, review) => {
    const cwd = dir(bkit);
    expect((await labels(cwd, "--phase=build")).json.trackerState).toBe(progress);
    expect((await labels(cwd, "--board=progress")).json.trackerState).toBe(progress);
    expect((await labels(cwd, "--phase=merged")).json.trackerState).toBe(review);
    expect((await labels(cwd, "--failed=on")).json.trackerState).toBe(review);
    expect((await labels(cwd, "--board=review")).json.trackerState).toBe(review);
    expect((await labels(cwd, "--failed=off")).json.trackerState).toBeNull();
  });

  it("targets a personal board as owner_type user, with the Status option names overridden", async () => {
    const cwd = dir({
      tracker: {
        default: "github",
        github: {
          project: "https://github.com/users/me/projects/1",
          progress: "Doing",
          review: "QA",
        },
      },
    });
    const r = await labels(cwd, "--board=progress", "--issue=12", "--owner-repo=acme/app");
    expect(r.json.board.addItem).toMatchObject({
      owner: "me",
      owner_type: "user",
      project_number: 1,
    });
    expect(r.json.board.updateItem.updated_field).toEqual({ name: "Status", value: "Doing" });
    const review = await labels(cwd, "--board=review", "--issue=12", "--owner-repo=acme/app");
    expect(review.json.board.updateItem.updated_field.value).toBe("QA");
  });

  it("--board on a configured board needs --issue and --owner-repo", async () => {
    const cwd = dir({ tracker: { default: "github", github: project } });
    expect((await labels(cwd, "--board=progress", "--owner-repo=acme/app")).code).toBe(2);
    expect((await labels(cwd, "--board=progress", "--issue=12", "--owner-repo=acme")).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// comment
// ---------------------------------------------------------------------------

describe("bkit issues comment", () => {
  // `body` is the comment with its marker unstamped; every call checks the stamp is
  // the hash of the body below it.
  const comment = async (cwd: string, ...args: string[]) => {
    const r = await run(cwd, ["issues", "comment", proofFlag(cwd), ...args]);
    const printed = r.json?.comment as string | undefined;
    const body = printed?.replace(/^(###### bkit:generated) [0-9a-f]{12}/, "$1");
    if (body !== undefined) expect(stampMarker(body)).toBe(printed);
    return { ...r, body };
  };

  it("Step 1 with the workflow heading and the tree link", async () => {
    const r = await comment(
      dir(),
      "--workflow=build",
      "--workflow-heading",
      "--step-number=1",
      "--step-title=Start Workflow",
      "--owner-repo=o/r",
      "--tree=feat/1-x",
    );
    expect(r.body).toBe(
      "###### bkit:generated\n## Build Workflow\n### Step 1 — Start Workflow\n[o/r/tree/feat/1-x](https://github.com/o/r/tree/feat/1-x)",
    );
    expect(
      (
        await comment(
          dir(),
          "--workflow=auto",
          "--workflow-heading",
          "--step-number=1",
          "--step-title=Start Workflow",
          "--field=Phase=build",
        )
      ).body,
    ).toBe("###### bkit:generated\n## bkit Auto\n### Step 1 — Start Workflow - Phase: build");
  });

  it("progress header reads Group: x/y", async () => {
    const verify = await comment(
      dir(),
      "--step-number=7",
      "--step-title=Plan Verify",
      "--verdict=FAIL",
      "--failures=2",
      "--group=1",
      "--group-count=3",
      "--attempt=2",
    );
    expect(verify.body).toBe(
      "###### bkit:generated\n### Step 7 — Plan Verify - Verdict: FAIL - Failures: 2 - Group: 1/3 - Attempt: 2",
    );
  });

  it("renders header fields in the order the flags were given", async () => {
    const verify = await comment(
      dir(),
      "--step-number=7",
      "--step-title=Plan Verify",
      "--verdict=FAIL",
      "--failures=2",
      "--attempt=2",
      "--group=1",
      "--group-count=3",
    );
    expect(verify.body).toBe(
      "###### bkit:generated\n### Step 7 — Plan Verify - Verdict: FAIL - Failures: 2 - Attempt: 2 - Group: 1/3",
    );
    const gaps = await comment(
      dir(),
      "--step-number=8",
      "--step-title=Plan Gaps Remediate",
      "--verdict=PASS",
      "--group=1",
      "--group-count=1",
      "--attempt=1",
    );
    expect(gaps.body).toContain("- Group: 1/1 - Attempt: 1");
    const diag = await comment(
      dir(),
      "--step-number=15",
      "--step-title=Failure Diagnose",
      "--verdict=PASS",
      "--attempt=1",
    );
    expect(diag.body).toContain("Failure Diagnose - Verdict: PASS - Attempt: 1");
    const soak = await comment(
      dir(),
      "--step-number=7",
      "--step-title=Failure Remediate Soak",
      "--verdict=PASS",
      "--field=Soak Attempt=2/3",
      "--field=Normal Attempt=1",
    );
    expect(soak.body).toContain("- Verdict: PASS - Soak Attempt: 2/3 - Normal Attempt: 1");
    const push = await comment(
      dir(),
      "--step-number=8",
      "--step-title=Push Remediation",
      "--attempt=2",
    );
    expect(push.body).toBe("###### bkit:generated\n### Step 8 — Push Remediation - Attempt: 2");
  });

  it("summary: artifact link at --ref, then the artifact verbatim", async () => {
    const cwd = dir();
    write(cwd, "summary.md", "# Summary\n\nAll good.\n\n");
    const r = await comment(
      cwd,
      "--step-number=17",
      "--step-title=Summary",
      "--verdict=PASS",
      "--owner-repo=o/r",
      "--ref=feat/1-x",
      "--artifact=docs/plans/202610/logs/1-x/build-summary.md",
      "--body-file=summary.md",
    );
    expect(r.body).toBe(
      [
        "###### bkit:generated",
        "### Step 17 — Summary - Verdict: PASS",
        "[build-summary.md](https://github.com/o/r/blob/feat/1-x/docs/plans/202610/logs/1-x/build-summary.md)",
        "# Summary\n\nAll good.",
      ].join("\n"),
    );
  });

  it("artifact path#Heading links that section of the rendered doc", async () => {
    const r = await comment(
      dir(),
      "--step-number=10",
      "--step-title=Summary",
      "--owner-repo=o/r",
      "--ref=dev",
      "--artifact=docs/plans/202610/641-x-design.md#Risks & Open Questions",
    );
    expect(r.body).toBe(
      [
        "###### bkit:generated",
        "### Step 10 — Summary",
        "[641-x-design.md § Risks & Open Questions](https://github.com/o/r/blob/dev/docs/plans/202610/641-x-design.md#risks--open-questions)",
      ].join("\n"),
    );
  });

  it.each([
    ["Overview", "overview"],
    ["Step 2 — Worktree Setup", "step-2--worktree-setup"],
    ["`bkit issues comment` (v4.9)", "bkit-issues-comment-v49"],
    ["snake_case and-hyphen", "snake_case-and-hyphen"],
    ["Ünïcode Überschrift", "ünïcode-überschrift"],
  ])("headingAnchor(%j) is GitHub's %j", (heading, anchor) => {
    expect(headingAnchor(heading)).toBe(anchor);
  });

  it("close: tree, PR and run links, then Artifacts and Telemetry sections", async () => {
    const cwd = dir();
    write(cwd, "a.md", "- a.md\n");
    write(cwd, "t.md", "runs: 1\n");
    const r = await comment(
      cwd,
      "--step-number=10",
      "--step-title=Close Workflow",
      "--owner-repo=o/r",
      "--tree=feat/1-x",
      "--pr-number=7",
      "--pr-url=https://github.com/o/r/pull/7",
      "--run-id=99",
      "--section=Artifacts=a.md",
      "--section=Telemetry=t.md",
    );
    expect(r.body).toBe(
      [
        "###### bkit:generated",
        "### Step 10 — Close Workflow",
        "[o/r/tree/feat/1-x](https://github.com/o/r/tree/feat/1-x)",
        "[o/r/pull/7](https://github.com/o/r/pull/7)",
        "[o/r/actions/run/99](https://github.com/o/r/actions/runs/99)",
        "#### Artifacts",
        "- a.md",
        "#### Telemetry",
        "runs: 1",
      ].join("\n"),
    );
  });

  it("raw lines follow the links (Fetch Context's not-configured line)", async () => {
    const r = await comment(
      dir(),
      "--step-number=4",
      "--step-title=Fetch Context",
      "--verdict=CONCERNS",
      "--field=Contexts=2",
      "--owner-repo=o/r",
      "--ref=b",
      "--artifact=docs/x/ctx.md",
      "--line=context=logs NOT CONFIGURED — that evidence was not checked this attempt",
    );
    expect(r.body!.split("\n").slice(2)).toEqual([
      "[ctx.md](https://github.com/o/r/blob/b/docs/x/ctx.md)",
      "context=logs NOT CONFIGURED — that evidence was not checked this attempt",
    ]);
  });

  it("failure: step, sub-step, error, and the last 20 stderr lines fenced", async () => {
    const cwd = dir();
    write(cwd, "err.txt", Array.from({ length: 25 }, (_, i) => `line ${i + 1}`).join("\n") + "\n");
    const r = await comment(
      cwd,
      "--kind=failure",
      "--step-number=7",
      "--step-title=Plan Verify",
      "--sub-step=3",
      "--error=gate exited 1",
      "--stderr-file=err.txt",
    );
    const lines = r.body!.split("\n");
    expect(lines.slice(0, 5)).toEqual([
      "###### bkit:generated",
      "### Workflow Failure",
      "Step: 7 — Plan Verify; Sub-step: 3",
      "Error: gate exited 1",
      "Stderr:",
    ]);
    expect(lines[5]).toBe("```text");
    expect(lines[6]).toBe("line 6");
    expect(lines.at(-2)).toBe("line 25");
    expect(lines.at(-1)).toBe("```");
    const bare = await comment(
      cwd,
      "--kind=failure",
      "--step-number=2",
      "--step-title=Worktree Setup",
      "--error=x",
    );
    expect(bare.body).toBe(
      "###### bkit:generated\n### Workflow Failure\nStep: 2 — Worktree Setup\nError: x",
    );
  });

  it("failure: --error-file carries the error text, trailing newlines dropped; a missing file exits 3", async () => {
    const cwd = dir();
    write(cwd, "error.md", "gh pr merge refused: head moved\n\n");
    const r = await comment(
      cwd,
      "--kind=failure",
      "--step-number=10",
      "--step-title=Merge",
      "--error-file=error.md",
    );
    expect(r.body).toBe(
      "###### bkit:generated\n### Workflow Failure\nStep: 10 — Merge\nError: gh pr merge refused: head moved",
    );
    const missing = await run(cwd, [
      "issues",
      "comment",
      proofFlag(cwd),
      "--kind=failure",
      "--step-number=1",
      "--step-title=S",
      "--error-file=none.md",
    ]);
    expect(missing.code).toBe(3);
  });

  it("a stderr capture holding backticks cannot close its fence", async () => {
    const cwd = dir();
    write(cwd, "err.txt", "```\ninjected\n");
    const r = await comment(
      cwd,
      "--kind=failure",
      "--step-number=1",
      "--step-title=S",
      "--error=e",
      "--stderr-file=err.txt",
    );
    expect(r.body).toContain("````text\n```\ninjected\n````");
  });

  it("handover: link and handover content", async () => {
    const cwd = dir();
    write(cwd, "h.md", "Stuck on X.\n");
    const r = await comment(
      cwd,
      "--kind=handover",
      "--owner-repo=o/r",
      "--ref=feat/1-x",
      "--artifact=docs/plans/202610/logs/1-x/build-handover.md",
      "--body-file=h.md",
    );
    expect(r.body).toBe(
      "###### bkit:generated\n### Workflow Handover\n[build-handover.md](https://github.com/o/r/blob/feat/1-x/docs/plans/202610/logs/1-x/build-handover.md)\nStuck on X.",
    );
  });

  it("audit: slug heading, header fields, and the summary", async () => {
    const cwd = dir();
    write(cwd, "a.md", "## Overview\n\nAll clear.\n");
    const r = await comment(
      cwd,
      "--kind=audit",
      "--audit-slug=security",
      "--field=Status=COMPLETE",
      "--field=Findings=CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2",
      "--line=Report: docs/audits/202610/security.md",
      "--body-file=a.md",
    );
    expect(r.body).toBe(
      "###### bkit:generated\n### Audit Summary: security - Status: COMPLETE - Findings: CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2\nReport: docs/audits/202610/security.md\n## Overview\n\nAll clear.",
    );
  });

  it("defuses a whole-line cut marker copied in from an artifact", async () => {
    const cwd = dir();
    write(cwd, "s.md", "Above.\n###### bkit:ignore-earlier\nBelow.\n");
    const r = await comment(cwd, "--step-number=9", "--step-title=Summary", "--body-file=s.md");
    expect(r.body).toContain("Above.\n`###### bkit:ignore-earlier`\nBelow.");
    expect(cutEarlier(r.body!).cut).toBe(false);
  });

  it("every body opens with the generated marker, so the next run's text drops it", async () => {
    const r = await comment(dir(), "--step-number=3", "--step-title=Branch Sync");
    expect(isGenerated(r.body!)).toBe(true);
  });

  it.each([
    [["--step-title=X"]],
    [["--step-number=1"]],
    [["--step-number=x1", "--step-title=X"]],
    [["--kind=failure", "--step-number=1", "--step-title=X"]],
    [["--kind=other"]],
    [["--step-number=1", "--step-title=X", "--tree=dev"]],
    [["--step-number=1", "--step-title=X", "--owner-repo=o/r", "--artifact=a.md"]],
    [["--step-number=1", "--step-title=X", "--owner-repo=o/r", "--ref=dev", "--artifact=a.md#"]],
    [["--step-number=1", "--step-title=X", "--field=novalue"]],
    [["--step-number=1", "--step-title=X", "--group-count=2"]],
    [["--step-number=1", "--step-title=X", "--workflow-heading"]],
    [["--kind=audit"]],
    [["--kind=audit", "--audit-slug=Bad Slug"]],
  ])("refuses %j (exit 2)", async (args) => {
    const r = await comment(dir(), ...args);
    expect(r.code).toBe(2);
    expect(r.err).not.toContain("workflow steps only");
  });

  it("audit comment derives Findings from --report", async () => {
    const AUDIT = ["--kind=audit", "--audit-slug=security"];
    const cwd = dir();
    write(cwd, "a.md", "## Overview\n\nAll clear.\n");
    write(
      cwd,
      "report.md",
      [
        "# Security Audit",
        "",
        "## Findings",
        "",
        "| ID | Severity | Title | Location | Evidence | Expected | Key |",
        "| --- | --- | --- | --- | --- | --- | --- |",
        "| security-1 | HIGH | Token logged | src/a.ts:10 | seen | fix | new |",
        "| security-2 | LOW | Verbose error | src/b.ts:2 | seen | fix | new |",
        "| security-3 | LOW | Old cipher | src/c.ts:7 | seen | fix | new |",
        "",
      ].join("\n"),
    );
    const manual = await comment(
      cwd,
      ...AUDIT,
      "--field=Status=COMPLETE",
      "--field=Findings=CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2",
      "--line=Report: docs/audits/202610/security.md",
      "--body-file=a.md",
    );
    const derived = await comment(
      cwd,
      ...AUDIT,
      "--report=report.md",
      "--field=Status=COMPLETE",
      "--line=Report: docs/audits/202610/security.md",
      "--body-file=a.md",
    );
    expect(derived.code).toBe(0);
    expect(derived.body).toContain("Findings: CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2");
    expect(derived.body).toBe(manual.body);

    // A hand-written count beside the report could disagree with it, so it is refused.
    const conflicting = await comment(
      cwd,
      ...AUDIT,
      "--report=report.md",
      "--field=Findings=CRITICAL 9 · HIGH 9 · MEDIUM 9 · LOW 9",
    );
    expect(conflicting.code).not.toBe(0);
    expect(conflicting.json?.comment).toBeUndefined();
  });

  it("exits 3 when a body, section or stderr file is missing", async () => {
    expect(
      (await comment(dir(), "--step-number=1", "--step-title=X", "--body-file=nope.md")).code,
    ).toBe(3);
    expect(
      (await comment(dir(), "--step-number=1", "--step-title=X", "--section=A=nope.md")).code,
    ).toBe(3);
  });
});

describe("issues reaches the tracker only through tracker.ts", () => {
  it("never shells out or fetches itself", () => {
    const src = fs.readFileSync(path.join(__dirname, "issues.ts"), "utf-8");
    expect(src).not.toMatch(/node:child_process|spawnSync|execSync|\bfetch\(/);
    expect(src).toContain('from "./tracker.js"');
  });
});

describe("bkit issues comment --post", () => {
  const STEP = ["issues", "comment", "--step-number=3", "--step-title=Plan Verify"];
  // Every call here carries a session path under the repo's outbox, the workflow-run proof.
  const proven = (cwd: string, argv: string[]) => run(cwd, [...argv, proofFlag(cwd)]);
  const saved = process.env.BKIT_LINEAR_API_KEY;
  beforeEach(() => {
    delete process.env.BKIT_LINEAR_API_KEY;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("without --post prints no tracker key and calls nothing", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const r = await proven(dir({ tracker: { default: "linear" } }), STEP);
    expect(r.code).toBe(0);
    expect(r.json).not.toHaveProperty("tracker");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("skips tracker none and an issue-less FID", async () => {
    expect(
      (await proven(dir({ tracker: { default: "none" } }), [...STEP, "--post", "--fid=x"])).json
        .tracker,
    ).toEqual({ skipped: "tracker-none" });
    expect(
      (await proven(dir({ tracker: { default: "linear" } }), [...STEP, "--post", "--fid=dev-ci-x"]))
        .json.tracker,
    ).toEqual({ skipped: "no-issue" });
  });

  it("posts the printed body; an identical recent comment is not posted twice", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    const sent = linearCommentServer();
    const first = await proven(cwd, [...STEP, "--post", "--fid=eng-4-x"]);
    expect(first.json.tracker).toEqual({ done: true, action: "comment", url: "https://l/c" });
    expect(sent).toEqual([first.json.comment]);
    const again = await proven(cwd, [...STEP, "--post", "--fid=eng-4-x"]);
    expect(again.json.tracker).toMatchObject({ done: true, deduped: true });
    expect(sent).toHaveLength(1);
  });

  it("renders audit comments from the report and preserves tracker adapters", async () => {
    const AUDIT = ["issues", "comment", "--kind=audit", "--audit-slug=security"];
    const report = (severity: string) =>
      [
        "# Security Audit",
        "",
        "## Findings",
        "",
        "| ID | Severity | Title | Location | Evidence | Expected | Key |",
        "| --- | --- | --- | --- | --- | --- | --- |",
        `| security-1 | ${severity} | Token logged | src/a.ts:10 | seen | fix | new |`,
        "| security-2 | LOW | Verbose error | src/b.ts:2 | seen | fix | new |",
        "| security-3 | LOW | Old cipher | src/c.ts:7 | seen | fix | new |",
        "",
      ].join("\n");
    const cwd = dir({ tracker: { default: "none" } });
    write(cwd, "a.md", "## Overview\n\nAll clear.\n");
    write(cwd, "r.md", report("HIGH"));
    const STATUS = ["--field=Status=COMPLETE", "--line=Report: docs/audits/202610/security.md"];

    // The report renders the very comment the hand-written flags render: same counts.
    const manual = await proven(cwd, [
      ...AUDIT,
      ...STATUS,
      "--field=Findings=CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2",
      "--body-file=a.md",
    ]);
    const derived = await proven(cwd, [...AUDIT, ...STATUS, "--report=r.md", "--body-file=a.md"]);
    expect(derived.code).toBe(0);
    expect(derived.json.comment).toBe(manual.json.comment);

    // A hand-written count beside the report could disagree with it, so it is refused.
    const conflicting = await proven(cwd, [
      ...AUDIT,
      "--report=r.md",
      "--field=Findings=CRITICAL 9 · HIGH 9 · MEDIUM 9 · LOW 9",
    ]);
    expect(conflicting.code).not.toBe(0);
    expect(conflicting.json?.comment).toBeUndefined();

    // A bad report produces no comment at all, with or without --post, and calls no tracker.
    process.env.BKIT_LINEAR_API_KEY = "k";
    const sent = linearCommentServer();
    const badDir = dir({ tracker: { default: "linear" } });
    write(badDir, "bad.md", report("SEVERE"));
    const invalid = await proven(badDir, [...AUDIT, "--report=bad.md", "--post", "--fid=eng-4-x"]);
    expect([undefined, null]).toContain(invalid.json?.comment);
    expect(sent).toEqual([]);

    // Tracker none still skips, and Linear still posts the printed body once, deduplicated on a re-run.
    expect(
      (await proven(cwd, [...AUDIT, ...STATUS, "--report=r.md", "--post", "--fid=x"])).json.tracker,
    ).toEqual({ skipped: "tracker-none" });
    const linear = dir({ tracker: { default: "linear" } });
    write(linear, "r.md", report("HIGH"));
    const post = [...AUDIT, ...STATUS, "--report=r.md", "--post", "--fid=eng-4-x"];
    const first = await proven(linear, post);
    expect(first.json.tracker).toMatchObject({ done: true, action: "comment" });
    expect(sent).toEqual([first.json.comment]);
    expect(first.json.comment).toContain(
      "Audit Summary: security - Status: COMPLETE - Findings: CRITICAL 0 · HIGH 1 · MEDIUM 0 · LOW 2",
    );
    const again = await proven(linear, post);
    expect(again.json.tracker).toMatchObject({ done: true, deduped: true });
    expect(sent).toHaveLength(1);
  });

  it("a failed post exits 0 with done false and the reason", async () => {
    const r = await proven(dir({ tracker: { default: "linear" } }), [
      ...STEP,
      "--post",
      "--issue=ENG-4",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.tracker).toEqual({ done: false, action: "comment", reason: "auth" });
  });

  it("prints commentFile: the multi-line comment byte-for-byte, for the MCP fallback", async () => {
    const cwd = dir({ tracker: { default: "linear" } });
    const r = await proven(cwd, [
      ...STEP,
      "--line=first",
      "--line=back\\slash",
      "--post",
      "--issue=ENG-4",
    ]);
    expect(r.json.tracker).toMatchObject({ done: false });
    expect(r.json.comment).toContain("\nfirst\nback\\slash");
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
  });

  it("--file: an engine-action row per run dedups a re-run without reading the issue", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    const file = path.join(cwd, "status.jsonl");
    fs.writeFileSync(
      file,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-24T00:00:00Z" })}\n`,
    );
    const sent = linearCommentServer();
    const first = await proven(cwd, [...STEP, "--post", "--issue=ENG-4", `--file=${file}`]);
    expect(first.json.tracker).toEqual({ done: true, action: "comment", url: "https://l/c" });
    const row = JSON.parse(fs.readFileSync(file, "utf-8").trim().split("\n").at(-1)!);
    expect(row).toMatchObject({ type: "engine-action", action: "comment" });
    expect(row.key).toBe("build/1/step/3/-/-/comment");
    vi.stubGlobal("fetch", vi.fn());
    const again = await proven(cwd, [...STEP, "--post", "--issue=ENG-4", `--file=${file}`]);
    expect(again.json.tracker).toMatchObject({ done: true, deduped: true, url: "https://l/c" });
    expect(sent).toHaveLength(1);
  });
});

describe("bkit issues comment workflow-run proof", () => {
  const STEP = ["issues", "comment", "--step-number=3", "--step-title=Plan Verify"];
  const sessions = (cwd: string) => path.join(cwd, ".git", "bkit-outbox", "sessions");
  const saved = process.env.BKIT_LINEAR_API_KEY;
  beforeEach(() => {
    delete process.env.BKIT_LINEAR_API_KEY;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("refuses a call with no workflow-run proof and prints no body", async () => {
    const cwd = dir();
    write(cwd, "secret-body.md", "Private body.\n");
    const bare = await run(cwd, STEP);
    expect(bare.code).toBe(2);
    expect(bare.err).toContain("workflow steps only");
    expect(bare.err).toContain("plain markdown");
    expect(bare.json?.comment).toBeUndefined();

    const outside = "/nowhere/secret-session";
    const given = await run(cwd, [
      ...STEP,
      `--session-dir=${outside}`,
      "--file=secret-status.jsonl",
      "--body-file=secret-body.md",
    ]);
    expect(given.code).toBe(2);
    expect(given.err).toContain("workflow steps only");
    expect(given.json?.comment).toBeUndefined();
    expect(given.err).not.toContain("secret-session");
    expect(given.err).not.toContain("secret-status");
    expect(given.err).not.toContain("secret-body");
    expect(given.err).not.toContain("Private body");
  });

  it("refuses an unproven post before any tracker request", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const cwd = dir({ tracker: { default: "linear" } });
    const r = await run(cwd, [...STEP, "--post", "--issue=ENG-4"]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("workflow steps only");
    expect(fetch).not.toHaveBeenCalled();
    expect(fs.existsSync(path.join(cwd, "tmp"))).toBe(false);
  });

  it("session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it", async () => {
    const cwd = dir();
    const root = sessions(cwd);
    fs.mkdirSync(path.join(root, "live"), { recursive: true });
    expect((await run(cwd, [...STEP, `--session-dir=${path.join(root, "live")}`])).code).toBe(0);

    // Outside the sessions folder, or nested below a session, is no proof.
    fs.mkdirSync(path.join(cwd, "other"));
    fs.mkdirSync(path.join(root, "live", "nested"));
    for (const bad of [path.join(cwd, "other"), path.join(root, "live", "nested"), root]) {
      const r = await run(cwd, [...STEP, `--session-dir=${bad}`]);
      expect(r.code, bad).toBe(2);
      expect(r.err).toContain("workflow steps only");
    }

    // A session folder that was cleaned up still proves the call.
    fs.rmSync(path.join(root, "live"), { recursive: true });
    expect((await run(cwd, [...STEP, `--session-dir=${path.join(root, "live")}`])).code).toBe(0);

    // With the whole outbox gone, a non-canonical spelling of a session path still resolves.
    fs.rmSync(path.join(cwd, ".git", "bkit-outbox"), { recursive: true, force: true });
    const spelled = `${root}/../sessions/./gone`;
    expect((await run(cwd, [...STEP, `--session-dir=${spelled}`])).code).toBe(0);
    const escaped = `${root}/../elsewhere`;
    expect((await run(cwd, [...STEP, `--session-dir=${escaped}`])).code).toBe(2);
  });

  it("status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run", async () => {
    const cwd = dir();
    const row = (workflow: string) =>
      `${JSON.stringify({ type: "workflow-started", workflow, at: "2026-10-24T00:00:00Z" })}\n`;
    write(cwd, "build.jsonl", row("build"));
    write(cwd, "plan.jsonl", row("plan"));
    write(cwd, "empty.jsonl", "");

    const ok = await run(cwd, [...STEP, "--workflow=build", "--file=build.jsonl"]);
    expect(ok.code).toBe(0);
    expect(ok.json.comment).toContain("Plan Verify");
    expect((await run(cwd, [...STEP, "--file=build.jsonl"])).code).toBe(0);

    for (const bad of [
      ["--workflow=build", "--file=missing.jsonl"],
      ["--workflow=build", "--file=plan.jsonl"],
      ["--workflow=build", "--file=empty.jsonl"],
      ["--file=empty.jsonl"],
    ]) {
      const r = await run(cwd, [...STEP, ...bad]);
      expect(r.code, bad.join(" ")).toBe(2);
      expect(r.err).toContain("workflow steps only");
    }
  });

  it("audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere", async () => {
    const cwd = dir();
    const outbox = path.join(cwd, ".git", "bkit-outbox");
    const AUDIT = ["issues", "comment", "--kind=audit", "--audit-slug=security"];
    for (const rel of [
      "audit-security/body.md",
      "audit-other/body.md",
      "audit-security/nested/body.md",
    ]) {
      fs.mkdirSync(path.dirname(path.join(outbox, rel)), { recursive: true });
      fs.writeFileSync(path.join(outbox, rel), "## Overview\n\nAll clear.\n");
    }
    write(cwd, "plain.md", "## Overview\n\nAll clear.\n");

    const ok = await run(cwd, [
      ...AUDIT,
      `--body-file=${path.join(outbox, "audit-security/body.md")}`,
    ]);
    expect(ok.code).toBe(0);
    expect(ok.json.comment).toContain("Audit Summary: security");

    for (const bad of [
      path.join(outbox, "audit-other/body.md"),
      path.join(outbox, "audit-security/nested/body.md"),
      path.join(cwd, "plain.md"),
    ]) {
      const r = await run(cwd, [...AUDIT, `--body-file=${bad}`]);
      expect(r.code, bad).toBe(2);
      expect(r.err).toContain("workflow steps only");
    }
  });

  it("refuses a call whose proof cannot be resolved", async () => {
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-nogit-")));
    dirs.push(outside);
    const noRepo = await run(outside, [
      ...STEP,
      `--session-dir=${path.join(outside, ".git", "bkit-outbox", "sessions", "s1")}`,
    ]);
    expect(noRepo.code).toBe(2);
    expect(noRepo.err).toContain("workflow steps only");

    const cwd = dir();
    fs.mkdirSync(path.join(cwd, "status-dir"));
    const asDir = await run(cwd, [...STEP, "--workflow=build", "--file=status-dir"]);
    expect(asDir.code).toBe(2);
    expect(asDir.err).toContain("workflow steps only");
  });

  it("checks the run proof before skipping an issue-less call", async () => {
    const cases: Array<[unknown, string, string]> = [
      [{ tracker: { default: "linear" } }, "--fid=dev-ci-x", "no-issue"],
      [{ tracker: { default: "none" } }, "--fid=x", "tracker-none"],
    ];
    for (const [bkit, fid, skipped] of cases) {
      const cwd = dir(bkit);
      const bare = await run(cwd, [...STEP, "--post", fid]);
      expect(bare.code, fid).toBe(2);
      expect(bare.err).toContain("workflow steps only");
      expect(bare.json?.tracker).toBeUndefined();

      const proven = await run(cwd, [...STEP, "--post", fid, proofFlag(cwd)]);
      expect(proven.code, fid).toBe(0);
      expect(proven.json.tracker).toEqual({ skipped });
    }
  });
});

describe("bkit issues comment summary", () => {
  it("the comment verb's summary says it is for workflow steps only", () => {
    expect(issuesCommand.verbs.comment!.summary).toContain(
      "workflow steps only, never for ad-hoc comments",
    );
  });
});

// ---------------------------------------------------------------------------
// fetch / related — the engine reads the issue straight to files
// ---------------------------------------------------------------------------

/** A Linear GraphQL stub answering `issue(id:)` from `issues`, keyed by identifier. */
function linearIssues(
  issues: Record<
    string,
    {
      title: string;
      state: string;
      description: string;
      comments: object[];
      labels?: string[];
      url?: string | null;
    }
  >,
) {
  const calls: string[] = [];
  const fetch = vi.fn(async (_u: string, init: RequestInit) => {
    const q = JSON.parse(String(init.body)) as { query: string; variables: { id: string } };
    calls.push(q.variables.id);
    const i = issues[q.variables.id];
    return new Response(
      JSON.stringify({
        data: {
          issue: i
            ? {
                identifier: q.variables.id,
                title: i.title,
                url: i.url === undefined ? `https://linear.app/x/issue/${q.variables.id}` : i.url,
                description: i.description,
                state: { name: i.state },
                labels: { nodes: (i.labels ?? []).map((name) => ({ name })) },
                comments: { nodes: i.comments },
              }
            : null,
        },
      }),
    );
  });
  vi.stubGlobal("fetch", fetch);
  return calls;
}

describe("bkit issues fetch", () => {
  const saved = process.env.BKIT_LINEAR_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("writes the description raw, comments oldest first and the facts; prints facts, never the body", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    linearIssues({
      "ENG-4": {
        title: "Export CSV",
        state: "Todo",
        labels: ["bkit:design"],
        description: "The ask.\n<!-- raw html stays -->",
        comments: [
          { body: "second", createdAt: "2026-10-02T00:00:00Z" },
          { body: "first", createdAt: "2026-10-01T00:00:00Z" },
        ],
      },
    });
    const out = path.join(cwd, "session");
    const r = await run(cwd, ["issues", "fetch", "--fid=eng-4-export-csv", `--session-dir=${out}`]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      title: "Export CSV",
      url: "https://linear.app/x/issue/ENG-4",
      state: "Todo",
      labels: ["bkit:design"],
      terminal: false,
      files: {
        description: path.join(out, "issue-description.md"),
        comments: path.join(out, "issue-comments.json"),
        facts: path.join(out, "issue-facts.json"),
      },
    });
    expect(fs.readFileSync(path.join(out, "issue-description.md"), "utf-8")).toBe(
      "The ask.\n<!-- raw html stays -->",
    );
    const comments = JSON.parse(fs.readFileSync(path.join(out, "issue-comments.json"), "utf-8"));
    expect(comments.map((c: { body: string }) => c.body)).toEqual(["first", "second"]);
    expect(JSON.parse(fs.readFileSync(path.join(out, "issue-facts.json"), "utf-8"))).toEqual({
      title: "Export CSV",
      url: "https://linear.app/x/issue/ENG-4",
      state: "Todo",
      labels: ["bkit:design"],
      terminal: false,
    });
    // The files feed `issues text` unchanged.
    const text = await run(cwd, [
      "issues",
      "text",
      `--description-file=${path.join(out, "issue-description.md")}`,
      `--comments-file=${path.join(out, "issue-comments.json")}`,
    ]);
    expect(text.json.text).toBe("The ask.\n<!-- raw html stays -->\n\nfirst\n\nsecond");
  });

  it("fetch prints terminal in its facts and in issue-facts.json", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              data: {
                issue: {
                  identifier: "ENG-4",
                  title: "Export CSV",
                  url: "https://linear.app/x/issue/ENG-4",
                  description: "d",
                  state: { name: "Shipped", type: "completed" },
                  labels: { nodes: [{ name: "bkit:auto" }] },
                  comments: { nodes: [] },
                },
              },
            }),
          ),
      ),
    );
    const out = path.join(cwd, "session-terminal");
    const r = await run(cwd, ["issues", "fetch", "--issue=ENG-4", `--session-dir=${out}`]);
    expect(r.code).toBe(0);
    expect(r.json.terminal).toBe(true);
    const facts = JSON.parse(fs.readFileSync(path.join(out, "issue-facts.json"), "utf-8"));
    expect(facts).toEqual({
      title: "Export CSV",
      url: "https://linear.app/x/issue/ENG-4",
      state: "Shipped",
      labels: ["bkit:auto"],
      terminal: true,
    });
  });

  it("needs --session-dir or --outbox; skips tracker none and an issue-less run", async () => {
    expect(
      (await run(dir({ tracker: { default: "linear" } }), ["issues", "fetch", "--issue=ENG-4"]))
        .code,
    ).toBe(2);
    const none = await run(dir({ tracker: { default: "none" } }), [
      "issues",
      "fetch",
      "--fid=x",
      "--outbox=o",
    ]);
    expect(none.code).toBe(0);
    expect(none.json).toEqual({ skipped: "tracker-none" });
    const noIssue = await run(dir({ tracker: { default: "linear" } }), [
      "issues",
      "fetch",
      "--fid=dev-ci-x",
      "--outbox=o",
    ]);
    expect(noIssue.json).toEqual({ skipped: "no-issue" });
  });

  it("exits 80 with the reason on a network failure and writes nothing", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw Object.assign(new TypeError("fetch failed"), { cause: { code: "ENOTFOUND" } });
      }),
    );
    const r = await run(cwd, ["issues", "fetch", "--issue=ENG-4", "--outbox=o"]);
    expect(r.code).toBe(80);
    expect(r.json).toEqual({ reason: "network" });
    expect(fs.existsSync(path.join(cwd, "o"))).toBe(false);
  });

  it("exits 80 with reason auth when the key is unset, never printing a key", async () => {
    delete process.env.BKIT_LINEAR_API_KEY;
    const r = await run(dir({ tracker: { default: "linear" } }), [
      "issues",
      "fetch",
      "--issue=ENG-4",
      "--outbox=o",
    ]);
    expect(r.code).toBe(80);
    expect(r.json).toEqual({ reason: "auth" });
  });
});

function linearBlockers(nodes: object[] | null) {
  vi.stubGlobal(
    "fetch",
    vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            data: { issue: nodes && { inverseRelations: { nodes } } },
          }),
        ),
    ),
  );
}

function failingFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("nope", { status: 401 })),
  );
}

describe("bkit issues blocked-by", () => {
  const saved = process.env.BKIT_LINEAR_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("prints each blocker's state and how many are still open", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    linearBlockers([
      {
        type: "blocks",
        issue: { identifier: "ENG-1", state: { name: "Done", type: "completed" } },
      },
      {
        type: "related",
        issue: { identifier: "ENG-2", state: { name: "Todo", type: "unstarted" } },
      },
      {
        type: "blocks",
        issue: { identifier: "ENG-3", state: { name: "Todo", type: "unstarted" } },
      },
    ]);
    const r = await run(cwd, ["issues", "blocked-by", "--issue=ENG-4"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      blockers: [
        { id: "ENG-1", state: "Done" },
        { id: "ENG-3", state: "Todo" },
      ],
      open: 1,
    });
  });

  it("skips with tracker none", async () => {
    const cwd = dir({ tracker: { default: "none" } });
    const r = await run(cwd, ["issues", "blocked-by", "--issue=4"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ skipped: "tracker-none" });
  });

  it("exits 80 with the reason when the tracker read fails", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    failingFetch();
    const r = await run(cwd, ["issues", "blocked-by", "--issue=ENG-4"]);
    expect(r.code).toBe(80);
    expect(r.json).toEqual({ reason: "auth" });
  });
});

describe("bkit issues related", () => {
  const saved = process.env.BKIT_LINEAR_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  it("writes ordinary related issue content inside the shared untrusted fence", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    const calls = linearIssues({
      "ENG-9": {
        title: "CSV export progress",
        state: "Todo",
        description: "Export the selected rows as a CSV file.",
        comments: [{ body: "Include the column headings.", createdAt: "2026-10-02T00:00:00Z" }],
      },
    });
    write(cwd, "hits.json", '["ENG-9"]');
    const result = await run(cwd, [
      "issues",
      "related",
      "--hits-file=hits.json",
      "--out=related.md",
    ]);
    expect(result.code).toBe(0);
    expect(calls).toEqual(["ENG-9"]);
    const text = fs.readFileSync(path.join(cwd, "related.md"), "utf-8");
    const lines = text.trimEnd().split("\n");
    expect(lines.slice(0, FENCE_INSTRUCTION_LINES.length)).toEqual([...FENCE_INSTRUCTION_LINES]);
    expect(lines.filter((line) => line === FENCE_OPEN)).toHaveLength(1);
    expect(lines.filter((line) => line === FENCE_CLOSE)).toHaveLength(1);
    expect(lines.at(-1)).toBe(FENCE_CLOSE);
    const payload = text.slice(
      text.indexOf(FENCE_OPEN) + FENCE_OPEN.length,
      text.lastIndexOf(FENCE_CLOSE),
    );
    expect(payload).toContain("## ENG-9 — CSV export progress (Todo)");
    expect(payload).toContain("Export the selected rows as a CSV file.");
    expect(payload).toContain("Include the column headings.");
    expect(result.json.bytes).toBe(Buffer.byteLength(text));
  });

  it("fetches each hit in rank order, up to --top, and writes the related-issues layout", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    const calls = linearIssues({
      "ENG-9": {
        title: "Nine",
        state: "Done",
        description: "nine body",
        comments: [
          { body: "###### bkit:generated\n### Step 1", createdAt: "2026-10-01T00:00:00Z" },
          { body: "human", createdAt: "2026-10-02T00:00:00Z" },
        ],
      },
      "ENG-2": { title: "Two", state: "Todo", description: "two body", comments: [] },
      "ENG-3": { title: "Three", state: "Todo", description: "three", comments: [] },
    });
    write(
      cwd,
      "hits.json",
      JSON.stringify([{ identifier: "ENG-9", title: "x" }, "eng-2", "ENG-4", "ENG-3"]),
    );
    const r = await run(cwd, [
      "issues",
      "related",
      "--hits-file=hits.json",
      "--issue=ENG-4",
      "--top=2",
      "--out=related-issues.md",
    ]);
    expect(r.code).toBe(0);
    expect(calls).toEqual(["ENG-9", "ENG-2"]);
    expect(r.json).toEqual({ path: "related-issues.md", bytes: expect.any(Number), hits: 2 });
    const text = fs.readFileSync(path.join(cwd, "related-issues.md"), "utf-8");
    expect(r.json.bytes).toBe(Buffer.byteLength(text));
    expect(text).toBe(
      [
        ...FENCE_INSTRUCTION_LINES,
        FENCE_OPEN,
        "## ENG-9 — Nine (Done)\n\nhttps://linear.app/x/issue/ENG-9\n\nnine body\n\nhuman\n\n" +
          "## ENG-2 — Two (Todo)\n\nhttps://linear.app/x/issue/ENG-2\n\ntwo body",
        FENCE_CLOSE,
        "",
      ].join("\n"),
    );
  });

  it("writes each hit's URL on its own line under the heading, and no URL line when it has none", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    linearIssues({
      "ENG-5": { title: "Five", state: "Todo", description: "five body", comments: [] },
      "ENG-6": { title: "Six", state: "Todo", description: "", comments: [], url: null },
    });
    write(cwd, "hits.json", '["ENG-5", "ENG-6"]');
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"]);
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, "r.md"), "utf-8");
    expect(text).toContain(
      "## ENG-5 — Five (Todo)\n\nhttps://linear.app/x/issue/ENG-5\n\nfive body\n\n## ENG-6 — Six (Todo)\n",
    );
    expect(text).not.toContain("## ENG-6 — Six (Todo)\n\n\n");
  });

  it("no hits is written as an inconclusive search, never as no related issues", async () => {
    const cwd = dir({ tracker: { default: "linear" } });
    write(cwd, "hits.json", "[]");
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"]);
    expect(r.json.hits).toBe(0);
    const written = fs.readFileSync(path.join(cwd, "r.md"), "utf-8");
    expect(written).toBe(
      "Search inconclusive. The tracker search returned no hits, which does not prove that no related issue exists.\n",
    );
    expect(written).not.toContain("None.");
  });

  it("skips and names unreadable or malformed hits while writing readable hits inside the fence", async () => {
    process.env.BKIT_LINEAR_API_KEY = "lin_secret_token_9999";
    const cwd = dir({ tracker: { default: "linear" } });
    const issueResponse = (id: string, title: string, description: string) =>
      new Response(
        JSON.stringify({
          data: {
            issue: {
              identifier: id,
              title,
              url: `https://linear.app/x/issue/${id}`,
              description,
              state: { name: "Todo" },
              labels: { nodes: [] },
              comments: { nodes: [] },
            },
          },
        }),
      );
    const responses: Record<string, () => Response> = {
      "ENG-9": () => issueResponse("ENG-9", "Nine", "nine body"),
      "ENG-MISSING": () => new Response(JSON.stringify({ data: { issue: null } })),
      "ENG-MALFORMED": () => new Response("not-json lin_secret_token_9999", { status: 200 }),
      "ENG-500": () => new Response("server error lin_secret_token_9999", { status: 500 }),
      "ENG-2": () => issueResponse("ENG-2", "Two", "two body"),
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        const q = JSON.parse(String(init.body)) as { variables: { id: string } };
        return responses[q.variables.id]!();
      }),
    );
    write(cwd, "hits.json", '["ENG-9", "ENG-MISSING", "ENG-MALFORMED", "ENG-500", "ENG-2"]');
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=related.md"]);
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, "related.md"), "utf-8");
    expect(r.json).toEqual({ path: "related.md", bytes: Buffer.byteLength(text), hits: 5 });
    expect(text).not.toContain("lin_secret_token_9999");
    expect(r.err).not.toContain("lin_secret_token_9999");
    expect(text).toBe(
      [
        ...FENCE_INSTRUCTION_LINES,
        FENCE_OPEN,
        "## ENG-9 — Nine (Todo)\n\nhttps://linear.app/x/issue/ENG-9\n\nnine body\n\n" +
          "## ENG-MISSING\n\nSkipped: could not read this issue (not-found).\n\n" +
          "## ENG-MALFORMED\n\nSkipped: could not read this issue (http-200).\n\n" +
          "## ENG-500\n\nSkipped: could not read this issue (http-500).\n\n" +
          "## ENG-2 — Two (Todo)\n\nhttps://linear.app/x/issue/ENG-2\n\ntwo body",
        FENCE_CLOSE,
        "",
      ].join("\n"),
    );
  });

  it("skips a single unreadable hit with a per-hit error instead of exiting 80", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(JSON.stringify({ errors: [{ message: "Malformed comment node" }] })),
      ),
    );
    write(cwd, "hits.json", '["ENG-BAD"]');
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"]);
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, "r.md"), "utf-8");
    expect(text).toContain("## ENG-BAD\n\nSkipped: could not read this issue (http-400).");
  });

  it("a hit that cannot be fetched exits 80 and writes nothing", async () => {
    delete process.env.BKIT_LINEAR_API_KEY;
    const cwd = dir({ tracker: { default: "linear" } });
    write(cwd, "hits.json", '["ENG-9"]');
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"]);
    expect(r.code).toBe(80);
    expect(r.json).toEqual({ reason: "auth" });
    expect(fs.existsSync(path.join(cwd, "r.md"))).toBe(false);
  });

  it("exits 80 and writes nothing when tracker transport or scope fails for every hit", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    write(cwd, "hits.json", '["ENG-9", "ENG-2"]');

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw Object.assign(new TypeError("fetch failed"), { cause: { code: "ENOTFOUND" } });
      }),
    );
    const net = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=net.md"]);
    expect(net.code).toBe(80);
    expect(net.json).toEqual({ reason: "network" });
    expect(fs.existsSync(path.join(cwd, "net.md"))).toBe(false);

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("forbidden", { status: 403 })),
    );
    const scope = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=scope.md"]);
    expect(scope.code).toBe(80);
    expect(scope.json).toEqual({ reason: "scope" });
    expect(fs.existsSync(path.join(cwd, "scope.md"))).toBe(false);
  });

  it("skips a single 403 hit when another related hit is readable", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear" } });
    const responses: Record<string, () => Response> = {
      "ENG-PRIVATE": () => new Response("forbidden", { status: 403 }),
      "ENG-2": () =>
        new Response(
          JSON.stringify({
            data: {
              issue: {
                identifier: "ENG-2",
                title: "Two",
                url: "https://linear.app/x/issue/ENG-2",
                description: "two body",
                state: { name: "Todo" },
                labels: { nodes: [] },
                comments: { nodes: [] },
              },
            },
          }),
        ),
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        const q = JSON.parse(String(init.body)) as { variables: { id: string } };
        return responses[q.variables.id]!();
      }),
    );
    write(cwd, "hits.json", '["ENG-PRIVATE", "ENG-2"]');
    const r = await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"]);
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, "r.md"), "utf-8");
    expect(text).toContain("## ENG-PRIVATE\n\nSkipped: could not read this issue (scope).");
    expect(text).toContain("## ENG-2 — Two (Todo)\n\nhttps://linear.app/x/issue/ENG-2\n\ntwo body");
  });

  it("a hits file that is not a list of ids exits 3", async () => {
    const cwd = dir({ tracker: { default: "linear" } });
    write(cwd, "hits.json", '{"a":1}');
    expect(
      (await run(cwd, ["issues", "related", "--hits-file=hits.json", "--out=r.md"])).code,
    ).toBe(3);
  });
});

function deniedLabelReadFetch(jiraCalls: string[]) {
  return vi.fn(async (_url: string, init: RequestInit) => {
    const request = JSON.parse(String(init.body)) as {
      id?: number;
      method?: string;
      params?: { name: string };
    };
    if (request.method === "initialize")
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: request.id,
          result: { protocolVersion: "2025-06-18", capabilities: {} },
        }),
        { headers: { "content-type": "application/json", "mcp-session-id": "fixture" } },
      );
    if (request.method === "notifications/initialized") return new Response(null, { status: 202 });
    if (request.params) jiraCalls.push(request.params.name);
    return new Response("denied", { status: 403 });
  });
}

describe("bkit issues labels --write", () => {
  it("withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing", async () => {
    const key = process.env.BKIT_LINEAR_API_KEY;
    const jiraKey = process.env.BKIT_JIRA_API_KEY;
    const originalPath = process.env.PATH;
    process.env.BKIT_LINEAR_API_KEY = "fixture";
    process.env.BKIT_JIRA_API_KEY = "fixture";
    const jiraCalls: string[] = [];
    const fetch = deniedLabelReadFetch(jiraCalls);
    vi.stubGlobal("fetch", fetch);
    try {
      for (const [tracker, issue, state] of [
        ["github", "12", null],
        ["linear", "ENG-12", "In Review"],
        ["jira", "ENG-12", "In Review"],
      ] as const) {
        const cwd = dir({
          tracker: {
            default: tracker,
            github: { project: false },
            linear: { progress: "In Review", review: "In Review" },
            jira: {
              site: "https://tracker.example",
              project: "ENG",
              progress: "In Review",
              review: "In Review",
            },
          },
        });
        const bin = path.join(cwd, "bin");
        fs.mkdirSync(bin);
        fs.writeFileSync(path.join(bin, "gh"), '#!/bin/sh\necho "HTTP 403" >&2\nexit 1\n', {
          mode: 0o755,
        });
        process.env.PATH = `${bin}:${originalPath}`;
        for (const [transition, add] of [
          ["--next=build", ["next:build"]],
          ["--next=none", []],
          ["--phase=build", ["bkit:build"]],
          ["--failed=on", ["bkit:failed"]],
        ] as const) {
          const result = await run(cwd, [
            "issues",
            "labels",
            "--write",
            transition,
            "--board=review",
            `--issue=${issue}`,
            "--owner-repo=o/r",
          ]);
          expect(result.code).toBe(0);
          expect(result.json).toMatchObject({
            labels: null,
            add,
            remove: [],
            changed: add.length > 0,
            trackerState: state,
            tracker: { done: false, reason: "scope" },
          });
        }
      }
      expect(jiraCalls).toEqual(Array(4).fill("getJiraIssue"));
    } finally {
      vi.unstubAllGlobals();
      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
      restoreQueueEnvironment("BKIT_JIRA_API_KEY", jiraKey);
      restoreQueueEnvironment("PATH", originalPath);
    }
  });

  it("retains an authoritative replacement after a successful read and failed write", async () => {
    const key = process.env.BKIT_LINEAR_API_KEY;
    process.env.BKIT_LINEAR_API_KEY = "fixture";
    const current = ["customer", "bkit:plan", "bkit:auto", "next:ship"];
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } },
          }),
        ),
      )
      .mockResolvedValueOnce(new Response("denied", { status: 403 }));
    vi.stubGlobal("fetch", fetch);
    try {
      const result = await run(dir({ tracker: { default: "linear" } }), [
        "issues",
        "labels",
        "--write",
        "--next=none",
        "--board=review",
        "--issue=ENG-12",
      ]);
      expect(result.json).toMatchObject({
        labels: ["customer", "bkit:plan", "bkit:auto"],
        remove: ["next:ship"],
        trackerState: "In Review",
        tracker: { done: false, reason: "scope" },
      });
      expect(fetch).toHaveBeenCalledTimes(2);
    } finally {
      vi.unstubAllGlobals();
      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
    }
  });

  const saved = {
    key: process.env.BKIT_LINEAR_API_KEY,
    path: process.env.PATH,
    ci: process.env.CI,
  };
  afterEach(() => {
    vi.unstubAllGlobals();
    for (const [k, v] of [
      ["BKIT_LINEAR_API_KEY", saved.key],
      ["PATH", saved.path],
      ["CI", saved.ci],
    ] as const) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  });

  it("reads the labels itself, writes the transition and the state, prints tracker done", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = dir({ tracker: { default: "linear", linear: { progress: "In Progress" } } });
    const bodies: Array<{ query: string; variables: any }> = [];
    const answers = [
      { data: { issue: { labels: { nodes: [{ name: "bkit:plan" }, { name: "next:build" }] } } } },
      {
        data: {
          issue: {
            id: "u4",
            team: { id: "t", states: { nodes: [{ id: "s2", name: "In Progress" }] } },
          },
          issueLabels: {
            nodes: [
              { id: "l-build", name: "bkit:build", team: null },
              { id: "l-plan", name: "bkit:plan", team: null },
              { id: "l-next", name: "next:build", team: null },
            ],
          },
        },
      },
      { data: { issueUpdate: { success: true } } },
      { data: { issueUpdate: { success: true } } },
    ];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        bodies.push(JSON.parse(String(init.body)));
        return new Response(JSON.stringify(answers.shift()));
      }),
    );
    const r = await run(cwd, ["issues", "labels", "--phase=build", "--write", "--fid=eng-4-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      add: ["bkit:build"],
      remove: ["bkit:plan", "next:build"],
      trackerState: "In Progress",
      tracker: { done: true, action: "labels" },
      boardWrite: null,
    });
    expect(bodies[2]!.variables.input).toEqual({
      addedLabelIds: ["l-build"],
      removedLabelIds: ["l-plan", "l-next"],
    });
    expect(bodies[3]!.variables.input).toEqual({ stateId: "s2" });
  });

  it("a failed read prints done false and the transition of the given --label set", async () => {
    delete process.env.BKIT_LINEAR_API_KEY;
    const r = await run(dir({ tracker: { default: "linear" } }), [
      "issues",
      "labels",
      "--label=bkit:plan",
      "--phase=build",
      "--write",
      "--issue=ENG-4",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      labels: null,
      add: ["bkit:build"],
      remove: ["bkit:plan"],
      tracker: { done: false, action: "labels", reason: "auth" },
    });
  });

  it("skips tracker none and a run with no issue", async () => {
    const none = await run(dir({ tracker: { default: "none" } }), [
      "issues",
      "labels",
      "--phase=build",
      "--write",
    ]);
    expect(none.json.tracker).toEqual({ skipped: "tracker-none" });
  });

  it("a malformed board target is refused before any label is written", async () => {
    const cwd = dir({
      tracker: {
        default: "github",
        github: { project: "https://github.com/orgs/acme/projects/3/views/1" },
      },
    });
    const bin = path.join(cwd, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(
      path.join(bin, "gh"),
      `#!/bin/sh\nprintf '%s\\n' "$*" >> "${path.join(cwd, "gh-calls")}"\necho '[]'\n`,
      { mode: 0o755 },
    );
    fs.writeFileSync(path.join(cwd, "gh-calls"), "");
    process.env.PATH = [bin, saved.path].join(":");
    delete process.env.CI;
    const r = await run(cwd, [
      "issues",
      "labels",
      "--phase=build",
      "--board=progress",
      "--write",
      "--issue=12",
      "--owner-repo=not-a-slug",
    ]);
    expect(r.code).toBe(2);
    expect(fs.readFileSync(path.join(cwd, "gh-calls"), "utf-8")).not.toMatch(
      /--method (POST|DELETE)/,
    );
  });

  it("on a cloud or CI runtime the board is skipped:cloud and never called", async () => {
    const cwd = dir({
      tracker: {
        default: "github",
        github: { project: "https://github.com/orgs/acme/projects/3/views/1" },
      },
    });
    spawnSync("git", ["remote", "add", "origin", "https://github.com/acme/app.git"], { cwd });
    const bin = path.join(cwd, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(
      path.join(bin, "gh"),
      `#!/bin/sh\nprintf '%s\\n' "$*" >> "${path.join(cwd, "gh-calls")}"\necho '[]'\n`,
      { mode: 0o755 },
    );
    process.env.PATH = [bin, saved.path].join(":");
    process.env.CI = "true";
    const r = await run(cwd, [
      "issues",
      "labels",
      "--phase=build",
      "--board=progress",
      "--write",
      "--issue=12",
    ]);
    expect(r.json).toMatchObject({ board: null, boardSkipped: "cloud", boardWrite: null });
    expect(fs.readFileSync(path.join(cwd, "gh-calls"), "utf-8")).not.toContain("graphql");
  });
});

describe("bkit issues audit ledger keys", () => {
  it("derives audit ledger keys under the audit-slug prefix", () => {
    const entries = auditEntries({
      slug: "security",
      findings: [
        { severity: "HIGH", title: "Missing CSRF token", location: "src/a.ts:10" },
        { severity: "LOW", title: "Verbose error", location: "src/b.ts:2" },
        { severity: "LOW", title: "Verbose error", location: "src/c.ts:7" },
        {
          severity: "LOW",
          title: "Judged",
          location: "src/d.ts:1",
          priorKey: "audit-security-old",
        },
      ],
    });
    const byLocation = (loc: string) => entries.find((e) => e.location === loc)!;
    // New keys follow the prompt's `audit-<slug>-<content-slug>` shape; a judged prior key stays.
    expect(byLocation("src/a.ts:10").key).toBe("audit-security-missing-csrf-token");
    expect(byLocation("src/d.ts:1").key).toBe("audit-security-old");
    // Duplicate titles still get distinct keys under the same prefix.
    const verbose = entries.filter((e) => e.title === "Verbose error").map((e) => e.key);
    expect(new Set(verbose).size).toBe(2);
    for (const k of verbose) expect(k.startsWith("audit-security-verbose-error")).toBe(true);
    // A derived key never equals a report-local finding ID such as `security-1`.
    const ids = new Set(entries.map((e) => e.id));
    for (const e of entries) expect(ids.has(e.key)).toBe(false);
  });
});

describe("bkit issues comment without --strategy", () => {
  it("issues comment rejects the removed --strategy flag", async () => {
    const cwd = dir({ tracker: { default: "none" } });
    const rejected = await run(cwd, [
      "issues",
      "comment",
      proofFlag(cwd),
      "--step-number=6",
      "--step-title=Failure Diagnose",
      "--attempt=1",
      "--strategy=STANDARD",
    ]);
    expect(rejected.code).toBe(2);
    expect(rejected.err).toContain("--strategy");

    const ok = await run(cwd, [
      "issues",
      "comment",
      proofFlag(cwd),
      "--step-number=6",
      "--step-title=Failure Diagnose",
      "--attempt=1",
      "--verdict=PASS",
    ]);
    expect(ok.code, ok.err).toBe(0);
    expect(String(ok.json.body)).not.toContain("Strategy:");
  });
});
