/**
 * Pure five-way time split for workflow runs and steps.
 *
 * Zero-import erasable-syntax leaf so both the TypeScript engine (`tsc` / `tsx` / Vitest)
 * and plain Node scripts (`scripts/harvest/bkit-harvest.mjs` under `node`) import one
 * source of truth directly.
 */

export type Span = [number, number];

export interface OwnerStop {
  start: number;
  end: number | null;
  ms: number | null;
  open: boolean;
  reason: string | null;
}

export interface TimeSplit {
  agentWork: number;
  tests: number;
  lockWait: number;
  ownerWait: number;
  idle: number | null;
}

export interface RawSplitMs {
  agentWork: number;
  tests: number;
  lockWait: number;
  ownerWait: number;
  idle: number | null;
}

export interface SplitWindowInput {
  fromMs: number;
  toMs: number;
  ownerWait: Span[];
  lockWait: Span[];
  tests: Span[];
  chatTimestamps?: number[] | null;
  chatSpans?: Span[] | null;
  /** Optional `[runStart, runEnd]` bounds anchored alongside non-empty `chatTimestamps`. */
  runBounds?: Span;
}

export interface SplitWindowResult extends TimeSplit {
  activeIntervals: Span[];
  rawMs: RawSplitMs;
}

/** A gap between two chat events longer than this is idle: a human wait or an open session. */
export const IDLE_GAP_MS = 5 * 60_000;

/**
 * Status rows that mark a moment rather than the end of a piece of work: step minutes skip
 * them. A `test-run` or `test-span` row lands inside its step, so it counts toward that step.
 */
export const MARK_ROWS: ReadonlySet<string> = new Set([
  "session",
  "owner-pause",
  "owner-answer",
  "test-run",
  "test-span",
  "engine-call",
  "completeness",
  "invocation",
  "ci-handoff",
  "run-commits",
  "correction-rejected",
  "correction-candidate",
  "correction-succeeded",
  "decision-answer",
  "compaction-advice",
  "finding-check",
  "test-replay-receipt",
  "test-proof",
  "test-proof-apply",
  "failure-handover",
]);

function msOf(iso: unknown): number {
  return typeof iso === "string" ? Date.parse(iso) : NaN;
}

function finiteNonNeg(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
}

function tenth(ms: number): number {
  return Math.round(ms / 6000) / 10;
}

/** Event times -> `[start, end]` spans (unix ms); a gap over IDLE_GAP_MS ends a span. */
export function activeSpans(times: number[]): Span[] {
  const sorted = times.filter((t) => Number.isFinite(t)).sort((a, b) => a - b);
  const spans: Span[] = [];
  for (const t of sorted) {
    const last = spans.at(-1);
    if (last && t - last[1] <= IDLE_GAP_MS) last[1] = t;
    else spans.push([t, t]);
  }
  return spans.filter(([a, b]) => b > a);
}

/** Spans -> one sorted list with overlapping or touching intervals merged. */
export function mergeSpans(spans: Span[]): Span[] {
  const valid = spans
    .filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && b > a)
    .sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const out: Span[] = [];
  for (const [a, b] of valid) {
    const last = out.at(-1);
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

/** Subtract `cut` spans from `base` spans, returning sorted disjoint intervals. */
export function subtractSpans(base: Span[], cut: Span[]): Span[] {
  const mergedBase = mergeSpans(base);
  const mergedCut = mergeSpans(cut);
  if (mergedBase.length === 0 || mergedCut.length === 0) return mergedBase;

  const out: Span[] = [];
  let ci = 0;
  for (const [bStart, bEnd] of mergedBase) {
    let cur = bStart;
    while (ci < mergedCut.length && mergedCut[ci][1] <= cur) ci++;
    let j = ci;
    while (j < mergedCut.length && mergedCut[j][0] < bEnd) {
      const [cStart, cEnd] = mergedCut[j];
      if (cStart > cur) out.push([cur, Math.min(cStart, bEnd)]);
      cur = Math.max(cur, cEnd);
      if (cur >= bEnd) break;
      j++;
    }
    if (cur < bEnd) out.push([cur, bEnd]);
  }
  return out;
}

/** Milliseconds of `spans` inside `[from, to]`. */
export function overlapMs(spans: Span[], from: number, to: number): number {
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return 0;
  let total = 0;
  for (const [a, b] of spans) {
    const lo = Math.max(a, from);
    const hi = Math.min(b, to);
    if (hi > lo) total += hi - lo;
  }
  return total;
}

function intersectSpans(a: Span[], b: Span[]): Span[] {
  const ma = mergeSpans(a);
  const mb = mergeSpans(b);
  const out: Span[] = [];
  let i = 0;
  let j = 0;
  while (i < ma.length && j < mb.length) {
    const lo = Math.max(ma[i][0], mb[j][0]);
    const hi = Math.min(ma[i][1], mb[j][1]);
    if (hi > lo) out.push([lo, hi]);
    if (ma[i][1] < mb[j][1]) i++;
    else j++;
  }
  return out;
}

function spansTotalMs(spans: Span[]): number {
  let total = 0;
  for (const [a, b] of spans) {
    if (b > a) total += b - a;
  }
  return total;
}

function endsOwnerStop(r: Record<string, unknown>): boolean {
  if (r.type === "owner-answer") return true;
  return (
    r.type === "decision-answer" && (r.by === "owner" || r.by === "manager") && r.why !== "rerun"
  );
}

/**
 * Owner pause stops. A stop runs from an `owner-pause` row to the next `owner-answer` row, or to
 * the next `decision-answer` row by the owner or the manager that is not an automatic re-run,
 * whichever comes first.
 * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
 * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
 */
export function ownerStops(
  rows: Array<Record<string, unknown>>,
  closeOpenAtMs?: number,
): OwnerStop[] {
  const stops: OwnerStop[] = [];
  let open: { start: number; reason: string | null } | null = null;
  for (const r of rows) {
    const at = msOf(r.at);
    if (!Number.isFinite(at)) continue;
    if (r.type === "owner-pause") {
      if (open === null) {
        open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
      }
    } else if (open !== null && endsOwnerStop(r)) {
      const end = Math.max(open.start, at);
      stops.push({
        start: open.start,
        end,
        ms: end - open.start,
        open: false,
        reason: open.reason,
      });
      open = null;
    }
  }
  if (open !== null) {
    if (typeof closeOpenAtMs === "number" && Number.isFinite(closeOpenAtMs)) {
      const end = Math.max(open.start, closeOpenAtMs);
      stops.push({
        start: open.start,
        end,
        ms: end - open.start,
        open: true,
        reason: open.reason,
      });
    } else {
      stops.push({
        start: open.start,
        end: null,
        ms: null,
        open: true,
        reason: open.reason,
      });
    }
  }
  return stops;
}

/** Merged `[start, end]` owner-wait intervals from status rows. */
export function ownerWaitSpans(
  rows: Array<Record<string, unknown>>,
  closeOpenAtMs?: number,
): Span[] {
  const spans: Span[] = [];
  for (const stop of ownerStops(rows, closeOpenAtMs)) {
    if (stop.end !== null && stop.end > stop.start) {
      spans.push([stop.start, stop.end]);
    }
  }
  return mergeSpans(spans);
}

/** Extract merged test-execution and lock-wait intervals from `test-span` and `test-run` rows. */
export function testAndLockSpans(rows: Array<Record<string, unknown>>): {
  testSpans: Span[];
  lockWaitSpans: Span[];
} {
  const testRaw: Span[] = [];
  const lockRaw: Span[] = [];

  for (const r of rows) {
    if (r.type !== "test-span" && r.type !== "test-run") continue;
    const endedMs = msOf(r.endedAt);
    const atMs = msOf(r.at);
    const endMs = Number.isFinite(endedMs) ? endedMs : atMs;
    if (!Number.isFinite(endMs)) continue;

    const lockWaitMs = finiteNonNeg(r.lockWaitMs) ?? 0;
    const testMs = finiteNonNeg(r.testMs) ?? finiteNonNeg(r.durationMs);
    let startMs = msOf(r.startedAt);
    if (!Number.isFinite(startMs)) {
      const total = lockWaitMs + (testMs ?? 0);
      if (total <= 0) continue;
      startMs = endMs - total;
    }
    if (endMs <= startMs) continue;

    const outcome = typeof r.outcome === "string" ? r.outcome : null;
    const isWaitOnly = outcome === "lock-wait" || outcome === "gave-up" || outcome === "load-high";

    if (isWaitOnly) {
      const waitEnd = lockWaitMs > 0 ? Math.min(endMs, startMs + lockWaitMs) : endMs;
      if (waitEnd > startMs) lockRaw.push([startMs, waitEnd]);
      continue;
    }

    const waitEnd = Math.min(endMs, startMs + lockWaitMs);
    if (waitEnd > startMs) lockRaw.push([startMs, waitEnd]);

    const testStart = waitEnd;
    const testEnd = testMs !== null ? Math.min(endMs, testStart + testMs) : endMs;
    if (testEnd > testStart) testRaw.push([testStart, testEnd]);
  }

  return {
    testSpans: mergeSpans(testRaw),
    lockWaitSpans: mergeSpans(lockRaw),
  };
}

/**
 * Partition `[fromMs, toMs]` into disjoint five-way parts (`agentWork`, `tests`, `lockWait`,
 * `ownerWait`, `idle`) plus `activeIntervals` and raw millisecond counts.
 *
 * Hierarchy: ownerWait > lockWait > tests > remaining (split into agentWork and idle when
 * chat timestamps or pre-merged chat spans are provided, else idle is null).
 */
export function splitTimeWindow(input: SplitWindowInput): SplitWindowResult {
  const { fromMs, toMs } = input;
  const hasChatSpans = input.chatSpans !== undefined && input.chatSpans !== null;
  const hasChatTimestamps = input.chatTimestamps !== undefined && input.chatTimestamps !== null;
  const measured = hasChatSpans || hasChatTimestamps;

  if (!Number.isFinite(fromMs) || !Number.isFinite(toMs) || toMs <= fromMs) {
    return {
      agentWork: 0,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: measured ? 0 : null,
      activeIntervals: [],
      rawMs: { agentWork: 0, tests: 0, lockWait: 0, ownerWait: 0, idle: measured ? 0 : null },
    };
  }

  const windowSpan: Span[] = [[fromMs, toMs]];
  const owner = intersectSpans(windowSpan, input.ownerWait);
  const lock = subtractSpans(intersectSpans(windowSpan, input.lockWait), owner);
  const tests = subtractSpans(
    intersectSpans(windowSpan, input.tests),
    mergeSpans([...owner, ...lock]),
  );
  const remaining = subtractSpans(windowSpan, mergeSpans([...owner, ...lock, ...tests]));

  const ownerMs = spansTotalMs(owner);
  const lockMs = spansTotalMs(lock);
  const testsMs = spansTotalMs(tests);

  let agentWorkMs: number;
  let idleMs: number | null;
  let activeIntervals: Span[];

  if (measured) {
    const boundaries: number[] = [];
    for (const [a, b] of [...input.ownerWait, ...input.lockWait, ...input.tests]) {
      if (Number.isFinite(a) && Number.isFinite(b) && b > a) {
        boundaries.push(a, b);
      }
    }
    let seededActive: Span[];
    if (hasChatSpans) {
      const mergedChat = mergeSpans(input.chatSpans!);
      const chatPoints: number[] = [];
      for (const [a, b] of mergedChat) chatPoints.push(a, b);
      seededActive = mergeSpans([...mergedChat, ...activeSpans([...chatPoints, ...boundaries])]);
    } else {
      const anchors: number[] = [];
      if (input.chatTimestamps!.length > 0 && input.runBounds !== undefined) {
        const [rStart, rEnd] = input.runBounds;
        if (Number.isFinite(rStart) && Number.isFinite(rEnd) && rEnd > rStart) {
          anchors.push(rStart, rEnd);
        }
      }
      seededActive = activeSpans([...input.chatTimestamps!, ...boundaries, ...anchors]);
    }
    const activeRemaining = intersectSpans(remaining, seededActive);
    const remainingMs = spansTotalMs(remaining);
    agentWorkMs = spansTotalMs(activeRemaining);
    idleMs = Math.max(0, remainingMs - agentWorkMs);
    activeIntervals = mergeSpans([...tests, ...lock, ...activeRemaining]);
  } else {
    idleMs = null;
    agentWorkMs = spansTotalMs(remaining);
    activeIntervals = subtractSpans(windowSpan, owner);
  }

  const totalMin = tenth(toMs - fromMs);
  const ownerWait = tenth(ownerMs);
  const lockWait = tenth(lockMs);
  const testsMin = tenth(testsMs);
  const idleMin = idleMs === null ? null : tenth(idleMs);
  const nonWork = ownerWait + lockWait + testsMin + (idleMin ?? 0);
  const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);

  return {
    agentWork,
    tests: testsMin,
    lockWait,
    ownerWait,
    idle: idleMin,
    activeIntervals,
    rawMs: {
      agentWork: agentWorkMs,
      tests: testsMs,
      lockWait: lockMs,
      ownerWait: ownerMs,
      idle: idleMs,
    },
  };
}
