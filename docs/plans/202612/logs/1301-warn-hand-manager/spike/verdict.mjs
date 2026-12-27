// Throwaway probe: the design's verdict and mark rules, written exactly as design-v1-draft.md
// states them (§ Command result, § The mark, § Verdict and message), then replayed over call
// sequences. `rule: "review"` applies design-review-1.md's fix instead (a readable host count wins).
const F = "fp:aaaaaaaaaaaa", G = "fp:bbbbbbbbbbbb";
const LIMITS = { stop: true, warnAt: 10, stopAt: 15 };
function check({ me = F, host, mark = null, after = false, stopAt = null, cfg = LIMITS, rule = "draft" }) {
  // a fingerprint holds a colon itself, so the mark is split from the right
  const m = mark && /^(.*):(\d+):(\d*)$/.exec(mark);
  const own = m && m[1] === me ? { count: +m[2], raised: m[3] ? +m[3] : null } : null;
  const lowest = own || after ? (own?.count ?? 0) + (after ? 1 : 0) : null;
  let count = host, source = "host";
  const useNotes = rule === "draft"
    ? lowest !== null && (host === null || host < lowest)
    : lowest !== null && (host === null || (host === 0 && after));
  if (useNotes) { count = lowest; source = "notes"; }
  if (count === null) return { verdict: "unreadable", count: null, source: null, mark: null, warned: false };
  const stop = stopAt ?? own?.raised ?? cfg.stopAt;
  const verdict = cfg.stop && count >= stop ? "stop" : count >= cfg.warnAt ? "warn" : "ok";
  const warned = verdict === "warn" && (own?.count ?? 0) < cfg.warnAt;
  const raised = stop !== cfg.stopAt ? stop : "";
  return { verdict, count, source, stopAt: stop, warned, carryOnAt: Math.max(stop, count) + 5, mark: `${me}:${count}:${raised}` };
}
const run = (title, calls, base = {}) => {
  console.log(`\n# ${title}`);
  let mark = base.mark ?? null;
  for (const { label, ...c } of calls) {
    const r = check({ ...base, mark, ...c });
    mark = r.mark ?? mark;
    console.log(`${label.padEnd(40)} host=${String(c.host).padEnd(4)} -> ${r.verdict.padEnd(10)} count=${r.count} source=${r.source} ownerMessage=${r.warned || r.verdict === "stop"} carryOnAt=${r.carryOnAt} mark=${mark}`);
  }
};
for (const stop of [true, false])
  run(`limits, stop=${stop}, no mark`, [9, 10, 14, 15, 21].map((h) => ({ label: `count ${h}`, host: h, mark: null })), { cfg: { ...LIMITS, stop } });
run("one warning per chat (9 -> 10 -> 10 -> 11)", [
  { label: "after compaction 9", host: 9, after: true }, { label: "after compaction 10", host: 10, after: true },
  { label: "before a worker", host: 10 }, { label: "after compaction 11", host: 11, after: true }]);
run("carry on at 15, then up to 20", [
  { label: "after compaction 15", host: 15, after: true }, { label: "carry on, --stop-at=20", host: 15, stopAt: 20 },
  { label: "after compaction 16", host: 16, after: true }, { label: "after compaction 20", host: 20, after: true }]);
run("mark of another chat, fresh chat at 0", [{ label: "old mark passed", host: 0, mark: `${G}:15:20` }]);
run("host count unreadable, mark carries it", [
  { label: "after compaction", host: null, after: true, mark: `${F}:13:` }, { label: "after compaction", host: null, after: true }]);
for (const rule of ["draft", "review"]) {
  run(`[${rule}] recovery check run twice for one compaction`, [
    { label: "after compaction 8", host: 8, after: true }, { label: "same compaction, check repeated", host: 8, after: true },
    { label: "before a worker", host: 8 }, { label: "after compaction 9", host: 9, after: true }], { rule });
  run(`[${rule}] recovery after a restart, no compaction, at 14`, [
    { label: "after compaction 14", host: 14, after: true }, { label: "restart, flag passed", host: 14, after: true }], { rule });
  run(`[${rule}] host count stuck at 1`, [
    { label: "after compaction 1", host: 1, after: true }, { label: "after compaction 2", host: 1, after: true },
    { label: "after compaction 3", host: 1, after: true }], { rule });
}
