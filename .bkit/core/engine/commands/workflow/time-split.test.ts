import { describe, expect, it } from "vitest";

import {
  IDLE_GAP_MS,
  MARK_ROWS,
  activeSpans,
  mergeSpans,
  overlapMs,
  ownerStops,
  ownerWaitSpans,
  splitTimeWindow,
  subtractSpans,
  testAndLockSpans,
} from "./time-split";

const MIN = 60_000;
const T0 = Date.parse("2026-12-01T10:00:00Z");
const isoAt = (min: number) => new Date(T0 + min * MIN).toISOString();
const sumSplit = (s: {
  agentWork: number;
  tests: number;
  lockWait: number;
  ownerWait: number;
  idle: number | null;
}) => Math.round((s.agentWork + s.tests + s.lockWait + s.ownerWait + (s.idle ?? 0)) * 10) / 10;

describe("time-split", () => {
  it("partitions run and step windows into five parts and removes owner-pause from build-decision work", () => {
    expect(IDLE_GAP_MS).toBe(5 * MIN);
    expect(MARK_ROWS.has("test-span")).toBe(true);
    expect(MARK_ROWS.has("owner-pause")).toBe(true);
    expect(MARK_ROWS.has("owner-answer")).toBe(true);
    expect(MARK_ROWS.has("test-run")).toBe(true);

    const rows: Array<Record<string, unknown>> = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      {
        type: "test-span",
        workflow: "build",
        step: "build-plan-tasks",
        at: isoAt(8),
        startedAt: isoAt(3),
        endedAt: isoAt(8),
        lockWaitMs: 2 * MIN,
        testMs: 3 * MIN,
        outcome: "ran",
        slots: 2,
      },
      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(10) },
      { type: "owner-pause", workflow: "build", at: isoAt(11), reason: "decision" },
      // Consecutive pause while already paused coalesces into the same stop.
      { type: "owner-pause", workflow: "build", at: isoAt(15), reason: "reminder" },
      { type: "owner-answer", workflow: "build", at: isoAt(21) },
      { type: "step-done", workflow: "build", step: "build-decision", at: isoAt(22) },
      { type: "step-done", workflow: "build", step: "build-verify", at: isoAt(30) },
    ];

    const stops = ownerStops(rows);
    expect(stops).toHaveLength(1);
    expect(stops[0]).toMatchObject({
      start: T0 + 11 * MIN,
      end: T0 + 21 * MIN,
      ms: 10 * MIN,
      open: false,
      reason: "decision",
    });

    // Unanswered owner-pause closes at endMs when provided (failed run).
    const failedRows: Array<Record<string, unknown>> = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "blocked" },
      { type: "workflow-failed", workflow: "build", at: isoAt(12) },
    ];
    expect(ownerWaitSpans(failedRows, T0 + 12 * MIN)).toEqual([[T0 + 5 * MIN, T0 + 12 * MIN]]);

    const ownerWait = ownerWaitSpans(rows);
    expect(ownerWait).toEqual([[T0 + 11 * MIN, T0 + 21 * MIN]]);

    const { testSpans, lockWaitSpans } = testAndLockSpans(rows);
    expect(lockWaitSpans).toEqual([[T0 + 3 * MIN, T0 + 5 * MIN]]);
    expect(testSpans).toEqual([[T0 + 5 * MIN, T0 + 8 * MIN]]);

    // Chat events: active 0..3, 8..11, 21..22, then 6-min idle gap 22..28, then active 28..30.
    const chatTimestamps = [0, 1, 2, 3, 8, 9, 10, 11, 21, 22, 28, 29, 30].map((m) => T0 + m * MIN);

    const runSplit = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 30 * MIN,
      ownerWait,
      lockWait: lockWaitSpans,
      tests: testSpans,
      chatTimestamps,
    });
    expect(runSplit.ownerWait).toBe(10);
    expect(runSplit.lockWait).toBe(2);
    expect(runSplit.tests).toBe(3);
    expect(runSplit.idle).toBe(6);
    expect(runSplit.agentWork).toBe(9);
    expect(sumSplit(runSplit)).toBe(30);

    // Active intervals exclude ownerWait [11, 21] and idle [22, 28], and are sorted and disjoint.
    expect(runSplit.activeIntervals).toEqual([
      [T0, T0 + 11 * MIN],
      [T0 + 21 * MIN, T0 + 22 * MIN],
      [T0 + 28 * MIN, T0 + 30 * MIN],
    ]);

    // build-decision step window [10, 22]: 10 min owner-pause removed from agentWork.
    const decisionSplit = splitTimeWindow({
      fromMs: T0 + 10 * MIN,
      toMs: T0 + 22 * MIN,
      ownerWait,
      lockWait: lockWaitSpans,
      tests: testSpans,
      chatTimestamps,
    });
    expect(decisionSplit.ownerWait).toBe(10);
    expect(decisionSplit.agentWork).toBe(2);
    expect(decisionSplit.tests).toBe(0);
    expect(decisionSplit.lockWait).toBe(0);
    expect(decisionSplit.idle).toBe(0);

    // Residual rounding invariant: 100s = 1.7 min split across sub-tenth boundaries sums to 1.7.
    const fractional = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 100_000,
      ownerWait: [[T0 + 10_000, T0 + 33_000]],
      lockWait: [[T0 + 33_000, T0 + 56_000]],
      tests: [[T0 + 56_000, T0 + 79_000]],
      chatTimestamps: [T0, T0 + 10_000, T0 + 79_000, T0 + 100_000],
    });
    expect(sumSplit(fractional)).toBe(Math.round(100_000 / 6000) / 10);
  });

  it("keeps long test and lock-wait spans out of idle and sets idle null when unmeasured", () => {
    // 20-minute window with a 7-min lockWait [1, 8] and 8-min tests [8, 16].
    // Chat timestamps only exist at [0, 1] and [17, 20] — a 16-minute gap between chat events,
    // but boundaries of recorded lockWait/tests spans keep the whole run out of idle.
    const lockWait: Array<[number, number]> = [[T0 + 1 * MIN, T0 + 8 * MIN]];
    const tests: Array<[number, number]> = [[T0 + 8 * MIN, T0 + 16 * MIN]];
    const chatTimestamps = [0, 1, 17, 20].map((m) => T0 + m * MIN);

    const measured = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 20 * MIN,
      ownerWait: [],
      lockWait,
      tests,
      chatTimestamps,
    });
    expect(measured.idle).toBe(0);
    expect(measured.lockWait).toBe(7);
    expect(measured.tests).toBe(8);
    expect(measured.ownerWait).toBe(0);
    expect(measured.agentWork).toBe(5);
    expect(measured.activeIntervals).toEqual([[T0, T0 + 20 * MIN]]);

    // Harvest pre-merged chatSpans path preserves >5-minute continuous chat spans without splitting.
    const fromChatSpans = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 20 * MIN,
      ownerWait: [],
      lockWait,
      tests,
      chatSpans: [
        [T0, T0 + 1 * MIN],
        [T0 + 17 * MIN, T0 + 20 * MIN],
      ],
    });
    expect(fromChatSpans.idle).toBe(0);
    expect(fromChatSpans.lockWait).toBe(7);
    expect(fromChatSpans.tests).toBe(8);
    expect(fromChatSpans.agentWork).toBe(5);

    // Unmeasured transcripts (non-Claude host or absent chat files): idle is null,
    // agentWork absorbs remaining non-ownerWait/non-test/non-lock time, and
    // activeIntervals equals window minus ownerWait.
    const ownerWait: Array<[number, number]> = [[T0 + 16 * MIN, T0 + 19 * MIN]];
    const unmeasured = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 20 * MIN,
      ownerWait,
      lockWait,
      tests,
      chatTimestamps: null,
    });
    expect(unmeasured.idle).toBeNull();
    expect(unmeasured.lockWait).toBe(7);
    expect(unmeasured.tests).toBe(8);
    expect(unmeasured.ownerWait).toBe(3);
    expect(unmeasured.agentWork).toBe(2);
    expect(unmeasured.activeIntervals).toEqual(subtractSpans([[T0, T0 + 20 * MIN]], ownerWait));

    // Core span helpers match harvest semantics.
    expect(activeSpans([T0, T0 + 2 * MIN, T0 + 10 * MIN, T0 + 12 * MIN])).toEqual([
      [T0, T0 + 2 * MIN],
      [T0 + 10 * MIN, T0 + 12 * MIN],
    ]);
    expect(
      mergeSpans([
        [T0 + 5 * MIN, T0 + 8 * MIN],
        [T0 + 1 * MIN, T0 + 6 * MIN],
      ]),
    ).toEqual([[T0 + 1 * MIN, T0 + 8 * MIN]]);
    expect(overlapMs([[T0 + 2 * MIN, T0 + 7 * MIN]], T0 + 4 * MIN, T0 + 10 * MIN)).toBe(3 * MIN);
  });

  it("keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event", () => {
    const tests: Array<[number, number]> = [[T0 + 1 * MIN, T0 + 10 * MIN]];
    const chatTimestamps = [0, 1, 12, 15].map((m) => T0 + m * MIN);

    const fullRun = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 15 * MIN,
      ownerWait: [],
      lockWait: [],
      tests,
      chatTimestamps,
    });
    const step1 = splitTimeWindow({
      fromMs: T0,
      toMs: T0 + 10 * MIN,
      ownerWait: [],
      lockWait: [],
      tests,
      chatTimestamps,
    });
    const step2 = splitTimeWindow({
      fromMs: T0 + 10 * MIN,
      toMs: T0 + 15 * MIN,
      ownerWait: [],
      lockWait: [],
      tests,
      chatTimestamps,
    });

    expect(fullRun.idle).toBe(0);
    expect(fullRun.agentWork).toBe(6);
    expect(fullRun.tests).toBe(9);

    expect(step1.idle).toBe(0);
    expect(step1.agentWork).toBe(1);
    expect(step1.tests).toBe(9);

    expect(step2.idle).toBe(0);
    expect(step2.agentWork).toBe(5);
    expect(step2.tests).toBe(0);
    expect(step1.agentWork + step2.agentWork).toBe(fullRun.agentWork);
    expect(Number(step1.idle) + Number(step2.idle)).toBe(fullRun.idle);

    const step2FromChatSpans = splitTimeWindow({
      fromMs: T0 + 10 * MIN,
      toMs: T0 + 15 * MIN,
      ownerWait: [],
      lockWait: [],
      tests,
      chatSpans: [
        [T0, T0 + 1 * MIN],
        [T0 + 12 * MIN, T0 + 15 * MIN],
      ],
    });
    expect(step2FromChatSpans.idle).toBe(0);
    expect(step2FromChatSpans.agentWork).toBe(5);
  });

  it("skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing", () => {
    expect(MARK_ROWS.has("test-replay-receipt")).toBe(true);
    expect(MARK_ROWS.has("test-proof")).toBe(true);

    const { testSpans, lockWaitSpans } = testAndLockSpans([
      {
        type: "test-span",
        workflow: "build",
        step: "tests-replay",
        startedAt: isoAt(2),
        endedAt: isoAt(5),
        lockWaitMs: 3 * MIN,
        testMs: 0,
        outcome: "load-high",
      },
    ]);
    expect(lockWaitSpans).toEqual([[T0 + 2 * MIN, T0 + 5 * MIN]]);
    expect(testSpans).toEqual([]);
  });

  it("closes an owner pause on the first owner decision-answer", () => {
    const answer = (min: number) => ({
      type: "decision-answer",
      workflow: "build",
      at: isoAt(min),
      file: "build-decision-1-1.md",
      q: 1,
      answer: "Accept",
      by: "owner",
    });
    const paused: Array<Record<string, unknown>> = [
      // No pause is open yet, so this answer adds no stop.
      answer(1),
      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
      answer(12),
    ];
    const closed = [
      {
        start: T0 + 5 * MIN,
        end: T0 + 12 * MIN,
        ms: 7 * MIN,
        open: false,
        reason: "decision",
      },
    ];
    expect(ownerStops(paused)).toEqual(closed);

    const later = [
      ...paused,
      answer(20),
      { type: "owner-answer", workflow: "build", at: isoAt(30) },
    ];
    expect(ownerStops(later)).toEqual(closed);
  });

  it("closes an owner pause on a manager decision-answer, not on a worker or rerun row", () => {
    const unanswered: Array<Record<string, unknown>> = [
      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
      {
        type: "decision-answer",
        workflow: "build",
        at: isoAt(8),
        point: "plan-review",
        question: "Which option?",
        chose: "A",
        reason: "recommended",
        by: "worker",
        why: "headless",
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: isoAt(10),
        file: "build-decision-1-1.md",
        q: 1,
        answer: "Try again",
        by: "owner",
        why: "rerun",
      },
    ];
    expect(ownerStops(unanswered)).toEqual([
      { start: T0 + 5 * MIN, end: null, ms: null, open: true, reason: "decision" },
    ]);

    const answered = [
      ...unanswered,
      {
        type: "decision-answer",
        workflow: "build",
        at: isoAt(16),
        file: "build-decision-1-1.md",
        q: 1,
        answer: "Accept",
        by: "manager",
      },
    ];
    expect(ownerStops(answered)).toEqual([
      {
        start: T0 + 5 * MIN,
        end: T0 + 16 * MIN,
        ms: 11 * MIN,
        open: false,
        reason: "decision",
      },
    ]);
  });
});
