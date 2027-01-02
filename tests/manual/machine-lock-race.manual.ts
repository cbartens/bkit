// tests/manual/machine-lock-race.manual.ts — many runs taking the local stack lock at the same
// moment on a cache folder that does not exist yet. Run by hand (see vitest.config.ts here).

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

const SCRIPT = path.resolve(
  import.meta.dirname,
  "../../.bkit/templates/scripts/ci/bkit-machine-lock.sh",
);

let tmp: string;
beforeEach(() => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lock-race-")));
});
afterEach(() => {
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
});

/** The caller's env without CI, the runtime markers and any lock it already holds, so each take is real. */
function raceEnv(cache: string, slots: number): NodeJS.ProcessEnv {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (/^(?:CI|BKIT_RUNTIME|CLAUDE_CODE_REMOTE|BKIT_LOCAL_STACK|LOCAL_STACK_LOCK_.*)$/.test(key))
      delete env[key];
  }
  // One slot each: the takers race to create the queue folder, then none waits for another.
  return {
    ...env,
    XDG_CACHE_HOME: cache,
    BKIT_TEST_SLOTS: String(slots),
    LOCAL_STACK_LOCK_WAIT_S: "60",
  };
}

describe("machine lock: first takes on a fresh cache", () => {
  it("concurrent first takes on a fresh cache exit 0 with no cannot-create refusal", () => {
    const rounds = 50;
    const takes = 16;
    const refused: string[] = [];
    for (let round = 0; round < rounds; round++) {
      const cache = path.join(tmp, `race-cache-${round}`);
      // One shell forks every taker back to back, so they reach the queue folder together.
      const burst = spawnSync(
        "bash",
        [
          "-c",
          `for i in $(seq ${takes}); do ( bash "${SCRIPT}" run race$i --lock tests -- true 2>"$XDG_CACHE_HOME.err$i"; echo $? >"$XDG_CACHE_HOME.st$i" ) & done; wait`,
        ],
        { env: raceEnv(cache, takes), cwd: process.cwd(), encoding: "utf8" },
      );
      expect(burst.error).toBeUndefined();
      for (let i = 1; i <= takes; i++) {
        const status = fs.readFileSync(`${cache}.st${i}`, "utf8").trim();
        const err = fs.readFileSync(`${cache}.err${i}`, "utf8").trim();
        if (status !== "0" || /cannot create|File exists/.test(err))
          refused.push(`round ${round} take ${i} exit ${status}: ${err}`);
      }
    }
    expect(refused).toEqual([]);
  });
});
