// bkit's own checkout only; never shipped. Test helper for bkit-harvest.test.mjs.
/**
 * fixture-report.mjs — the harvest's `harvest/stats.md` for a fixture home, one report per host,
 * built the same way from any version of `bkit-harvest.mjs`. `fixtures/five-hosts-stats.md` is
 * this function's output for `fixtures/five-hosts/` with the harvest as it stood before the move
 * onto `shared/chats.ts`; the test builds it again with the current harvest and compares.
 *
 * Build the snapshot from an older harvest copy:
 *   git show <commit>:scripts/harvest/bkit-harvest.mjs > <scratch>/old-harvest.mjs
 *   node -e 'const h = await import("<scratch>/old-harvest.mjs");
 *     const { fixtureReport } = await import("./scripts/harvest/fixture-report.mjs");
 *     process.stdout.write(await fixtureReport(h, "scripts/harvest/fixtures/five-hosts"))' \
 *     > scripts/harvest/fixtures/five-hosts-stats.md
 *
 * The report is fixed for a given home: the home is copied to a temp folder with every file's
 * time set to FIXTURE_NOW minus three days, and the scan and report run at FIXTURE_NOW. The engine's
 * workflow-row section of `harvest/stats.md` is left out: a fixture home holds no ledger rows.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** The time the fixture report is built at; fixture chats must start before it. */
export const FIXTURE_NOW = Date.parse("2026-10-26T00:00:00Z");

/** The hosts, in the order their reports appear. */
export const FIXTURE_PLATFORMS = ["claude-code", "codex", "opencode", "cursor", "antigravity"];

/** The line that opens each host's report in the snapshot. */
export const platformMarker = (platform) => `<!-- platform: ${platform} -->`;

const DAY = 24 * 60 * 60 * 1000;

function setTimes(dir, when) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) setTimes(p, when);
    fs.utimesSync(p, when, when);
  }
}

/**
 * @param {{scan: Function, hostsFor: Function, readLedger: Function, buildLookup: Function,
 *   renderReport: Function, runCheck: Function, renderRunCheck: Function}} harvest
 *   a `bkit-harvest.mjs` module
 * @param {string} home  the fixture home folder
 * @returns {Promise<string>} each host's report under its platformMarker() line
 */
export async function fixtureReport(harvest, home, now = FIXTURE_NOW) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-harvest-fixture-"));
  try {
    const copy = path.join(tmp, "home");
    fs.cpSync(home, copy, { recursive: true });
    const when = new Date(now - 3 * DAY);
    setTimes(copy, when);
    const out = [];
    for (const platform of FIXTURE_PLATFORMS) {
      const statsFile = path.join(tmp, `${platform}.jsonl`);
      const hosts = harvest.hostsFor(copy, [platform]);
      await harvest.scan({ hosts, statsFile, settleHours: 24, now, log: () => {} });
      const rows = harvest.readLedger(statsFile);
      const names = await harvest.buildLookup(hosts, rows);
      out.push(
        platformMarker(platform),
        harvest.renderReport(rows, names, now, new Map()),
        harvest.renderRunCheck(harvest.runCheck(rows), names),
      );
    }
    return `${out.join("\n")}\n`;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** A fixtureReport() text → platform → that host's report. */
export function reportsByPlatform(text) {
  const byPlatform = new Map();
  let current = null;
  for (const line of text.split("\n")) {
    const m = /^<!-- platform: ([\w-]+) -->$/.exec(line);
    if (m) {
      current = m[1];
      byPlatform.set(current, []);
    } else if (current) byPlatform.get(current).push(line);
  }
  return new Map([...byPlatform].map(([p, lines]) => [p, lines.join("\n")]));
}
