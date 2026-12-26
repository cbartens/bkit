// Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
// Vitest reporter: one progress line a minute while the test files run, for example
//   [test:integration] 41 of 73 test files done, 0 failed, 6m elapsed
// Started by an AI agent, Vitest prints only failures until the run ends, so a hung run looks the
// same as a healthy one. CI runs get no line, because Vitest lists each finished file there.
// Setup: .bkit/templates.md § Test progress line.

const MINUTE_MS = 60_000;

export default class BkitVitestProgress {
  #write;
  #timer;
  #done = 0;
  #failed = 0;

  /** `write` takes each finished line; Vitest itself passes no such option. */
  constructor({ write = (line) => process.stdout.write(line) } = {}) {
    this.#write = write;
  }

  onTestRunStart(specifications) {
    clearInterval(this.#timer);
    if (process.env.CI === "true" || process.env.CI === "1") return;
    const label = process.env.npm_lifecycle_event || "vitest";
    const startedAt = Date.now();
    this.#done = 0;
    this.#failed = 0;
    this.#timer = setInterval(() => {
      const minutes = Math.round((Date.now() - startedAt) / MINUTE_MS);
      this.#write(
        `[${label}] ${this.#done} of ${specifications.length} test files done, ${this.#failed} failed, ${minutes}m elapsed\n`,
      );
    }, MINUTE_MS);
    // The timer never keeps a finished or crashed run alive.
    this.#timer.unref();
  }

  onTestModuleEnd(testModule) {
    this.#done += 1;
    if (testModule.state() === "failed") this.#failed += 1;
  }

  onTestRunEnd() {
    clearInterval(this.#timer);
  }
}
