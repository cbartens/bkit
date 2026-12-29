// Throwaway probe for claim C2. Encodes the lane-verb table from
// design-v1-draft.md "Components / Flows" item 3 literally, rows checked in the
// stated order, and enumerates its inputs. It checks two properties the design
// states elsewhere:
//   P1 (D8, Components 3 last bullet): every ship gets cancel=true.
//   P2 (D6 fail-closed): cancel=true only when the verb can tell no ship for
//       this issue is in progress.
const RUN_ID = "999";
const LIMIT = 20; // gh run list default page (claim C3 measures it)

// Rows in design order.
function lane({ branch, issue, probe }) {
  if (branch === "dev") return { lane: `bkit-run-${RUN_ID}`, cancel: false, row: 1 };
  if (!issue) return { lane: `bkit-run-${RUN_ID}`, cancel: false, row: 2 };
  if (probe.error || probe.unreadable) return { lane: `bkit-issue-${issue}`, cancel: false, row: 3 };
  const shipFor = (t) => {
    const m = /^bkit auto ship\(([^)]*)\)/.exec(t);
    if (!m) return null;
    const x = m[1].toLowerCase();
    const id = /^(?:feat\/)?(\d+)/.exec(x);
    return id ? id[1] : "?";
  };
  const hit = probe.runs.some((r) => r.databaseId !== RUN_ID && [issue, "?"].includes(shipFor(r.displayTitle)));
  if (hit) return { lane: `bkit-issue-${issue}`, cancel: false, row: 4 };
  return { lane: `bkit-issue-${issue}`, cancel: true, row: 5 };
}

const others = (n) => Array.from({ length: n }, (_, i) => ({ databaseId: String(i), displayTitle: `bkit auto build(${500 + i})` }));
const cases = [
  { name: "ship, probe ok, nothing in flight", phase: "ship", branch: "feat/363-x", issue: "363", probe: { runs: [] }, shipInFlightTruth: false },
  { name: "ship, gh run list fails", phase: "ship", branch: "feat/363-x", issue: "363", probe: { error: true }, shipInFlightTruth: false },
  { name: "ship, gh output unreadable", phase: "ship", branch: "feat/363-x", issue: "363", probe: { unreadable: true }, shipInFlightTruth: false },
  { name: "debug, ship in flight on page", phase: "debug", branch: "feat/363-x", issue: "363", probe: { runs: [{ databaseId: "1", displayTitle: "bkit auto ship(feat/363-x) msg" }] }, shipInFlightTruth: true },
  { name: "debug, gh fails", phase: "debug", branch: "feat/363-x", issue: "363", probe: { error: true }, shipInFlightTruth: true },
  // 21 in-progress runs; the ship for 363 is the oldest, so a default page of 20 (newest first) omits it.
  { name: "debug, full page of 20, ship for 363 is run #21 (off page)", phase: "debug", branch: "feat/363-x", issue: "363", probe: { runs: others(LIMIT) }, shipInFlightTruth: true },
];

let fail = 0;
for (const c of cases) {
  const out = lane(c);
  const p1 = c.phase !== "ship" || out.cancel === true;
  const p2 = !(out.cancel === true && c.shipInFlightTruth);
  if (!p1 || !p2) fail++;
  console.log(`${c.name} -> row ${out.row} lane=${out.lane} cancel=${out.cancel} | P1(ship=>cancel)=${p1 ? "ok" : "VIOLATED"} P2(no cancel over in-flight ship)=${p2 ? "ok" : "VIOLATED"}`);
}
console.log(`violations=${fail}`);
process.exit(fail ? 1 : 0);
