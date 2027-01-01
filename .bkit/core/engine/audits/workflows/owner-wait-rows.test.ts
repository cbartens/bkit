/**
 * Owner waits — the wiring half.
 *
 * The harvest times each wait for the owner from the run's `owner-pause` and
 * `owner-answer` status rows (`scripts/harvest/bkit-harvest.mjs`, run `owner`).
 * A workflow that ends its turn for the owner's answers without writing
 * `owner-pause` hides that wait inside a step's minutes; one that never writes
 * `owner-answer` leaves the stop open for the rest of the run.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { ASK_POINTS } from "../../shared/settings";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const WORKFLOWS_DIR = path.join(REPO_ROOT, ".bkit/core/workflows");
const REASONS = new Set([
  "decision",
  "grill",
  "draft",
  "loop",
  "foreign-path",
  "assumed",
  "merge",
  "escalate",
]);

const workflows = fs
  .readdirSync(WORKFLOWS_DIR)
  .filter((f) => f.endsWith(".md"))
  .sort()
  .map((name) => ({ name, content: fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8") }));

const PRE_STATUS_WAIT = "end turn → wait for the answer; no status file yet";

const waits = (content: string) =>
  content
    .split("\n")
    .filter(
      (l) => /end turn → wait for (answers|the answer)/.test(l) && !l.includes(PRE_STATUS_WAIT),
    );

describe("every owner wait writes owner-pause and owner-answer", () => {
  it("finds the owner waits (not vacuous)", () => {
    expect(workflows.filter((w) => waits(w.content).length > 0).map((w) => w.name)).toEqual([
      "bkit-build.md",
      "bkit-debug.md",
      "bkit-design.md",
      "bkit-plan.md",
      "bkit-ship.md",
    ]);
  });

  for (const { name, content } of workflows) {
    if (waits(content).length === 0) continue;
    const workflow = name.replace(/^bkit-|\.md$/g, "");

    it(`${name}: each wait records it before the turn ends`, () => {
      expect(waits(content).filter((l) => !/record the wait[^→]*→ end turn/i.test(l))).toEqual([]);
    });

    it(`${name}: writes owner-pause with a known reason and owner-answer`, () => {
      const pause = [
        ...content.matchAll(/--workflow=(\w+) --type=owner-pause --field=reason=([\w-]+)/g),
      ];
      expect(pause.length).toBeGreaterThan(0);
      for (const [, wf, reason] of pause) {
        expect(wf).toBe(workflow);
        expect(REASONS.has(reason!)).toBe(true);
      }
      expect(content).toContain(
        `"{BKIT}" status row --file="{STATUS}" --workflow=${workflow} --type=owner-answer`,
      );
    });
  }

  it("recognizes escalate owner-pause reason across all five phase workflows", () => {
    expect(REASONS.has("escalate")).toBe(true);
    for (const wf of ["design", "plan", "build", "debug", "ship"] as const) {
      const file = `bkit-${wf}.md`;
      const content = workflows.find((w) => w.name === file)!.content;
      const pauseToken = `--workflow=${wf} --type=owner-pause --field=reason=escalate`;
      expect(content, `${file}: missing escalate owner-pause`).toContain(pauseToken);
      const waitLines = waits(content).filter((l) => l.includes(pauseToken));
      expect(waitLines.length, `${file}: escalate pause must end turn`).toBeGreaterThan(0);
      expect(
        waitLines.filter((l) => !/record the wait[^→]*→ end turn/i.test(l)),
        `${file}: escalate wait must have no intervening arrow before end turn`,
      ).toEqual([]);
      expect(content, `${file}: missing owner-answer --field=by=owner`).toContain(
        `"{BKIT}" status row --file="{STATUS}" --workflow=${wf} --type=owner-answer --field=by=owner`,
      );
    }
  });
});

describe("the debug sensitive-file wait", () => {
  it("bkit-debug.md: the sensitive-file wait records owner-pause and owner-answer", () => {
    const content = workflows.find((w) => w.name === "bkit-debug.md")!.content;
    const all = content.split("\n");
    const askAt = all.findIndex((l) => l.includes("**Q1 — Sensitive file:**"));
    expect(askAt, "no Sensitive file question in bkit-debug.md").toBeGreaterThanOrEqual(0);
    const body = all.slice(askAt).join("\n").split(/^## /m)[0]!;
    expect(body).toMatch(/--workflow=debug --type=owner-pause --field=reason=decision/);
    expect(body).toMatch(/end turn → wait for the answer/);
    expect(body).toContain("--type=owner-answer");
  });
});

describe("an owner wait the manager opens", () => {
  const MANAGE_FILES = [
    ".claude/commands/manage.md",
    ".cursor/commands/manage.md",
    ".opencode/commands/manage.md",
    ".agents/skills/manage/SKILL.md",
    ".agents/plugins/bkit/skills/manage/SKILL.md",
  ];
  const ENDING =
    "As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.";

  /** How `rel` breaks the one-pause-line, one-ending-line-below-it shape; empty when it holds. */
  const violations = (rel: string) => {
    const lines = fs
      .readFileSync(path.join(REPO_ROOT, rel), "utf-8")
      .split("\n")
      .map((l) => l.trim().replace(/^- /, ""));
    const pauseAt = lines.findIndex((l) => l.includes("--type=owner-pause"));
    if (pauseAt < 0) return [`${rel}: no owner-pause line`];
    const endings = lines.filter((l) => l === ENDING).length;
    return [
      ...(endings === 1 ? [] : [`${rel}: ${endings} owner-answer lines, not 1`]),
      ...(lines[pauseAt + 1] === ENDING
        ? []
        : [`${rel}: no owner-answer line directly below the owner-pause line`]),
    ];
  };

  it("each manage file that opens an owner wait names the row that ends it", () => {
    expect(MANAGE_FILES.flatMap(violations)).toEqual([]);
  });
});

describe("a wait before the run's status file exists", () => {
  it("a pre-status wait sits before workflows start and names no owner-pause row", () => {
    const lines = workflows.find((w) => w.name === "bkit-debug.md")!.content.split("\n");
    const waitAt = lines.findIndex((l) => l.includes(PRE_STATUS_WAIT));
    expect(waitAt, "no pre-status wait found in bkit-debug.md").toBeGreaterThanOrEqual(0);
    const startAt = lines.findIndex((l) => l.includes('"{BKIT}" workflows start'));
    expect(startAt).toBeGreaterThan(waitAt);
    expect(lines[waitAt]).not.toContain("owner-pause");
  });

  it("every pre-status wait in every workflow sits before workflows start and names no owner-pause row", () => {
    const preStatusWaits = workflows.flatMap(({ name, content }) => {
      const lines = content.split("\n");
      const startAt = lines.findIndex((l) => l.includes('"{BKIT}" workflows start'));
      return lines
        .map((line, i) => ({ where: `${name}:${i + 1}`, line, at: i, startAt }))
        .filter((w) => w.line.includes(PRE_STATUS_WAIT));
    });
    expect(preStatusWaits.length, "no pre-status wait found").toBeGreaterThan(0);
    for (const w of preStatusWaits) {
      expect(w.startAt, `${w.where} does not sit before workflows start`).toBeGreaterThan(w.at);
      expect(w.line, w.where).not.toContain("owner-pause");
    }
  });
});

describe("every ask point records the choice it takes without asking", () => {
  const lines = (name: string) => workflows.find((w) => w.name === name)!.content.split("\n");
  const indent = (l: string) => l.length - l.trimStart().length;
  /** The lines of the section that opens on `heading`, up to the next `## ` heading. */
  const section = (name: string, heading: RegExp) => {
    const all = lines(name);
    const start = all.findIndex((l) => /^## /.test(l) && heading.test(l));
    expect(start, `no section ${heading} in ${name}`).toBeGreaterThanOrEqual(0);
    const rest = all.slice(start + 1);
    const end = rest.findIndex((l) => /^## /.test(l));
    return end < 0 ? rest : rest.slice(0, end);
  };
  const loopQuestion = () => section("bkit-debug.md", /Loop Question/);
  const LOOP_RECORD = /"\{BKIT\}" decisions record .*--chose="\{LOOP_CHOSE\}" --step=\{LOOP_STEP\}/;
  const FIX_POINT_LINE =
    /^\s*if \[ "\{LOOP_POINT\}" = "fix" \]; then set -- --point=debug\.fix --question="Q1 — Fix"; fi$/;
  const SOAK_POINT_LINE = /^\s*set -- --point=debug\.soak --question="Q1 — Soak"$/;
  const ARTIFACT_LINE =
    /^\s*if \[ -n "\{LOOP_ARTIFACT\}" \]; then set -- "\$@" --artifact="\{LOOP_ARTIFACT\}"; fi$/;

  /**
   * How each point leaves its record: the workflow's line that writes it, or `null` for
   * `ship.merge`, which goes only to the Failure Path.
   */
  const RECORD_LINE: Record<(typeof ASK_POINTS)[number], { file: string; line: RegExp } | null> = {
    "design.grill": { file: "bkit-design.md", line: /decisions record .*--from-grill=/ },
    "build.plan": {
      file: "bkit-build.md",
      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
    },
    "build.verify": {
      file: "bkit-build.md",
      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
    },
    "build.holistic": {
      file: "bkit-build.md",
      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
    },
    "build.challenge": {
      file: "bkit-build.md",
      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
    },
    "build.tests": {
      file: "bkit-build.md",
      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
    },
    "debug.fix": { file: "bkit-debug.md", line: FIX_POINT_LINE },
    "debug.soak": { file: "bkit-debug.md", line: SOAK_POINT_LINE },
    "ship.merge": null,
  };

  it("bkit-build.md passes its ask point to decisions apply --by=worker", () => {
    const apply = lines("bkit-build.md").filter((l) =>
      /"\{BKIT\}" decisions apply --by=worker --file=/.test(l),
    );
    expect(apply.length).toBeGreaterThan(0);
    for (const l of apply) expect(l).toContain("--point={PAUSE_POINT}");
  });

  const RECORD_CMD = '"{BKIT}" decisions record';
  const recordLines = (body: string[]) => body.filter((l) => l.includes(RECORD_CMD));

  it("bkit-debug.md records an ask-off Loop Question choice before it narrates", () => {
    const body = loopQuestion();
    const records = recordLines(body);
    expect(records, "exactly one decisions record per choice").toHaveLength(1);
    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
    expect(body[recordAt]).toMatch(LOOP_RECORD);
    expect(body[recordAt]).toContain('--reason="{LOOP_TREND_LINE}"');
    expect(body[recordAt]).toContain('"$@"');
    expect(body[recordAt]).not.toMatch(/--artifact=\{LOOP_ARTIFACT\}/);
    const fixAt = body.findIndex((l) => FIX_POINT_LINE.test(l));
    const soakAt = body.findIndex((l) => SOAK_POINT_LINE.test(l));
    const artifactAt = body.findIndex((l) => ARTIFACT_LINE.test(l));
    expect(soakAt, "no soak set -- line").toBeGreaterThanOrEqual(0);
    expect(fixAt, "no fix set -- line").toBeGreaterThan(soakAt);
    expect(artifactAt, "no quoted optional --artifact line").toBeGreaterThan(fixAt);
    expect(recordAt).toBeGreaterThan(artifactAt);
    const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
    expect(askAt).toBeGreaterThanOrEqual(0);
    expect(recordAt).toBeLessThan(askAt);
  });

  it("bkit-debug.md records on the would-have-asked branch and never on a routine continue", () => {
    const body = loopQuestion();
    const routineAt = body.findIndex((l) => /`LOOP_ASK_NOW` = false/.test(l));
    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
    expect(routineAt).toBeGreaterThanOrEqual(0);
    expect(recordAt, "no record line in the Loop Question").toBeGreaterThanOrEqual(0);
    expect(body[routineAt]).not.toContain("decisions record");
    expect(body[routineAt]).toContain("`LOOP_ROUTINE` = true");
    expect(recordAt).toBeGreaterThan(routineAt);
    const guardAt = body.findIndex((l) =>
      /\*\*If\*\* `LOOP_ASK` = false → take step 3's recommendation/.test(l),
    );
    expect(guardAt, "no not-routine guard arm above the record").toBeGreaterThanOrEqual(0);
    expect(guardAt).toBeLessThan(recordAt);
    expect(body.slice(guardAt + 1, recordAt).some((l) => /^\s*```bash/.test(l))).toBe(true);
    const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
    expect(recordAt).toBeLessThan(askAt);
  });

  it("bkit-debug.md records the choice when the progress read fails", () => {
    const body = loopQuestion();
    const failed = body.filter((l) => /exit non-zero/.test(l));
    const askOff = failed.filter((l) => /`LOOP_ASK` = false/.test(l));
    expect(askOff, "no exit non-zero, LOOP_ASK = false arm").toHaveLength(1);
    expect(askOff[0]).not.toContain("Failure Path");
    expect(askOff[0]).toContain("`LOOP_TREND_LINE` = `progress could not be read`");
    expect(askOff[0]).toMatch(/→ step 2\.?$/);
    const askOn = failed.filter((l) => /`LOOP_ASK` = true/.test(l));
    expect(askOn).toHaveLength(1);
    expect(askOn[0]).toContain("Failure Path");
    expect(
      recordLines(body),
      "one record per choice, no second record on the failed read",
    ).toHaveLength(1);
    const readAt = body.findIndex((l) => l === askOff[0]);
    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
    expect(readAt).toBeLessThan(recordAt);
  });

  it("bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path", () => {
    const body = loopQuestion();
    const held = body.filter((l) => /Hold .*as `LOOP_ARTIFACT`/.test(l));
    expect(held, "one line holds LOOP_ARTIFACT").toHaveLength(1);
    expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md");
    expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md");
  });

  it("bkit-design.md records its assumed grill answers only when nobody was asked", () => {
    const all = lines("bkit-design.md");
    const bulletAt = all.findIndex((l) => /^\s*- \*\*If\*\* nobody was asked →/.test(l));
    expect(bulletAt).toBeGreaterThanOrEqual(0);
    const after = all.slice(bulletAt + 1).findIndex((l) => l.includes("--from-grill"));
    expect(after, "no `--from-grill` line after the bullet").toBeGreaterThanOrEqual(0);
    const recordAt = bulletAt + 1 + after;
    expect(all[recordAt]).toContain("decisions record");
    const bulletIndent = indent(all[bulletAt]!);
    for (const l of all.slice(bulletAt + 1, recordAt + 1).filter((x) => x.trim() !== ""))
      expect(indent(l), `not nested under the bullet: ${l}`).toBeGreaterThan(bulletIndent);
  });

  /** Each point of `points` without an entry in `classified`, as a violation line. */
  const unclassified = (points: readonly string[], classified: Record<string, unknown>) =>
    points.filter((p) => !(p in classified)).map((p) => `${p} has no record classification`);

  it("classifies every ASK_POINTS entry", () => {
    expect(unclassified(ASK_POINTS, RECORD_LINE)).toEqual([]);
  });

  it("RED-PROOF: a synthetic point list with an unclassified point fires", () => {
    expect(unclassified([...ASK_POINTS, "build.synthetic"], RECORD_LINE)).toEqual([
      "build.synthetic has no record classification",
    ]);
  });

  it("ship.merge records its unasked Stop and never takes the Failure Path on a used-up limit", () => {
    const ship = lines("bkit-ship.md");
    const used = ship.filter((l) =>
      /\*\*If\*\* `(?:next|MERGE_NEXT)` = ask\b.*→.*\*\*Merge Question\*\*/.test(l),
    );
    expect(used.length).toBeGreaterThan(0);
    expect(ship.filter((l) => /`MERGE_ASK` = true/.test(l))).toEqual([]);
    expect(ship.some((l) => /`MERGE_ASK` = false/.test(l))).toBe(true);
    expect(ship.filter((l) => l.includes("taken without asking"))).toEqual([]);
  });

  it("finds the record line of every classified point (not vacuous)", () => {
    expect(Object.keys(RECORD_LINE).sort()).toEqual([...ASK_POINTS].sort());
    const recorded = ASK_POINTS.filter((p) => RECORD_LINE[p] !== null);
    expect(recorded.length).toBeGreaterThan(0);
    for (const point of recorded) {
      const { file, line } = RECORD_LINE[point]!;
      expect(
        lines(file).some((l) => line.test(l)),
        `${point}: no record line matching ${line} in ${file}`,
      ).toBe(true);
    }
  });
});

describe("open questions route to waiting handover, not Failure Path", () => {
  const readWorkflow = (name: string) => workflows.find((w) => w.name === name)!.content;
  const h2Section = (content: string, heading: RegExp) => {
    const all = content.split("\n");
    const start = all.findIndex((l) => /^## /.test(l) && heading.test(l));
    expect(start, `no section ${heading}`).toBeGreaterThanOrEqual(0);
    const rest = all.slice(start + 1);
    const end = rest.findIndex((l) => /^## /.test(l));
    return (end < 0 ? rest : rest.slice(0, end)).join("\n");
  };

  const isExit4Headless = (line: string) =>
    /exit 4/.test(line) && /`RUNTIME_HEADLESS`\s*=\s*true/.test(line);
  const sliceToMarker = (text: string, start: number, marker: string) => {
    const end = text.indexOf(marker, start);
    return end > -1 ? text.slice(start, end) : text.slice(start);
  };

  it("no ask point in build, debug, or ship sends an open question to the Failure Path", () => {
    const build = readWorkflow("bkit-build.md");
    const limitsLine = build.split("\n").find((l) => l.startsWith("- **Limits:**"));
    expect(limitsLine, "no Limits line in bkit-build.md").toBeDefined();
    expect(limitsLine).not.toMatch(/hard blockers[^\n]*Failure Path[^\n]*headless/i);

    const decisionPause = h2Section(build, /Decision Pause/);
    const exit4Headless = decisionPause.split("\n").filter(isExit4Headless);
    expect(
      exit4Headless.length,
      "no exit 4 RUNTIME_HEADLESS route in Decision Pause",
    ).toBeGreaterThan(0);
    for (const line of exit4Headless) {
      expect(line).not.toContain("Failure Path");
      expect(line).toMatch(/step 7/i);
    }
    const gateIdx = decisionPause.indexOf("### 🔒 Gate — Decision Pause");
    expect(gateIdx).toBeGreaterThan(-1);
    expect(decisionPause.slice(gateIdx)).not.toMatch(/hard blockers[^\n]*Failure Path/i);

    const debug = readWorkflow("bkit-debug.md");
    const step2 = h2Section(debug, /Step 2 — Worktree Setup/);
    const runtimeRowAt = step2.indexOf('"{BKIT}" runtime row --workflow=debug');
    const runtimeAssertAt = step2.indexOf(
      '"{BKIT}" runtime assert --file="{STATUS}" --workflow=debug',
    );
    const runsLocateAt = step2.indexOf('"{BKIT}" runs locate');
    expect(runtimeRowAt).toBeGreaterThan(-1);
    expect(runtimeAssertAt).toBeGreaterThan(runtimeRowAt);
    expect(runsLocateAt).toBeGreaterThan(runtimeAssertAt);

    const exit8Start = step2.indexOf("exit 8 or 82");
    expect(exit8Start).toBeGreaterThan(-1);
    const exit8Arm = sliceToMarker(step2, exit8Start, "\n   - **Else**");
    expect(exit8Arm).toMatch(/`RUNTIME_HEADLESS`\s*=\s*true[^\n]*\*\*Loop Question\*\* steps 5-6/);
    expect(exit8Arm).toMatch(/`Stop`[^\n]*\*\*Loop Question\*\* steps 5-6/);
    expect(exit8Arm).not.toContain("Failure Path");

    const loopQuestion = h2Section(debug, /Loop Question/);
    const step2LoopStart = loopQuestion.indexOf("2. Route");
    const step3LoopStart = loopQuestion.indexOf("3. Ask the owner");
    expect(step2LoopStart).toBeGreaterThan(-1);
    expect(step3LoopStart).toBeGreaterThan(step2LoopStart);
    expect(loopQuestion.slice(step2LoopStart, step3LoopStart)).not.toContain("Failure Path");

    const ship = readWorkflow("bkit-ship.md");
    const mergeQuestion = h2Section(ship, /Merge Question/);
    expect(mergeQuestion).not.toContain("**Failure Path**");
  });

  it("build Decision Pause step 7 records owner-pause for headless stops too", () => {
    const decisionPause = h2Section(readWorkflow("bkit-build.md"), /Decision Pause/);
    const step7Match = /^7\.[\s\S]*?(?=^8\. )/m.exec(decisionPause);
    expect(step7Match, "no step 7 in Decision Pause").not.toBeNull();
    const step7 = step7Match![0];
    expect(step7).toContain("owner-pause");
    expect(step7).not.toMatch(/\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^\n]*owner-pause/);
  });

  it("workflows.md states the single open-question rule without sending headless blockers to the Failure Path", () => {
    const doc = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
    const askStart = doc.indexOf("#### Ask points");
    const managedStart = doc.indexOf("#### Managed-run ask-point authority");
    expect(askStart).toBeGreaterThan(-1);
    expect(managedStart).toBeGreaterThan(askStart);
    const askPoints = doc.slice(askStart, managedStart);
    expect(askPoints).not.toMatch(/hard blocker[^\n]*Failure Path[^\n]*headless/i);
    expect(askPoints).toContain("bkit:question");
    expect(askPoints).toContain("IN_PROGRESS");

    const trackerIdx = doc.indexOf("## Tracker Integration");
    const githubIdx = doc.indexOf("## GitHub Integration", trackerIdx);
    expect(trackerIdx).toBeGreaterThan(-1);
    expect(githubIdx).toBeGreaterThan(trackerIdx);
    expect(doc.slice(trackerIdx, githubIdx)).toContain("`bkit:question`");
  });
});
