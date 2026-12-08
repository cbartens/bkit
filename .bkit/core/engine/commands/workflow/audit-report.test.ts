import { describe, expect, it } from "vitest";

import { type HeldRow, auditLedgerRows, parseAuditReport } from "./audit-report";

const LEGEND = [
  "<!-- prettier-ignore -->",
  "| Severity | Use |",
  "| --- | --- |",
  "| `CRITICAL` | A cross-tenant read |",
  "| `LOW` | A header missing |",
].join("\n");

const HEAD = [
  "<!-- prettier-ignore -->",
  "| ID | Severity | Title | Location | Evidence | Expected | Key |",
  "| --- | --- | --- | --- | --- | --- | --- |",
];

/** A report whose Findings section holds the severity legend and then one finding table. */
const report = (...rows: string[]) =>
  [
    "# Security Audit",
    "",
    "## Findings",
    "",
    LEGEND,
    "",
    ...HEAD,
    ...rows,
    "",
    "## Report",
    "",
  ].join("\n");

const row = (id: string, severity: string, title: string, location: string, key: string) =>
  `| ${id} | ${severity} | ${title} | ${location} | evidence | fix | ${key} |`;

describe("parseAuditReport", () => {
  it("reads IDs, severities, titles and keys from the Findings table", () => {
    const text = report(
      row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
      row("security-2", "LOW", "Verbose error", "src/b.ts:2", "audit-security-verbose-error"),
    );
    const parsed = parseAuditReport(text, "security");
    expect(parsed.findings).toHaveLength(2);
    expect(parsed.findings[0]).toMatchObject({
      id: "security-1",
      severity: "HIGH",
      title: "Token logged",
      location: "src/a.ts:10",
    });
    expect(parsed.findings[0]).not.toHaveProperty("priorKey");
    expect(parsed.findings[1]).toMatchObject({
      id: "security-2",
      severity: "LOW",
      title: "Verbose error",
      location: "src/b.ts:2",
      priorKey: "audit-security-verbose-error",
    });
  });

  it("reads the key of a row another workflow wrote", () => {
    const text = report(
      row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
      row("security-2", "LOW", "Verbose error", "src/b.ts:2", "1338-verbose-error"),
    );
    expect(parseAuditReport(text, "security").findings[1]).toMatchObject({
      id: "security-2",
      priorKey: "1338-verbose-error",
    });
  });

  it("refuses a row with an empty key, naming its ID", () => {
    const text = report(row("security-2", "LOW", "Verbose error", "src/b.ts:2", ""));
    expect(() => parseAuditReport(text, "security")).toThrow(/security-2/);
    expect(() => parseAuditReport(text, "security")).toThrow(/empty Key/);
  });

  it("refuses a row with an empty severity, naming its ID", () => {
    const text = report(
      row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
      row("security-2", "", "Verbose error", "src/b.ts:2", "new"),
    );
    expect(() => parseAuditReport(text, "security")).toThrow(/security-2/);
    expect(() => parseAuditReport(text, "security")).toThrow(/empty Severity/);
  });

  it("reads a row whose Evidence cell holds a backslash", () => {
    const text = report(
      "| security-1 | HIGH | Token logged | src/a.ts:10 | regex `\\d+` and a\\_b | fix | new |",
    );
    const parsed = parseAuditReport(text, "security");
    expect(parsed.findings).toHaveLength(1);
    expect(parsed.findings[0]).toMatchObject({ id: "security-1", severity: "HIGH" });
  });

  it("reads a lone short None row as no finding", () => {
    const text = report("| None |");
    expect(parseAuditReport(text, "security").findings).toEqual([]);
  });

  it("refuses a row whose Location is not path:line, naming its ID", () => {
    for (const location of ["", "—", "src/a.ts:10-20", "src/a.ts:1, src/b.ts:2", "src/a.ts"]) {
      const text = report(
        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
        row("security-2", "LOW", "Verbose error", location, "new"),
      );
      expect(() => parseAuditReport(text, "security")).toThrow(/security-2/);
      expect(() => parseAuditReport(text, "security")).toThrow(/Location/);
    }
    const ok = report(row("security-1", "HIGH", "Token logged", "`src/a.ts:10`", "new"));
    expect(parseAuditReport(ok, "security").findings).toHaveLength(1);
  });
});

describe("auditLedgerRows", () => {
  it("auditLedgerRows backfills summary when carrying an older summaryless failure row", () => {
    const parsed = parseAuditReport(
      report(
        row("security-1", "HIGH", "Token logged in debug output", "src/a.ts:10", "1338-token"),
        row("security-2", "MEDIUM", "Missing auth check", "src/b.ts:5", "1339-blank"),
        row("security-3", "LOW", "Header missing", "src/c.ts:1", "1340-kept"),
      ),
      "security",
    );
    const held = new Map<string, HeldRow>([
      [
        "1338-token",
        {
          summary: "",
          locations: ["src/a.ts:10"],
          row: {
            schema: 3,
            ts: 1001,
            kind: "failure",
            key: "1338-token",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            severity: "MEDIUM",
            description: "Prior description",
            status: "OPEN",
          },
        },
      ],
      [
        "1339-blank",
        {
          summary: "",
          locations: ["src/b.ts:5"],
          row: {
            schema: 3,
            ts: 1002,
            kind: "failure",
            key: "1339-blank",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            summary: "   ",
            severity: "LOW",
            description: "Prior blank summary row",
            status: "OPEN",
          },
        },
      ],
      [
        "1340-kept",
        {
          summary: "Existing failure summary.",
          locations: ["src/c.ts:1"],
          row: {
            schema: 3,
            ts: 1003,
            kind: "failure",
            key: "1340-kept",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            summary: "Existing failure summary.",
            severity: "HIGH",
            description: "Prior kept summary row",
            status: "TRIAGED",
          },
        },
      ],
    ]);

    const rows = auditLedgerRows(parsed, held);
    const carriedMissing = rows.find((r) => r["key"] === "1338-token")!;
    const carriedBlank = rows.find((r) => r["key"] === "1339-blank")!;
    const carriedKept = rows.find((r) => r["key"] === "1340-kept")!;

    expect(carriedMissing).toMatchObject({
      kind: "failure",
      key: "1338-token",
      summary: "Token logged in debug output",
      severity: "HIGH",
      status: "OPEN",
    });
    expect(carriedBlank).toMatchObject({
      kind: "failure",
      key: "1339-blank",
      summary: "Missing auth check",
      severity: "MEDIUM",
      status: "OPEN",
    });
    expect(carriedKept).toMatchObject({
      kind: "failure",
      key: "1340-kept",
      summary: "Existing failure summary.",
      severity: "HIGH",
      status: "TRIAGED",
    });
  });
});

describe("auditLedgerRows — multiline summary and title sanitization", () => {
  it("auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate", async () => {
    const { validate } = await import("../../ledgers/telemetry");
    const held = new Map<string, HeldRow>([
      [
        "1341-multiline-prior",
        {
          summary: "Legacy first line.\nLegacy second line.",
          locations: ["src/a.ts:10"],
          row: {
            schema: 3,
            ts: 1001,
            kind: "failure",
            key: "1341-multiline-prior",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            summary: "Legacy first line.\nLegacy second line.",
            severity: "MEDIUM",
            description: "Prior multiline summary row",
            status: "OPEN",
          },
        },
      ],
      [
        "1342-crlf-prior",
        {
          summary: "First line.\r\nSecond line.",
          locations: ["src/b.ts:5"],
          row: {
            schema: 3,
            ts: 1002,
            kind: "failure",
            key: "1342-crlf-prior",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            summary: "First line.\r\nSecond line.",
            severity: "LOW",
            description: "Prior CRLF summary row",
            status: "OPEN",
          },
        },
      ],
      [
        "1343-valid-prior",
        {
          summary: "Valid single-line prior summary.",
          locations: ["src/c.ts:1"],
          row: {
            schema: 3,
            ts: 1003,
            kind: "failure",
            key: "1343-valid-prior",
            repo: "o/r",
            bkit: { version: "6.0.0" },
            by: { workflow: "debug", step: "manual" },
            summary: "Valid single-line prior summary.",
            severity: "HIGH",
            description: "Prior valid summary row",
            status: "TRIAGED",
          },
        },
      ],
    ]);

    const rows = auditLedgerRows(
      {
        slug: "security",
        findings: [
          {
            id: "security-1",
            severity: "HIGH",
            title: "Token logged\n  in debug output",
            location: "src/a.ts:10",
            priorKey: "1341-multiline-prior",
          },
          {
            id: "security-2",
            severity: "MEDIUM",
            title: "Missing auth check",
            location: "src/b.ts:5",
            priorKey: "1342-crlf-prior",
          },
          {
            id: "security-3",
            severity: "LOW",
            title: "Header\nmissing",
            location: "src/c.ts:1",
            priorKey: "1343-valid-prior",
          },
          {
            id: "security-4",
            severity: "MEDIUM",
            title: "Verbose stack trace\r\n  returned to caller",
            location: "src/d.ts:8",
          },
        ],
      },
      held,
    );

    const carriedLf = rows.find((r) => r["key"] === "1341-multiline-prior")!;
    const carriedCrlf = rows.find((r) => r["key"] === "1342-crlf-prior")!;
    const carriedValid = rows.find((r) => r["key"] === "1343-valid-prior")!;
    const freshFinding = rows.find((r) => String(r["key"]).startsWith("audit-security-"))!;

    expect(carriedLf["summary"]).toBe("Token logged in debug output");
    expect(carriedCrlf["summary"]).toBe("Missing auth check");
    expect(carriedValid["summary"]).toBe("Valid single-line prior summary.");
    expect(freshFinding["summary"]).toBe("Verbose stack trace returned to caller");

    for (const emitted of rows) {
      expect(
        validate({
          schema: 3,
          ts: 2001,
          repo: "o/r",
          bkit: { version: "6.2.0" },
          by: { workflow: "utility", step: "manual" },
          ...emitted,
        }),
      ).toEqual({ ok: true });
    }
  });
});

describe("auditLedgerRows — linear-time whitespace sanitization", () => {
  it("auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS", async () => {
    const { validate } = await import("../../ledgers/telemetry");
    const paddedTitle = `Token logged\n  in debug output${" ".repeat(60_000)}`;
    const start = performance.now();
    const rows = auditLedgerRows({
      slug: "security",
      findings: [
        {
          id: "security-1",
          severity: "HIGH",
          title: paddedTitle,
          location: "src/a.ts:10",
        },
      ],
    });
    const elapsedMs = performance.now() - start;

    expect(elapsedMs).toBeLessThan(500);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      kind: "failure",
      key: "audit-security-token-logged-in-debug-output",
      summary: "Token logged in debug output",
      severity: "HIGH",
      description: "Token logged in debug output (src/a.ts:10); audit security finding security-1",
      status: "OPEN",
    });
    expect(
      validate({
        schema: 3,
        ts: 2001,
        repo: "o/r",
        bkit: { version: "6.2.0" },
        by: { workflow: "utility", step: "manual" },
        ...rows[0]!,
      }),
    ).toEqual({ ok: true });
  });
});
