import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  isSchemaLedger,
  migrateLedgerText,
  migrateLedgers,
  migrateStatusAnswerText,
  migrateStatusLogs,
  SCHEMA_LEDGERS,
} from "./migrate.js";
import { ledgerOperationsFile } from "./status.js";
import { normalize } from "./telemetry.js";

const OLD_DEFERRAL = {
  ts: 1718900000123,
  kind: "deferral",
  repo: "cbartens/bkit",
  bkitVersion: "4.2.0",
  workflow: "ship",
  step: "ship-deferred-sweep",
  subagent: "bkit-ship-deferred-sweep",
  model: "sonnet",
  key: "flaky-retry",
  category: "testing",
  severity: "LOW",
  reason: "own-cycle",
  description: "retry is flaky",
};

const OLD_OUTCOME = {
  ts: 1718900000456,
  kind: "outcome",
  repo: "cbartens/bkit",
  bkitVersion: "4.2.0",
  workflow: "ship",
  step: "ship-close-workflow",
  parentSha: "a1b2c3d",
};

const line = (o: unknown): string => JSON.stringify(o);

describe("migrateLedgerText", () => {
  it("rewrites every pre-schema row through normalize", () => {
    const { text, rewritten } = migrateLedgerText(`${line(OLD_DEFERRAL)}\n${line(OLD_OUTCOME)}\n`);
    expect(rewritten).toBe(2);
    const rows = text
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows[0]).toEqual(normalize(OLD_DEFERRAL));
    expect(rows[1]).toEqual(normalize(OLD_OUTCOME));
    // A rewritten row carries `schema: 2`, the shape normalize builds.
    expect(rows.every((r) => r["schema"] === 2)).toBe(true);
    expect(rows[0]?.["by"]).toEqual({
      workflow: "ship",
      step: "ship-deferred-sweep",
      subagent: "bkit-ship-deferred-sweep",
      model: "sonnet",
    });
    expect(rows[0]?.["ts"]).toBe(OLD_DEFERRAL.ts);
  });

  it("is idempotent: a second pass changes nothing", () => {
    const once = migrateLedgerText(`${line(OLD_DEFERRAL)}\n${line(OLD_OUTCOME)}\n`).text;
    expect(migrateLedgerText(once)).toEqual({ text: once, rewritten: 0, dropped: 0 });
  });

  it("keeps malformed, non-object, blank and schema lines byte-for-byte", () => {
    const schemaRow = line(normalize(OLD_DEFERRAL));
    const input = ["{not json", "[1,2]", "42", "", schemaRow, ""].join("\n");
    expect(migrateLedgerText(input)).toEqual({ text: input, rewritten: 0, dropped: 0 });
  });

  it("drops an old row whose rewrite the file already holds (a union merge of an unmigrated branch)", () => {
    const migrated = `${line(normalize(OLD_DEFERRAL))}\n${line(normalize(OLD_OUTCOME))}\n`;
    const { text, rewritten, dropped } = migrateLedgerText(
      `${migrated}${line(OLD_DEFERRAL)}\n${line(OLD_OUTCOME)}\n${line({ ...OLD_OUTCOME, ts: 1 })}\n`,
    );
    expect([rewritten, dropped]).toEqual([1, 2]);
    expect(text).toBe(`${migrated}${line(normalize({ ...OLD_OUTCOME, ts: 1 }))}\n`);
  });

  it("keeps repeated old rows when the file holds no rewrite of them", () => {
    const twice = `${line(OLD_OUTCOME)}\n${line(OLD_OUTCOME)}\n`;
    expect(migrateLedgerText(twice)).toEqual({
      text: `${line(normalize(OLD_OUTCOME))}\n${line(normalize(OLD_OUTCOME))}\n`,
      rewritten: 2,
      dropped: 0,
    });
  });

  it("preserves CRLF line endings and a missing final newline", () => {
    const { text } = migrateLedgerText(`${line(OLD_DEFERRAL)}\r\n${line(OLD_OUTCOME)}`);
    const [first, second] = text.split("\n");
    expect(first?.endsWith("\r")).toBe(true);
    expect(second?.endsWith("}")).toBe(true);
    expect(text.endsWith("\n")).toBe(false);
  });
});

describe("migrateLedgers", () => {
  let root: string;
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-migrate-"));
    fs.mkdirSync(path.join(root, "docs"));
    fs.mkdirSync(path.join(root, ".bkit"));
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it("rewrites old-shape ledgers in place and reports counts", () => {
    fs.writeFileSync(path.join(root, "docs/deferrals.jsonl"), `${line(OLD_DEFERRAL)}\n`);
    fs.writeFileSync(path.join(root, ".bkit/stats.jsonl"), `${line(OLD_OUTCOME)}\n{bad\n`);
    expect(migrateLedgers(root, false)).toEqual([
      { file: ".bkit/stats.jsonl", rewritten: 1, dropped: 0 },
      { file: "docs/deferrals.jsonl", rewritten: 1, dropped: 0 },
    ]);
    const stats = fs.readFileSync(path.join(root, ".bkit/stats.jsonl"), "utf-8");
    expect(stats).toBe(`${line(normalize(OLD_OUTCOME))}\n{bad\n`);
    expect(migrateLedgers(root, false)).toEqual([]);
    expect(fs.readdirSync(path.join(root, ".bkit"))).toEqual(["stats.jsonl"]);
  });

  it("refuses to rewrite a ledger holding a pending operation's prepared bytes", () => {
    const file = path.join(root, "docs/deferrals.jsonl");
    const before = `${line(OLD_DEFERRAL)}\n`;
    fs.writeFileSync(file, before);
    spawnSync("git", ["init", "-q"], { cwd: root });
    fs.writeFileSync(
      ledgerOperationsFile(root, true)!,
      `${JSON.stringify({ type: "ledger-intent", operation: "op-1", hash: "h", file: "docs/deferrals.jsonl", offset: 0, bytes: 1, block: "x", at: "t" })}\n`,
    );
    expect(() => migrateLedgers(root, false)).toThrow(/op-1/);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
    expect(fs.existsSync(`${file}.bkit-lock`)).toBe(false);
  });

  it("dry run counts without writing", () => {
    const file = path.join(root, "docs/failures.jsonl");
    const before = `${line({ ...OLD_DEFERRAL, kind: "failure", reason: undefined })}\n`;
    fs.writeFileSync(file, before);
    expect(migrateLedgers(root, true)).toEqual([
      { file: "docs/failures.jsonl", rewritten: 1, dropped: 0 },
    ]);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("skips missing ledgers and a ledger path that is a directory", () => {
    fs.mkdirSync(path.join(root, "docs/knowledge.jsonl"));
    expect(migrateLedgers(root, false)).toEqual([]);
  });
});

describe("isSchemaLedger", () => {
  it("is true for every ledger and false for anything else", () => {
    for (const f of SCHEMA_LEDGERS) expect(isSchemaLedger(f)).toBe(true);
    expect(isSchemaLedger("docs/roadmap.md")).toBe(false);
    expect(isSchemaLedger(".bkit/status.jsonl")).toBe(false);
  });
});

describe("migrateStatusAnswerText", () => {
  const base = {
    workflow: "build",
    at: "2026-12-01T13:42:29Z",
    file: "docs/plans/202611/logs/1019-x/build-decision-1-2.md",
    type: "decision-answer",
    q: 1,
  };
  const headless = {
    ...base,
    answer: "Try again",
    by: "headless",
    assumed: false,
    runtime: "LOCAL",
  };
  const rerun = { ...base, answer: "Try again — the owner resumed the run", by: "rerun" };
  const parse = (text: string): Array<Record<string, unknown>> =>
    text
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun", () => {
    const result = migrateStatusAnswerText(`${line(headless)}\n${line(rerun)}\n`);
    expect(result.rewritten).toBe(2);
    const rows = parse(result.text);
    expect(rows[0]).toMatchObject({ type: "decision-answer", by: "worker", answer: "Try again" });
    expect(rows[1]).toMatchObject({ type: "decision-answer", by: "owner", why: "rerun" });
    expect(rows.map((r) => r["by"])).toEqual(["worker", "owner"]);
  });

  it("migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row", () => {
    const other = `${line({ workflow: "build", type: "owner-answer", by: "headless" })}`;
    const ship = `${line({ ...base, by: "ship" })}`;
    const worker = `${line({ ...headless, by: "worker" })}`;
    const unchanged = `{not json\n${other}\n${ship}\n${worker}\n`;
    expect(migrateStatusAnswerText(unchanged).text).toBe(unchanged);
    expect(migrateStatusAnswerText(unchanged).rewritten).toBe(0);
    const withOld = migrateStatusAnswerText(`${worker}\n${line(headless)}\n`);
    expect(withOld.text).toBe(`${worker}\n`);
    expect(withOld.dropped).toBe(1);
  });
});

describe("migrateStatusLogs", () => {
  let root: string;
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-migrate-logs-"));
    spawnSync("git", ["init", "-q"], { cwd: root });
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it("migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged", () => {
    const logs = path.join(root, "docs/plans/202612/logs/7-x");
    fs.mkdirSync(logs, { recursive: true });
    const status = path.join(logs, "status.jsonl");
    const old = `${line({
      workflow: "build",
      at: "2026-12-01T13:42:29Z",
      file: "docs/plans/202612/logs/7-x/build-decision-1-1.md",
      type: "decision-answer",
      q: 1,
      answer: "Try again",
      by: "headless",
    })}\n`;
    fs.writeFileSync(status, old);
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-migrate-outside-"));
    try {
      const target = path.join(outside, "victim.txt");
      fs.writeFileSync(target, "OUTSIDE\n");
      const tmp = `${status}.bkit-migrate.tmp`;
      fs.symlinkSync(target, tmp);
      expect(() => migrateStatusLogs(root, false)).toThrow(/bkit-migrate\.tmp/);
      expect(fs.readFileSync(target, "utf-8")).toBe("OUTSIDE\n");
      expect(fs.lstatSync(tmp).isSymbolicLink()).toBe(true);
      expect(fs.readlinkSync(tmp)).toBe(target);
      expect(fs.readFileSync(status, "utf-8")).toBe(old);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });
});
