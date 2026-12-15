// commands/workflow/compaction-advice.ts — per-host compaction state lookup and fail-open
// once-per-chat compaction recommendation helper.
//
// Leaf module strictly below `run-facts.ts` and `steps.ts` (zero workflow-command imports) so it
// never enters the workflow ESM import cycle.

import fs from "node:fs";

import { rebasePaused } from "../../ledgers/journal.js";
import {
  COMPACTION_ADVICE_ROW,
  appendLine,
  statusTimestamp,
  type CompactionAdviceRow,
  type StatusRow,
} from "../../ledgers/status.js";
import {
  chatFingerprint,
  readAntigravityContextSize,
  readOpencodeContextSize,
  type ContextSizeResult,
  type Platform,
  type UnreadableReason,
} from "../../shared/chats.js";
import { readBkitConfig } from "../../shared/settings.js";

export type CompactionState = "native" | "recommend-once" | "limitation";

export interface CompactionHostEntry {
  readonly platform: Platform | "unknown";
  readonly overrideSet: boolean;
  readonly state: CompactionState;
}

/** Canonical per-host compaction policy; held in parity with `.bkit/providers.md`. */
export const COMPACTION_HOST_TABLE: readonly CompactionHostEntry[] = [
  { platform: "claude-code", overrideSet: false, state: "native" },
  { platform: "codex", overrideSet: false, state: "native" },
  { platform: "antigravity", overrideSet: true, state: "native" },
  { platform: "antigravity", overrideSet: false, state: "recommend-once" },
  { platform: "opencode", overrideSet: false, state: "recommend-once" },
  { platform: "cursor", overrideSet: false, state: "limitation" },
  { platform: "unknown", overrideSet: false, state: "limitation" },
];

export function compactionStateFor(
  platform: Platform | "unknown" | undefined,
  overrideSet: boolean,
): CompactionState {
  if (platform === "claude-code" || platform === "codex") return "native";
  if (platform === "antigravity") return overrideSet ? "native" : "recommend-once";
  if (platform === "opencode") return "recommend-once";
  return "limitation";
}

export function formatCompactionSentence(stepLabel: string, size: number, window: number): string {
  return `Step ${stepLabel}: context was ${size.toLocaleString("en-US")} tokens, over the ${window.toLocaleString("en-US")}-token window. If you are present, run /compact in this chat; the workflow carries on.`;
}

export type PendingCompactionAdvice =
  | {
      kind: "advised";
      sentence: string;
      stepLabel: string;
      platform: Platform;
      session: string;
      size: number;
      window: number;
    }
  | {
      kind: "carry";
      sentence: string;
      platform: Platform;
      session: string;
    }
  | {
      kind: "unreadable";
      platform: Platform;
      session: string;
      reason: UnreadableReason;
    };

export interface PrepareCompactionAdviceInput {
  chat: { platform: Platform | "unknown"; id?: string };
  runRows: readonly StatusRow[];
  step: string;
  stepLabel: string;
  cwd: string;
  env: NodeJS.ProcessEnv;
  log: (message: string) => void;
  opencodeDb?: string;
  readAntigravitySize?: (
    id: string,
    opts?: { appDataDir?: string; home?: string },
  ) => ContextSizeResult;
  readOpencodeSize?: (
    id: string,
    opts?: { opencodeDb?: string; home?: string },
  ) => ContextSizeResult;
}

export interface FinalizeCompactionAdviceOptions {
  statusPath: string;
  workflow: string;
  step: string;
  commentPosted: boolean;
  log: (message: string) => void;
  now?: string;
}

function logFailOpen(log: (message: string) => void, err: unknown): void {
  const message = err instanceof Error ? err.message : String(err);
  log(`compaction advice error (fail-open): ${message}`);
}

function evaluateCompactionAdvice(
  input: PrepareCompactionAdviceInput,
): PendingCompactionAdvice | null {
  if (input.env.BKIT_COMPACTION_ADVICE === "off") return null;
  if (rebasePaused(input.cwd)) return null;

  const { platform, id } = input.chat;
  if (!id || platform === "unknown") return null;

  const overrideSet = Boolean(input.env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
  if (compactionStateFor(platform, overrideSet) !== "recommend-once") return null;

  const session = chatFingerprint(platform, id);
  let advisedRow: StatusRow | null = null;
  let hasDelivered = false;
  let hasUnreadable = false;

  for (const row of input.runRows) {
    if (row.type !== COMPACTION_ADVICE_ROW || row.session !== session) continue;
    if (row.result === "advised") advisedRow = row;
    else if (row.result === "delivered") hasDelivered = true;
    else if (row.result === "unreadable") hasUnreadable = true;
  }

  if (advisedRow !== null) {
    if (advisedRow.posted === true || hasDelivered) return null;
    const label =
      typeof advisedRow.stepLabel === "string" && advisedRow.stepLabel.length > 0
        ? advisedRow.stepLabel
        : typeof advisedRow.step === "string" && advisedRow.step.length > 0
          ? advisedRow.step
          : input.stepLabel;
    const size = typeof advisedRow.size === "number" ? advisedRow.size : 0;
    const window =
      typeof advisedRow.window === "number"
        ? advisedRow.window
        : readBkitConfig(input.cwd).autoCompactWindow;
    return {
      kind: "carry",
      sentence: formatCompactionSentence(label, size, window),
      platform,
      session,
    };
  }

  const window = readBkitConfig(input.cwd).autoCompactWindow;
  const readResult =
    platform === "antigravity"
      ? (input.readAntigravitySize ?? readAntigravityContextSize)(id, {
          appDataDir: input.env.ANTIGRAVITY_APP_DATA_DIR || undefined,
          home: input.env.HOME || undefined,
        })
      : (input.readOpencodeSize ?? readOpencodeContextSize)(id, {
          opencodeDb: input.opencodeDb,
          home: input.env.HOME || undefined,
        });

  if (!readResult.ok) {
    if (hasUnreadable) return null;
    input.log(
      `compaction advice: size unreadable for ${platform} chat ${session} (${readResult.reason})`,
    );
    return {
      kind: "unreadable",
      platform,
      session,
      reason: readResult.reason,
    };
  }

  if (readResult.size < window) return null;
  return {
    kind: "advised",
    sentence: formatCompactionSentence(input.stepLabel, readResult.size, window),
    stepLabel: input.stepLabel,
    platform,
    session,
    size: readResult.size,
    window,
  };
}

/**
 * Evaluates whether the calling chat should receive a once-per-chat-per-run `/compact`
 * recommendation, carry an undelivered comment, or record an unreadable size. Fails open on any
 * error.
 */
export function prepareCompactionAdvice(
  input: PrepareCompactionAdviceInput,
): PendingCompactionAdvice | null {
  try {
    return evaluateCompactionAdvice(input);
  } catch (err) {
    logFailOpen(input.log, err);
    return null;
  }
}

function buildAdviceRow(
  pending: PendingCompactionAdvice,
  opts: FinalizeCompactionAdviceOptions,
): CompactionAdviceRow | null {
  const at = opts.now ?? statusTimestamp();
  if (pending.kind === "advised") {
    return {
      type: COMPACTION_ADVICE_ROW,
      workflow: opts.workflow,
      at,
      step: opts.step,
      stepLabel: pending.stepLabel,
      platform: pending.platform,
      session: pending.session,
      result: "advised",
      size: pending.size,
      window: pending.window,
      posted: opts.commentPosted,
    };
  }
  if (pending.kind === "carry") {
    if (!opts.commentPosted) return null;
    return {
      type: COMPACTION_ADVICE_ROW,
      workflow: opts.workflow,
      at,
      step: opts.step,
      platform: pending.platform,
      session: pending.session,
      result: "delivered",
    };
  }
  return {
    type: COMPACTION_ADVICE_ROW,
    workflow: opts.workflow,
    at,
    step: opts.step,
    platform: pending.platform,
    session: pending.session,
    result: "unreadable",
    reason: pending.reason,
  };
}

/**
 * Appends the `compaction-advice` status row for a prepared decision before `writeStepRow` commits.
 * Returns the appended line (for rollback hygiene), or `null` when nothing was written. Fails open.
 */
export function finalizeCompactionAdvice(
  pending: PendingCompactionAdvice | null,
  opts: FinalizeCompactionAdviceOptions,
): string | null {
  if (!pending) return null;
  try {
    const row = buildAdviceRow(pending, opts);
    if (!row) return null;
    const line = appendLine(row);
    fs.appendFileSync(opts.statusPath, line);
    return line;
  } catch (err) {
    logFailOpen(opts.log, err);
    return null;
  }
}
