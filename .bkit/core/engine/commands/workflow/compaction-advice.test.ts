import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { appendLine, statusTimestamp } from "../../ledgers/status";
import { chatFingerprint } from "../../shared/chats";
import {
  COMPACTION_HOST_TABLE,
  compactionStateFor,
  finalizeCompactionAdvice,
  formatCompactionSentence,
  prepareCompactionAdvice,
} from "./compaction-advice";
import { runStatusRows } from "./run-facts";
import { readStatusEvents } from "./status";

let tmp = "";
let repoDir = "";
let statusPath = "";

beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-compaction-advice-"));
  repoDir = path.join(tmp, "repo");
  fs.mkdirSync(path.join(repoDir, ".git"), { recursive: true });
  fs.writeFileSync(
    path.join(repoDir, "package.json"),
    JSON.stringify({ name: "fixture", bkit: { providers: { autoCompactWindow: 300000 } } }),
    "utf8",
  );
  statusPath = path.join(tmp, "status.jsonl");
  fs.writeFileSync(statusPath, "", "utf8");
});

afterEach(() => {
  fs.rmSync(tmp, { recursive: true, force: true });
});

function writeAgyTranscript(rootDir: string, id: string, input: number, cacheRead: number): void {
  const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: "2026-10-19T01:00:00Z",
      model: "gemini-3.5-pro",
      input_tokens: input,
      cache_read_tokens: cacheRead,
    }) + "\n",
    "utf8",
  );
}

function writeOpencodeDb(
  dbPath: string,
  sessionId: string,
  input: number,
  cacheRead: number,
): void {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
    version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
    create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
    time_updated integer, data text)`);
  db.prepare(
    "insert into session_v2 values (?, 'p', null, ?, 't', '2.1.4', 'build', 1000, 2000, 2000, 'succeeded')",
  ).run(sessionId, repoDir);
  db.prepare("insert into session_message values ('m1', ?, 'assistant', 1, 1500, 1500, ?)").run(
    sessionId,
    JSON.stringify({
      id: "a1",
      tokens: { input, output: 20, cache: { read: cacheRead, write: 500 } },
    }),
  );
  db.close();
}

function readJsonl(file: string): Array<Record<string, unknown>> {
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => l.trim().length > 0)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
}

describe("compaction-advice", () => {
  it("compactionStateFor maps every platform and override combination to native, recommend-once, or limitation", () => {
    expect(COMPACTION_HOST_TABLE).toBeDefined();
    expect(compactionStateFor("claude-code", false)).toBe("native");
    expect(compactionStateFor("claude-code", true)).toBe("native");
    expect(compactionStateFor("codex", false)).toBe("native");
    expect(compactionStateFor("codex", true)).toBe("native");
    expect(compactionStateFor("antigravity", true)).toBe("native");
    expect(compactionStateFor("antigravity", false)).toBe("recommend-once");
    expect(compactionStateFor("opencode", false)).toBe("recommend-once");
    expect(compactionStateFor("opencode", true)).toBe("recommend-once");
    expect(compactionStateFor("cursor", false)).toBe("limitation");
    expect(compactionStateFor("cursor", true)).toBe("limitation");
    expect(compactionStateFor("unknown", false)).toBe("limitation");
    expect(compactionStateFor(undefined, false)).toBe("limitation");
  });

  it("prepareCompactionAdvice returns null for kill switch, paused rebase, unknown chat, native host, and limitation host", () => {
    const appDataDir = path.join(tmp, "agy-guards");
    writeAgyTranscript(appDataDir, "conv-guard", 10000, 310000);
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);
    const base = {
      chat: { platform: "antigravity" as const, id: "conv-guard" },
      runRows: [],
      step: "plan-review",
      stepLabel: "4",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir } as NodeJS.ProcessEnv,
      log,
    };

    // Kill switch off -> null.
    expect(
      prepareCompactionAdvice({
        ...base,
        env: { ...base.env, BKIT_COMPACTION_ADVICE: "off" },
      }),
    ).toBeNull();

    // Native host (override set, claude-code, codex) -> null.
    expect(
      prepareCompactionAdvice({
        ...base,
        env: { ...base.env, AGY_CLI_AUTO_COMPACT_OVERRIDE: "300000" },
      }),
    ).toBeNull();
    expect(
      prepareCompactionAdvice({
        ...base,
        chat: { platform: "claude-code", id: "cl-1" },
      }),
    ).toBeNull();
    expect(
      prepareCompactionAdvice({
        ...base,
        chat: { platform: "codex", id: "cx-1" },
      }),
    ).toBeNull();

    // Limitation host (cursor) and unknown chat / missing id -> null.
    expect(
      prepareCompactionAdvice({
        ...base,
        chat: { platform: "cursor", id: "cu-1" },
      }),
    ).toBeNull();
    expect(
      prepareCompactionAdvice({
        ...base,
        chat: { platform: "unknown" },
      }),
    ).toBeNull();
    expect(
      prepareCompactionAdvice({
        ...base,
        chat: { platform: "antigravity" },
      }),
    ).toBeNull();

    // Paused rebase -> null.
    fs.mkdirSync(path.join(repoDir, ".git", "rebase-merge"), { recursive: true });
    expect(prepareCompactionAdvice(base)).toBeNull();
    expect(logs).toEqual([]);
  });

  it("prepareCompactionAdvice stays silent below window and fires once per chat fingerprint per run with no re-arm", () => {
    const appDataDir = path.join(tmp, "agy-once");
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);

    // Below window -> null.
    writeAgyTranscript(appDataDir, "conv-once", 50000, 249999);
    expect(
      prepareCompactionAdvice({
        chat: { platform: "antigravity", id: "conv-once" },
        runRows: [],
        step: "plan-review",
        stepLabel: "4",
        cwd: repoDir,
        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
        log,
      }),
    ).toBeNull();

    // At/above window -> advised once.
    writeAgyTranscript(appDataDir, "conv-once", 12480, 300000);
    const first = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-once" },
      runRows: [],
      step: "plan-review",
      stepLabel: "4",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
      log,
    });
    expect(first).toEqual({
      kind: "advised",
      sentence: formatCompactionSentence("4", 312480, 300000),
      stepLabel: "4",
      platform: "antigravity",
      session: chatFingerprint("antigravity", "conv-once"),
      size: 312480,
      window: 300000,
    });
    expect(formatCompactionSentence("4", 312480, 300000)).toBe(
      "Step 4: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
    );

    finalizeCompactionAdvice(first, {
      statusPath,
      workflow: "plan",
      step: "plan-review",
      commentPosted: true,
      log,
    });
    const rows = readJsonl(statusPath);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "compaction-advice",
      workflow: "plan",
      step: "plan-review",
      stepLabel: "4",
      platform: "antigravity",
      session: chatFingerprint("antigravity", "conv-once"),
      result: "advised",
      size: 312480,
      window: 300000,
      posted: true,
    });

    // Later step in same chat (even if higher tokens) -> null (no re-arm).
    writeAgyTranscript(appDataDir, "conv-once", 40000, 310000);
    expect(
      prepareCompactionAdvice({
        chat: { platform: "antigravity", id: "conv-once" },
        runRows: rows as never,
        step: "plan-summary",
        stepLabel: "5",
        cwd: repoDir,
        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
        log,
      }),
    ).toBeNull();
    expect(logs).toEqual([]);
  });

  it("prepareCompactionAdvice carries a pending posted false advice row preserving stepLabel until a later step posts and writes delivered", () => {
    const appDataDir = path.join(tmp, "agy-carry");
    writeAgyTranscript(appDataDir, "conv-carry", 12480, 300000);
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);
    const session = chatFingerprint("antigravity", "conv-carry");

    const first = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-carry" },
      runRows: [],
      step: "plan-review",
      stepLabel: "4",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
      log,
    });
    expect(first?.kind).toBe("advised");

    // Step 4 did not post a comment -> posted: false.
    finalizeCompactionAdvice(first, {
      statusPath,
      workflow: "plan",
      step: "plan-review",
      commentPosted: false,
      log,
    });
    let rows = readJsonl(statusPath);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ result: "advised", posted: false, stepLabel: "4" });

    // Step 5 carries the sentence preserving Step 4's stepLabel.
    const carried = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-carry" },
      runRows: rows as never,
      step: "plan-summary",
      stepLabel: "5",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
      log,
    });
    expect(carried).toEqual({
      kind: "carry",
      sentence: formatCompactionSentence("4", 312480, 300000),
      platform: "antigravity",
      session,
    });

    // If Step 5 also fails to post -> no delivered row written.
    finalizeCompactionAdvice(carried, {
      statusPath,
      workflow: "plan",
      step: "plan-summary",
      commentPosted: false,
      log,
    });
    expect(readJsonl(statusPath)).toHaveLength(1);

    // When Step 6 posts -> delivered row written.
    finalizeCompactionAdvice(carried, {
      statusPath,
      workflow: "plan",
      step: "plan-finalize",
      commentPosted: true,
      log,
    });
    rows = readJsonl(statusPath);
    expect(rows).toHaveLength(2);
    expect(rows[1]).toMatchObject({
      type: "compaction-advice",
      workflow: "plan",
      step: "plan-finalize",
      platform: "antigravity",
      session,
      result: "delivered",
    });

    // After delivered -> silent on later steps.
    expect(
      prepareCompactionAdvice({
        chat: { platform: "antigravity", id: "conv-carry" },
        runRows: rows as never,
        step: "plan-close",
        stepLabel: "7",
        cwd: repoDir,
        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
        log,
      }),
    ).toBeNull();
  });

  it("prepareCompactionAdvice logs and records unreadable once per chat per run with the reason", () => {
    const appDataDir = path.join(tmp, "agy-empty");
    fs.mkdirSync(appDataDir, { recursive: true });
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);
    const session = chatFingerprint("antigravity", "conv-missing");

    const first = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-missing" },
      runRows: [],
      step: "build-a",
      stepLabel: "2",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
      log,
    });
    expect(first).toMatchObject({
      kind: "unreadable",
      platform: "antigravity",
      session,
      reason: "missing",
    });
    expect(logs).toEqual([
      `compaction advice: size unreadable for antigravity chat ${session} (missing)`,
    ]);

    finalizeCompactionAdvice(first, {
      statusPath,
      workflow: "build",
      step: "build-a",
      commentPosted: false,
      log,
    });
    const rows = readJsonl(statusPath);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "compaction-advice",
      workflow: "build",
      step: "build-a",
      platform: "antigravity",
      session,
      result: "unreadable",
      reason: "missing",
    });

    // Second call for same unreadable chat in same run -> silent, no duplicate log or row.
    const second = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-missing" },
      runRows: rows as never,
      step: "build-b",
      stepLabel: "3",
      cwd: repoDir,
      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
      log,
    });
    expect(second).toBeNull();
    expect(logs).toHaveLength(1);
  });

  it("prepareCompactionAdvice fires identically for an opencode session over the window", () => {
    const ocDbPath = path.join(tmp, "oc", "opencode.db");
    writeOpencodeDb(ocDbPath, "ses_over", 20000, 290000);
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);
    const session = chatFingerprint("opencode", "ses_over");

    const pending = prepareCompactionAdvice({
      chat: { platform: "opencode", id: "ses_over" },
      runRows: [],
      step: "build-group",
      stepLabel: "3",
      cwd: repoDir,
      env: {},
      log,
      opencodeDb: ocDbPath,
    });
    expect(pending).toEqual({
      kind: "advised",
      sentence: formatCompactionSentence("3", 310000, 300000),
      stepLabel: "3",
      platform: "opencode",
      session,
      size: 310000,
      window: 300000,
    });

    finalizeCompactionAdvice(pending, {
      statusPath,
      workflow: "build",
      step: "build-group",
      commentPosted: true,
      log,
    });
    const rows = readJsonl(statusPath);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "compaction-advice",
      platform: "opencode",
      session,
      result: "advised",
      size: 310000,
      window: 300000,
      posted: true,
    });
    expect(logs).toEqual([]);
  });

  it("prepareCompactionAdvice and finalizeCompactionAdvice fail open on thrown errors with one stderr line", () => {
    const prepLogs: string[] = [];
    const prepared = prepareCompactionAdvice({
      chat: { platform: "antigravity", id: "conv-throw" },
      runRows: [],
      step: "build-x",
      stepLabel: "1",
      cwd: repoDir,
      env: {},
      log: (m: string) => prepLogs.push(m),
      readAntigravitySize: () => {
        throw new Error("boom reader");
      },
    });
    expect(prepared).toBeNull();
    expect(prepLogs).toHaveLength(1);
    expect(prepLogs[0]).toContain("compaction advice error (fail-open):");
    expect(prepLogs[0]).toContain("boom reader");

    // Passing a directory as statusPath forces fs.appendFileSync to throw EISDIR; must fail open.
    const finLogs: string[] = [];
    expect(() =>
      finalizeCompactionAdvice(
        {
          kind: "advised",
          sentence: formatCompactionSentence("1", 310000, 300000),
          stepLabel: "1",
          platform: "antigravity",
          session: chatFingerprint("antigravity", "conv-throw"),
          size: 310000,
          window: 300000,
        },
        {
          statusPath: tmp,
          workflow: "build",
          step: "build-x",
          commentPosted: true,
          log: (m: string) => finLogs.push(m),
        },
      ),
    ).not.toThrow();
    expect(finLogs).toHaveLength(1);
    expect(finLogs[0]).toContain("compaction advice error (fail-open):");
  });

  it("finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2026-12-15T15:32:29.456Z"));
      const startAt = statusTimestamp();
      expect(startAt).toBe("2026-12-15T15:32:29Z");

      fs.appendFileSync(
        statusPath,
        appendLine({ type: "workflow-started", workflow: "build", at: startAt }),
      );

      const session = chatFingerprint("antigravity", "conv-same-second");
      const logs: string[] = [];
      const line = finalizeCompactionAdvice(
        {
          kind: "advised",
          sentence: formatCompactionSentence("4", 312480, 300000),
          stepLabel: "4",
          platform: "antigravity",
          session,
          size: 312480,
          window: 300000,
        },
        {
          statusPath,
          workflow: "build",
          step: "build-group",
          commentPosted: true,
          log: (m: string) => logs.push(m),
        },
      );

      expect(line).not.toBeNull();
      expect(logs).toEqual([]);

      const rows = readJsonl(statusPath);
      expect(rows).toHaveLength(2);
      expect(rows[1]?.at).toBe(startAt);

      const kept = runStatusRows(readStatusEvents(statusPath), "build", startAt);
      expect(kept.map((r) => r.type)).toEqual(["workflow-started", "compaction-advice"]);
    } finally {
      vi.useRealTimers();
    }
  });
});
