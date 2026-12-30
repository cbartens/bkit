// Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
import { once } from "node:events";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync as rawMkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { basename, join, resolve } from "node:path";
import { after, describe, test as rawTest } from "node:test";
import { fileURLToPath } from "node:url";
import { isMainThread, parentPort, Worker } from "node:worker_threads";

const script = fileURLToPath(new URL("./bkit-test-awake.mjs", import.meta.url));
const lockScript = fileURLToPath(new URL("./bkit-machine-lock.sh", import.meta.url));
const FIXTURE_DEADLINE_MS = 8000;
const NESTED_TEST_TIMEOUT_MS = 9500;
const TEST_CONCURRENCY = 3;
const WORKER_POOL_SIZE = 2;
const FIXTURE_CONCURRENCY = 1;
const TERMINAL_CONCURRENCY = 4;
const rawProcessKill = process.kill.bind(process);

function createScopeStore() {
  return {
    activeFixtures: [],
    nestedFixtureDirs: new Set(),
    nestedRunDirs: new Set(),
    tempDirs: new Set(),
    fixtureCleanups: [],
    trackedProcesses: new Map(),
    hasSharedTracker: false,
  };
}

const fallbackContext = createScopeStore();
const testContext = new AsyncLocalStorage();
const hasTestNamePattern = [...process.execArgv, ...process.argv].some((arg) =>
  arg.startsWith("--test-name-pattern"),
);
const workerTests = new Map();
const queuedTests = [];
const idleWorkers = [];
const terminatingWorkers = new Set();
const waitingForWorker = [];
const waitingForFixtureSlot = [];
let activeWorkers = 0;
let activeFixtureSlots = 0;
let suiteScheduled = false;
let signalChain = Promise.resolve();
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;

function mkdtempSync(prefix, ...rest) {
  const created = rawMkdtempSync(prefix, ...rest);
  const store = testContext.getStore();
  if (store) {
    store.tempDirs.add(created);
    if (!isMainThread) parentPort.postMessage({ type: "track", tempDir: created });
  }
  return created;
}

function isSafeTempDir(candidate, expectedPrefix) {
  return (
    typeof candidate === "string" &&
    candidate.length > 0 &&
    basename(candidate).startsWith(expectedPrefix)
  );
}

function isProcessGroupAlive(pgid) {
  if (!pgid || pgid <= 0) return false;
  try {
    rawProcessKill(-pgid, 0);
    return true;
  } catch (error) {
    return error.code !== "ESRCH";
  }
}

function psField(pid, field) {
  if (!pid || !isRunning(pid)) return null;
  const result = rawSpawnSync("ps", ["-p", String(pid), "-o", `${field}=`], {
    encoding: "utf8",
    timeout: 1000,
    env: { ...process.env, LC_ALL: "C" },
  });
  if (result.error || result.status !== 0) return null;
  return String(result.stdout ?? "").trim() || null;
}

function processStartTime(pid) {
  return psField(pid, "lstart");
}

function processGroupId(pid) {
  return Number(psField(pid, "pgid")) || null;
}

function processComm(pid) {
  return psField(pid, "comm");
}

function readJsonIfPresent(filePath) {
  if (!existsSync(filePath)) return null;
  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch (error) {
    if (error instanceof SyntaxError || error?.code === "ENOENT") return null;
    throw error;
  }
}

function recordTrackedProcess(map, pid, kind, started, closed) {
  const numeric = Number(pid);
  if (!Number.isInteger(numeric) || numeric <= 0) return;
  const prev = map.get(numeric);
  const reused = Boolean(started && prev?.started && prev.started !== started);
  map.set(numeric, {
    pid: numeric,
    kind: reused ? kind : (prev?.kind ?? kind),
    started: started ?? prev?.started ?? null,
    closed: reused ? Boolean(closed) : Boolean(prev?.closed) || Boolean(closed),
  });
}

function syncTrackedProcesses(store, extraDirs = []) {
  const dirs = new Set([...store.nestedFixtureDirs, ...store.nestedRunDirs, ...extraDirs]);
  const workersByCancelDir = new Map();
  const caffeinatesByWrapper = new Map();
  for (const dir of dirs) {
    if (!existsSync(dir)) continue;
    let entries;
    try {
      entries = readdirSync(dir);
    } catch (error) {
      if (error?.code === "ENOENT") continue;
      throw error;
    }
    for (const entry of entries) {
      if (/^nested-worker-\d+\.json$/.test(entry)) {
        const rec = readJsonIfPresent(join(dir, entry));
        if (!rec) continue;
        recordTrackedProcess(
          store.trackedProcesses,
          rec.workerPid,
          "worker",
          rec.workerStarted,
          rec.closed,
        );
        if (rec.cancelDir) workersByCancelDir.set(rec.cancelDir, rec);
      } else if (/^nested-caffeinate-\d+\.json$/.test(entry)) {
        const rec = readJsonIfPresent(join(dir, entry));
        if (!rec) continue;
        recordTrackedProcess(
          store.trackedProcesses,
          rec.caffeinatePid,
          "caffeinate",
          rec.caffeinateStarted,
          rec.closed,
        );
        if (rec.wrapperPid) caffeinatesByWrapper.set(rec.wrapperPid, rec);
      } else if (/^nested-fixture-\d+\.json$/.test(entry)) {
        const rec = readJsonIfPresent(join(dir, entry));
        if (!rec) continue;
        recordTrackedProcess(
          store.trackedProcesses,
          rec.wrapperPid,
          "wrapper",
          rec.wrapperStarted,
          rec.closed,
        );
        if (rec.workerPid) {
          recordTrackedProcess(
            store.trackedProcesses,
            rec.workerPid,
            "worker",
            rec.workerStarted,
            false,
          );
        }
        if (rec.caffeinatePid) {
          recordTrackedProcess(
            store.trackedProcesses,
            rec.caffeinatePid,
            "caffeinate",
            rec.caffeinateStarted,
            false,
          );
        }
      }
    }
    const inner = readJsonIfPresent(join(dir, "inner-fixture.json"));
    if (inner) {
      recordTrackedProcess(
        store.trackedProcesses,
        inner.wrapperPid,
        "wrapper",
        inner.wrapperStarted,
        inner.closed,
      );
      if (inner.workerPid) {
        recordTrackedProcess(
          store.trackedProcesses,
          inner.workerPid,
          "worker",
          inner.workerStarted,
          false,
        );
      }
      if (inner.caffeinatePid) {
        recordTrackedProcess(
          store.trackedProcesses,
          inner.caffeinatePid,
          "caffeinate",
          inner.caffeinateStarted,
          false,
        );
      }
    }
  }
  return { workersByCancelDir, caffeinatesByWrapper };
}

function enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper) {
  if (!record || typeof record !== "object") return record;
  const workerSidecar = record.cancelDir ? workersByCancelDir.get(record.cancelDir) : null;
  const caffSidecar = record.wrapperPid ? caffeinatesByWrapper.get(record.wrapperPid) : null;
  return {
    ...record,
    workerPid: record.workerPid ?? workerSidecar?.workerPid ?? null,
    workerStarted: record.workerStarted ?? workerSidecar?.workerStarted ?? null,
    workerClosed: Boolean(record.workerClosed) || Boolean(workerSidecar?.closed),
    caffeinatePid: record.caffeinatePid ?? caffSidecar?.caffeinatePid ?? null,
    caffeinateStarted: record.caffeinateStarted ?? caffSidecar?.caffeinateStarted ?? null,
    caffeinateClosed: Boolean(record.caffeinateClosed) || Boolean(caffSidecar?.closed),
  };
}

function canSendSigkill(target) {
  const numeric = Number(target);
  if (!Number.isInteger(numeric) || numeric === 0) return true;
  const absPid = Math.abs(numeric);
  const store = testContext.getStore();
  if (
    store &&
    (store.nestedFixtureDirs.size > 0 ||
      store.nestedRunDirs.size > 0 ||
      store.trackedProcesses.size > 0 ||
      store.hasSharedTracker)
  ) {
    syncTrackedProcesses(store);
    const tracked = store.trackedProcesses.get(absPid);
    if (tracked) {
      if (tracked.closed) return false;
      const running = isRunning(absPid);
      if (running && tracked.started && processStartTime(absPid) !== tracked.started) return false;
      if (numeric < 0 && tracked.kind === "wrapper") {
        return running || isProcessGroupAlive(absPid);
      }
      if (!running) return false;
      if (tracked.kind === "caffeinate" && !processComm(absPid)?.includes("caffeinate")) {
        return false;
      }
      return true;
    }
    if (store.hasSharedTracker) {
      if (!isRunning(absPid)) return false;
      for (const entry of store.trackedProcesses.values()) {
        if (entry.kind !== "wrapper" || entry.closed) continue;
        const leaderRunning = isRunning(entry.pid);
        if (leaderRunning && entry.started && processStartTime(entry.pid) !== entry.started) {
          continue;
        }
        if (!leaderRunning && !isProcessGroupAlive(entry.pid)) continue;
        if (processGroupId(absPid) === entry.pid) return true;
        if (
          leaderRunning &&
          process.platform === "darwin" &&
          Number(psField(absPid, "ppid")) === entry.pid &&
          processComm(absPid)?.includes("caffeinate")
        ) {
          return true;
        }
      }
      return false;
    }
  }
  if (numeric > 0) return isRunning(absPid);
  return isRunning(absPid) || isProcessGroupAlive(absPid);
}

process.kill = function killWithTrackedGuard(pid, signal = "SIGTERM") {
  if ((signal === "SIGKILL" || signal === 9) && !canSendSigkill(pid)) {
    return true;
  }
  return rawProcessKill(pid, signal);
};

async function cleanupTrackedReceipt(record, trackedProcesses = null) {
  if (!record || typeof record !== "object") return;
  const wrapperPid = record.wrapperPid ?? null;
  const wrapperTrack = wrapperPid ? trackedProcesses?.get(wrapperPid) : null;
  const wrapperStarted = record.wrapperStarted ?? wrapperTrack?.started ?? null;
  const wrapperClosed = Boolean(record.closed) || Boolean(wrapperTrack?.closed);
  const cancelDir = record.cancelDir ?? null;
  const wrapperRunning = Boolean(wrapperPid) && isRunning(wrapperPid);
  const leaderReused =
    wrapperRunning &&
    (wrapperStarted
      ? processStartTime(wrapperPid) !== wrapperStarted
      : processGroupId(wrapperPid) !== wrapperPid);
  const wrapperLive = !wrapperClosed && wrapperRunning && !leaderReused;
  const wrapperGroupLive =
    !wrapperClosed &&
    Boolean(wrapperPid) &&
    !leaderReused &&
    (wrapperLive || isProcessGroupAlive(wrapperPid));
  let workerPid = record.workerPid ?? null;
  if (!workerPid && isSafeTempDir(cancelDir, "awake-cancel-")) {
    const ready = join(cancelDir, "ready");
    if (existsSync(ready)) {
      try {
        workerPid = JSON.parse(readFileSync(ready, "utf8")).pid || null;
      } catch {
        workerPid = null;
      }
    }
  }
  const workerTrack = workerPid ? trackedProcesses?.get(workerPid) : null;
  const workerStarted = record.workerStarted ?? workerTrack?.started ?? null;
  const workerClosed = Boolean(record.workerClosed) || Boolean(workerTrack?.closed);
  const workerLive =
    !workerClosed &&
    Boolean(workerPid) &&
    isRunning(workerPid) &&
    (workerStarted
      ? processStartTime(workerPid) === workerStarted
      : wrapperPid
        ? processGroupId(workerPid) === wrapperPid
        : true);
  const caffeinatePid =
    process.platform === "darwin"
      ? record.caffeinatePid ||
        (wrapperLive
          ? Number(
              String(
                rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
                  encoding: "utf8",
                  timeout: 1000,
                }).stdout ?? "",
              ).trim(),
            ) || null
          : null)
      : null;
  const caffeinateTrack = caffeinatePid ? trackedProcesses?.get(caffeinatePid) : null;
  const caffeinateStarted = record.caffeinateStarted ?? caffeinateTrack?.started ?? null;
  const caffeinateClosed = Boolean(record.caffeinateClosed) || Boolean(caffeinateTrack?.closed);
  const caffeinateLive =
    !caffeinateClosed &&
    Boolean(caffeinatePid) &&
    isRunning(caffeinatePid) &&
    (caffeinateStarted ? processStartTime(caffeinatePid) === caffeinateStarted : true) &&
    Boolean(processComm(caffeinatePid)?.includes("caffeinate"));
  const targets = [
    wrapperGroupLive ? -wrapperPid : null,
    wrapperLive ? wrapperPid : null,
    workerLive ? workerPid : null,
    caffeinateLive ? caffeinatePid : null,
  ];
  for (const target of targets) {
    if (!target) continue;
    try {
      rawProcessKill(target, "SIGKILL");
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  }
  if (targets.some(Boolean)) {
    for (
      let attempt = 0;
      attempt < 50 &&
      ((wrapperGroupLive && isProcessGroupAlive(wrapperPid)) ||
        (wrapperLive && isRunning(wrapperPid)) ||
        (workerLive && isRunning(workerPid)) ||
        (caffeinateLive && isRunning(caffeinatePid)));
      attempt++
    ) {
      await delay(20);
    }
  }
  if (wrapperTrack && !isRunning(wrapperPid)) wrapperTrack.closed = true;
  if (workerTrack && !isRunning(workerPid)) workerTrack.closed = true;
  if (caffeinateTrack && !isRunning(caffeinatePid)) caffeinateTrack.closed = true;
  if (isSafeTempDir(cancelDir, "awake-cancel-")) {
    rmSync(cancelDir, { recursive: true, force: true });
  }
}

async function cleanupNestedFixtures(
  nestedFixtureDirs = fallbackContext.nestedFixtureDirs,
  nestedRunDirs = fallbackContext.nestedRunDirs,
  trackedProcesses = (testContext.getStore() ?? fallbackContext).trackedProcesses,
) {
  const fixtureDirs = [...nestedFixtureDirs];
  const runDirs = [...nestedRunDirs];
  nestedFixtureDirs.clear();
  nestedRunDirs.clear();
  const { workersByCancelDir, caffeinatesByWrapper } = syncTrackedProcesses(
    { nestedFixtureDirs, nestedRunDirs, trackedProcesses },
    [...fixtureDirs, ...runDirs],
  );
  let firstError = null;
  for (const dir of fixtureDirs) {
    if (!existsSync(dir)) continue;
    for (const entry of readdirSync(dir)) {
      if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
      const receiptPath = join(dir, entry);
      const record = readJsonIfPresent(receiptPath);
      if (!record) continue;
      try {
        await cleanupTrackedReceipt(
          enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
          trackedProcesses,
        );
        rmSync(receiptPath, { force: true });
      } catch (error) {
        firstError ??= error;
      }
    }
  }
  for (const dir of runDirs) {
    if (!existsSync(dir)) continue;
    const singleReceipt = join(dir, "inner-fixture.json");
    if (existsSync(singleReceipt)) {
      try {
        const record = readJsonIfPresent(singleReceipt);
        if (record) {
          await cleanupTrackedReceipt(
            enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
            trackedProcesses,
          );
        }
        rmSync(singleReceipt, { force: true });
      } catch (error) {
        firstError ??= error;
      }
    }
    for (const jsonlName of ["spawned-fixtures.jsonl", "spawned-wrappers.jsonl"]) {
      const jsonlPath = join(dir, jsonlName);
      if (!existsSync(jsonlPath)) continue;
      try {
        const rows = readFileSync(jsonlPath, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line));
        for (const row of rows) {
          await cleanupTrackedReceipt(
            enrichTrackedRecord(row, workersByCancelDir, caffeinatesByWrapper),
            trackedProcesses,
          );
        }
        rmSync(jsonlPath, { force: true });
      } catch (error) {
        firstError ??= error;
      }
    }
  }
  for (const dir of new Set([...fixtureDirs, ...runDirs])) {
    if (!existsSync(dir)) continue;
    for (const entry of readdirSync(dir)) {
      if (/^nested-(?:worker|caffeinate)-\d+\.json$/.test(entry)) {
        rmSync(join(dir, entry), { force: true });
      }
    }
  }
  if (firstError) throw firstError;
}

function runScopedTest(t, fn, rest = [], onAfterCleanup = () => {}) {
  const store = createScopeStore();
  return testContext.run(store, () => {
    t.after(async () => {
      let firstError = null;
      try {
        for (const cleanup of store.fixtureCleanups) {
          try {
            await cleanup();
          } catch (error) {
            firstError ??= error;
          }
        }
        try {
          await cleanupNestedFixtures(
            store.nestedFixtureDirs,
            store.nestedRunDirs,
            store.trackedProcesses,
          );
        } catch (error) {
          firstError ??= error;
        }
      } finally {
        onAfterCleanup();
      }
      if (firstError) throw firstError;
    });
    return fn(t, ...rest);
  });
}

function acquireFixtureSlot(signal) {
  if (signal?.aborted) {
    return Promise.reject(signal.reason ?? new Error("test aborted"));
  }
  if (activeFixtureSlots < FIXTURE_CONCURRENCY) {
    activeFixtureSlots++;
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const waiter = () => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    };
    const onAbort = () => {
      const index = waitingForFixtureSlot.indexOf(waiter);
      if (index !== -1) waitingForFixtureSlot.splice(index, 1);
      reject(signal.reason ?? new Error("test aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    waitingForFixtureSlot.push(waiter);
  });
}

function releaseFixtureSlot() {
  const next = waitingForFixtureSlot.shift();
  if (next) {
    next();
    return;
  }
  activeFixtureSlots--;
}

async function withFixtureSlot(t, fn, rest = []) {
  await acquireFixtureSlot(t.signal);
  if (t.signal?.aborted) {
    releaseFixtureSlot();
    throw t.signal.reason ?? new Error("test aborted");
  }
  let released = false;
  return runScopedTest(t, fn, rest, () => {
    if (released) return;
    released = true;
    releaseFixtureSlot();
  });
}

async function withSignalIsolation(run) {
  const previous = signalChain;
  let release;
  signalChain = new Promise((resolve) => {
    release = resolve;
  });
  await previous;
  try {
    return await run();
  } finally {
    release();
  }
}

function spawnTestWorker() {
  activeWorkers++;
  return new Worker(new URL(import.meta.url), { execArgv: [] });
}

function acquireWorker(signal) {
  if (signal?.aborted) {
    return Promise.reject(signal.reason ?? new Error("test aborted"));
  }
  if (idleWorkers.length > 0) {
    const worker = idleWorkers.pop();
    worker.ref();
    return Promise.resolve(worker);
  }
  if (activeWorkers < WORKER_POOL_SIZE) {
    return Promise.resolve(spawnTestWorker());
  }
  return new Promise((resolve, reject) => {
    const waiter = (worker) => {
      signal?.removeEventListener("abort", onAbort);
      resolve(worker);
    };
    const onAbort = () => {
      const index = waitingForWorker.indexOf(waiter);
      if (index !== -1) waitingForWorker.splice(index, 1);
      reject(signal.reason ?? new Error("test aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    waitingForWorker.push(waiter);
  });
}

function releaseWorker(worker, reusable) {
  if (!reusable) {
    activeWorkers--;
    if (waitingForWorker.length > 0) {
      waitingForWorker.shift()(spawnTestWorker());
    }
    return;
  }
  if (waitingForWorker.length > 0) {
    waitingForWorker.shift()(worker);
    return;
  }
  worker.unref();
  idleWorkers.push(worker);
}

async function runInWorker(name, t) {
  const worker = await acquireWorker(t.signal);
  if (t.signal?.aborted) {
    releaseWorker(worker, true);
    throw t.signal.reason ?? new Error("test aborted");
  }
  const trackedNestedDirs = new Set();
  const trackedNestedRunDirs = new Set();
  const trackedTempDirs = new Set();
  let workerCleanedUp = false;
  let released = false;
  let terminatingPromise = null;
  const releaseOnce = (reusable) => {
    if (released) return;
    released = true;
    releaseWorker(worker, reusable);
  };
  const terminateWorker = () => {
    if (!terminatingPromise) {
      const promise = (async () => {
        try {
          await worker.terminate();
        } finally {
          terminatingWorkers.delete(promise);
          releaseOnce(false);
        }
      })();
      terminatingWorkers.add(promise);
      terminatingPromise = promise;
    }
    return terminatingPromise;
  };
  t.after(async () => {
    if (!workerCleanedUp) {
      try {
        await terminateWorker();
        await cleanupNestedFixtures(trackedNestedDirs, trackedNestedRunDirs, new Map());
      } finally {
        for (const tempDir of trackedTempDirs) {
          if (isSafeTempDir(tempDir, "awake-")) {
            rmSync(tempDir, { recursive: true, force: true });
          }
        }
      }
    }
  });
  return new Promise((resolve, reject) => {
    let settled = false;
    const detachListeners = () => {
      worker.off("message", onMessage);
      worker.off("error", onError);
      worker.off("exit", onExit);
      t.signal?.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      detachListeners();
      const reason = t.signal.reason ?? new Error("test aborted");
      terminateWorker().then(
        () => reject(reason),
        () => reject(reason),
      );
    };
    const onMessage = (reply) => {
      if (reply?.type === "track") {
        if (reply.nestedFixtureDir) trackedNestedDirs.add(reply.nestedFixtureDir);
        if (reply.nestedRunDir) trackedNestedRunDirs.add(reply.nestedRunDir);
        if (reply.tempDir) trackedTempDirs.add(reply.tempDir);
        return;
      }
      if (settled) return;
      settled = true;
      workerCleanedUp = true;
      detachListeners();
      releaseOnce(true);
      for (const line of reply.diagnostics) t.diagnostic(line);
      if (reply.ok) {
        resolve();
        return;
      }
      const error = new Error(reply.error.message);
      error.name = reply.error.name;
      error.stack = reply.error.stack;
      reject(error);
    };
    const onError = (error) => {
      if (settled) return;
      settled = true;
      detachListeners();
      terminateWorker().then(
        () => reject(error),
        () => reject(error),
      );
    };
    const onExit = (code) => {
      if (settled) return;
      settled = true;
      detachListeners();
      releaseOnce(false);
      reject(new Error(`test worker exited unexpectedly with code ${code}`));
    };
    worker.on("message", onMessage);
    worker.on("error", onError);
    worker.on("exit", onExit);
    t.signal?.addEventListener("abort", onAbort, { once: true });
    worker.postMessage({ name });
  });
}

if (!isMainThread) {
  parentPort.on("message", async ({ name }) => {
    const fn = workerTests.get(name);
    const afterCallbacks = [];
    const diagnostics = [];
    const context = {
      passed: false,
      after(callback) {
        afterCallbacks.push(AsyncLocalStorage.bind(callback));
      },
      diagnostic(message) {
        diagnostics.push(message);
      },
    };
    let failure = null;
    try {
      await runScopedTest(context, fn);
      context.passed = true;
    } catch (error) {
      failure = error;
    }
    for (const callback of afterCallbacks) {
      try {
        await callback();
      } catch (error) {
        failure ??= error;
      }
    }
    parentPort.postMessage(
      failure
        ? {
            type: "result",
            ok: false,
            diagnostics,
            error: {
              name: failure.name,
              message: failure.message,
              stack: failure.stack,
            },
          }
        : { type: "result", ok: true, diagnostics },
    );
  });
}

function test(name, options, fn) {
  if (typeof options === "function") return test(name, undefined, options);
  if (!isMainThread) {
    workerTests.set(name, fn);
    return;
  }
  if (hasTestNamePattern) {
    return rawTest(name, options, (t, ...rest) => runScopedTest(t, fn, rest));
  }
  queuedTests.push([name, options, fn]);
  if (!suiteScheduled) {
    suiteScheduled = true;
    queueMicrotask(() => {
      const liveProcessTests = [];
      const terminalTests = [];
      const workerPoolTests = [];
      const directTests = [];
      for (const entry of queuedTests) {
        const [, , entryFn] = entry;
        const source = String(entryFn);
        const usesInProcessAwake = /\brunAwake\b/.test(source);
        const blocksEventLoop =
          !usesInProcessAwake && /\bspawnSync\s*\(\s*process\.execPath\b/.test(source);
        const usesLiveProcesses =
          !blocksEventLoop &&
          (usesInProcessAwake ||
            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|terminalFixture|spawn)\b/.test(
              source,
            ));
        if (blocksEventLoop) {
          workerPoolTests.push(entry);
        } else if (/\bterminalFixture\b/.test(source)) {
          // Each has its own terminal and folder, and spends its time waiting.
          terminalTests.push(entry);
        } else if (usesLiveProcesses) {
          liveProcessTests.push([entry, usesInProcessAwake]);
        } else {
          directTests.push(entry);
        }
      }
      describe("bkit-test-awake", { concurrency: TEST_CONCURRENCY }, () => {
        after(async () => {
          await Promise.all([
            ...[...terminatingWorkers],
            ...idleWorkers.splice(0).map((worker) => worker.terminate()),
          ]);
        });
        if (liveProcessTests.length > 0) {
          describe("live-process", { concurrency: FIXTURE_CONCURRENCY }, () => {
            for (const [
              [entryName, entryOptions, entryFn],
              usesInProcessAwake,
            ] of liveProcessTests) {
              rawTest(entryName, entryOptions, (t, ...rest) =>
                usesInProcessAwake
                  ? withFixtureSlot(
                      t,
                      (scopedT, ...scopedRest) =>
                        withSignalIsolation(() => entryFn(scopedT, ...scopedRest)),
                      rest,
                    )
                  : withFixtureSlot(t, entryFn, rest),
              );
            }
          });
        }
        if (workerPoolTests.length > 0) {
          describe("worker-pool", { concurrency: WORKER_POOL_SIZE }, () => {
            for (const [entryName, entryOptions] of workerPoolTests) {
              rawTest(entryName, entryOptions, (t) => runInWorker(entryName, t));
            }
          });
        }
        if (terminalTests.length > 0) {
          describe("terminal", { concurrency: TERMINAL_CONCURRENCY }, () => {
            for (const [entryName, entryOptions, entryFn] of terminalTests) {
              rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
            }
          });
        }
        for (const [entryName, entryOptions, entryFn] of directTests) {
          rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
        }
      });
    });
  }
}

function nestedRunTrackerPreload(dir) {
  const preload = join(dir, "shared-tracker.cjs");
  if (existsSync(preload)) return preload;
  writeFileSync(
    preload,
    `
    const fs = require("node:fs");
    const path = require("node:path");
    const cp = require("node:child_process");
    const { syncBuiltinESMExports } = require("node:module");
    const root = ${JSON.stringify(dir)};
    const origSpawn = cp.spawn;
    const origSpawnSync = cp.spawnSync;
    const readLstart = (pid) => {
      if (!pid) return null;
      const res = origSpawnSync("ps", ["-p", String(pid), "-o", "lstart="], {
        encoding: "utf8",
        timeout: 2000,
        env: { ...process.env, LC_ALL: "C" },
      });
      if (res.error || res.status !== 0) return null;
      return String(res.stdout ?? "").trim() || null;
    };
    const writeAtomic = (target, value) => {
      if (!fs.existsSync(root)) return;
      const tmp = \`\${target}.\${process.pid}.tmp\`;
      try {
        fs.writeFileSync(tmp, JSON.stringify(value));
        fs.renameSync(tmp, target);
      } catch (error) {
        if (error?.code !== "ENOENT") throw error;
      }
    };
    const readJsonSafe = (target) => {
      if (!fs.existsSync(target)) return null;
      try {
        return JSON.parse(fs.readFileSync(target, "utf8"));
      } catch (error) {
        if (error instanceof SyntaxError || error?.code === "ENOENT") return null;
        throw error;
      }
    };
    if (process.argv[1]?.endsWith("worker.cjs")) {
      const workerPid = process.pid;
      const workerStarted = readLstart(workerPid);
      const cancelDir = path.dirname(process.argv[1]);
      const workerReceipt = path.join(root, \`nested-worker-\${workerPid}.json\`);
      writeAtomic(workerReceipt, {
        workerPid,
        workerStarted,
        cancelDir,
        closed: false,
      });
      process.once("exit", () => {
        writeAtomic(workerReceipt, {
          workerPid,
          workerStarted,
          cancelDir,
          closed: true,
        });
      });
    } else if (process.argv[1] === ${JSON.stringify(script)}) {
      cp.spawn = function (command, args, options) {
        const child = origSpawn.call(this, command, args, options);
        if (String(command).endsWith("caffeinate") && child.pid) {
          const caffeinatePid = child.pid;
          const caffeinateStarted = readLstart(caffeinatePid);
          const caffeinateReceipt = path.join(root, \`nested-caffeinate-\${process.pid}.json\`);
          writeAtomic(caffeinateReceipt, {
            wrapperPid: process.pid,
            caffeinatePid,
            caffeinateStarted,
            closed: false,
          });
          child.once("close", () => {
            writeAtomic(caffeinateReceipt, {
              wrapperPid: process.pid,
              caffeinatePid,
              caffeinateStarted,
              closed: true,
            });
          });
        }
        return child;
      };
      syncBuiltinESMExports();
    } else {
      cp.spawn = function (command, args, options) {
        const child = origSpawn.call(this, command, args, options);
        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
          const wrapperPid = child.pid;
          const cancelDir = options?.env?.TMPDIR ?? null;
          const wrapperStarted = readLstart(wrapperPid);
          const receiptPath = path.join(root, \`nested-fixture-\${wrapperPid}.json\`);
          const writeWrapperReceipt = (closed) => {
            const caff = readJsonSafe(path.join(root, \`nested-caffeinate-\${wrapperPid}.json\`));
            let workerRec = null;
            if (cancelDir && fs.existsSync(root)) {
              try {
                for (const entry of fs.readdirSync(root)) {
                  if (!/^nested-worker-\\d+\\.json$/.test(entry)) continue;
                  const candidate = readJsonSafe(path.join(root, entry));
                  if (candidate?.cancelDir === cancelDir) {
                    workerRec = candidate;
                    break;
                  }
                }
              } catch (error) {
                if (error?.code !== "ENOENT") throw error;
              }
            }
            writeAtomic(receiptPath, {
              wrapperPid,
              wrapperStarted,
              workerPid: workerRec?.workerPid ?? null,
              workerStarted: workerRec?.workerStarted ?? null,
              caffeinatePid: caff?.caffeinatePid ?? null,
              caffeinateStarted: caff?.caffeinateStarted ?? null,
              cancelDir,
              closed,
            });
            if (closed) {
              const innerReceipt = path.join(root, "inner-fixture.json");
              const existingInner = readJsonSafe(innerReceipt);
              if (existingInner?.wrapperPid === wrapperPid) {
                writeAtomic(innerReceipt, {
                  ...existingInner,
                  wrapperStarted: existingInner.wrapperStarted ?? wrapperStarted,
                  closed: true,
                });
              }
            }
          };
          writeWrapperReceipt(false);
          child.once("close", () => {
            writeWrapperReceipt(true);
          });
        }
        return child;
      };
      syncBuiltinESMExports();
    }
  `,
  );
  return preload;
}

function spawnSync(command, args, options) {
  let nextOptions = options;
  const isNestedNodeTest =
    command === process.execPath && Array.isArray(args) && args.includes("--test");
  const store = testContext.getStore() ?? fallbackContext;
  const trackedCwd = isSafeTempDir(options?.cwd, "awake-")
    ? options.cwd
    : isNestedNodeTest
      ? [...store.tempDirs].findLast((candidate) => isSafeTempDir(candidate, "awake-"))
      : null;
  if (trackedCwd) {
    store.nestedFixtureDirs.add(trackedCwd);
    store.nestedRunDirs.add(trackedCwd);
    if (!isMainThread) {
      parentPort.postMessage({
        type: "track",
        nestedFixtureDir: trackedCwd,
        nestedRunDir: trackedCwd,
      });
    }
    if (isNestedNodeTest) {
      store.hasSharedTracker = true;
      const preload = nestedRunTrackerPreload(trackedCwd);
      const baseEnv = options?.env ?? process.env;
      const preloadFlag = `--require=${JSON.stringify(preload)}`;
      const existingNodeOptions = baseEnv.NODE_OPTIONS ? ` ${baseEnv.NODE_OPTIONS}` : "";
      nextOptions = {
        ...options,
        env: {
          ...baseEnv,
          NODE_OPTIONS: baseEnv.NODE_OPTIONS?.includes(preloadFlag)
            ? baseEnv.NODE_OPTIONS
            : `${preloadFlag}${existingNodeOptions}`,
        },
      };
    }
  }
  if (
    isNestedNodeTest &&
    (nextOptions?.timeout === undefined || nextOptions?.timeout === FIXTURE_DEADLINE_MS)
  ) {
    nextOptions = { ...nextOptions, timeout: NESTED_TEST_TIMEOUT_MS };
  }
  return rawSpawnSync(command, args, nextOptions);
}

async function until(check, description) {
  for (let attempt = 0; attempt < 150; attempt++) {
    if (check()) return;
    await delay(20);
  }
  const fixture = (testContext.getStore() ?? fallbackContext).activeFixtures.at(-1);
  const diagnostics = fixture ? `\n${fixture.describe()}` : "";
  assert.fail(`timed out waiting for ${description}${diagnostics}`);
}

function cancellationFixture(t, command, prepare = () => {}) {
  const { activeFixtures } = testContext.getStore() ?? fallbackContext;
  const base = resolve("tmp");
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(join(base, "awake-cancel-"));
  const worker = join(dir, "worker.cjs");
  writeFileSync(
    worker,
    `
    const fs = require("node:fs");
    const path = require("node:path");
    const file = (name) => path.join(__dirname, name);
    for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"])
      process.on(signal, () => {
        fs.writeFileSync(file("cancelled.tmp"), signal);
        fs.renameSync(file("cancelled.tmp"), file("cancelled"));
      });
    fs.writeFileSync(file("ready.tmp"), JSON.stringify({
      pid: process.pid,
      owner: Number(process.env.LOCAL_STACK_LOCK_OWNER_awake || 0),
    }));
    fs.renameSync(file("ready.tmp"), file("ready"));
    setInterval(() => {
      if (fs.existsSync(file("release"))) {
        fs.writeFileSync(file("finished"), "done");
        process.exit(0);
      }
    }, 20);
  `,
  );
  const env = { ...process.env, CI: "", XDG_CACHE_HOME: dir, TMPDIR: dir, FORCE_COLOR: "1" };
  for (const key of Object.keys(env)) {
    if (/^LOCAL_STACK_LOCK_(OWNER|PID|NAME)/.test(key)) delete env[key];
  }
  prepare(dir, env);
  const child = spawn(process.execPath, [script, ...command(worker, dir)], {
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
    env,
  });
  child.stdout.resume();
  let stderr = "";
  child.stderr.setEncoding("utf8");
  child.stderr.on("data", (chunk) => {
    stderr = (stderr + chunk).slice(-4096);
  });
  const closed = once(child, "close");
  let childClosed = false;
  closed.then(() => {
    childClosed = true;
  });
  const wrapperStarted = child.pid ? processStartTime(child.pid) : null;
  let groupKilled = false;
  const killGroup = (signal) => {
    if (groupKilled) return;
    if (
      signal === "SIGKILL" &&
      childClosed &&
      wrapperStarted &&
      isRunning(child.pid) &&
      processStartTime(child.pid) !== wrapperStarted
    ) {
      return;
    }
    try {
      process.kill(-child.pid, signal);
      if (signal === "SIGKILL") groupKilled = true;
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  };
  const snapshot = () => {
    const ready = join(dir, "ready");
    const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
    return `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}`;
  };
  const formatDiagnostics = (state) => (stderr ? `${state}\n${stderr.trimEnd()}` : state);
  let deadlineState = null;
  const deadline = setTimeout(() => {
    deadlineState = snapshot();
    killGroup("SIGKILL");
  }, FIXTURE_DEADLINE_MS);
  const fixture = {
    child,
    closed,
    dir,
    env,
    killGroup,
    file: (name) => join(dir, name),
    describe: () => formatDiagnostics(deadlineState ?? snapshot()),
  };
  activeFixtures.push(fixture);
  let cleanupPromise = null;
  const cleanupFixture = () =>
    (cleanupPromise ??= (async () => {
      const index = activeFixtures.lastIndexOf(fixture);
      if (index !== -1) activeFixtures.splice(index, 1);
      const state = deadlineState ?? snapshot();
      const leaderReused =
        childClosed &&
        Boolean(wrapperStarted) &&
        isRunning(child.pid) &&
        processStartTime(child.pid) !== wrapperStarted;
      if (
        !leaderReused &&
        ((!childClosed && child.exitCode === null && child.signalCode === null) ||
          isProcessGroupAlive(child.pid))
      ) {
        killGroup("SIGKILL");
      }
      await closed;
      clearTimeout(deadline);
      if (!t.passed) {
        t.diagnostic(formatDiagnostics(state));
      }
      rmSync(dir, { recursive: true, force: true });
    })());
  testContext.getStore()?.fixtureCleanups.push(cleanupFixture);
  t.after(cleanupFixture);
  return fixture;
}

function assertionPid(owner) {
  if (process.platform !== "darwin") return null;
  const result = spawnSync("pgrep", ["-P", String(owner), "caffeinate"], { encoding: "utf8" });
  assert.equal(result.status, 0, "the wrapper must own a sleep assertion");
  return Number(result.stdout.trim());
}

function lookupFailurePreload(dir, mode) {
  const store = testContext.getStore() ?? fallbackContext;
  store.nestedFixtureDirs.add(dir);
  if (!isMainThread) parentPort.postMessage({ type: "track", nestedFixtureDir: dir });
  const preload = join(dir, "lookup-failure.cjs");
  writeFileSync(
    preload,
    `
    const fs = require("node:fs");
    const path = require("node:path");
    const cp = require("node:child_process");
    const timers = require("node:timers/promises");
    const { once } = require("node:events");
    const { syncBuiltinESMExports } = require("node:module");
    const root = ${JSON.stringify(dir)};
    const mode = ${JSON.stringify(mode)};
    const record = (name, value) => fs.appendFileSync(path.join(root, name), JSON.stringify(value) + "\\n");
    if (process.argv[1]?.endsWith("worker.cjs")) {
      const on = process.on;
      process.on = function (event, listener) {
        if (!["SIGTERM", "SIGINT", "SIGHUP"].includes(event))
          return on.call(this, event, listener);
        return on.call(this, event, (...args) => {
          record("worker-signals", event);
          listener(...args);
        });
      };
    } else if (process.argv[1] === ${JSON.stringify(script)}) {
      let shell;
      let shellClosed;
      let attempts = 0;
      const spawn = cp.spawn;
      const spawnSync = cp.spawnSync;
      cp.spawn = function (command, args, options) {
        const child = spawn(command, args, options);
        if (command === "/bin/sh") {
          shell = child;
          shellClosed = once(child, "close");
        }
        return child;
      };
      cp.spawnSync = function (command, args, options) {
        if (!args.includes("lstart=")) return spawnSync(command, args, options);
        const worker = JSON.parse(fs.readFileSync(path.join(process.env.TMPDIR, "ready"), "utf8")).pid;
        record("lookups", { attempt: ++attempts, shell: shell.pid, worker });
        if (attempts === 1 || mode === "persistent") {
          if (mode === "exited") fs.writeFileSync(path.join(process.env.TMPDIR, "release"), "finish");
          return { status: 17, signal: null, stdout: "", stderr: "lookup-fixture-unavailable" };
        }
        return spawnSync(command, ["-p", [process.pid, shell.pid, worker].join(","), ...args.slice(1)], options);
      };
      const error = console.error;
      console.error = (...args) => {
        record("wrapper-errors", args.join(" "));
        error(...args);
      };
      const pause = timers.setTimeout;
      timers.setTimeout = async function (ms, ...args) {
        if (mode === "exited" && ms === 50) await shellClosed;
        return pause(ms, ...args);
      };
      syncBuiltinESMExports();
    } else if (!fs.existsSync(path.join(root, "shared-tracker.cjs"))) {
      const origSpawn = cp.spawn;
      const origSpawnSync = cp.spawnSync;
      cp.spawn = function (command, args, options) {
        const child = origSpawn.call(this, command, args, options);
        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
          const cancelDir = options?.env?.TMPDIR ?? null;
          const wrapperStarted =
            String(
              origSpawnSync("ps", ["-p", String(child.pid), "-o", "lstart="], {
                encoding: "utf8",
                timeout: 1000,
                env: { ...process.env, LC_ALL: "C" },
              }).stdout ?? "",
            ).trim() || null;
          const receiptPath = path.join(root, \`nested-fixture-\${child.pid}.json\`);
          const writeReceipt = (closed) => {
            if (!fs.existsSync(root)) return;
            const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
            fs.writeFileSync(
              tmp,
              JSON.stringify({
                wrapperPid: child.pid,
                wrapperStarted,
                cancelDir,
                closed,
              }),
            );
            fs.renameSync(tmp, receiptPath);
          };
          writeReceipt(false);
          child.once("close", () => {
            try {
              writeReceipt(true);
            } catch {}
          });
          process.once("exit", () => {
            try {
              if (!cancelDir || !fs.existsSync(cancelDir)) {
                fs.rmSync(receiptPath, { force: true });
              }
            } catch {}
          });
        }
        return child;
      };
      syncBuiltinESMExports();
    }
  `,
  );
  return preload;
}

function failingLookupFixture(t, mode) {
  return cancellationFixture(
    t,
    (worker, dir) => [
      "--shell",
      `${quote(process.execPath)} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
    ],
    (dir, env) => {
      const preload = lookupFailurePreload(dir, mode);
      env.NODE_OPTIONS = `${env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`;
    },
  );
}

function fixtureRecords(fixture, name) {
  if (!existsSync(fixture.file(name))) return [];
  return readFileSync(fixture.file(name), "utf8").split("\n").slice(0, -1).map(JSON.parse);
}

async function assertLookupRetry(t, signal) {
  const fixture = failingLookupFixture(t, "transient");
  await until(() => existsSync(fixture.file("ready")), "worker readiness");
  const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
  const assertion = assertionPid(fixture.child.pid);
  assert.equal(fixture.child.kill(signal), true);
  await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
  assert.equal(readFileSync(fixture.file("cancelled"), "utf8"), signal);
  assert.equal(fixtureRecords(fixture, "lookups").length >= 2, true);
  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
  assert.equal(isRunning(fixture.child.pid), true, "wrapper must wait for cleanup");
  if (assertion) assert.equal(isRunning(assertion), true, "assertion must survive cleanup");
  writeFileSync(fixture.file("release"), "finish cleanup");
  const [code] = await fixture.closed;
  assert.equal(code, { SIGTERM: 143, SIGINT: 130, SIGHUP: 129 }[signal]);
  assert.equal(existsSync(fixture.file("finished")), true);
  assert.equal(existsSync(fixture.file("later")), false);
  assert.equal(isRunning(pid), false);
  if (assertion) assert.equal(isRunning(assertion), false);
  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
}

test(
  "shell cancellation retries an unavailable first lookup for SIGTERM",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => assertLookupRetry(t, "SIGTERM"),
);

test(
  "shell cancellation retries an unavailable first lookup for SIGINT",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => assertLookupRetry(t, "SIGINT"),
);

test(
  "shell cancellation retries an unavailable first lookup for SIGHUP",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => assertLookupRetry(t, "SIGHUP"),
);

test(
  "shell cancellation bounds persistent lookup failure and reports it",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = failingLookupFixture(t, "persistent");
    await until(() => existsSync(fixture.file("ready")), "worker readiness");
    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
    const assertion = assertionPid(fixture.child.pid);
    assert.equal(fixture.child.kill("SIGHUP"), true);
    await until(() => fixtureRecords(fixture, "lookups").length === 2, "bounded lookup retry");
    await delay(150);
    assert.equal(fixtureRecords(fixture, "lookups").length, 2);
    const diagnostics = fixtureRecords(fixture, "wrapper-errors").join("\n");
    assert.match(diagnostics, /lookup-fixture-unavailable/);
    assert.match(diagnostics, /17/);
    assert.equal(diagnostics.length < 8192, true);
    assert.deepEqual(fixtureRecords(fixture, "worker-signals"), []);
    assert.equal(isRunning(pid), true);
    assert.equal(isRunning(fixture.child.pid), true);
    if (assertion) assert.equal(isRunning(assertion), true);
    writeFileSync(fixture.file("release"), "complete without a forwarded signal");
    const [code] = await fixture.closed;
    assert.equal(code, 129);
    assert.equal(existsSync(fixture.file("finished")), true);
    assert.equal(existsSync(fixture.file("later")), false);
    assert.equal(isRunning(pid), false);
    if (assertion) assert.equal(isRunning(assertion), false);

    const exited = failingLookupFixture(t, "exited");
    await until(() => existsSync(exited.file("ready")), "exiting worker readiness");
    const exitingPid = JSON.parse(readFileSync(exited.file("ready"), "utf8")).pid;
    assert.equal(exited.child.kill("SIGHUP"), true);
    const [exitCode] = await exited.closed;
    assert.equal(exitCode, 0, "a completed shell keeps its natural status during retry");
    assert.equal(fixtureRecords(exited, "lookups").length, 1);
    assert.deepEqual(fixtureRecords(exited, "worker-signals"), []);
    assert.equal(existsSync(exited.file("finished")), true);
    assert.equal(isRunning(exitingPid), false);
  },
);

test(
  "cancellation fixture reports captured wrapper diagnostics on failure",
  { skip: process.platform === "win32", timeout: 12000 },
  (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-diagnostics-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const preload = lookupFailurePreload(dir, "persistent");
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
        fileURLToPath(import.meta.url),
      ],
      {
        encoding: "utf8",
        timeout: 8000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    assert.equal(result.error, undefined);
    assert.equal(result.status, 1, result.stdout + result.stderr);
    const output = result.stdout + result.stderr;
    assert.match(output, /worker cancellation/);
    assert.match(output, /lookup-fixture-unavailable/);
    assert.match(output, /wrapper.*(?:pid|exit|signal)/i);
    assert.equal(output.length < 32 * 1024, true);
  },
);

test(
  "cancellation diagnostics test cleans up inner detached processes when the nested run times out",
  { skip: process.platform === "win32", timeout: 18000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-nested-timeout-"));
    const receipt = join(dir, "inner-fixture.json");
    const preload = join(dir, "slow-nested-run.cjs");
    t.after(async () => {
      if (existsSync(receipt)) {
        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
          readFileSync(receipt, "utf8"),
        );
        for (const target of [-wrapperPid, wrapperPid, workerPid, caffeinatePid]) {
          if (!target) continue;
          try {
            process.kill(target, "SIGKILL");
          } catch (error) {
            if (error.code !== "ESRCH") throw error;
          }
        }
        for (
          let attempt = 0;
          attempt < 50 &&
          ((wrapperPid && isRunning(wrapperPid)) ||
            (workerPid && isRunning(workerPid)) ||
            (caffeinatePid && isRunning(caffeinatePid)));
          attempt++
        ) {
          await delay(20);
        }
        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      preload,
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const cp = require("node:child_process");
      const { syncBuiltinESMExports } = require("node:module");
      const pattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
      if (process.argv.includes(pattern) || process.execArgv.includes(pattern)) {
        let slow = false;
        const origSetTimeout = globalThis.setTimeout;
        globalThis.setTimeout = function (fn, ms, ...args) {
          return origSetTimeout.call(this, fn, slow && ms === 20 ? 70 : ms, ...args);
        };
        const origSpawn = cp.spawn;
        const origSpawnSync = cp.spawnSync;
        cp.spawn = function (command, args, options) {
          if (args?.[0] !== ${JSON.stringify(script)}) return origSpawn(command, args, options);
          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 4100);
          const child = origSpawn(command, args, options);
          const cancelDir = options.env.TMPDIR;
          const origKill = child.kill;
          child.kill = function (signal) {
            if (signal === "SIGHUP") {
              const workerPid = JSON.parse(
                fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
              ).pid;
              const caffeinate =
                process.platform === "darwin"
                  ? Number(
                      origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
                        encoding: "utf8",
                      }).stdout.trim(),
                    ) || null
                  : null;
              const tmp = ${JSON.stringify(`${receipt}.tmp`)};
              fs.writeFileSync(
                tmp,
                JSON.stringify({
                  wrapperPid: child.pid,
                  workerPid,
                  caffeinatePid: caffeinate,
                  cancelDir,
                }),
              );
              fs.renameSync(tmp, ${JSON.stringify(receipt)});
              slow = true;
            }
            return origKill.call(this, signal);
          };
          return child;
        };
        syncBuiltinESMExports();
      }
    `,
    );
    const started = Date.now();
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$",
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 16000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    const elapsed = Date.now() - started;
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.equal(result.status, 1, output);
    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
      readFileSync(receipt, "utf8"),
    );
    assert.equal(isRunning(wrapperPid), false, "detached wrapper must be cleaned up");
    assert.equal(isRunning(workerPid), false, "worker must be cleaned up");
    if (caffeinatePid) {
      await until(() => !isRunning(caffeinatePid), "sleep assertion cleanup");
    }
    assert.equal(existsSync(cancelDir), false, "inner awake-cancel directory must be removed");
    assert.ok(elapsed >= 8500, `nested timeout (${elapsed}ms) must not beat the 8s inner deadline`);
  },
);

test(
  "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-silent-exit-"));
    const receipt = join(dir, "inner-fixture.json");
    const preload = join(dir, "silent-exit.cjs");
    t.after(async () => {
      if (existsSync(receipt)) {
        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
        if (wrapperPid) {
          try {
            process.kill(-wrapperPid, "SIGKILL");
          } catch (error) {
            if (error.code !== "ESRCH") throw error;
          }
          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
            await delay(20);
          }
        }
        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      preload,
      `
      const fs = require("node:fs");
      const cp = require("node:child_process");
      const { syncBuiltinESMExports } = require("node:module");
      if (process.argv[1]?.endsWith("worker.cjs")) {
        const exit = process.exit;
        process.exit = () => exit(23);
      } else {
        const origSpawn = cp.spawn;
        cp.spawn = function (command, args, options) {
          const child = origSpawn(command, args, options);
          if (args?.[0] === ${JSON.stringify(script)}) {
            const tmp = ${JSON.stringify(`${receipt}.tmp`)};
            fs.writeFileSync(
              tmp,
              JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
            );
            fs.renameSync(tmp, ${JSON.stringify(receipt)});
          }
          return child;
        };
        syncBuiltinESMExports();
      }
    `,
    );
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-reporter=spec",
        "--test-name-pattern=^direct cancellation waits for SIGTERM cleanup$",
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 10000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.equal(result.status, 1, output);
    assert.match(output, /wrapper pid=\d+ exit=23 signal=null/);
    assert.match(output, /worker=\{"pid":\d+,"owner":0\}/);
    assert.match(output, /cancelled=true/);
    assert.match(output, /finished=true/);
  },
);

test(
  "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr",
  { skip: process.platform === "win32", timeout: 12000 },
  (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-passing-stderr-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-reporter=spec",
        "--test-name-pattern=^shell cancellation bounds persistent lookup failure and reports it$",
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 10000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
        },
      },
    );
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.equal(result.status, 0, output);
    assert.match(output, /shell cancellation bounds persistent lookup failure and reports it/);
    assert.doesNotMatch(output, /wrapper pid=/);
    assert.doesNotMatch(output, /lookup-fixture-unavailable/);
  },
);

test(
  "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-junit-diagnostics-"));
    const report = join(dir, "junit.xml");
    const receipt = join(dir, "inner-fixture.json");
    const trackPreload = join(dir, "track-inner.cjs");
    const faultPreload = lookupFailurePreload(dir, "persistent");
    t.after(async () => {
      if (existsSync(receipt)) {
        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
        if (wrapperPid) {
          try {
            process.kill(-wrapperPid, "SIGKILL");
          } catch (error) {
            if (error.code !== "ESRCH") throw error;
          }
          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
            await delay(20);
          }
        }
        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      trackPreload,
      `
      const fs = require("node:fs");
      const cp = require("node:child_process");
      const { syncBuiltinESMExports } = require("node:module");
      const origSpawn = cp.spawn;
      cp.spawn = function (command, args, options) {
        const child = origSpawn(command, args, options);
        if (args?.[0] === ${JSON.stringify(script)}) {
          const tmp = ${JSON.stringify(`${receipt}.tmp`)};
          fs.writeFileSync(
            tmp,
            JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
          );
          fs.renameSync(tmp, ${JSON.stringify(receipt)});
        }
        return child;
      };
      syncBuiltinESMExports();
    `,
    );
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
        "--test-reporter=spec",
        "--test-reporter-destination=stdout",
        "--test-reporter=junit",
        `--test-reporter-destination=${report}`,
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 10000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(trackPreload)} --require=${JSON.stringify(faultPreload)}`,
        },
      },
    );
    const spec = result.stdout + result.stderr;
    assert.equal(result.error, undefined, spec);
    assert.equal(result.status, 1, spec);
    assert.match(spec, /timed out waiting for worker cancellation/);
    assert.match(spec, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
    assert.match(spec, /lookup-fixture-unavailable/);
    assert.equal(existsSync(report), true, spec);
    const xml = readFileSync(report, "utf8");
    const testcase =
      xml.match(
        /<testcase\b[^>]*name="shell cancellation waits for SIGHUP cleanup"[^>]*>([\s\S]*?)<\/testcase>/,
      )?.[1] ?? "";
    const failure = testcase.match(/<failure\b[^>]*>([\s\S]*?)<\/failure>/)?.[1] ?? "";
    assert.match(failure, /timed out waiting for worker cancellation/);
    assert.match(failure, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
    assert.match(failure, /worker=.*"pid":\d+/);
    assert.match(failure, /cancelled=false/);
    assert.match(failure, /finished=false/);
    assert.match(failure, /lookup-fixture-unavailable/);
    assert.equal(failure.length < 32 * 1024, true);
  },
);

for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) {
  for (const shell of [false, true]) {
    test(
      `${shell ? "shell" : "direct"} cancellation waits for ${signal} cleanup`,
      {
        skip: process.platform === "win32",
        timeout: 12000,
      },
      async (t) => {
        const fixture = cancellationFixture(t, (worker, dir) =>
          shell
            ? [
                "--shell",
                `${quote(process.execPath)} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
              ]
            : [process.execPath, worker],
        );
        await until(() => existsSync(fixture.file("ready")), "worker readiness");
        const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
        const assertion = assertionPid(fixture.child.pid);
        fixture.child.kill(signal);
        await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
        assert.equal(readFileSync(fixture.file("cancelled"), "utf8"), signal);
        assert.equal(isRunning(fixture.child.pid), true, "wrapper must wait for cleanup");
        if (assertion) assert.equal(isRunning(assertion), true, "assertion must survive cleanup");
        writeFileSync(fixture.file("release"), "finish cleanup");
        const [code] = await fixture.closed;
        assert.equal(code, shell ? { SIGTERM: 143, SIGINT: 130, SIGHUP: 129 }[signal] : 0);
        assert.equal(existsSync(fixture.file("finished")), true);
        assert.equal(existsSync(fixture.file("later")), false);
        assert.equal(isRunning(pid), false);
        if (assertion) assert.equal(isRunning(assertion), false);
      },
    );
  }
}

test(
  "shell cancellation reads complete readiness JSON when publication is interrupted",
  { skip: process.platform === "win32", timeout: 12000 },
  (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-publish-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const preload = join(dir, "pause-publication.cjs");
    const receipt = join(dir, "publication-observed");
    writeFileSync(
      preload,
      `
      if (process.argv[1]?.endsWith("worker.cjs")) {
        const fs = require("node:fs");
        const writeFileSync = fs.writeFileSync;
        fs.writeFileSync = function (file, data, ...options) {
          if (typeof data !== "string" || !data.startsWith('{"pid":'))
            return writeFileSync.call(this, file, data, ...options);
          const fd = fs.openSync(file, "w");
          try {
            writeFileSync(${JSON.stringify(receipt)}, "paused");
            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 150);
            writeFileSync(fd, data, ...options);
          } finally {
            fs.closeSync(fd);
          }
        };
      }
    `,
    );
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-name-pattern=^shell cancellation waits for SIGTERM cleanup$",
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    assert.equal(
      existsSync(receipt),
      true,
      `the worker must pause after opening its JSON file\n${result.stdout}${result.stderr}`,
    );
    assert.equal(result.status, 0, result.stdout + result.stderr);
  },
);

test(
  "shell cancellation follows a worker orphaned by a nested shell",
  {
    skip: process.platform === "win32",
    timeout: 12000,
  },
  async (t) => {
    const fixture = cancellationFixture(t, (worker, dir) => {
      const nested = `${quote(process.execPath)} ${quote(worker)}; :`;
      return ["--shell", `/bin/sh -c ${quote(nested)}; echo later > ${quote(join(dir, "later"))}`];
    });
    await until(() => existsSync(fixture.file("ready")), "nested worker readiness");
    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
    const assertion = assertionPid(fixture.child.pid);
    fixture.child.kill("SIGTERM");
    await until(() => existsSync(fixture.file("cancelled")), "orphaned worker cancellation");
    assert.equal(isRunning(fixture.child.pid), true, "wrapper must await orphaned worker cleanup");
    if (assertion) assert.equal(isRunning(assertion), true);
    writeFileSync(fixture.file("release"), "finish cleanup");
    const [code] = await fixture.closed;
    assert.equal(code, 143);
    assert.equal(existsSync(fixture.file("finished")), true);
    assert.equal(existsSync(fixture.file("later")), false);
    assert.equal(isRunning(pid), false);
    if (assertion) assert.equal(isRunning(assertion), false);
  },
);

for (const mode of ["direct", "shell", "nested shell"]) {
  test(
    `${mode} cancellation preserves a nested machine-lock owner`,
    {
      skip: process.platform === "win32",
      timeout: 12000,
    },
    async (t) => {
      const fixture = cancellationFixture(t, (worker, dir) => {
        const args = [
          "bash",
          lockScript,
          "run",
          "awake cleanup",
          "--lock",
          "awake",
          "--",
          process.execPath,
          worker,
        ];
        if (mode === "direct") return args;
        const command = args.map(quote).join(" ");
        const wrapped = mode === "nested shell" ? `/bin/sh -c ${quote(`${command}; :`)}` : command;
        return ["--shell", `${wrapped}; echo later > ${quote(join(dir, "later"))}`];
      });
      await until(() => existsSync(fixture.file("ready")), "locked worker readiness");
      const { pid, owner } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
      assert.ok(owner > 0);
      const assertion = assertionPid(fixture.child.pid);
      fixture.child.kill("SIGTERM");
      await delay(150);
      assert.equal(isRunning(fixture.child.pid), true);
      assert.equal(isRunning(owner), true);
      assert.equal(isRunning(pid), true);
      assert.equal(
        existsSync(fixture.file("cancelled")),
        false,
        "lock command completes naturally",
      );
      if (assertion) assert.equal(isRunning(assertion), true);
      const contender = () =>
        spawnSync(
          "bash",
          [
            "-c",
            'source "$1"; try_local_stack_lock contender awake; result=$?; release_local_stack_lock awake; exit "$result"',
            "bash",
            lockScript,
          ],
          {
            env: fixture.env,
            encoding: "utf8",
            timeout: 3000,
          },
        );
      assert.equal(contender().status, 1, "the lock must remain held while its command runs");
      writeFileSync(fixture.file("release"), "finish command");
      const [code] = await fixture.closed;
      assert.equal(code, 143);
      assert.equal(existsSync(fixture.file("finished")), true);
      assert.equal(existsSync(fixture.file("later")), false);
      assert.equal(isRunning(pid), false);
      assert.equal(isRunning(owner), false);
      if (assertion) assert.equal(isRunning(assertion), false);
      assert.equal(contender().status, 0, "the completed command must release its lock");
    },
  );
}

test(
  "a hard process-group timeout reaches a shell command during cleanup",
  {
    skip: process.platform === "win32",
    timeout: 12000,
  },
  async (t) => {
    const fixture = cancellationFixture(t, (worker) => [
      "--shell",
      `${quote(process.execPath)} ${quote(worker)}; echo later`,
    ]);
    await until(() => existsSync(fixture.file("ready")), "worker readiness");
    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
    fixture.killGroup("SIGTERM");
    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
    fixture.killGroup("SIGKILL");
    await fixture.closed;
    await until(() => !isRunning(pid), "hard timeout cleanup");
  },
);

function isRunning(pid) {
  try {
    process.kill(pid, 0);
    if (process.platform === "linux") {
      const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
      return stat.slice(stat.lastIndexOf(")") + 2, stat.lastIndexOf(")") + 3) !== "Z";
    }
    return true;
  } catch (error) {
    if (error.code === "ESRCH" || error.code === "ENOENT") return false;
    throw error;
  }
}

test("ships a command-scoped sleep prevention wrapper", () => {
  assert.ok(existsSync(script));
});

test("preserves arguments, output and nonzero exit status", () => {
  const result = spawnSync(
    process.execPath,
    [
      script,
      process.execPath,
      "-e",
      'console.log(JSON.stringify(process.argv.slice(1))); console.error("failure detail"); process.exit(23)',
      "a b",
      "$(echo unsafe)",
      "",
      "--flag",
    ],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 23);
  assert.deepEqual(JSON.parse(result.stdout), ["a b", "$(echo unsafe)", "", "--flag"]);
  assert.equal(result.stderr, "failure detail\n");
});

test("runs an entire shell chain and retains its failure", () => {
  const result = spawnSync(
    process.execPath,
    [script, "--shell", "echo first && echo second && exit 19"],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 19);
  assert.match(result.stdout, /first\r?\nsecond\r?\n/);
});

test("reports a missing command as 127", () => {
  const result = spawnSync(process.execPath, [script, "bkit-command-that-does-not-exist"], {
    encoding: "utf8",
  });
  assert.equal(result.status, 127);
  assert.match(result.stderr, /bkit-command-that-does-not-exist/);
});

test("requires a command", () => {
  const result = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /command/);
});

test(
  "--hold-s stops a command that outlives the limit, with the processes under it, and exits 124",
  { skip: process.platform === "win32", timeout: 15000 },
  (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-hold-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const root = join(dir, "root.pid");
    const grandchild = join(dir, "grandchild.pid");
    const started = Date.now();
    const result = spawnSync(
      process.execPath,
      [
        script,
        "--hold-s",
        "1",
        "--grace-s",
        "1",
        "--",
        "/bin/sh",
        "-c",
        `echo $$ > ${quote(root)}; sleep 300 & echo $! > ${quote(grandchild)}; wait`,
      ],
      { encoding: "utf8", timeout: 12000 },
    );
    assert.equal(result.status, 124, result.stderr);
    assert.ok(Date.now() - started >= 1000, "the command must run until the limit");
    assert.equal(isRunning(Number(readFileSync(root, "utf8"))), false);
    assert.equal(isRunning(Number(readFileSync(grandchild, "utf8"))), false);
  },
);

test("--hold-s passes on the exit status and output of a command that finishes first", () => {
  const failing = spawnSync(
    process.execPath,
    [script, "--hold-s", "30", "--", "/bin/sh", "-c", "exit 7"],
    { encoding: "utf8", timeout: 12000 },
  );
  assert.equal(failing.status, 7, failing.stderr);
  const passing = spawnSync(process.execPath, [script, "--hold-s", "30", "--", "echo", "fine"], {
    encoding: "utf8",
    timeout: 12000,
  });
  assert.equal(passing.status, 0, passing.stderr);
  assert.equal(passing.stdout, "fine\n");
  assert.equal(passing.stderr, "");
});

test(
  "--pass-fds hands the command the listed descriptors beyond stdio",
  { skip: process.platform === "win32" },
  () => {
    const result = spawnSync(
      process.execPath,
      [script, "--hold-s", "30", "--pass-fds", "3", "--", "/bin/sh", "-c", "echo through-3 >&3"],
      { stdio: ["ignore", "pipe", "pipe", "pipe"], encoding: "utf8", timeout: 12000 },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.output[3], "through-3\n");
  },
);

test(
  "--stopped-file is created when the hold limit stops the command, and not when the command finishes first",
  { skip: process.platform === "win32", timeout: 15000 },
  (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-stopped-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const stopped = join(dir, "stopped");
    const held = spawnSync(
      process.execPath,
      [script, "--hold-s", "1", "--grace-s", "1", "--stopped-file", stopped, "--", "sleep", "300"],
      { encoding: "utf8", timeout: 12000 },
    );
    assert.equal(held.status, 124, held.stderr);
    assert.equal(existsSync(stopped), true, "the stop must create the file");
    rmSync(stopped);
    const own = spawnSync(
      process.execPath,
      [script, "--hold-s", "30", "--stopped-file", stopped, "--", "/bin/sh", "-c", "exit 124"],
      { encoding: "utf8", timeout: 12000 },
    );
    assert.equal(own.status, 124, own.stderr);
    assert.equal(existsSync(stopped), false, "a command's own 124 must not create the file");
  },
);

test(
  "--stopped-file that cannot be written still stops the command at the hold limit",
  { skip: process.platform === "win32", timeout: 15000 },
  () => {
    const stopped = join(resolve("tmp"), "awake-no-such-folder", "stopped");
    const held = spawnSync(
      process.execPath,
      [script, "--hold-s", "1", "--grace-s", "1", "--stopped-file", stopped, "--", "sleep", "300"],
      { encoding: "utf8", timeout: 12000 },
    );
    assert.equal(held.status, 124, held.stderr);
    assert.match(held.stderr, /could not write .*stopped/);
    assert.doesNotMatch(held.stderr, /\n\s+at /);
  },
);

test(
  "--pass-fds naming a descriptor that is not open fails with the usage error",
  { skip: process.platform === "win32" },
  () => {
    const result = spawnSync(
      process.execPath,
      [script, "--hold-s", "30", "--pass-fds", "250", "--", "echo", "should-not-run"],
      { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8", timeout: 12000 },
    );
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /--pass-fds/);
    assert.doesNotMatch(result.stderr, /EBADF|\n\s+at /);
  },
);

test(
  "a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const { runAwake } = await import("./bkit-test-awake.mjs");
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-foreground-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const file = (name) => join(dir, name);
    const worker = file("worker.cjs");
    writeFileSync(
      worker,
      `
      const fs = require("node:fs");
      let interrupts = 0;
      process.on("SIGINT", () => {
        interrupts++;
        fs.writeFileSync(${JSON.stringify(file("cancelled"))}, String(interrupts));
      });
      fs.writeFileSync(${JSON.stringify(file("ready"))}, String(process.pid));
      setInterval(() => {
        if (fs.existsSync(${JSON.stringify(file("release"))})) {
          fs.writeFileSync(${JSON.stringify(file("finished"))}, String(interrupts));
          process.exit(0);
        }
        if (!fs.existsSync(${JSON.stringify(dir)})) process.exit(1);
      }, 20);
    `,
    );
    // The runner exits 300 ms after its Ctrl-C and leaves its worker cleaning up. Both hold this
    // test's own output, so each ends once `dir` is gone: a failed test must not block its caller.
    const runner = file("runner.cjs");
    writeFileSync(
      runner,
      `
      const { spawn } = require("node:child_process");
      spawn(process.execPath, [${JSON.stringify(worker)}], { stdio: "inherit" });
      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
      setInterval(() => {
        if (!require("node:fs").existsSync(${JSON.stringify(dir)})) process.exit(1);
      }, 100);
    `,
    );
    const done = runAwake(
      "--shell",
      [`${quote(process.execPath)} ${quote(runner)}`],
      "linux",
      null,
      () => true,
    );
    let settled = false;
    done.then(() => (settled = true));
    await until(() => existsSync(file("ready")), "worker readiness");
    const pid = Number(readFileSync(file("ready"), "utf8"));
    t.after(() => {
      if (isRunning(pid)) process.kill(pid, "SIGKILL");
    });
    const group = spawnSync("ps", ["-o", "pid=", "-o", "ppid=", "-A"], { encoding: "utf8" })
      .stdout.split("\n")
      .map((row) => row.trim().split(/\s+/).map(Number));
    const parentOf = (child) => group.find(([p]) => p === child)?.[1];
    const runnerPid = parentOf(pid);
    const shellPid = parentOf(runnerPid);
    // The terminal delivers Ctrl-C to the whole foreground group, then the wrapper sees it too.
    for (const target of [shellPid, runnerPid, pid]) process.kill(target, "SIGINT");
    process.emit("SIGINT", "SIGINT");
    await until(() => existsSync(file("cancelled")), "worker cancellation");
    await until(() => !isRunning(runnerPid), "runner exit");
    await delay(300);
    assert.equal(settled, false, "the wrapper must wait for the worker's cleanup");
    writeFileSync(file("release"), "finish cleanup");
    assert.equal(await done, 130);
    assert.equal(readFileSync(file("finished"), "utf8"), "1", "INT must reach the worker once");
  },
);

test(
  "waits for a worker whose parent exits before ps answers",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
      encoding: "utf8",
    }).stdout.trim();
    assert.ok(realPs, "the fixture needs a ps to slow down");
    // The runner starts the worker and exits as soon as Ctrl-C reaches it, so the worker has lost
    // its parent before a slow ps can list it.
    const fixture = cancellationFixture(
      t,
      (worker, dir) => [
        "--shell",
        `${quote(process.execPath)} ${quote(join(dir, "runner.cjs"))} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
      ],
      (dir, env) => {
        writeFileSync(
          join(dir, "runner.cjs"),
          `
          const fs = require("node:fs");
          const path = require("node:path");
          const { spawn } = require("node:child_process");
          process.on("SIGINT", () => process.exit(130));
          spawn(process.execPath, [process.argv[2]], { stdio: "inherit" });
          fs.writeFileSync(path.join(__dirname, "runner"), String(process.pid));
          setInterval(() => {}, 100);
        `,
        );
        // Only the wrapper under test gets this PATH; the test's own ps calls stay fast.
        const bin = join(dir, "bin");
        mkdirSync(bin);
        writeFileSync(join(bin, "ps"), `#!/bin/sh\nsleep 0.35\nexec ${quote(realPs)} "$@"\n`, {
          mode: 0o755,
        });
        env.PATH = `${bin}:${env.PATH}`;
      },
    );
    await until(
      () => existsSync(fixture.file("ready")) && existsSync(fixture.file("runner")),
      "worker readiness",
    );
    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
    const runnerPid = Number(readFileSync(fixture.file("runner"), "utf8"));
    // Time for the wrapper to have seen the worker while its parent was still there.
    await delay(2000);
    // As a terminal's Ctrl-C does, signal the whole process group at once.
    fixture.killGroup("SIGINT");
    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
    await until(() => !isRunning(runnerPid), "runner exit");
    await delay(1500);
    assert.equal(
      isRunning(fixture.child.pid),
      true,
      "the wrapper returned before its worker finished",
    );
    writeFileSync(fixture.file("release"), "finish cleanup");
    const [code] = await fixture.closed;
    assert.equal(code, 130);
    assert.equal(existsSync(fixture.file("finished")), true);
    assert.equal(existsSync(fixture.file("later")), false);
    assert.equal(isRunning(pid), false);
  },
);

test(
  "a PATH folder that may not be entered changes nothing about a --shell run",
  { skip: process.platform === "win32", timeout: 12000 },
  () => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-path-"));
    // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
    const locked = join(dir, "locked");
    const loop = join(dir, "loop");
    mkdirSync(locked);
    chmodSync(locked, 0o000);
    symlinkSync(loop, loop);
    try {
      const result = spawnSync(
        process.execPath,
        [script, "--shell", "echo start; sleep 1; echo end"],
        {
          encoding: "utf8",
          timeout: FIXTURE_DEADLINE_MS,
          env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
        },
      );
      assert.equal(result.status, 0, result.stderr);
      assert.equal(result.stdout, "start\nend\n");
    } finally {
      chmodSync(locked, 0o700);
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

/**
 * A folder and environment for a `--shell` chain that starts a background job, which logs every
 * signal it gets, and runs `ending` only once the wrapper has that job in its record.
 */
function recordedJobFixture(t, ending = "") {
  const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
    encoding: "utf8",
  }).stdout.trim();
  assert.ok(realPs, "the fixture needs a ps to stand behind");
  const base = resolve("tmp");
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(join(base, "awake-left-"));
  const file = (name) => join(dir, name);
  t.after(() => {
    const pid = existsSync(file("pid-job")) ? Number(readFileSync(file("pid-job"), "utf8")) : 0;
    if (pid && isRunning(pid)) process.kill(pid, "SIGKILL");
    rmSync(dir, { recursive: true, force: true });
  });
  writeFileSync(
    file("job.cjs"),
    `
    const fs = require("node:fs");
    const path = require("node:path");
    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
      process.on(signal, () => fs.appendFileSync(path.join(__dirname, "signals"), signal + "\\n"));
    fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
    setTimeout(() => process.exit(0), 25000);
  `,
  );
  // Only the wrapper gets this `ps`. The wrapper lists the processes again only once it has
  // recorded the list before, so a list that follows one with the job in it shows the record.
  const bin = file("bin");
  mkdirSync(bin);
  writeFileSync(
    join(bin, "ps"),
    [
      "#!/bin/sh",
      // Only the list of all processes asks for start times.
      `case "$*" in *lstart=*) ;; *) exec ${quote(realPs)} "$@" ;; esac`,
      `cd ${quote(dir)} || exit`,
      "[ -e listed ] && : > recorded",
      `table=$(${quote(realPs)} "$@") || exit`,
      `printf '%s\\n' "$table"`,
      `[ -e pid-job ] && printf '%s\\n' "$table" | grep -q "^ *$(cat pid-job) " && : > listed`,
      "exit 0",
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  const chain = [
    `${quote(process.execPath)} job.cjs >/dev/null 2>&1 &`,
    "until [ -e recorded ]; do sleep 0.05; done",
    ending,
  ].join("\n");
  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
  return { dir, file, chain, env };
}

// The background job of a `recordedJobFixture` got no signal and runs on.
async function assertJobLeftAlone({ file }) {
  const jobPid = Number(readFileSync(file("pid-job"), "utf8"));
  // Time for a signal sent as the wrapper ended to reach the job's log.
  await delay(300);

  assert.equal(existsSync(file("signals")), false, "the job gets no signal");
  assert.equal(isRunning(jobPid), true, "the job runs on");
}

test(
  "a normal end of a --shell chain sends a recorded background process no signal",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = recordedJobFixture(t);
    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
      cwd: fixture.dir,
      encoding: "utf8",
      timeout: FIXTURE_DEADLINE_MS,
      env: fixture.env,
    });
    assert.equal(result.status, 0, result.stderr);
    await assertJobLeftAlone(fixture);
  },
);

test(
  "a --shell chain that exits 130 by itself leaves its background process running",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = recordedJobFixture(t, "exit 130");
    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
      cwd: fixture.dir,
      encoding: "utf8",
      timeout: FIXTURE_DEADLINE_MS,
      env: fixture.env,
    });
    assert.equal(result.status, 130, result.stderr);
    await assertJobLeftAlone(fixture);
  },
);

/**
 * A folder for a run of the wrapper on a new terminal, or null after skipping `t` where none can
 * be had. A process that writes its number to `pid-{name}` there is checked and cleaned up by name.
 * The terminal's session leader ignores INT and outlives the wrapper, so the wrapper's exit does
 * not hang up the terminal and hide a process that it left running.
 */
function terminalFixture(t) {
  // `python3` gives a real terminal on Linux and macOS alike; `script` differs between the two.
  const probe = rawSpawnSync("python3", ["-c", "import os, pty; os.waitstatus_to_exitcode"]);
  if (probe.status !== 0) {
    t.skip(`no pseudo-terminal: python3 3.9 or later with pty is missing on ${process.platform}`);
    return null;
  }
  const base = resolve("tmp");
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(join(base, "awake-tty-"));
  const file = (name) => join(dir, name);
  // Types Ctrl-C at the terminal once a byte arrives on stdin.
  writeFileSync(
    file("terminal.py"),
    [
      "import os, pty, select, signal, subprocess, sys, time",
      "def receipt(name, value):",
      "    target = os.path.join(os.path.dirname(os.path.abspath(__file__)), name)",
      "    with open(target + '.tmp', 'w') as out:",
      "        out.write(str(value))",
      "    os.rename(target + '.tmp', target)",
      "pid, terminal = pty.fork()",
      "if pid == 0:",
      "    signal.signal(signal.SIGINT, signal.SIG_IGN)",
      "    default = lambda: signal.signal(signal.SIGINT, signal.SIG_DFL)",
      "    code = subprocess.Popen(sys.argv[1:], preexec_fn=default).wait()",
      "    receipt('status', code if code >= 0 else 128 - code)",
      "    time.sleep(30)",
      "    os._exit(0)",
      "receipt('leader', pid)",
      "watched = [0, terminal]",
      "while True:",
      "    ready = select.select(watched, [], [], 0.02)[0]",
      "    if 0 in ready:",
      "        if os.read(0, 1):",
      "            os.write(terminal, bytes([3]))",
      "        else:",
      "            watched.remove(0)",
      "    if terminal in ready:",
      "        try:",
      "            output = os.read(terminal, 4096)",
      "        except OSError:",
      "            output = b''",
      "        if output:",
      "            os.write(1, output)",
      "        else:",
      "            watched.remove(terminal)",
      "    if os.waitpid(pid, os.WNOHANG)[0]:",
      "        sys.exit(0)",
      "",
    ].join("\n"),
  );
  const read = (name) => (existsSync(file(name)) ? readFileSync(file(name), "utf8") : null);
  const pidOf = (name) => Number(read(`pid-${name}`) ?? 0);
  let terminal;
  let closed;
  let output = "";
  let pressed = 0;
  t.after(async () => {
    const targets = [-Number(read("leader") ?? 0)];
    for (const entry of readdirSync(dir)) {
      if (entry.startsWith("pid-")) targets.push(Number(read(entry)));
    }
    for (const target of targets) {
      if (!target) continue;
      try {
        process.kill(target, "SIGKILL");
      } catch (error) {
        if (error.code !== "ESRCH") throw error;
      }
    }
    if (terminal) {
      terminal.kill("SIGKILL");
      await closed;
    }
    rmSync(dir, { recursive: true, force: true });
  });
  return {
    dir,
    file,
    read,
    pidOf,
    node: (name) => `${quote(process.execPath)} ${quote(file(name))}`,
    output: () => output,
    /** Run the wrapper with `--shell chain` in the folder, as the terminal's foreground job. */
    start(chain, env = process.env) {
      terminal = spawn(
        "python3",
        [file("terminal.py"), process.execPath, script, "--shell", chain],
        { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] },
      );
      for (const stream of [terminal.stdout, terminal.stderr])
        stream.on("data", (chunk) => (output = (output + chunk).slice(-4096)));
      closed = once(terminal, "close");
    },
    press() {
      pressed = Date.now();
      terminal.stdin.write("c");
    },
    sincePress: () => Date.now() - pressed,
    /** The wrapper's exit status, or a note that it still waits `ms` after the Ctrl-C. */
    async exit(ms) {
      while (read("status") === null) {
        if (Date.now() >= pressed + ms) return `still waiting after ${ms} ms`;
        await delay(20);
      }
      return Number(read("status"));
    },
  };
}

/** Wait for every one of `cases`, run side by side, and report all that failed. */
async function settleAll(cases) {
  const results = await Promise.allSettled(cases);
  const failures = results.filter((result) => result.status === "rejected");
  assert.equal(failures.length, 0, failures.map((result) => result.reason.message).join("\n"));
}

// Exit 130 after a Ctrl-C that left a process behind: the limit allows the 5 seconds that such a
// process has to end by itself, and a margin.
async function assertExit130(fixture, label = "") {
  const code = await fixture.exit(8000);
  assert.equal(code, 130, `${label}\n${fixture.output()}`);
}

// As `assertExit130`, where the process left behind must also have had its 5 seconds.
async function assertLateExit(fixture, label) {
  await assertExit130(fixture, label);
  const waited = fixture.sincePress();
  assert.ok(waited >= 4500, `the leftover process was stopped after only ${waited} ms`);
}

// Start `chain`, which writes `pid-job` and `pid-fg`, press Ctrl-C and see both processes end.
async function assertLeftoverStopped(
  fixture,
  chain,
  assertExit = assertExit130,
  press = () => fixture.press(),
) {
  const { pidOf } = fixture;
  fixture.start(chain);
  await until(() => pidOf("job") > 0 && pidOf("fg") > 0, `both processes of ${chain}`);
  const jobPid = pidOf("job");
  const fgPid = pidOf("fg");
  // Time for the wrapper to record the job while its parent is still there.
  await delay(1500);

  await press(fixture);
  await assertExit(fixture, chain);

  await until(() => !isRunning(jobPid) && !isRunning(fgPid), `nothing left running of ${chain}`);
}

// A command that records its number and then runs until a signal or its own end.
const lingerScript = (name) => `
  const fs = require("node:fs");
  const path = require("node:path");
  fs.writeFileSync(path.join(__dirname, "pid-${name}"), String(process.pid));
  setTimeout(() => process.exit(0), 60000);
`;

// Detached helpers, each logging the signals it gets to `signals-{name}` and ending 300 ms after
// the first, so a second signal would show. The starter stays long enough for the wrapper to
// record them, then leaves them behind.
function writeDetachedHelpers(fixture, names) {
  writeFileSync(
    fixture.file("helper.cjs"),
    `
    const fs = require("node:fs");
    const path = require("node:path");
    const name = process.argv[2];
    let ending = false;
    for (const signal of ["SIGINT", "SIGTERM"])
      process.on(signal, () => {
        fs.appendFileSync(path.join(__dirname, "signals-" + name), signal + "\\n");
        if (!ending) setTimeout(() => process.exit(0), 300);
        ending = true;
      });
    fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
    setTimeout(() => process.exit(0), 25000);
  `,
  );
  writeFileSync(
    fixture.file("starter.cjs"),
    `
    const fs = require("node:fs");
    const path = require("node:path");
    const { spawn } = require("node:child_process");
    const names = ${JSON.stringify(names)};
    for (const name of names)
      spawn(process.execPath, [path.join(__dirname, "helper.cjs"), name], {
        detached: true,
        stdio: "ignore",
      }).unref();
    const wait = setInterval(() => {
      if (!names.every((name) => fs.existsSync(path.join(__dirname, "pid-" + name)))) return;
      clearInterval(wait);
      setTimeout(() => {}, 1500);
    }, 20);
  `,
  );
}

test(
  "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, read, pidOf, node } = fixture;
    writeDetachedHelpers(fixture, ["helper"]);
    // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
    writeFileSync(
      file("stayer.cjs"),
      `
      const fs = require("node:fs");
      const path = require("node:path");
      let interrupts = 0;
      process.on("SIGINT", () => {
        fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
        setTimeout(() => process.exit(130), 300);
      });
      fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
      setTimeout(() => process.exit(0), 60000);
    `,
    );
    fixture.start(
      `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
    );
    await until(() => pidOf("helper") > 0, "the detached helper");
    await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
    const helperPid = pidOf("helper");
    const stayerPid = pidOf("stayer");

    fixture.press();
    await assertLateExit(fixture);

    assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
    assert.equal(read("interrupts"), "1", "INT reaches its own group once");
    assert.equal(existsSync(file("later")), false);
    await until(() => !isRunning(helperPid), "helper exit");
    assert.equal(isRunning(stayerPid), false);
  },
);

test(
  "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, read, pidOf, node } = fixture;
    // Ignores INT, counts each TERM and lives on for 300 ms after the first.
    writeFileSync(
      file("job.cjs"),
      `
      const fs = require("node:fs");
      const path = require("node:path");
      let terms = 0;
      process.on("SIGINT", () => {});
      process.on("SIGTERM", () => {
        fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
        if (terms === 1) setTimeout(() => process.exit(0), 300);
      });
      fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
      setTimeout(() => process.exit(0), 25000);
    `,
    );
    writeFileSync(file("fg.cjs"), lingerScript("fg"));
    writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
    fixture.start("sh nested.sh");
    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
    const jobPid = pidOf("job");
    const fgPid = pidOf("fg");
    // Time for the wrapper to record the job while its parent is still there.
    await delay(1500);

    fixture.press();
    await assertLateExit(fixture);

    assert.equal(read("terms"), "1", "the job gets one TERM");
    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
  },
);

test(
  "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { pidOf } = fixture;
    fixture.start("sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'");
    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
    const jobPid = pidOf("job");
    const fgPid = pidOf("fg");
    await delay(1500);

    fixture.press();
    await assertLateExit(fixture);

    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
  },
);

// A command that needs 2 seconds of cleanup after INT, and records any TERM it gets meanwhile.
const cleanupScript = `
  const fs = require("node:fs");
  const path = require("node:path");
  const file = (name) => path.join(__dirname, name);
  let interrupted = false;
  let terms = 0;
  process.on("SIGTERM", () => fs.writeFileSync(file("terms"), String(++terms)));
  process.on("SIGINT", () => {
    if (interrupted) return;
    interrupted = true;
    setTimeout(() => {
      fs.writeFileSync(file("finished"), "done");
      process.exit(0);
    }, 2000);
  });
  fs.writeFileSync(file("pid-clean"), String(process.pid));
  setTimeout(() => process.exit(0), 25000);
`;

async function assertCleanupFinishes(fixture, chain, env) {
  const { file, read, pidOf } = fixture;
  writeFileSync(file("clean.cjs"), cleanupScript);
  fixture.start(chain, env);
  await until(() => pidOf("clean") > 0, `the command to clean up in ${chain}`);
  const cleanPid = pidOf("clean");
  await delay(1500);

  fixture.press();
  const code = await fixture.exit(6000);

  assert.equal(code, 130, `${chain}\n${fixture.output()}`);
  assert.equal(read("terms"), null, `no TERM during the cleanup in ${chain}`);
  assert.equal(read("finished"), "done", `the cleanup finishes before the exit in ${chain}`);
  assert.equal(existsSync(file("later")), false);
  await until(() => !isRunning(cleanPid), "cleanup command exit");
}

test(
  "a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const direct = terminalFixture(t);
    if (!direct) return;
    const nested = terminalFixture(t);
    writeFileSync(nested.file("nested.sh"), `${nested.node("clean.cjs")}\necho after > after\n`);
    await settleAll([
      assertCleanupFinishes(direct, `${direct.node("clean.cjs")}; echo later > later`),
      assertCleanupFinishes(nested, "sh nested.sh; echo later > later"),
    ]);
  },
);

test(
  "a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    writeFileSync(
      fixture.file("package.json"),
      JSON.stringify({ private: true, scripts: { clean: "node clean.cjs" } }),
    );
    const env = { ...process.env, npm_config_verify_deps_before_run: "false" };
    if (rawSpawnSync("pnpm", ["--version"], { cwd: fixture.dir, env }).status !== 0) {
      t.skip("pnpm is missing, so the case through `pnpm run` cannot run");
      return;
    }
    await assertCleanupFinishes(fixture, "pnpm run clean; echo later > later", env);
  },
);

test(
  "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, read, pidOf, node } = fixture;
    // Needs 2 seconds of cleanup after INT, and logs every signal it gets meanwhile.
    writeFileSync(
      file("worker.cjs"),
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const file = (name) => path.join(__dirname, name);
      let cleaning = false;
      process.on("SIGTERM", () => fs.appendFileSync(file("signals"), "SIGTERM\\n"));
      process.on("SIGINT", () => {
        fs.appendFileSync(file("signals"), "SIGINT\\n");
        if (cleaning) return;
        cleaning = true;
        setTimeout(() => {
          fs.writeFileSync(file("finished"), "done");
          process.exit(0);
        }, 2000);
      });
      fs.writeFileSync(file("pid-worker"), String(process.pid));
      setTimeout(() => process.exit(0), 25000);
    `,
    );
    // Starts the worker in its own group, and exits 300 ms after its INT.
    writeFileSync(
      file("runner.cjs"),
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const { spawn } = require("node:child_process");
      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
      spawn(process.execPath, [path.join(__dirname, "worker.cjs")], { stdio: "inherit" });
      fs.writeFileSync(path.join(__dirname, "pid-runner"), String(process.pid));
      setTimeout(() => process.exit(0), 60000);
    `,
    );
    fixture.start(`${node("runner.cjs")}; echo later > ${quote(file("later"))}`);
    await until(() => pidOf("runner") > 0 && pidOf("worker") > 0, "the runner and its worker");
    const workerPid = pidOf("worker");
    // Time for the wrapper to record the worker while its parent is still there.
    await delay(1500);

    fixture.press();
    const code = await fixture.exit(6000);

    assert.equal(code, 130, fixture.output());
    assert.equal(read("finished"), "done", "the cleanup finishes before the exit");
    assert.equal(read("signals"), "SIGINT\n", "one INT and no TERM during the cleanup");
    assert.equal(existsSync(file("later")), false);
    await until(() => !isRunning(workerPid), "worker exit");
  },
);

test(
  "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    // The job's parent becomes `sleep 60`, which `exec` puts in the script's place.
    writeFileSync(
      fixture.file("nested.sh"),
      "sleep 25 &\necho $! > pid-job\necho $$ > pid-fg\nexec sleep 60\n",
    );
    await assertLeftoverStopped(fixture, "sh nested.sh", assertLateExit);
  },
);

test(
  "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, node } = fixture;
    writeFileSync(file("fg.cjs"), lingerScript("fg"));
    writeFileSync(file("nested.sh"), `${node("clean.cjs")} &\n${node("fg.cjs")}\n`);
    await assertCleanupFinishes(fixture, "sh nested.sh; echo later > later");
  },
);

test(
  "a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    // Both may replace themselves with the last command of `-c`, depending on their version.
    const shell = ["dash", "zsh"].find((name) => rawSpawnSync(name, ["-c", ":"]).status === 0);
    if (!shell) {
      t.skip("dash and zsh are both missing, so the case through `-c` cannot run");
      return;
    }
    const fixture = terminalFixture(t);
    if (!fixture) return;
    await assertLeftoverStopped(
      fixture,
      `${shell} -c 'sleep 25 & echo $! > pid-job; echo $$ > pid-fg; sleep 60'`,
    );
  },
);

test(
  "a Ctrl-C at a terminal still stops a background job when the wrapper is held up",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const direct = terminalFixture(t);
    if (!direct) return;
    const nested = terminalFixture(t);
    const job = "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'";
    writeFileSync(nested.file("nested.sh"), `${job}\n`);
    // Stopped before the Ctrl-C, the wrapper handles it only after the chain has closed.
    const holdUp = async (fixture) => {
      // The chain's parent is the wrapper.
      const wrapperPid = fixture.pidOf("wrapper");
      process.kill(wrapperPid, "SIGSTOP");
      fixture.press();
      await delay(300);
      process.kill(wrapperPid, "SIGCONT");
    };
    await settleAll([
      assertLeftoverStopped(direct, `echo $PPID > pid-wrapper; ${job}`, assertExit130, holdUp),
      assertLeftoverStopped(
        nested,
        "echo $PPID > pid-wrapper; sh nested.sh",
        assertExit130,
        holdUp,
      ),
    ]);
  },
);

test(
  "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, read, pidOf, node } = fixture;
    // Run as `program`, it starts itself once more as `child`, in the same group. Each does nothing
    // on INT, logs each TERM and ends 300 ms after the first, so a second TERM would show.
    writeFileSync(
      file("background.cjs"),
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const { spawn } = require("node:child_process");
      const name = process.argv[2] || "program";
      let ending = false;
      process.on("SIGINT", () => {});
      process.on("SIGTERM", () => {
        fs.appendFileSync(path.join(__dirname, "signals-" + name), "SIGTERM\\n");
        if (!ending) setTimeout(() => process.exit(0), 300);
        ending = true;
      });
      if (name === "program") spawn(process.execPath, [__filename, "child"], { stdio: "inherit" });
      fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
      setTimeout(() => process.exit(0), 25000);
    `,
    );
    writeFileSync(file("fg.cjs"), lingerScript("fg"));
    fixture.start(
      `${node("background.cjs")} & ${node("fg.cjs")}; echo later > ${quote(file("later"))}`,
    );
    await until(
      () => ["program", "child", "fg"].every((name) => pidOf(name) > 0),
      "the background program, its child and the command after it",
    );
    const pids = ["program", "child", "fg"].map(pidOf);
    // Time for the wrapper to record the child while its parent is still there.
    await delay(1500);

    fixture.press();
    await assertLateExit(fixture);

    assert.equal(read("signals-program"), "SIGTERM\n", "one TERM for the background program");
    assert.equal(read("signals-child"), "SIGTERM\n", "one TERM for its child");
    assert.equal(existsSync(file("later")), false);
    await until(() => pids.every((pid) => !isRunning(pid)), "no process left running");
  },
);

test(
  "a Ctrl-C at a terminal sends a reused process number no signal",
  { skip: process.platform === "win32", timeout: 12000 },
  async (t) => {
    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
      encoding: "utf8",
    }).stdout.trim();
    assert.ok(realPs, "the fixture needs a ps to stand behind");
    const fixture = terminalFixture(t);
    if (!fixture) return;
    const { file, read, pidOf, node } = fixture;
    writeDetachedHelpers(fixture, ["kept", "reused"]);
    writeFileSync(file("stayer.cjs"), lingerScript("stayer"));
    // Only the wrapper gets this `ps`. Once `reused-pid` exists, it lists that number with another
    // start time, as it would for a new process that was given the number of a recorded one.
    const bin = file("bin");
    mkdirSync(bin);
    writeFileSync(
      join(bin, "ps"),
      [
        "#!/bin/sh",
        `flag=${quote(file("reused-pid"))}`,
        `[ -e "$flag" ] || exec ${quote(realPs)} "$@"`,
        `${quote(realPs)} "$@" | awk -v pid="$(cat "$flag")" '$1 == pid { $NF = "1999" } { print }'`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    fixture.start(`${node("starter.cjs")}; ${node("stayer.cjs")}`, {
      ...process.env,
      PATH: `${bin}:${process.env.PATH}`,
    });
    await until(() => pidOf("kept") > 0 && pidOf("reused") > 0, "both detached helpers");
    await until(() => pidOf("stayer") > 0, "the command after the helpers' starter");
    const reusedPid = pidOf("reused");
    writeFileSync(file("reused-pid"), String(reusedPid));

    fixture.press();
    const code = await fixture.exit(8000);

    assert.equal(code, 130, fixture.output());
    // The unchanged helper got a signal, so both were in the wrapper's record.
    assert.match(read("signals-kept") ?? "", /^SIG(INT|TERM)\n$/);
    await delay(300);
    assert.equal(read("signals-reused"), null);
    assert.equal(isRunning(reusedPid), true, "the reused number's process is left alone");
  },
);

test("--hold-s and --grace-s need whole numbers", () => {
  for (const args of [
    ["--hold-s", "abc", "--", "true"],
    ["--hold-s", "0", "--", "true"],
    ["--hold-s", "5", "--grace-s", "-1", "--", "true"],
    ["--hold-s", "5", "--pass-fds", "1", "--", "true"],
  ]) {
    const result = spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
    assert.equal(result.status, 2, args.join(" "));
    assert.match(result.stderr, /--hold-s/);
  }
});

test("non-macOS platform selection runs commands without sleep prevention", async () => {
  const { runAwake } = await import("./bkit-test-awake.mjs");
  for (const platform of ["linux", "win32"]) {
    assert.equal(await runAwake(process.execPath, ["-e", "process.exit(17)"], platform), 17);
  }
});

test(
  "hard timeout escalation reaches a command that ignores TERM",
  { skip: process.platform === "win32" },
  async () => {
    const child = spawn(
      process.execPath,
      [
        script,
        process.execPath,
        "-e",
        'process.on("SIGTERM", () => {}); console.log(String(process.pid)); setInterval(() => {}, 1000)',
      ],
      {
        detached: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: { ...process.env, FORCE_COLOR: "1" },
      },
    );
    const exited = once(child, "exit");
    const [data] = await once(child.stdout, "data");
    const pid = Number(data.toString().trim());
    assert.ok(pid > 0);
    process.kill(-child.pid, "SIGTERM");
    await new Promise((resolve) => setTimeout(resolve, 100));
    process.kill(-child.pid, "SIGKILL");
    await exited;
    for (let attempt = 0; attempt < 40 && isRunning(pid); attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    const alive = isRunning(pid);
    if (alive) process.kill(pid, "SIGKILL");
    child.stdout.destroy();
    child.stderr.destroy();
    assert.equal(alive, false, "a hard timeout must kill the test command too");
  },
);

test(
  "forwards POSIX cancellation to the command and releases the assertion",
  { skip: process.platform === "win32" },
  async () => {
    const child = spawn(
      process.execPath,
      [
        script,
        process.execPath,
        "-e",
        "console.log(String(process.pid)); setInterval(() => {}, 1000)",
      ],
      { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, FORCE_COLOR: "1" } },
    );
    const closed = once(child, "close");
    const [data] = await once(child.stdout, "data");
    const pid = Number(data.toString().trim());
    assert.ok(pid > 0);
    child.kill("SIGTERM");
    const [code] = await closed;
    assert.equal(code, 143);
    assert.equal(isRunning(pid), false);
  },
);

test(
  "holds a real macOS assertion only while the command runs",
  { skip: process.platform !== "darwin" },
  () => {
    const probe = `
    const { execFileSync } = require("node:child_process");
    const pid = Number(execFileSync("pgrep", ["-P", String(process.ppid), "caffeinate"], {encoding:"utf8"}).trim());
    const command = execFileSync("ps", ["-p", String(pid), "-o", "command="], {encoding:"utf8"});
    console.log(JSON.stringify({pid, command, owner:process.ppid}));
  `;
    const result = spawnSync(process.execPath, [script, process.execPath, "-e", probe], {
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const { pid, command, owner } = JSON.parse(result.stdout);
    assert.match(command, new RegExp("caffeinate -is -w " + owner));
    assert.equal(isRunning(pid), false);
  },
);

test(
  "worker-thread test timeout cleans up nested detached processes and temp directories",
  { skip: process.platform === "win32", timeout: 15000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-worker-timeout-"));
    const receipt = join(dir, "inner-fixture.json");
    const diagnosticsReceipt = join(dir, "diagnostics-dir.txt");
    const preload = join(dir, "worker-timeout.cjs");
    t.after(async () => {
      if (existsSync(receipt)) {
        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
          readFileSync(receipt, "utf8"),
        );
        for (const target of [
          wrapperPid ? -wrapperPid : null,
          wrapperPid,
          workerPid,
          caffeinatePid,
        ]) {
          if (!target) continue;
          try {
            process.kill(target, "SIGKILL");
          } catch (error) {
            if (error.code !== "ESRCH") throw error;
          }
        }
        for (
          let attempt = 0;
          attempt < 50 &&
          ((wrapperPid && isRunning(wrapperPid)) ||
            (workerPid && isRunning(workerPid)) ||
            (caffeinatePid && isRunning(caffeinatePid)));
          attempt++
        ) {
          await delay(20);
        }
        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
      }
      if (existsSync(diagnosticsReceipt)) {
        const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
        if (diagnosticsDir) rmSync(diagnosticsDir, { recursive: true, force: true });
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      preload,
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const cp = require("node:child_process");
      const nt = require("node:test");
      const { isMainThread } = require("node:worker_threads");
      const { syncBuiltinESMExports } = require("node:module");
      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
      const hasInnerPattern =
        process.argv.includes(innerPattern) || process.execArgv.includes(innerPattern);
      const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
        arg.startsWith("--test-name-pattern"),
      );
      const origMkdtempSync = fs.mkdtempSync;
      fs.mkdtempSync = function (prefix, ...rest) {
        const created = origMkdtempSync.call(this, prefix, ...rest);
        if (String(prefix).includes("awake-diagnostics-")) {
          fs.writeFileSync(${JSON.stringify(diagnosticsReceipt)}, created);
        }
        return created;
      };
      const origSpawnSync = cp.spawnSync;
      cp.spawnSync = function (command, args, options) {
        if (Array.isArray(args) && args.includes(innerPattern)) {
          return origSpawnSync.call(this, command, args, { ...options, timeout: 2800 });
        }
        return origSpawnSync.call(this, command, args, options);
      };
      if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
        const origTest = nt.test;
        nt.test = function (name, options, fn) {
          if (typeof options === "function") return nt.test(name, undefined, options);
          if (name !== "cancellation fixture reports captured wrapper diagnostics on failure") {
            return Promise.resolve();
          }
          return origTest.call(this, name, { ...options, timeout: 1600 }, fn);
        };
      }
      if (hasInnerPattern) {
        let slow = false;
        const origSetTimeout = globalThis.setTimeout;
        globalThis.setTimeout = function (fn, ms, ...args) {
          return origSetTimeout.call(this, fn, slow && ms === 20 ? 45 : ms, ...args);
        };
        const origSpawn = cp.spawn;
        cp.spawn = function (command, args, options) {
          const child = origSpawn.call(this, command, args, options);
          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
            const cancelDir = options?.env?.TMPDIR ?? null;
            const origKill = child.kill;
            child.kill = function (signal) {
              if (signal === "SIGHUP" && cancelDir) {
                const workerPid = JSON.parse(
                  fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
                ).pid;
                const caffeinate =
                  process.platform === "darwin"
                    ? Number(
                        origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
                          encoding: "utf8",
                        }).stdout.trim(),
                      ) || null
                    : null;
                const tmp = ${JSON.stringify(`${receipt}.tmp`)};
                fs.writeFileSync(
                  tmp,
                  JSON.stringify({
                    wrapperPid: child.pid,
                    workerPid,
                    caffeinatePid: caffeinate,
                    cancelDir,
                  }),
                );
                fs.renameSync(tmp, ${JSON.stringify(receipt)});
                slow = true;
              }
              return origKill.call(this, signal);
            };
          }
          return child;
        };
      }
      syncBuiltinESMExports();
    `,
    );
    const result = spawnSync(process.execPath, ["--test", fileURLToPath(import.meta.url)], {
      cwd: dir,
      encoding: "utf8",
      timeout: 12000,
      maxBuffer: 256 * 1024,
      env: {
        ...process.env,
        NODE_TEST_CONTEXT: undefined,
        NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
      },
    });
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.notEqual(result.status, 0, output);
    assert.equal(
      existsSync(diagnosticsReceipt),
      true,
      `diagnostics directory must be created\n${output}`,
    );
    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
    const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
      readFileSync(receipt, "utf8"),
    );
    assert.equal(
      isRunning(wrapperPid),
      false,
      "detached wrapper must be cleaned up on worker timeout",
    );
    assert.equal(isRunning(workerPid), false, "worker must be cleaned up on worker timeout");
    if (caffeinatePid) {
      assert.equal(
        isRunning(caffeinatePid),
        false,
        "sleep assertion must be cleaned up on worker timeout",
      );
    }
    assert.equal(
      existsSync(cancelDir),
      false,
      "inner awake-cancel directory must be removed on worker timeout",
    );
    assert.equal(
      existsSync(diagnosticsDir),
      false,
      "outer awake-diagnostics directory must be removed on worker timeout",
    );
  },
);

test(
  "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow",
  { skip: process.platform === "win32", timeout: 15000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-queued-timeout-"));
    const receiptsFile = join(dir, "spawned-fixtures.jsonl");
    const preload = join(dir, "slow-siblings.cjs");
    t.after(async () => {
      if (existsSync(receiptsFile)) {
        const rows = readFileSync(receiptsFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line));
        for (const { wrapperPid, cancelDir } of rows) {
          const ready = cancelDir ? join(cancelDir, "ready") : null;
          const workerPid =
            ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
          const caffeinatePid =
            process.platform === "darwin" && wrapperPid
              ? Number(
                  rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
                    encoding: "utf8",
                  }).stdout.trim(),
                ) || null
              : null;
          for (const target of [
            wrapperPid ? -wrapperPid : null,
            wrapperPid,
            workerPid,
            caffeinatePid,
          ]) {
            if (!target) continue;
            try {
              process.kill(target, "SIGKILL");
            } catch (error) {
              if (error.code !== "ESRCH") throw error;
            }
          }
          for (
            let attempt = 0;
            attempt < 50 &&
            ((wrapperPid && isRunning(wrapperPid)) ||
              (workerPid && isRunning(workerPid)) ||
              (caffeinatePid && isRunning(caffeinatePid)));
            attempt++
          ) {
            await delay(20);
          }
          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
        }
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      preload,
      `
      const fs = require("node:fs");
      const cp = require("node:child_process");
      const nt = require("node:test");
      const { isMainThread } = require("node:worker_threads");
      const { syncBuiltinESMExports } = require("node:module");
      if (process.argv[1]?.endsWith("worker.cjs")) {
        const origExit = process.exit;
        process.exit = function (code) {
          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1150);
          return origExit.call(this, code);
        };
      } else {
        const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
          arg.startsWith("--test-name-pattern"),
        );
        const origSpawn = cp.spawn;
        cp.spawn = function (command, args, options) {
          const child = origSpawn.call(this, command, args, options);
          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
            fs.appendFileSync(
              ${JSON.stringify(receiptsFile)},
              JSON.stringify({
                wrapperPid: child.pid,
                cancelDir: options?.env?.TMPDIR ?? null,
              }) + "\\n",
            );
          }
          return child;
        };
        if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
          const selected = new Set([
            "direct cancellation waits for SIGTERM cleanup",
            "direct cancellation waits for SIGINT cleanup",
            "direct cancellation waits for SIGHUP cleanup",
          ]);
          const origTest = nt.test;
          nt.test = function (name, options, fn) {
            if (typeof options === "function") return nt.test(name, undefined, options);
            if (!selected.has(name)) return Promise.resolve();
            return origTest.call(this, name, { ...options, timeout: 2500 }, fn);
          };
        }
        syncBuiltinESMExports();
      }
    `,
    );
    const result = spawnSync(
      process.execPath,
      ["--test", "--test-reporter=spec", fileURLToPath(import.meta.url)],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 12000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.equal(result.status, 0, output);
    const receipts = existsSync(receiptsFile)
      ? readFileSync(receiptsFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line))
      : [];
    assert.equal(receipts.length, 3, output);
    assert.match(output, /direct cancellation waits for SIGTERM cleanup/);
    assert.match(output, /direct cancellation waits for SIGINT cleanup/);
    assert.match(output, /direct cancellation waits for SIGHUP cleanup/);
  },
);

test(
  "nested cancellation teardown does not signal exited wrapper pids after clean inner completion",
  { skip: process.platform === "win32", timeout: 15000 },
  async (t) => {
    const base = resolve("tmp");
    mkdirSync(base, { recursive: true });
    const dir = mkdtempSync(join(base, "awake-clean-teardown-"));
    const spawnedFile = join(dir, "spawned-wrappers.jsonl");
    const closedFile = join(dir, "closed-wrappers.jsonl");
    const postInnerFile = join(dir, "post-inner.json");
    const killsFile = join(dir, "exited-kills.jsonl");
    const preload = join(dir, "observe-teardown.cjs");
    t.after(async () => {
      if (existsSync(spawnedFile)) {
        const rows = readFileSync(spawnedFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line));
        for (const { wrapperPid, cancelDir } of rows) {
          for (const target of [wrapperPid ? -wrapperPid : null, wrapperPid]) {
            if (!target) continue;
            try {
              process.kill(target, "SIGKILL");
            } catch (error) {
              if (error.code !== "ESRCH") throw error;
            }
          }
          for (let attempt = 0; attempt < 50 && wrapperPid && isRunning(wrapperPid); attempt++) {
            await delay(20);
          }
          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
        }
      }
      rmSync(dir, { recursive: true, force: true });
    });
    writeFileSync(
      preload,
      `
      const fs = require("node:fs");
      const path = require("node:path");
      const cp = require("node:child_process");
      const { syncBuiltinESMExports } = require("node:module");
      const outerPattern =
        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$";
      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
      const isOuter =
        (process.argv.includes(outerPattern) || process.execArgv.includes(outerPattern)) &&
        Boolean(process.env.NODE_TEST_CONTEXT);
      let diagnosticsDir = null;
      const snapshotReceipts = () => {
        const unclosedReceipts = [];
        if (diagnosticsDir && fs.existsSync(diagnosticsDir)) {
          for (const entry of fs.readdirSync(diagnosticsDir)) {
            if (!/^nested-fixture-\\d+\\.json$/.test(entry)) continue;
            const parsed = JSON.parse(fs.readFileSync(path.join(diagnosticsDir, entry), "utf8"));
            if (!parsed.closed) unclosedReceipts.push(entry);
          }
        }
        fs.writeFileSync(${JSON.stringify(postInnerFile)}, JSON.stringify({ unclosedReceipts }));
      };
      const origSpawn = cp.spawn;
      cp.spawn = function (command, args, options) {
        const child = origSpawn.call(this, command, args, options);
        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
          fs.appendFileSync(
            ${JSON.stringify(spawnedFile)},
            JSON.stringify({
              wrapperPid: child.pid,
              cancelDir: options?.env?.TMPDIR ?? null,
            }) + "\\n",
          );
          child.once("close", (code, signal) => {
            fs.appendFileSync(
              ${JSON.stringify(closedFile)},
              JSON.stringify({ wrapperPid: child.pid, code, signal }) + "\\n",
            );
          });
        } else if (isOuter && Array.isArray(args) && args.includes(innerPattern)) {
          child.once("close", snapshotReceipts);
        }
        return child;
      };
      if (isOuter) {
        const origMkdtempSync = fs.mkdtempSync;
        fs.mkdtempSync = function (prefix, ...rest) {
          const created = origMkdtempSync.call(this, prefix, ...rest);
          if (String(prefix).includes("awake-diagnostics-")) diagnosticsDir = created;
          return created;
        };
        const origSpawnSync = cp.spawnSync;
        cp.spawnSync = function (command, args, options) {
          const res = origSpawnSync.call(this, command, args, options);
          if (Array.isArray(args) && args.includes(innerPattern)) snapshotReceipts();
          return res;
        };
        const origKill = process.kill;
        process.kill = function (target, signal) {
          const numeric = Number(target);
          const absPid = Math.abs(numeric);
          if (
            signal &&
            signal !== 0 &&
            Number.isInteger(absPid) &&
            absPid > 0 &&
            fs.existsSync(${JSON.stringify(spawnedFile)})
          ) {
            const tracked = new Set(
              fs
                .readFileSync(${JSON.stringify(spawnedFile)}, "utf8")
                .split("\\n")
                .filter(Boolean)
                .map((line) => JSON.parse(line).wrapperPid),
            );
            if (tracked.has(absPid)) {
              let alive = true;
              try {
                origKill.call(process, absPid, 0);
              } catch (error) {
                if (error.code === "ESRCH") alive = false;
              }
              if (!alive) {
                fs.appendFileSync(
                  ${JSON.stringify(killsFile)},
                  JSON.stringify({ target: numeric, signal: String(signal) }) + "\\n",
                );
              }
            }
          }
          return origKill.call(process, target, signal);
        };
      }
      syncBuiltinESMExports();
    `,
    );
    const result = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$",
        fileURLToPath(import.meta.url),
      ],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 12000,
        maxBuffer: 256 * 1024,
        env: {
          ...process.env,
          NODE_TEST_CONTEXT: undefined,
          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
        },
      },
    );
    const output = result.stdout + result.stderr;
    assert.equal(result.error, undefined, output);
    assert.equal(result.status, 0, output);
    const spawnedWrappers = existsSync(spawnedFile)
      ? readFileSync(spawnedFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line))
      : [];
    const closedWrappers = existsSync(closedFile)
      ? readFileSync(closedFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line))
      : [];
    assert.equal(spawnedWrappers.length, 1, output);
    assert.equal(closedWrappers.length, 1, output);
    const exitedKills = existsSync(killsFile)
      ? readFileSync(killsFile, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line))
      : [];
    assert.deepEqual(exitedKills, [], "teardown must not signal already-exited wrapper pids");
    const postInner = existsSync(postInnerFile)
      ? JSON.parse(readFileSync(postInnerFile, "utf8"))
      : { unclosedReceipts: ["missing-post-inner-snapshot"] };
    assert.deepEqual(
      postInner.unclosedReceipts,
      [],
      "nested-fixture receipt must be cleared or marked closed on clean child close",
    );
  },
);
