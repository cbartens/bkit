import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  CommandError,
  CorrectionExhausted,
  EXIT,
  INVOCATION_FLAG,
  NoWriteRejection,
  SKIP_CI_TOKEN,
  UncertainEffect,
  classifyLockOutcome,
  commandHelp,
  ghUnavailable,
  isManagedRun,
  lockStatusFile,
  managedRunFor,
  outboxRoot,
  parseFlags,
  readAncestry,
  readLockStatus,
  repoRoot,
  resolveActiveRun,
  runCommand,
  runGit,
  runGh,
  runTool,
  statusLocation,
  utcMonth,
  verbHelp,
  invocationDir,
  writeInvocation,
  type Invocation,
  type CommandSpec,
  type FlagSpec,
  type RunContext,
  type VerbSpec,
} from "./lib";
import { parseText } from "../shared/text";
import { COMMANDS } from "./registry";

const FLAGS: FlagSpec[] = [
  { name: "fid", type: "string", required: true, help: "feature id" },
  { name: "verify-attempt", type: "string", help: "verify attempt number" },
  { name: "artifact", type: "string", repeatable: true, help: "artifact path" },
  { name: "dry-run", type: "boolean", help: "report only" },
];
const LIB_ORIGINAL_PATH = process.env.PATH ?? "";

const usage = (fn: () => unknown) => {
  try {
    fn();
  } catch (err) {
    expect(err).toBeInstanceOf(CommandError);
    expect((err as CommandError).code).toBe(EXIT.USAGE);
    return (err as CommandError).message;
  }
  throw new Error("expected a usage error");
};

describe("parseFlags", () => {
  it("accepts --flag=value and --flag value, camelCases kebab names", () => {
    expect(parseFlags(["--fid=467", "--verify-attempt", "2"], FLAGS)).toEqual({
      fid: "467",
      verifyAttempt: "2",
    });
  });

  it("collects repeatable flags and sets booleans", () => {
    expect(parseFlags(["--fid=1", "--artifact=a", "--artifact", "b", "--dry-run"], FLAGS)).toEqual({
      fid: "1",
      artifact: ["a", "b"],
      dryRun: true,
    });
  });

  it.each([
    [["--fid=1", "--nope=x"], "unknown flag --nope"],
    [["--verify-attempt=1"], "missing required flag --fid"],
    [["--fid=1", "--fid=2"], "--fid given twice"],
    [["--fid"], "--fid needs a value"],
    [["--fid", "--dry-run"], "--fid needs a value"],
    [["--fid=1", "--dry-run=yes"], "--dry-run takes no value"],
    [["467"], 'unexpected argument "467" — commands take flags only'],
    [["--fid="], "required flag --fid needs a non-empty value"],
    [["--fid", ""], "required flag --fid needs a non-empty value"],
  ])("%j is a usage error", (argv, message) => {
    expect(usage(() => parseFlags(argv, FLAGS))).toBe(message);
  });

  it("rejects an empty entry of a required repeatable flag", () => {
    const specs: FlagSpec[] = [
      { name: "artifact", type: "string", required: true, repeatable: true, help: "path" },
    ];
    expect(usage(() => parseFlags(["--artifact=a", "--artifact="], specs))).toBe(
      "required flag --artifact needs a non-empty value",
    );
  });

  it("keeps an empty value for an optional string flag", () => {
    expect(parseFlags(["--fid=1", "--verify-attempt="], FLAGS)).toEqual({
      fid: "1",
      verifyAttempt: "",
    });
  });

  it("fills a positional flag from one bare argument, and only once", () => {
    const specs: FlagSpec[] = [{ name: "base", type: "string", positional: true, help: "ref" }];
    expect(parseFlags(["abc123"], specs)).toEqual({ base: "abc123" });
    expect(parseFlags(["--base=abc123"], specs)).toEqual({ base: "abc123" });
    expect(usage(() => parseFlags(["a", "b"], specs))).toBe(
      'unexpected argument "b" — commands take flags only',
    );
    expect(usage(() => parseFlags(["--base=a", "b"], specs))).toBe(
      'unexpected argument "b" — commands take flags only',
    );
  });

  it("fills keys in argv order", () => {
    expect(Object.keys(parseFlags(["--verify-attempt=2", "--fid=1"], FLAGS))).toEqual([
      "verifyAttempt",
      "fid",
    ]);
  });

  it.each([
    [
      ["--fid={FID}"],
      "--fid carries the unsubstituted placeholder {FID} — substitute it before running",
    ],
    [
      ["--fid=1", "--artifact=docs/plans/{YYYYMM}/x.md"],
      "--artifact carries the unsubstituted placeholder {YYYYMM} — substitute it before running",
    ],
    [
      ["--fid", "{LOCK_TOKEN}"],
      "--fid carries the unsubstituted placeholder {LOCK_TOKEN} — substitute it before running",
    ],
  ])("refuses a literal workflow placeholder in %j (exit 2)", (argv, message) => {
    expect(usage(() => parseFlags(argv, FLAGS))).toBe(message);
  });

  it("refuses a placeholder in a positional argument", () => {
    const specs: FlagSpec[] = [{ name: "base", type: "string", positional: true, help: "ref" }];
    expect(usage(() => parseFlags(["{BASE_SHA}"], specs))).toBe(
      "--base carries the unsubstituted placeholder {BASE_SHA} — substitute it before running",
    );
  });

  it("lets through braces that are not an upper-case placeholder", () => {
    expect(
      parseFlags(["--fid=1", "--artifact={}", "--artifact={fid}", "--artifact=<attempt>"], FLAGS),
    ).toEqual({
      fid: "1",
      artifact: ["{}", "{fid}", "<attempt>"],
    });
  });
});

const CMD: CommandSpec = {
  noun: "widgets",
  summary: "Count widgets.",
  verbs: {
    count: {
      summary: "Count them.",
      use: "workflow",
      flags: FLAGS,
      output: { count: "how many" },
      exitCodes: { 3: "no widgets at all" },
      run: (ctx) => {
        ctx.log(`counting ${String(ctx.flags.fid)}`);
        ctx.emit({ count: 2 });
        return ctx.flags.dryRun ? 3 : EXIT.OK;
      },
    },
    twice: {
      summary: "Emits twice.",
      use: "workflow",
      flags: [],
      output: {},
      run: (ctx) => {
        ctx.emit({});
        ctx.emit({});
        return EXIT.OK;
      },
    },
    fails: {
      summary: "Refuses.",
      use: "workflow",
      flags: [],
      output: {},
      run: () => {
        throw new CommandError(EXIT.NEEDS_HUMAN, "a human has to look");
      },
    },
  },
};

const STATUS_CMD: CommandSpec = { ...CMD, noun: "status" };

/** `widgets count` printing `row` (text leaves it out) and `checks` (left out when empty). */
const OMITTING: CommandSpec = {
  ...CMD,
  verbs: {
    count: {
      ...CMD.verbs.count!,
      output: { count: "how many", row: "the row", checks: "the checks" },
      textOmit: ["row", { key: "checks", when: (v) => Array.isArray(v) && v.length === 0 }],
      run: (ctx) => {
        ctx.emit({ count: 2, row: { a: 1 }, checks: ctx.flags.dryRun ? [1] : [] });
        return EXIT.OK;
      },
    },
  },
};

const ODD: CommandSpec = {
  noun: "widgets",
  summary: "journal probe",
  verbs: {
    odd: {
      summary: "exits 9, which it does not declare",
      use: "by-hand",
      flags: [],
      output: { odd: "n" },
      run: (ctx) => {
        ctx.emit({ odd: 1 });
        return 9;
      },
    },
    declared: {
      summary: "exits 4, which it declares",
      use: "by-hand",
      flags: [],
      output: {},
      exitCodes: { 4: "declared" },
      run: () => 4,
    },
    fine: { summary: "exits 0", use: "by-hand", flags: [], output: {}, run: () => EXIT.OK },
    "needs-human": {
      summary: "exits 82",
      use: "by-hand",
      flags: [],
      output: {},
      run: () => EXIT.NEEDS_HUMAN,
    },
    boom: {
      summary: "throws",
      use: "by-hand",
      flags: [],
      output: {},
      run: () => {
        throw new Error("boom");
      },
    },
  },
};

function harness() {
  const out: string[] = [];
  const err: string[] = [];
  return {
    out,
    err,
    run: (argv: string[], commands: CommandSpec[] = [CMD, STATUS_CMD]) =>
      runCommand(argv, commands, {
        classicVerbs: new Set(["status"]),
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      }),
  };
}

describe("runCommand", () => {
  it("returns null for anything that is not a registered noun", async () => {
    expect(await harness().run(["install", "--claude"])).toBeNull();
  });

  it("runs a verb: text on stdout, tagged log on stderr", async () => {
    const h = harness();
    expect(await h.run(["widgets", "count", "--fid=467"])).toBe(EXIT.OK);
    expect(h.out).toEqual(["count: 2\n"]);
    expect(h.err).toEqual(["[bkit-widgets] counting 467\n"]);
  });

  it("prints one JSON object with --json", async () => {
    const h = harness();
    expect(await h.run(["widgets", "count", "--fid=467", "--json"])).toBe(EXIT.OK);
    expect(h.out).toEqual(['{"count":2}\n']);
  });

  it("leaves a verb's textOmit keys out of text and keeps them in --json", async () => {
    const h = harness();
    await h.run(["widgets", "count", "--fid=1"], [OMITTING]);
    await h.run(["widgets", "count", "--fid=1", "--dry-run"], [OMITTING]);
    await h.run(["widgets", "count", "--fid=1", "--json"], [OMITTING]);
    expect(h.out).toEqual([
      "count: 2\n",
      "count: 2\nchecks:\n  - 1\n",
      '{"count":2,"row":{"a":1},"checks":[]}\n',
    ]);
  });

  it("passes the verb's own exit code through", async () => {
    expect(await harness().run(["widgets", "count", "--fid=1", "--dry-run"])).toBe(3);
  });

  it("maps a usage error to exit 2 with a tagged message", async () => {
    const h = harness();
    expect(await h.run(["widgets", "count"])).toBe(EXIT.USAGE);
    expect(h.err).toEqual(["[bkit-widgets] missing required flag --fid\n"]);
  });

  it("maps a CommandError to its code", async () => {
    const h = harness();
    expect(await h.run(["widgets", "fails"])).toBe(EXIT.NEEDS_HUMAN);
    expect(h.err).toEqual(["[bkit-widgets] a human has to look\n"]);
  });

  it("passes the command's exit code through when the journal write throws", async () => {
    const calls: string[] = [];
    const journal = {
      call: () => {
        calls.push("call");
        throw new Error("disk full");
      },
      failure: () => {
        calls.push("failure");
        throw new Error("disk full");
      },
    };
    const h = harness();
    const code = await runCommand(["widgets", "odd"], [ODD], {
      classicVerbs: new Set(),
      io: { stdout: (t) => h.out.push(t), stderr: (t) => h.err.push(t) },
      journal,
    });
    expect(code).toBe(9);
    expect(calls).toEqual(["call", "failure"]);
    expect(h.out).toEqual(["odd: 1\n"]);
  });

  it("logs one [bkit-telemetry] line when the journal throws, however many writes fail", async () => {
    const journal = {
      call: () => {
        throw new Error("disk full");
      },
      failure: () => {
        throw new Error("disk full");
      },
    };
    const h = harness();
    await runCommand(["widgets", "odd"], [ODD], {
      classicVerbs: new Set(),
      io: { stdout: (t) => h.out.push(t), stderr: (t) => h.err.push(t) },
      journal,
    });
    expect(h.err).toEqual(["[bkit-telemetry] journal write failed: disk full\n"]);
  });

  it("hands the journal the failure only for an undeclared exit", async () => {
    const seen: Array<[string, number | null]> = [];
    const journal = {
      call: () => {},
      failure: (i: { verb: string; code: number | null }) => {
        seen.push([i.verb, i.code]);
      },
    };
    const io = { stdout: () => {}, stderr: () => {} };
    await runCommand(["widgets", "odd"], [ODD], { classicVerbs: new Set(), io, journal });
    await runCommand(["widgets", "declared"], [ODD], { classicVerbs: new Set(), io, journal });
    await runCommand(["widgets", "fine"], [ODD], { classicVerbs: new Set(), io, journal });
    await runCommand(["widgets", "needs-human"], [ODD], { classicVerbs: new Set(), io, journal });
    await expect(
      runCommand(["widgets", "boom"], [ODD], { classicVerbs: new Set(), io, journal }),
    ).rejects.toThrow("boom");
    expect(seen).toEqual([
      ["odd", 9],
      ["boom", null],
    ]);
  });

  it("refuses a second JSON object", async () => {
    await expect(harness().run(["widgets", "twice"])).rejects.toThrow("emitted twice");
  });

  it("prints noun help: exit 0 for --help, exit 2 for no verb", async () => {
    const h = harness();
    expect(await h.run(["widgets", "--help"])).toBe(EXIT.OK);
    expect(await h.run(["widgets"])).toBe(EXIT.USAGE);
    expect(h.out[0]).toContain("Exit codes:");
  });

  it("rejects an unknown verb", async () => {
    const h = harness();
    expect(await h.run(["widgets", "nope"])).toBe(EXIT.USAGE);
    expect(h.err[0]).toContain('unknown verb "nope"');
  });

  it("prints verb help without running the verb", async () => {
    const h = harness();
    expect(await h.run(["widgets", "count", "--help"])).toBe(EXIT.OK);
    expect(h.out[0]).toBe(verbHelp(CMD, "count"));
    expect(h.err).toEqual([]);
  });

  it("leaves a classic verb alone unless the second word is one of the command's verbs", async () => {
    const h = harness();
    expect(await h.run(["status"])).toBeNull();
    expect(await h.run(["status", "count", "--fid=1"])).toBe(EXIT.OK);
  });

  it("still answers `--help` for a noun that is also a classic verb", async () => {
    const h = harness();
    expect(await h.run(["status", "--help"])).toBe(EXIT.OK);
    expect(h.out[0]).toBe(commandHelp(STATUS_CMD));
    expect(h.err).toEqual([]);
  });

  it("takes the global --json flag on any verb, sets ctx.json and prints JSON", async () => {
    const seen: boolean[] = [];
    const probe: CommandSpec = {
      ...CMD,
      verbs: {
        count: {
          ...CMD.verbs.count!,
          run: (ctx) => {
            seen.push(ctx.json);
            ctx.emit({ count: 2, flags: ctx.flags });
            return EXIT.OK;
          },
        },
      },
    };
    const h = harness();
    expect(await h.run(["widgets", "count", "--json", "--fid=467", "--json"], [probe])).toBe(
      EXIT.OK,
    );
    expect(await h.run(["widgets", "count", "--fid=467"], [probe])).toBe(EXIT.OK);
    expect(seen).toEqual([true, false]);
    expect(h.out).toEqual([
      '{"count":2,"flags":{"fid":"467"}}\n',
      'count: 2\nflags:\n  fid: "467"\n',
    ]);
  });

  it("refuses --json with a value", async () => {
    const h = harness();
    expect(await h.run(["widgets", "count", "--fid=1", "--json=yes"])).toBe(EXIT.USAGE);
    expect(h.err).toEqual(["[bkit-widgets] --json takes no value\n"]);
  });
});

/** What `argv` prints on stdout through `cmd`. */
async function stdoutOf(cmd: CommandSpec, argv: string[]): Promise<string> {
  const out: string[] = [];
  await runCommand(argv, [cmd], {
    classicVerbs: new Set(),
    io: { stdout: (t) => out.push(t), stderr: () => {} },
  });
  return out.join("");
}

/** `full` less the keys `spec.textOmit` leaves out of text for it. */
function withoutOmitted(spec: VerbSpec, full: Record<string, unknown>): Record<string, unknown> {
  const omitted = (spec.textOmit ?? []).flatMap((o) =>
    typeof o === "string" ? [o] : o.when(full[o.key], full) ? [o.key] : [],
  );
  return Object.fromEntries(Object.entries(full).filter(([k]) => !omitted.includes(k)));
}

describe("--json on every registered command", () => {
  const args = (flags: FlagSpec[]) =>
    flags
      .filter((f) => f.required)
      .map((f) => (f.type === "boolean" ? `--${f.name}` : `--${f.name}=x`));

  it("no verb declares its own --json flag", () => {
    const clashes = COMMANDS.flatMap((cmd) =>
      Object.entries(cmd.verbs)
        .filter(([, spec]) => spec.flags.some((f) => f.name === "json"))
        .map(([verb]) => `${cmd.noun} ${verb}`),
    );
    expect(clashes).toEqual([]);
  });

  it("every verb's flag parsing accepts --json", async () => {
    const seen: string[] = [];
    const probes: CommandSpec[] = COMMANDS.map((cmd) => ({
      ...cmd,
      verbs: Object.fromEntries(
        Object.entries(cmd.verbs).map(([verb, spec]) => [
          verb,
          {
            ...spec,
            run: (ctx: RunContext) => {
              seen.push(`${cmd.noun} ${verb} json=${String(ctx.json)}`);
              return EXIT.OK;
            },
          },
        ]),
      ),
    }));
    const expected: string[] = [];
    for (const cmd of COMMANDS) {
      for (const [verb, spec] of Object.entries(cmd.verbs)) {
        expected.push(`${cmd.noun} ${verb} json=true`);
        const code = await runCommand([cmd.noun, verb, ...args(spec.flags), "--json"], probes, {
          classicVerbs: new Set(),
          io: { stdout: () => {}, stderr: () => {} },
        });
        expect(code, `${cmd.noun} ${verb}`).toBe(EXIT.OK);
      }
    }
    expect(seen).toEqual(expected);
  });

  /** Values of every shape the text renderer has a rule for, handed out in turn. */
  const SHAPES: unknown[] = [
    "F-1",
    "681",
    null,
    true,
    0,
    "",
    "null",
    "a|b\nc",
    [],
    {},
    ["x", 2, null],
    [{ check: "row", ok: true, detail: "" }],
    [{ a: 1 }, { b: "2" }],
    { done: false, nested: { n: 1, list: [{ k: "v" }] } },
    [{ a: { deep: 1 } }, "mixed"],
  ];

  it("every verb's text output reads back as its --json output, less its textOmit keys", async () => {
    for (const cmd of COMMANDS) {
      for (const [verb, spec] of Object.entries(cmd.verbs)) {
        const output = Object.fromEntries(
          Object.keys(spec.output).map((key, i) => [key, SHAPES[i % SHAPES.length]]),
        );
        const probe: CommandSpec = {
          ...cmd,
          verbs: { [verb]: { ...spec, run: (ctx: RunContext) => (ctx.emit(output), EXIT.OK) } },
        };
        const argv = [cmd.noun, verb, ...args(spec.flags)];
        const full = JSON.parse(await stdoutOf(probe, [...argv, "--json"])) as Record<
          string,
          unknown
        >;
        const text = await stdoutOf(probe, argv);
        expect(parseText(text), `${cmd.noun} ${verb}`).toEqual(withoutOmitted(spec, full));
      }
    }
  });
});

describe("help", () => {
  it("noun help lists every verb and the shared exit codes", () => {
    const help = commandHelp(CMD);
    for (const v of ["count", "twice", "fails"]) expect(help).toContain(v);
    for (const code of ["0", "1", "2", "80", "81", "82"])
      expect(help).toMatch(new RegExp(`^  ${code} `, "m"));
  });

  it("verb help lists flags with required / repeatable, output keys, and own exit codes", () => {
    const help = verbHelp(CMD, "count");
    expect(help).toContain("--fid=<value>");
    expect(help).toContain("feature id (required)");
    expect(help).toContain("artifact path (repeatable)");
    expect(help).toContain("--dry-run ");
    expect(help).toMatch(/^ {2}count +how many$/m);
    expect(help).toMatch(/^ {2}3 +no widgets at all$/m);
    expect(help).toContain("Output (one object on stdout: `key: value` text, JSON with --json):");
  });

  it("verb help marks the keys text output leaves out", () => {
    const cmd: CommandSpec = {
      noun: "widgets",
      summary: "w",
      verbs: {
        save: {
          summary: "s",
          use: "workflow",
          flags: [],
          output: { row: "the row", checks: "the checks", ok: "done" },
          textOmit: ["row", { key: "checks", when: () => true }],
          exitCodes: {},
          run: () => EXIT.OK,
        },
      },
    };
    const help = verbHelp(cmd, "save");
    expect(help).toMatch(/^ {2}row +the row \(--json only\)$/m);
    expect(help).toMatch(/^ {2}checks +the checks \(text: only when it matters\)$/m);
    expect(help).toMatch(/^ {2}ok +done$/m);
  });
});

describe("ghUnavailable", () => {
  const res = (o: { ok?: boolean; status?: number; stderr?: string; missing?: boolean }) => ({
    ok: o.ok ?? false,
    stdout: "",
    stderr: o.stderr ?? "",
    missing: o.missing ?? false,
    status: o.status ?? 1,
  });
  it("hands off when gh is missing, not logged in, or answered HTTP 403", () => {
    expect(ghUnavailable(res({ missing: true, status: 127 }))).toBe(true);
    expect(ghUnavailable(res({ status: 4 }))).toBe(true);
    expect(ghUnavailable(res({ stderr: "HTTP 403: Resource not accessible by integration" }))).toBe(
      true,
    );
  });
  it("keeps every other failure, and any success, with gh", () => {
    expect(ghUnavailable(res({ stderr: "HTTP 422: Validation Failed" }))).toBe(false);
    expect(ghUnavailable(res({ stderr: "pull request #4030 not found" }))).toBe(false);
    expect(ghUnavailable(res({ ok: true, status: 0, stderr: "HTTP 403 retried" }))).toBe(false);
  });
});

describe("utcMonth", () => {
  it("uses UTC, not local time, at a month boundary", () => {
    expect(utcMonth(new Date("2026-09-30T23:30:00Z"))).toBe("202609");
    expect(utcMonth(new Date("2026-10-01T00:30:00+10:00"))).toBe("202609");
    expect(utcMonth(new Date("2026-12-31T23:59:59Z"))).toBe("202612");
  });
});

describe("SKIP_CI_TOKEN", () => {
  it.each(["[skip ci]", "[ci skip]", "[no ci]", "[skip actions]", "[actions skip]", "[SKIP CI]"])(
    "matches %s",
    (token) => expect(SKIP_CI_TOKEN.test(`docs(1): x bkit ${token}`)).toBe(true),
  );
  it.each(["skip ci", "[skip-ci]", "[force full]"])("does not match %s", (text) =>
    expect(SKIP_CI_TOKEN.test(text)).toBe(false),
  );
});

describe("repo facts on a real repository", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  const sh = (cwd: string, ...args: string[]) => {
    const res = spawnSync("git", args, { cwd, encoding: "utf-8" });
    if (res.status !== 0) throw new Error(res.stderr);
  };

  function repoWithWorktree() {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-")));
    dirs.push(root);
    sh(root, "init", "-q", "-b", "dev");
    sh(
      root,
      "-c",
      "user.email=t@t",
      "-c",
      "user.name=t",
      "commit",
      "-q",
      "--allow-empty",
      "-m",
      "init",
    );
    sh(root, "worktree", "add", "-q", "-b", "feat/9-x", path.join(root, ".worktrees", "9-x"));
    return { root, worktree: path.join(root, ".worktrees", "9-x") };
  }

  const touch = (file: string) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "");
  };

  it("repoRoot resolves the main checkout from inside a linked worktree", () => {
    const { root, worktree } = repoWithWorktree();
    expect(repoRoot(worktree)).toBe(root);
    expect(repoRoot(root)).toBe(root);
  });

  it("repoRoot outside a repository is a usage error", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-norepo-"));
    dirs.push(dir);
    expect(usage(() => repoRoot(dir))).toContain("not inside a git repository");
  });

  it("design / plan / build / debug: worktree copy when it exists, else the main checkout", () => {
    const { root, worktree } = repoWithWorktree();
    const rel = path.join("docs", "plans", "202610", "logs", "9-x", "status.jsonl");
    const opts = { cwd: root, workflow: "build", fid: "9-x", month: "202610" };
    expect(statusLocation(opts)).toEqual({ bookRoot: root, path: path.join(root, rel) });
    touch(path.join(worktree, rel));
    expect(statusLocation(opts)).toEqual({ bookRoot: worktree, path: path.join(worktree, rel) });
  });

  it("a host-made linked worktree holds the run", () => {
    const { root } = repoWithWorktree();
    const host = path.join(
      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-"))),
      "wt",
    );
    dirs.push(path.dirname(host));
    sh(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
    const rel = path.join("docs", "plans", "202610", "logs", "7-host", "status.jsonl");
    const opts = { cwd: host, workflow: "build", fid: "7-host", month: "202610" };
    // Only the log directory exists: the host worktree still holds the run.
    fs.mkdirSync(path.dirname(path.join(host, rel)), { recursive: true });
    expect(statusLocation(opts)).toEqual({ bookRoot: host, path: path.join(host, rel) });
    // The status file is written: same answer.
    touch(path.join(host, rel));
    expect(statusLocation(opts)).toEqual({ bookRoot: host, path: path.join(host, rel) });
  });

  it("ship: the tree it runs in — the worktree being shipped, or the adopted checkout", () => {
    const { root, worktree } = repoWithWorktree();
    const base = { workflow: "ship", fid: "9-x", month: "202610" };
    expect(statusLocation({ ...base, cwd: worktree }).bookRoot).toBe(worktree);
    expect(statusLocation({ ...base, cwd: root }).bookRoot).toBe(root);
  });

  it("statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout", () => {
    const { root } = repoWithWorktree();
    const host = path.join(
      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-"))),
      "wt",
    );
    dirs.push(path.dirname(host));
    sh(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
    const rel = path.join("docs", "plans", "202610", "logs", "7-host", "status.jsonl");
    touch(path.join(host, rel));

    expect(
      statusLocation({ cwd: root, workflow: "debug", fid: "7-host", month: "202610" }),
    ).toEqual({
      bookRoot: host,
      path: path.join(host, rel),
    });
    expect(
      statusLocation({ cwd: root, workflow: "build", fid: "7-host", month: "202610" }),
    ).toEqual({
      bookRoot: host,
      path: path.join(host, rel),
    });
  });
});

describe("runGit / runTool output limit", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  it("bounds a slow child with an optional deadline and classifies timeout", async () => {
    const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-deadline-")));
    dirs.push(cwd);
    const marker = path.join(cwd, "child-survived");
    const code = `setTimeout(()=>require('node:fs').writeFileSync(${JSON.stringify(marker)},'alive'),1000)`;
    const started = performance.now();
    const options = { input: undefined, timeoutMs: 80 };
    const result = runTool(process.execPath, ["-e", code], cwd, options);
    expect(performance.now() - started).toBeLessThan(700);
    expect(result.found).toBe(true);
    expect(result.status).not.toBe(0);
    expect(result.status).not.toBe(127);
    expect(result.stderr).toMatch(/timeout|timed.out|ETIMEDOUT/i);
    const bin = path.join(cwd, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(
      path.join(bin, "gh"),
      `#!/bin/sh\nexec "${process.execPath}" -e ${JSON.stringify(code)}\n`,
      { mode: 0o755 },
    );
    const deadlineGh: (
      cwd: string,
      args: string[],
      input?: string,
      env?: Record<string, string>,
      options?: { timeoutMs?: number },
    ) => ReturnType<typeof runGh> = runGh;
    const ghStarted = performance.now();
    const ghResult = deadlineGh(
      cwd,
      [],
      undefined,
      { PATH: `${bin}:${LIB_ORIGINAL_PATH}` },
      options,
    );
    expect(performance.now() - ghStarted).toBeLessThan(700);
    expect(ghResult).toMatchObject({ ok: false, missing: false });
    expect(ghUnavailable(ghResult)).toBe(false);
    expect(ghResult.stderr).toMatch(/timeout|timed.out|ETIMEDOUT/i);
    await new Promise((resolve) => setTimeout(resolve, 1100));
    expect(fs.existsSync(marker)).toBe(false);
    expect(
      runTool(process.execPath, ["-e", "process.stdout.write('unchanged')"], cwd),
    ).toMatchObject({ found: true, status: 0, stdout: "unchanged" });
    fs.writeFileSync(path.join(bin, "gh"), "#!/bin/sh\nprintf 'unchanged\\n'\n", { mode: 0o755 });
    expect(runGh(cwd, [], undefined, { PATH: `${bin}:${LIB_ORIGINAL_PATH}` })).toMatchObject({
      ok: true,
      stdout: "unchanged",
      missing: false,
    });
  });

  /** A repo holding one blob of `bytes` bytes; returns its sha for `git cat-file -p`. */
  function repoWithBlob(bytes: number) {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-buf-")));
    dirs.push(root);
    spawnSync("git", ["init", "-q"], { cwd: root });
    const res = spawnSync("git", ["hash-object", "-w", "--stdin"], {
      cwd: root,
      input: Buffer.alloc(bytes, "x"),
      encoding: "utf-8",
    });
    return { root, sha: res.stdout.trim() };
  }

  it("runGit keeps output past Node's 1MB default", () => {
    const { root, sha } = repoWithBlob(2 * 1024 * 1024);
    const res = runGit(root, ["cat-file", "-p", sha]);
    expect(res.ok).toBe(true);
    expect(res.stdout.length).toBe(2 * 1024 * 1024);
  });

  it("runGit names ENOBUFS when output passes the limit", () => {
    const { root, sha } = repoWithBlob((1 << 26) + 1024);
    const res = runGit(root, ["cat-file", "-p", sha]);
    expect(res.ok).toBe(false);
    expect(res.stderr).toMatch(/^git cat-file: output passed the 64 MiB limit \(ENOBUFS\)/);
  });

  it("runGit names a spawn error instead of failing silently", () => {
    const res = runGit(path.join(os.tmpdir(), "bkit-no-such-dir-586"), ["status"]);
    expect(res.ok).toBe(false);
    expect(res.stderr).toContain("ENOENT");
  });

  it("runTool reports ENOBUFS as found, with the cause, not as missing from PATH", () => {
    const { root, sha } = repoWithBlob((1 << 26) + 1024);
    const res = runTool("git", ["cat-file", "-p", sha], root);
    expect(res.found).toBe(true);
    expect(res.status).not.toBe(0);
    expect(res.stderr).toMatch(/^git cat-file: output passed the 64 MiB limit \(ENOBUFS\)/);
  });

  it("runTool still reports a missing binary as not found", () => {
    const res = runTool("bkit-no-such-binary-586", [], os.tmpdir());
    expect(res).toEqual({
      found: false,
      status: 127,
      stdout: "",
      stderr: "bkit-no-such-binary-586 not found on PATH",
    });
  });
});

describe("resolveActiveRun", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  function treeWithOneRun(): { cwd: string; status: string } {
    const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-active-run-")));
    dirs.push(cwd);
    spawnSync("git", ["init", "-q"], { cwd });
    const status = path.join(cwd, "docs/plans/202610/logs/901-x/status.jsonl");
    fs.mkdirSync(path.dirname(status), { recursive: true });
    fs.writeFileSync(
      status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" })}\n`,
    );
    return { cwd, status };
  }

  it("resolveActiveRun falls back to the cwd scan when --file names a non-status file", () => {
    const { cwd, status } = treeWithOneRun();
    const run = resolveActiveRun({ cwd, file: "docs/plans/202610/x-plan.md" });
    expect(run).toEqual({ workflow: "build", file: status, bookRoot: cwd });
  });

  it("still takes a status.jsonl --file as the run itself", () => {
    const { cwd, status } = treeWithOneRun();
    const run = resolveActiveRun({ cwd, file: path.relative(cwd, status) });
    expect(run).toEqual({ workflow: "build", file: status, bookRoot: cwd });
  });

  it("never files a --fid call under another feature's in-progress run", () => {
    const { cwd } = treeWithOneRun();
    expect(resolveActiveRun({ cwd, fid: "902-y", month: "202611" })).toBeUndefined();
  });

  it("finds a --fid run that started in an earlier month through the scan", () => {
    const { cwd, status } = treeWithOneRun();
    const run = resolveActiveRun({ cwd, fid: "901-x", month: "202611" });
    expect(run).toEqual({ workflow: "build", file: status, bookRoot: cwd });
  });

  const sh = (cwd: string, ...args: string[]) => {
    const res = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd,
      encoding: "utf-8",
    });
    if (res.status !== 0) throw new Error(res.stderr);
  };

  const logRel = (fid: string) => `docs/plans/202610/logs/${fid}/status.jsonl`;

  /** Writes `fid`'s build log under `root`: one started run, closed when `done`. */
  function seedRun(root: string, fid: string, done = false): string {
    const file = path.join(root, logRel(fid));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const rows = [{ type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" }];
    if (done) rows.push({ type: "workflow-done", workflow: "build", at: "2026-10-29T11:00:00Z" });
    fs.writeFileSync(file, rows.map((r) => `${JSON.stringify(r)}\n`).join(""));
    return file;
  }

  /** A repository on `dev` with each of `fids`' IN_PROGRESS logs committed. */
  function repoWithRuns(...fids: string[]): string {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-active-run-")));
    dirs.push(root);
    sh(root, "init", "-q", "-b", "dev");
    for (const fid of fids) seedRun(root, fid);
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "--allow-empty", "-m", "seed");
    return root;
  }

  it("selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features", () => {
    const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
    sh(root, "checkout", "-q", "-b", "feat/901-x");
    expect(resolveActiveRun({ cwd: root })).toEqual({
      workflow: "build",
      file: path.join(root, logRel("901-x")),
      bookRoot: root,
    });
  });

  it("returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS", () => {
    const root = repoWithRuns();
    sh(root, "checkout", "-q", "-b", "feat/901-x");
    seedRun(root, "901-x", true);
    seedRun(root, "902-y");
    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
    // The same holds when the branch's feature has no log at all.
    sh(root, "checkout", "-q", "-b", "feat/999-none");
    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
  });

  it("returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log", () => {
    const root = repoWithRuns();
    sh(root, "checkout", "-q", "-b", "feat/1-x/nested");
    seedRun(root, "1-x/nested");
    seedRun(root, "902-y");
    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
  });

  it("selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match", () => {
    const root = repoWithRuns("901-x", "902-y", "903-z");
    const linked = path.join(root, ".worktrees", "adopted");
    sh(root, "worktree", "add", "-q", "-b", "adopted/topic", linked);
    const lock = (fid: string, ageSeconds: number) => {
      const at = new Date(Date.now() - ageSeconds * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
      fs.writeFileSync(
        path.join(path.dirname(path.join(root, logRel(fid))), ".lock"),
        `${at} build ${fid} 0a1b2c3d\n`,
      );
    };
    lock("901-x", 60);
    lock("902-y", 7200);
    expect(resolveActiveRun({ cwd: linked })).toEqual({
      workflow: "build",
      file: path.join(linked, logRel("901-x")),
      bookRoot: linked,
    });
    lock("902-y", 60);
    expect(resolveActiveRun({ cwd: linked })).toBeUndefined();
  });

  it("selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs", () => {
    const root = repoWithRuns("902-y", "903-z");
    sh(root, "checkout", "-q", "-b", "chore/topic");
    const own = seedRun(root, "901-x");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "own run");
    expect(resolveActiveRun({ cwd: root })).toEqual({
      workflow: "build",
      file: own,
      bookRoot: root,
    });
    // A second changed log, here untracked, makes the checkout's own run ambiguous.
    seedRun(root, "904-w");
    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
  });

  it("selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between", () => {
    const root = repoWithRuns("902-y");
    // `origin/dev` moves one commit past local `dev`, landing another feature's unfinished log.
    sh(root, "checkout", "-q", "-b", "claude/topic");
    seedRun(root, "903-z");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "landed log");
    sh(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
    const own = seedRun(root, "901-x");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "own run");
    expect(resolveActiveRun({ cwd: root })).toEqual({
      workflow: "build",
      file: own,
      bookRoot: root,
    });
  });

  it("selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch", () => {
    const root = repoWithRuns("902-y");
    // `origin/dev` gains another feature's unfinished log that local `dev` does not have.
    sh(root, "checkout", "-q", "-b", "upstream");
    seedRun(root, "903-z");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "log landed on origin/dev");
    sh(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
    // Local `dev` holds an unpushed commit with one more unfinished log.
    sh(root, "checkout", "-q", "dev");
    seedRun(root, "904-w");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "unpushed log on local dev");
    sh(root, "checkout", "-q", "-b", "claude/topic");
    sh(root, "merge", "-q", "--no-edit", "refs/remotes/origin/dev");
    const own = seedRun(root, "901-x");
    sh(root, "add", "-A");
    sh(root, "commit", "-q", "-m", "own run");
    expect(resolveActiveRun({ cwd: root })).toEqual({
      workflow: "build",
      file: own,
      bookRoot: root,
    });
  });

  it("returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree", () => {
    const root = repoWithRuns("901-x", "902-y");
    const worktree = path.join(root, ".worktrees", "901-x");
    sh(root, "worktree", "add", "-q", "-b", "feat/901-x", worktree);
    const lockFile = (fid: string) =>
      path.join(path.dirname(path.join(root, logRel(fid))), ".lock");
    const lock = (fid: string) => {
      const at = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      fs.writeFileSync(lockFile(fid), `${at} build ${fid} 0a1b2c3d\n`);
    };
    lock("901-x");
    // The locked run works in its worktree, so the main checkout's copy of its log is not it.
    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
    // Its own worktree still finds it.
    expect(resolveActiveRun({ cwd: worktree })).toEqual({
      workflow: "build",
      file: path.join(worktree, logRel("901-x")),
      bookRoot: worktree,
    });
    // A locked run working in the main checkout, with no worktree on its branch, is still
    // found by its lock, beside the skipped one.
    lock("902-y");
    expect(resolveActiveRun({ cwd: root })).toEqual({
      workflow: "build",
      file: path.join(root, logRel("902-y")),
      bookRoot: root,
    });
  });

  it("journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist", async () => {
    const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
    sh(root, "checkout", "-q", "-b", "feat/901-x");
    const probe: CommandSpec = {
      noun: "probe",
      summary: "journal probe",
      verbs: {
        ping: {
          summary: "emits nothing",
          use: "workflow",
          flags: [],
          output: {},
          run: (ctx) => {
            ctx.emit({});
            return EXIT.OK;
          },
        },
      },
    };
    const rowsOf = (fid: string) =>
      fs
        .readFileSync(path.join(root, logRel(fid)), "utf-8")
        .split("\n")
        .filter((line) => line !== "")
        .map((line) => JSON.parse(line) as { type: string; noun?: string; verb?: string });
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    try {
      const code = await runCommand(["probe", "ping"], [probe], {
        classicVerbs: new Set(),
        cwd: root,
        io: { stdout: () => {}, stderr: () => {} },
      });
      expect(code).toBe(EXIT.OK);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(rowsOf("901-x").filter((r) => r.type === "engine-call")).toEqual([
      expect.objectContaining({ workflow: "build", noun: "probe", verb: "ping" }),
    ]);
    for (const fid of ["902-y", "903-z", "904-w"]) expect(rowsOf(fid)).toHaveLength(1);
  });

  /** Runs one journaled command in `cwd`, with `argv` as its flags. */
  async function journaledCall(cwd: string, ...argv: string[]): Promise<void> {
    const probe: CommandSpec = {
      noun: "probe",
      summary: "journal probe",
      verbs: {
        ping: {
          summary: "emits nothing",
          use: "workflow",
          flags: [
            { name: "fid", type: "string", help: "feature id" },
            { name: "month", type: "string", help: "month bucket" },
          ],
          output: {},
          run: (ctx) => {
            ctx.emit({});
            return EXIT.OK;
          },
        },
      },
    };
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    try {
      const code = await runCommand(["probe", "ping", ...argv], [probe], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: () => {}, stderr: () => {} },
      });
      expect(code).toBe(EXIT.OK);
    } finally {
      vi.unstubAllEnvs();
    }
  }

  /**
   * Looks up the run from `top` with `901-x` in its real run folder, then moves that folder
   * out of the checkout behind a symbolic link, looks it up again and journals one command.
   * Returns the log each lookup found, relative to `top`, and whether the linked log changed.
   */
  async function lookupsAroundLink(top: string, flags: { fid?: string; month?: string } = {}) {
    const file = path.join(top, logRel("901-x"));
    const lookup = () => {
      const run = resolveActiveRun({ cwd: top, ...flags });
      return run === undefined ? "none" : path.relative(top, run.file);
    };
    const real = lookup();
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-linked-run-")));
    dirs.push(outside);
    const target = path.join(outside, "901-x");
    fs.renameSync(path.dirname(file), target);
    fs.symlinkSync(target, path.dirname(file));
    const log = path.join(target, "status.jsonl");
    const before = fs.readFileSync(log, "utf-8");
    const linked = lookup();
    await journaledCall(top, ...Object.entries(flags).map(([name, value]) => `--${name}=${value}`));
    const after = fs.readFileSync(log, "utf-8");
    return { real, linked, log: after === before ? "unchanged" : after };
  }
  const LINK_SKIPPED = { real: logRel("901-x"), linked: "none", log: "unchanged" };

  it("skips a symlinked run folder when --fid falls through to the feature's logs", async () => {
    const root = repoWithRuns("901-x");
    const seen = await lookupsAroundLink(root, { fid: "901-x", month: "202611" });
    expect(seen).toEqual(LINK_SKIPPED);
  });

  it("skips a symlinked run folder that --fid and its --month name", async () => {
    const root = repoWithRuns("901-x");
    const seen = await lookupsAroundLink(root, { fid: "901-x", month: "202610" });
    expect(seen).toEqual(LINK_SKIPPED);
  });

  it("skips a symlinked run folder on its feat/FID branch", async () => {
    const root = repoWithRuns("901-x", "902-y");
    sh(root, "checkout", "-q", "-b", "feat/901-x");
    expect(await lookupsAroundLink(root)).toEqual(LINK_SKIPPED);
  });

  it("skips a symlinked run folder whose run holds a live lock", async () => {
    const root = repoWithRuns("901-x", "902-y", "903-z");
    const linked = path.join(root, ".worktrees", "adopted");
    sh(root, "worktree", "add", "-q", "-b", "adopted/topic", linked);
    const at = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    fs.writeFileSync(
      path.join(path.dirname(path.join(root, logRel("901-x"))), ".lock"),
      `${at} build 901-x 0a1b2c3d\n`,
    );
    expect(await lookupsAroundLink(linked)).toEqual(LINK_SKIPPED);
  });

  it("skips a symlinked run folder among the checkout's changed logs", async () => {
    const root = repoWithRuns("901-x", "902-y", "903-z");
    sh(root, "checkout", "-q", "-b", "chore/topic");
    fs.appendFileSync(path.join(root, logRel("901-x")), `${JSON.stringify({ type: "note" })}\n`);
    expect(await lookupsAroundLink(root)).toEqual(LINK_SKIPPED);
  });
});

describe("explicit invocation context", () => {
  const PROBE: CommandSpec = {
    noun: "probe",
    summary: "invocation probe",
    verbs: {
      show: {
        summary: "emits the invocation the shared flag resolved",
        use: "workflow",
        flags: [
          INVOCATION_FLAG,
          { name: "workflow", type: "string", help: "asserted workflow" },
          { name: "file", type: "string", help: "asserted status.jsonl" },
        ],
        output: { invocation: "the resolved invocation, or null" },
        run: (ctx) => {
          ctx.emit({ invocation: ctx.invocation ?? null });
          return 0;
        },
      },
    },
  };
  const REL = "docs/plans/202611/logs/860-x/status.jsonl";

  const invocationRepo = () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-inv-")));
    cleanups.push(root);
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    fs.mkdirSync(path.dirname(path.join(root, REL)), { recursive: true });
    fs.writeFileSync(
      path.join(root, REL),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T10:00:00Z" })}\n`,
    );
    return root;
  };
  const cleanups: string[] = [];
  afterEach(() => {
    for (const d of cleanups.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  async function call(cwd: string, specs: CommandSpec[], argv: string[]) {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...argv, "--json"], specs, {
      classicVerbs: new Set(["status"]),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    return { code, out: out.join(""), err: err.join("") };
  }

  it("rejects stale cross-worktree invocation and conflicting overrides", async () => {
    const a = invocationRepo();
    const b = invocationRepo();
    const issued = await call(a, COMMANDS, [
      "status",
      "invocation",
      "--workflow=build",
      "--step=build-branch-sync",
      `--file=${REL}`,
    ]);
    expect(issued.code).toBe(0);
    const id = (JSON.parse(issued.out) as { invocation: string }).invocation;
    expect(id).not.toBe("");

    // Control: the checkout that issued it resolves it to its own run and status file.
    const ok = await call(a, [PROBE], ["probe", "show", `--invocation=${id}`]);
    expect(ok.code).toBe(0);
    expect(
      (JSON.parse(ok.out) as { invocation: Record<string, unknown> }).invocation,
    ).toMatchObject({
      workflow: "build",
      step: "build-branch-sync",
      statusPath: path.join(a, REL),
    });

    // Another checkout, a forged id and each conflicting override are refused, with no output.
    const other = await call(b, [PROBE], ["probe", "show", `--invocation=${id}`]);
    expect(other.code).toBe(EXIT.USAGE);
    expect(other.err).toMatch(/invocation/i);
    expect(other.out).toBe("");

    const forged = await call(a, [PROBE], ["probe", "show", "--invocation=inv-forged"]);
    expect(forged.code).toBe(EXIT.USAGE);
    expect(forged.out).toBe("");

    const wrongWorkflow = await call(
      a,
      [PROBE],
      ["probe", "show", `--invocation=${id}`, "--workflow=debug"],
    );
    expect(wrongWorkflow.code).toBe(EXIT.USAGE);
    expect(wrongWorkflow.err).toMatch(/conflict/i);
    expect(wrongWorkflow.out).toBe("");

    const wrongFile = await call(
      a,
      [PROBE],
      ["probe", "show", `--invocation=${id}`, `--file=${path.join(b, REL)}`],
    );
    expect(wrongFile.code).toBe(EXIT.USAGE);
    expect(wrongFile.err).toMatch(/conflict/i);
    expect(wrongFile.out).toBe("");
  });

  it("writes the engine-call row for an invocation-bound command", async () => {
    const a = invocationRepo();
    const issued = await call(a, COMMANDS, [
      "status",
      "invocation",
      "--workflow=build",
      "--step=build-branch-sync",
      `--file=${REL}`,
    ]);
    expect(issued.code).toBe(0);
    const id = (JSON.parse(issued.out) as { invocation: string }).invocation;

    const seen: Array<{ noun: string; verb: string; cwd: string; invocation: unknown }> = [];
    const journal = {
      call: (i: { noun: string; verb: string; cwd: string; flags: Record<string, unknown> }) => {
        seen.push({ noun: i.noun, verb: i.verb, cwd: i.cwd, invocation: i.flags["invocation"] });
      },
      failure: () => {},
    };
    const io = { stdout: () => {}, stderr: () => {} };
    const bound = await runCommand(["probe", "show", `--invocation=${id}`, "--json"], [PROBE], {
      classicVerbs: new Set(["status"]),
      cwd: a,
      io,
      journal,
    });
    expect(bound).toBe(0);
    expect(seen).toEqual([{ noun: "probe", verb: "show", cwd: a, invocation: id }]);

    // A refused invocation never reaches the journal.
    const refused = await runCommand(
      ["probe", "show", "--invocation=inv-forged", "--json"],
      [PROBE],
      {
        classicVerbs: new Set(["status"]),
        cwd: a,
        io,
        journal,
      },
    );
    expect(refused).toBe(EXIT.USAGE);
    expect(seen).toHaveLength(1);
  });
});

describe("bounded correction eligibility", () => {
  const verbThrowing = (make: () => Error): CommandSpec => ({
    noun: "probe",
    summary: "correction probe",
    verbs: {
      go: {
        summary: "throws what the test gives it",
        use: "workflow",
        flags: [],
        output: {},
        run: () => {
          throw make();
        },
      },
    },
  });

  async function fail(
    make: () => Error,
    journal?: Parameters<typeof runCommand>[2]["journal"],
    json = true,
  ) {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(
      ["probe", "go", ...(json ? ["--json"] : [])],
      [verbThrowing(make)],
      {
        classicVerbs: new Set(),
        cwd: os.tmpdir(),
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        ...(journal === undefined ? {} : { journal }),
      },
    );
    return { code, out: out.join(""), err: err.join("") };
  }

  const errorOf = (out: string) => (JSON.parse(out) as { error: Record<string, unknown> }).error;

  it("prints declared correction metadata in ordinary output without changing refusal controls", async () => {
    const scope = "ledgers-append:failures";
    const cases = [
      {
        make: () => new NoWriteRejection(8, "row 2 has no summary", { scope, substep: "append" }),
        error: {
          code: 8,
          message: "row 2 has no summary",
          effects: "none",
          correctable: true,
          scope,
          substep: "append",
        },
      },
      {
        make: () => new CorrectionExhausted(EXIT.NO, "correction budget spent", scope),
        error: {
          code: EXIT.NO,
          message: "correction budget spent",
          effects: "none",
          correctable: false,
          exhausted: true,
          scope,
        },
      },
      {
        make: () => new UncertainEffect(EXIT.NO, "append response lost"),
        error: {
          code: EXIT.NO,
          message: "append response lost",
          effects: "uncertain",
          correctable: false,
        },
      },
    ];
    for (const { make, error } of cases) {
      const ordinary = await fail(make, undefined, false);
      const structured = await fail(make);
      expect(ordinary.code).toBe(error.code);
      expect(ordinary.err).toBe(`[bkit-probe] ${error.message}\n`);
      expect(parseText(ordinary.out)).toEqual({ error });
      expect(structured.code).toBe(error.code);
      expect(structured.err).toBe(ordinary.err);
      expect(JSON.parse(structured.out)).toEqual({ error });
    }

    for (const code of [EXIT.USAGE, EXIT.NEEDS_HUMAN]) {
      const make = () => new CommandError(code, "refused");
      const ordinary = await fail(make, undefined, false);
      const structured = await fail(make);
      expect(ordinary.code).toBe(code);
      expect(structured.code).toBe(code);
      expect(ordinary.err).toBe("[bkit-probe] refused\n");
      expect(structured.err).toBe(ordinary.err);
      expect(ordinary.out).toBe("");
      expect(structured.out).toBe("");
    }
  });

  it("exposes no-write correction eligibility only for declared pre-effect validation", async () => {
    // Declared pre-effect validation: the structured error says nothing was written and a correction may follow.
    const declared = await fail(
      () =>
        new NoWriteRejection(EXIT.USAGE, "row 2 has no summary", {
          scope: "ledgers-append:failures",
          substep: "append",
        }),
    );
    expect(declared.code).toBe(EXIT.USAGE);
    expect(declared.err).toContain("row 2 has no summary");
    expect(errorOf(declared.out)).toMatchObject({
      code: EXIT.USAGE,
      message: "row 2 has no summary",
      effects: "none",
      correctable: true,
      scope: "ledgers-append:failures",
      substep: "append",
    });

    // A generic failure carries no declaration, so it never gets retry permission.
    const generic = await fail(() => new CommandError(EXIT.USAGE, "bad flag"));
    expect(generic.code).toBe(EXIT.USAGE);
    expect(generic.out).not.toContain('correctable":true');
    expect(generic.out).toBe("");

    // A failure after an effect began is never correctable, whatever its exit code.
    const post = await fail(() => new UncertainEffect(EXIT.NO, "append response lost"));
    expect(post.code).toBe(EXIT.NO);
    expect(errorOf(post.out)).toMatchObject({ effects: "uncertain", correctable: false });
    expect(errorOf(post.out)).not.toHaveProperty("scope");

    // A gate or permission refusal is a plain command error and stays uncorrectable.
    const gate = await fail(() => new CommandError(EXIT.NEEDS_HUMAN, "gate refused"));
    expect(gate.code).toBe(EXIT.NEEDS_HUMAN);
    expect(gate.out).toBe("");

    // Optional telemetry failing never masks the required mutation error or its eligibility.
    const brokenJournal = {
      call: () => {
        throw new Error("telemetry down");
      },
      failure: () => {
        throw new Error("telemetry down");
      },
    };
    const masked = await fail(
      () =>
        new NoWriteRejection(EXIT.USAGE, "row 2 has no summary", { scope: "s", substep: "append" }),
      brokenJournal,
    );
    expect(masked.code).toBe(EXIT.USAGE);
    expect(errorOf(masked.out)).toMatchObject({ effects: "none", correctable: true });
    expect(masked.err).toContain("row 2 has no summary");
  });
});

describe("tests-lock status file", () => {
  const holder =
    "bkit tests run bkit:gate:static-unit — /tmp/holder (pid 123, since 12:00:00), last run took 1m2s";
  const write = (file: string, body: string) => {
    fs.writeFileSync(file, body);
    return file;
  };

  it("a lock wait is read from the status file and a reworded script sentence changes nothing", () => {
    const file = lockStatusFile();
    expect(path.dirname(file)).toBe(os.tmpdir());
    expect(fs.existsSync(file)).toBe(false);
    expect(lockStatusFile()).not.toBe(file);
    write(file, `lock=tests\noutcome=gave-up\nholder=${holder}\n`);
    const status = readLockStatus(file);
    expect(status).toEqual({ lock: "tests", outcome: "gave-up", holder });
    expect(fs.existsSync(file)).toBe(false);
    expect(classifyLockOutcome(75, status)).toBe("lock-wait");
    expect(classifyLockOutcome(null, status)).toBe("lock-wait");
    expect(classifyLockOutcome(1, status)).toBe("gate");
    const refused = readLockStatus(write(file, "lock=tests\noutcome=refused\nholder=\n"));
    expect(refused).toEqual({ lock: "tests", outcome: "refused", holder: "" });
    expect(classifyLockOutcome(73, refused)).toBe("could-not-run");
    expect(classifyLockOutcome(null, refused)).toBe("could-not-run");
    expect(classifyLockOutcome(75, refused)).toBe("gate");
  });

  it("a run stopped at the hold limit reads as could-not-run, never as a gate failure", () => {
    const file = lockStatusFile();
    const held = readLockStatus(
      write(file, `lock=tests\noutcome=held-too-long\nholder=${holder}\n`),
    );
    expect(held).toEqual({ lock: "tests", outcome: "held-too-long", holder });
    expect(classifyLockOutcome(124, held)).toBe("could-not-run");
    expect(classifyLockOutcome(null, held)).toBe("could-not-run");
    expect(classifyLockOutcome(1, held)).toBe("gate");
  });

  it("a status file for another lock or an empty one reads as a gate result", () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lock-status-")));
    try {
      const other = readLockStatus(
        write(path.join(dir, "other"), `lock=database\noutcome=gave-up\nholder=${holder}\n`),
      );
      expect(other).toMatchObject({ lock: "database", outcome: "gave-up" });
      expect(classifyLockOutcome(75, other)).toBe("gate");
      const otherRefused = readLockStatus(
        write(path.join(dir, "other-refused"), "lock=database\noutcome=refused\nholder=\n"),
      );
      expect(classifyLockOutcome(73, otherRefused)).toBe("gate");
      expect(readLockStatus(write(path.join(dir, "empty"), ""))).toBeNull();
      expect(readLockStatus(path.join(dir, "absent"))).toBeNull();
      fs.mkdirSync(path.join(dir, "folder"));
      expect(readLockStatus(path.join(dir, "folder"))).toBeNull();
      for (const code of [75, 73, 1, 0]) expect(classifyLockOutcome(code, null)).toBe("gate");
      expect(classifyLockOutcome(null, null)).toBe("gate");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate", () => {
    const file = lockStatusFile();
    const acquired = readLockStatus(
      write(file, "lock=tests\noutcome=acquired\nholder=\nwait_ms=120\nheld_ms=450\nslots=2\n"),
    );
    expect(acquired).toEqual({
      lock: "tests",
      outcome: "acquired",
      holder: "",
      waitMs: 120,
      heldMs: 450,
      slots: 2,
    });
    for (const code of [0, 1, 75, 73, 124, null]) {
      expect(classifyLockOutcome(code, acquired)).toBe("gate");
    }

    const gaveUp = readLockStatus(
      write(
        file,
        `lock=tests\noutcome=gave-up\nholder=${holder}\nwait_ms=500\nheld_ms=0\nslots=1\n`,
      ),
    );
    expect(gaveUp).toEqual({
      lock: "tests",
      outcome: "gave-up",
      holder,
      waitMs: 500,
      heldMs: 0,
      slots: 1,
    });
    expect(classifyLockOutcome(75, gaveUp)).toBe("lock-wait");

    const refused = readLockStatus(
      write(file, "lock=tests\noutcome=refused\nholder=\nwait_ms=0\nheld_ms=0\nslots=2\n"),
    );
    expect(refused).toEqual({
      lock: "tests",
      outcome: "refused",
      holder: "",
      waitMs: 0,
      heldMs: 0,
      slots: 2,
    });
    expect(classifyLockOutcome(73, refused)).toBe("could-not-run");

    const held = readLockStatus(
      write(
        file,
        `lock=tests\noutcome=held-too-long\nholder=${holder}\nwait_ms=15\nheld_ms=1200\nslots=1\n`,
      ),
    );
    expect(held).toEqual({
      lock: "tests",
      outcome: "held-too-long",
      holder,
      waitMs: 15,
      heldMs: 1200,
      slots: 1,
    });
    expect(classifyLockOutcome(124, held)).toBe("could-not-run");

    const legacy = readLockStatus(write(file, `lock=tests\noutcome=gave-up\nholder=${holder}\n`));
    expect(legacy).toEqual({ lock: "tests", outcome: "gave-up", holder });
    expect("waitMs" in legacy!).toBe(false);
    expect("heldMs" in legacy!).toBe(false);
    expect("slots" in legacy!).toBe(false);

    const invalidNumbers = readLockStatus(
      write(file, "lock=tests\noutcome=acquired\nholder=\nwait_ms=-1\nheld_ms=abc\nslots=0\n"),
    );
    expect(invalidNumbers).toEqual({ lock: "tests", outcome: "acquired", holder: "" });
  });

  it("tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit", () => {
    const file = lockStatusFile();
    const reading = "1-minute load 12.27, limit 10.00, waited 60 s";
    const loadHigh = readLockStatus(
      write(file, `lock=tests\noutcome=load-high\nholder=${reading}\n`),
    );
    expect(loadHigh).toEqual({ lock: "tests", outcome: "load-high", holder: reading });
    expect(classifyLockOutcome(75, loadHigh)).toBe("lock-wait");
    expect(classifyLockOutcome(null, loadHigh)).toBe("lock-wait");
    expect(classifyLockOutcome(1, loadHigh)).toBe("gate");
    expect(classifyLockOutcome(0, loadHigh)).toBe("gate");
    expect(classifyLockOutcome(73, loadHigh)).toBe("gate");
    const otherLock = readLockStatus(
      write(file, `lock=database\noutcome=load-high\nholder=${reading}\n`),
    );
    expect(classifyLockOutcome(75, otherLock)).toBe("gate");
  });
});

describe("writeInvocation folder mode", () => {
  const roots: string[] = [];
  afterEach(() => {
    for (const d of roots.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });
  const gitRepo = () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-invmode-")));
    roots.push(root);
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    return root;
  };
  const invocation = (root: string): Invocation => ({
    id: `inv-${"a".repeat(32)}`,
    version: 1,
    scope: "outbox",
    workflow: null,
    step: null,
    number: null,
    title: null,
    run: null,
    statusPath: null,
    bookRoot: null,
    group: null,
    attempt: null,
    agent: null,
    host: null,
    configuredModel: null,
    observedModel: null,
    standalone: "audit",
    name: "bkit-audit-example",
    declaredStep: "audit:bkit-audit-example",
    allowedAgent: null,
    worktree: root,
    issuedAt: "2026-11-18T10:00:00Z",
  });

  it("writeInvocation creates invocation-context owner-only", () => {
    const r = gitRepo();
    writeInvocation(r, invocation(r));
    const dir = invocationDir(r) as string;
    expect(fs.statSync(dir).mode & 0o777).toBe(0o700);
  });

  it("writeInvocation narrows an existing invocation-context to 0700", () => {
    const r = gitRepo();
    const dir = invocationDir(r) as string;
    fs.mkdirSync(dir, { recursive: true, mode: 0o755 });
    fs.chmodSync(dir, 0o755);
    expect(fs.statSync(dir).mode & 0o777).toBe(0o755);
    writeInvocation(r, invocation(r));
    expect(fs.statSync(dir).mode & 0o777).toBe(0o700);
  });
});

describe("readAncestry", () => {
  /**
   * Put a `ps` script first on PATH that prints `lines` (or exits 1 with none), run `fn`, then
   * restore PATH. `readAncestry` runs `ps` by name, so it reads this script's output. The script
   * runs once first, untimed: macOS can take over 250 ms to start a program it has not run before,
   * which would hit `readAncestry`'s limit.
   */
  function withPs<T>(lines: string[] | null, fn: () => T): T {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-ps-"));
    const body =
      lines === null
        ? "#!/bin/sh\necho 'ps: failed' >&2\nexit 1\n"
        : `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`;
    fs.writeFileSync(path.join(dir, "ps"), body, { mode: 0o755 });
    spawnSync(path.join(dir, "ps"), { encoding: "utf-8" });
    const saved = process.env.PATH;
    process.env.PATH = `${dir}${path.delimiter}${saved ?? ""}`;
    try {
      return fn();
    } finally {
      process.env.PATH = saved;
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
  const START = "Sat Dec 12 10:00:00 2026";
  const psLine = (pid: number, ppid: number, name: string) =>
    `${String(pid).padStart(6)} ${String(ppid).padStart(6)} ${START}     ${name}`;

  it("readAncestry lists ancestor names nearest first and is empty when ps fails", () => {
    const parent = process.ppid;
    const tree = [
      psLine(1, 0, "/sbin/launchd"),
      psLine(900_003, 1, "/Applications/Claude.app/Contents/MacOS/claude"),
      psLine(900_002, 900_003, "/bin/zsh"),
      psLine(900_001, 900_002, "/opt/homebrew/bin/codex"),
      psLine(parent, 900_001, "/bin/sh"),
      // A process outside the chain is never listed.
      psLine(900_009, 1, "/usr/local/bin/opencode"),
    ];
    const ancestry = withPs(tree, () => readAncestry());
    expect(ancestry.map((a) => a.name)).toEqual([
      "/bin/sh",
      "/opt/homebrew/bin/codex",
      "/bin/zsh",
      "/Applications/Claude.app/Contents/MacOS/claude",
    ]);
    expect(ancestry[0]?.start).toBe(START);

    // At most 16 ancestors, however long the chain.
    const long = [psLine(1, 0, "/sbin/launchd"), psLine(800_000, 1, "p0")];
    for (let i = 1; i < 30; i++) long.push(psLine(800_000 + i, 800_000 + i - 1, `p${i}`));
    long.push(psLine(parent, 800_029, "/bin/sh"));
    expect(withPs(long, () => readAncestry())).toHaveLength(16);

    // ps fails, or prints nothing it can read: empty, never a throw.
    expect(withPs(null, () => readAncestry())).toEqual([]);
    expect(withPs(["garbage"], () => readAncestry())).toEqual([]);
  });
});

describe("isManagedRun", () => {
  const dirs: string[] = [];
  const chmodRestore: string[] = [];
  afterEach(() => {
    for (const p of chmodRestore.splice(0)) {
      if (fs.existsSync(p)) fs.chmodSync(p, 0o755);
    }
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  const makeGitRepo = () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-managed-")));
    dirs.push(root);
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    return root;
  };

  it("isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs", () => {
    const root = makeGitRepo();
    const outbox = outboxRoot(root);
    expect(outbox).not.toBeNull();
    const manageDir = path.join(outbox!, "manage");

    // Absent manage dir returns false.
    expect(isManagedRun(root)).toBe(false);

    // Non-directory child under manage/ is ignored (ENOTDIR -> false).
    fs.mkdirSync(manageDir, { recursive: true });
    fs.writeFileSync(path.join(manageDir, "not-a-dir"), "x");
    expect(isManagedRun(root)).toBe(false);

    // Symlinked manage run directory containing an active marker returns true.
    const externalRun = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-managed-ext-")),
    );
    dirs.push(externalRun);
    fs.writeFileSync(path.join(externalRun, "active"), "1\n");
    const linkPath = path.join(manageDir, "symlink-run");
    fs.symlinkSync(externalRun, linkPath);
    expect(isManagedRun(root)).toBe(true);
    fs.unlinkSync(linkPath);
    expect(isManagedRun(root)).toBe(false);

    // Unreadable manage run directory fails closed (true) without throwing EACCES.
    const unreadable = path.join(manageDir, "unreadable-run");
    fs.mkdirSync(unreadable, { recursive: true });
    fs.chmodSync(unreadable, 0o000);
    chmodRestore.push(unreadable);
    expect(() => isManagedRun(root)).not.toThrow();
    expect(isManagedRun(root)).toBe(true);
    fs.chmodSync(unreadable, 0o755);
    fs.rmSync(unreadable, { recursive: true, force: true });
    expect(isManagedRun(root)).toBe(false);

    // Symlink loop under manage/ fails closed (true) without throwing ELOOP.
    const loopA = path.join(manageDir, "loop-a");
    const loopB = path.join(manageDir, "loop-b");
    fs.symlinkSync(loopB, loopA);
    fs.symlinkSync(loopA, loopB);
    expect(() => isManagedRun(root)).not.toThrow();
    expect(isManagedRun(root)).toBe(true);
  });
});

describe("managedRunFor", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  const makeGitRepo = () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-run-for-")));
    dirs.push(root);
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    return root;
  };
  const marker = (root: string, run: string, text: string) => {
    const dir = path.join(outboxRoot(root)!, "manage", run);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "active"), text);
    return dir;
  };

  it("managedRunFor matches a marker line naming the FID or its issue number", () => {
    const root = makeGitRepo();
    expect(managedRunFor(root, "7-x")).toBeNull();
    const byFid = marker(root, "1", "3-other\n7-x\n");
    const byNumber = marker(root, "2", "12\n9\n");
    expect(managedRunFor(root, "7-x")).toBe(byFid);
    expect(managedRunFor(root, "9-y")).toBe(byNumber);
    // A line that merely starts with the number, or a longer number, is no match.
    expect(managedRunFor(root, "1-z")).toBeNull();
    expect(managedRunFor(root, "70-x")).toBeNull();
    // A run folder with no marker file matches nothing.
    fs.mkdirSync(path.join(outboxRoot(root)!, "manage", "3"), { recursive: true });
    expect(managedRunFor(root, "3-other")).toBe(byFid);
    expect(managedRunFor(root, "4-none")).toBeNull();
  });

  it("managedRunFor finds the marker from a linked worktree", () => {
    const root = makeGitRepo();
    spawnSync(
      "git",
      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "i"],
      { cwd: root },
    );
    const linked = path.join(root, ".worktrees", "7-x");
    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/7-x", linked], {
      cwd: root,
      encoding: "utf-8",
    });
    expect(added.status, added.stderr).toBe(0);
    const dir = marker(root, "1", "7-x\n");
    expect(managedRunFor(linked, "7-x")).toBe(dir);
    expect(managedRunFor(linked, "8-y")).toBeNull();
  });
});
