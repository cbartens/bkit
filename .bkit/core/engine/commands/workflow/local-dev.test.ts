// local-dev.test.ts — `syncLocalDev` against real temporary repos: a bare `origin`, a main
// checkout, and a second clone that advances `origin/dev`.

import { spawn, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import { createRequire } from "node:module";
import * as path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

import { afterEach, describe, expect, it, vi } from "vitest";

import { PACKAGE_RUNNER } from "../../shared/package-manager";
import { syncLocalDev } from "./local-dev";
import {
  GIT_TIMEOUT,
  REAL_GIT,
  commit,
  git,
  landOnDev,
  read,
  sha,
  stubBin,
  tmp,
  withBin,
  withOrigin,
  write,
} from "../../../../../vitest.branches-fixture";

// Set by one test each: the sync's own fetch then throws, as an unexpected error would; the
// install's time limit is then this many seconds.
const fault = vi.hoisted(() => ({
  fetchThrows: false,
  installTimeoutS: undefined as number | undefined,
}));

vi.mock("../../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
  const real: Record<string, number> = actual.TIMEOUTS;
  return {
    ...actual,
    TIMEOUTS: {
      ...actual.TIMEOUTS,
      get LOCAL_DEV_INSTALL_TIMEOUT_S() {
        return fault.installTimeoutS ?? real.LOCAL_DEV_INSTALL_TIMEOUT_S;
      },
    },
  };
});

vi.mock("../land", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../land")>();
  return {
    ...actual,
    fetchDev: (cwd: string) => {
      if (fault.fetchThrows) throw new Error("injected fetch fault");
      return actual.fetchDev(cwd);
    },
  };
});

afterEach(() => {
  fault.fetchThrows = false;
  fault.installTimeoutS = undefined;
  vi.unstubAllEnvs();
});

describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
  /** A clone whose main checkout is on `feat/1-x`, so `dev` is checked out nowhere. */
  function onFeature(name: string) {
    const repos = withOrigin(name);
    git(repos.clone, "checkout", "-q", "-b", "feat/1-x");
    return repos;
  }

  const devTip = (repo: string) => sha(repo, "refs/heads/dev");
  const branchOf = (repo: string) => git(repo, "branch", "--show-current").out;

  async function sync(root: string, o: Partial<Parameters<typeof syncLocalDev>[1]> = {}) {
    const logs: string[] = [];
    const result = await syncLocalDev(root, { runtimeDevPushes: true, ...o }, (m) => {
      logs.push(m);
    });
    return { ...result, logs: logs.join("\n") };
  }

  /** Puts a package runner on PATH that records its arguments and exits `code`. */
  function stubInstall(code: number): string {
    const record = path.join(tmp("install-record"), "argv");
    vi.stubEnv(
      "PATH",
      withBin(stubBin({ [PACKAGE_RUNNER]: `echo "$@" >> "${record}"\nexit ${code}` })),
    );
    return record;
  }

  it("equal: local dev matches origin/dev, nothing moves", async () => {
    const { clone } = onFeature("local-equal");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("equal");
    expect(r.ahead).toBe(0);
    expect(r.behind).toBe(0);
    expect(r.line).toContain(`Local dev: level with origin/dev (${before.slice(0, 7)}`);
    expect(devTip(clone)).toBe(before);
  });

  it("behind with the main checkout on another branch moves only the dev ref", async () => {
    const { origin, clone } = onFeature("local-ref-only");
    const head = sha(clone);
    landOnDev(origin, { "src.txt": "landed\n" });

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(r.line).toContain("Local dev: synced to origin/dev (");
    expect(devTip(clone)).toBe(devTip(origin));
    expect(branchOf(clone)).toBe("feat/1-x");
    expect(sha(clone)).toBe(head);
    expect(read(clone, "src.txt")).toBe("code v0\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("behind with the main checkout on dev fast-forwards and runs the frozen install", async () => {
    const { origin, clone } = withOrigin("local-on-dev");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    const record = stubInstall(0);

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(r.installed).toBe(true);
    expect(fs.readFileSync(record, "utf-8").trim()).toBe("install --frozen-lockfile");
    expect(branchOf(clone)).toBe("dev");
    expect(sha(clone)).toBe(devTip(origin));
    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
  });

  it("ahead: reports the count and a manual step, keeps local commits", async () => {
    const { clone } = withOrigin("local-ahead");
    commit(clone, { "one.txt": "1\n" }, "local one");
    commit(clone, { "two.txt": "2\n" }, "local two");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("ahead");
    expect(r.ahead).toBe(2);
    expect(r.behind).toBe(0);
    expect(r.line).toContain("2 ahead of origin/dev");
    expect(r.line).toContain("git log --oneline origin/dev..dev");
    expect(r.line).toContain("bring local dev level by hand");
    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
    expect(devTip(clone)).toBe(before);
  });

  it("divergent: reports both counts and never moves", async () => {
    const { origin, clone } = withOrigin("local-divergent");
    commit(clone, { "one.txt": "1\n" }, "local one");
    commit(clone, { "two.txt": "2\n" }, "local two");
    landOnDev(origin, { "src.txt": "landed\n" });
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("divergent");
    expect(r.ahead).toBe(2);
    expect(r.behind).toBe(1);
    expect(r.line).toContain("2 ahead / 1 behind origin/dev (divergent)");
    expect(r.line).toContain("git log --oneline origin/dev..dev");
    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
    expect(devTip(clone)).toBe(before);
  });

  it("a failed fetch reports unavailable: fetch-failed", async () => {
    const { clone } = withOrigin("local-fetch-failed");
    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "no-such-repo"));
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("unavailable");
    expect(r.reason).toBe("fetch-failed");
    expect(r.line).toContain("fetching origin/dev failed");
    expect(r.line).toContain("bkit branches sync-dev");
    expect(devTip(clone)).toBe(before);
  });

  it("an open close PR reports pending and fetches nothing", async () => {
    const { origin, clone } = withOrigin("local-pending");
    landOnDev(origin, { "src.txt": "landed\n" });
    const tracked = sha(clone, "origin/dev");
    const before = devTip(clone);

    const r = await sync(clone, { pendingPr: 123 });

    expect(r.state).toBe("pending");
    expect(r.reason).toBe("close-pr-open");
    expect(r.line).toContain("#123");
    expect(sha(clone, "origin/dev")).toBe(tracked);
    expect(devTip(clone)).toBe(before);
  });

  it("not-applicable for a runtime that cannot push dev and for a clone without local dev", async () => {
    const cloud = onFeature("local-cloud");
    landOnDev(cloud.origin, { "src.txt": "landed\n" });
    const tracked = sha(cloud.clone, "origin/dev");

    const noPush = await sync(cloud.clone, { runtimeDevPushes: false });

    expect(noPush.state).toBe("not-applicable");
    expect(noPush.reason).toBe("no-dev-push-runtime");
    expect(sha(cloud.clone, "origin/dev")).toBe(tracked);
    expect(devTip(cloud.clone)).toBe(tracked);

    const bare = onFeature("local-no-dev");
    expect(git(bare.clone, "branch", "-q", "-D", "dev").ok).toBe(true);

    const noDev = await sync(bare.clone);

    expect(noDev.state).toBe("not-applicable");
    expect(noDev.reason).toBe("no-local-dev");
    expect(git(bare.clone, "rev-parse", "-q", "--verify", "refs/heads/dev").ok).toBe(false);
  });

  it("targets the fetched origin/dev tip, not the landed SHA, and says the work landed", async () => {
    const { origin, clone } = onFeature("local-target");
    landOnDev(origin, { "src.txt": "our work\n" });
    const landed = devTip(origin);
    landOnDev(origin, { "src.txt": "a later landing\n" });

    const r = await sync(clone, { landed });

    expect(r.state).toBe("fast-forwarded");
    expect(devTip(clone)).toBe(devTip(origin));
    expect(devTip(clone)).not.toBe(landed);
    expect(r.line).toContain(`Your work landed on origin/dev (${landed.slice(0, 7)}`);
  });

  it("dev checked out in another worktree reports blocked: occupied", async () => {
    const { origin, clone } = onFeature("local-occupied");
    const other = path.join(tmp("local-occupied-wt"), "wt");
    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "landed\n" });
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("occupied");
    expect(r.line).toContain(`dev is checked out in ${other}`);
    expect(devTip(clone)).toBe(before);
    expect(read(other, "src.txt")).toBe("code v0\n");
    expect(git(other, "status", "--porcelain").out).toBe("");
  });

  it("an edit to a file the update changes reports blocked: edited-files and keeps the edit and index", async () => {
    const { origin, clone } = withOrigin("local-edited");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "staged edit\n");
    git(clone, "add", "src.txt");
    write(clone, "src.txt", "working edit\n");
    const index = git(clone, "ls-files", "-s").out;
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(r.line).toContain("an uncommitted or ignored file is in the way of the update");
    expect(devTip(clone)).toBe(before);
    expect(read(clone, "src.txt")).toBe("working edit\n");
    expect(git(clone, "ls-files", "-s").out).toBe(index);
  });

  it("an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte", async () => {
    const { origin, clone } = withOrigin("local-ignored");
    landOnDev(origin, { "new.txt": "from dev\n" });
    write(clone, ".git/info/exclude", "new.txt\n");
    write(clone, "new.txt", "mine\n");
    expect(git(clone, "check-ignore", "-q", "new.txt").ok).toBe(true);
    const before = devTip(clone);

    const r = await sync(clone);

    expect(read(clone, "new.txt")).toBe("mine\n");
    expect(devTip(clone)).toBe(before);
    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
  });

  it("merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing", async () => {
    const { origin, clone } = withOrigin("local-autostash-edit");
    git(clone, "config", "merge.autoStash", "true");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "my edit\n");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(read(clone, "src.txt")).toBe("my edit\n");
    expect(git(clone, "stash", "list").out).toBe("");
    expect(git(clone, "ls-files", "-u").out).toBe("");
    expect(devTip(clone)).toBe(before);
  });

  it("merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts", async () => {
    const { origin, clone } = withOrigin("local-autostash-unrelated");
    git(clone, "config", "merge.autoStash", "true");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "docs/testing.md", "my staged text\n");
    git(clone, "add", "docs/testing.md");
    write(clone, "docs/testing.md", "my unstaged text\n");

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(sha(clone)).toBe(devTip(origin));
    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged text");
    expect(read(clone, "docs/testing.md")).toBe("my unstaged text\n");
    expect(git(clone, "stash", "list").out).toBe("");
  });

  it("the occupied line says to put that checkout on another branch first", async () => {
    const { origin, clone } = onFeature("local-occupied-line");
    const other = path.join(tmp("local-occupied-line-wt"), "wt");
    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "landed\n" });

    const r = await sync(clone);

    expect(r.reason).toBe("occupied");
    expect(r.line).toBe(
      `Local dev: not moved — 1 behind; dev is checked out in ${other}. ` +
        "Run bkit branches sync-dev once that checkout is on another branch.",
    );
  });

  it("the edited-files lines say to move the file aside, never to commit it", async () => {
    const { origin, clone } = withOrigin("local-edited-lines");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "my edit\n");

    const plain = await sync(clone);
    const handover = await sync(clone, { routine: "failure-handover" });

    expect(plain.reason).toBe("edited-files");
    expect(plain.line).toBe(
      "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. " +
        "Move it aside, then run bkit branches sync-dev.",
    );
    expect(handover.reason).toBe("edited-files");
    expect(handover.line).toBe(
      "Local dev: not moved — the failure record's edits touch files the update changes " +
        "(expected after a failure handover on dev). Run bkit branches sync-dev once they are moved aside.",
    );
  });

  it("an untracked file at a path the update adds reports blocked: edited-files", async () => {
    const { origin, clone } = withOrigin("local-untracked");
    landOnDev(origin, { "new.txt": "from dev\n" });
    write(clone, "new.txt", "mine\n");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(read(clone, "new.txt")).toBe("mine\n");
    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
    expect(devTip(clone)).toBe(before);
  });

  it.each([
    ["ignored", "x\n"],
    ["untracked", ""],
  ])(
    "an %s file where the update needs a folder reports blocked: edited-files",
    async (kind, excluded) => {
      const { origin, clone } = withOrigin(`local-notdir-${kind}`);
      landOnDev(origin, { "x/y": "from dev\n" });
      write(clone, ".git/info/exclude", excluded);
      write(clone, "x", "mine\n");
      const before = devTip(clone);

      const r = await sync(clone);

      expect(read(clone, "x")).toBe("mine\n");
      expect(devTip(clone)).toBe(before);
      expect(r.state).toBe("blocked");
      expect(r.reason).toBe("edited-files");
    },
  );

  it("a staged change to a file the update changes is kept and named in the log", async () => {
    const { origin, clone } = withOrigin("local-staged-named");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "staged edit\n");
    git(clone, "add", "src.txt");
    write(clone, "docs/testing.md", "unrelated staged edit\n");
    git(clone, "add", "docs/testing.md");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.reason).toBe("edited-files");
    expect(r.logs).toContain("a staged change to a file the update changes is kept: src.txt");
    expect(r.logs).not.toContain("docs/testing.md");
    expect(git(clone, "show", ":src.txt").out).toBe("staged edit");
    expect(devTip(clone)).toBe(before);
  });

  it("an edit to an unrelated file still fast-forwards and keeps the edit", async () => {
    const { origin, clone } = withOrigin("local-unrelated-edit");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "docs/testing.md", "my edit\n");

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(sha(clone)).toBe(devTip(origin));
    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
    expect(read(clone, "docs/testing.md")).toBe("my edit\n");
    expect(git(clone, "diff", "--name-only").out).toBe("docs/testing.md");
  });

  it("a staged change to an unrelated file still fast-forwards and keeps the index", async () => {
    const { origin, clone } = withOrigin("local-unrelated-staged");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "docs/testing.md", "my staged edit\n");
    git(clone, "add", "docs/testing.md");

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(sha(clone)).toBe(devTip(origin));
    expect(git(clone, "diff", "--cached", "--name-only").out).toBe("docs/testing.md");
    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged edit");
  });

  it("a failed frozen install keeps fast-forwarded and names the re-run", async () => {
    const { origin, clone } = withOrigin("local-install-failed");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    stubInstall(1);

    const r = await sync(clone);

    expect(r.state).toBe("fast-forwarded");
    expect(r.installed).toBe(false);
    expect(r.line).toContain("the dependency install failed");
    expect(r.line).toContain(`${PACKAGE_RUNNER} install --frozen-lockfile`);
    expect(sha(clone)).toBe(devTip(origin));
    expect(fs.existsSync(path.join(clone, ".bkit/friction.jsonl"))).toBe(false);
  });

  it("an exception inside the sync reports unavailable: internal and does not throw", async () => {
    const { origin, clone } = onFeature("local-internal");
    landOnDev(origin, { "src.txt": "landed\n" });
    const before = devTip(clone);
    fault.fetchThrows = true;

    const r = await sync(clone);

    expect(r.state).toBe("unavailable");
    expect(r.reason).toBe("internal");
    expect(r.line).toContain("internal error");
    expect(r.logs).toContain("injected fetch fault");
    // The stack, not only the message.
    expect(r.logs).toMatch(/\n\s+at /);
    expect(devTip(clone)).toBe(before);
  });

  it("the routine debug-on-dev wording counts the run's replayed commits", async () => {
    const { origin, clone } = withOrigin("local-replayed");
    for (const n of ["1", "2", "3"]) commit(clone, { [`${n}.txt`]: `${n}\n` }, `fix ${n}`);
    landOnDev(origin, { "src.txt": "landed\n" });
    const before = devTip(clone);

    const r = await sync(clone, { replayedOwn: 3 });

    expect(r.state).toBe("divergent");
    expect(r.line).toContain("3 ahead / 1 behind origin/dev");
    expect(r.line).toContain("the 3 are this run's own commits");
    expect(r.line).toContain("expected after a debug run on dev");
    expect(r.line).toContain("git log --oneline origin/dev..dev");
    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
    expect(devTip(clone)).toBe(before);
  });

  it("the routine failure-handover wording for edited-files", async () => {
    const { origin, clone } = withOrigin("local-handover");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "record edit\n");

    const r = await sync(clone, { routine: "failure-handover" });

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(r.line).toContain("expected after a failure handover on dev");
    expect(r.line).toContain("bkit branches sync-dev");
    expect(read(clone, "src.txt")).toBe("record edit\n");
  });

  it("two concurrent syncs in one clone end level and never move dev backwards", async () => {
    const { origin, clone } = onFeature("local-concurrent");
    landOnDev(origin, { "src.txt": "first landing\n" });
    const first = devTip(origin);
    // A second landing, held on a side branch until both syncs are under way.
    const writer = path.join(tmp("local-concurrent-writer"), "clone");
    git(path.dirname(writer), "clone", "-q", "-b", "dev", origin, writer);
    commit(writer, { "src.txt": "second landing\n" }, "second landing");
    expect(git(writer, "push", "-q", "origin", "HEAD:refs/heads/next").ok).toBe(true);
    const second = sha(writer);

    // Just before the first sync moves `dev` (its fetch is done), the second landing reaches
    // origin's dev and a second sync runs to the end in its own process.
    const work = tmp("local-concurrent-work");
    const script = path.join(work, "second-sync.mjs");
    const moduleUrl = pathToFileURL(path.join(__dirname, "local-dev.ts")).href;
    fs.writeFileSync(
      script,
      `import { syncLocalDev } from ${JSON.stringify(moduleUrl)};\n` +
        `const r = await syncLocalDev(process.argv[2], { runtimeDevPushes: true }, () => {});\n` +
        `process.stdout.write(JSON.stringify(r));\n`,
    );
    const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
    const marker = path.join(work, "interleaved");
    const out = path.join(work, "second.json");
    const shim = [
      `case "$*" in`,
      `  "fetch "*" . "*":refs/heads/dev")`,
      `    if [ ! -e "${marker}" ]; then`,
      `      : > "${marker}"`,
      `      "${REAL_GIT}" --git-dir="${origin}" update-ref refs/heads/dev refs/heads/next`,
      `      "${process.execPath}" --import "${loader}" "${script}" "${clone}" > "${out}"`,
      `    fi ;;`,
      `esac`,
      `exec "${REAL_GIT}" "$@"`,
    ].join("\n");
    vi.stubEnv("PATH", withBin(stubBin({ git: shim })));

    const a = await sync(clone);

    expect(fs.existsSync(marker)).toBe(true);
    const b = JSON.parse(fs.readFileSync(out, "utf-8")) as { state: string };
    expect(b.state).toBe("fast-forwarded");
    expect(a.state).toBe("equal");
    expect(devTip(clone)).toBe(second);
    expect(devTip(clone)).not.toBe(first);
  });

  it("an index lock in the main checkout logs git's own error text and reports blocked: git-refused", async () => {
    const { origin, clone } = withOrigin("local-index-lock");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, ".git/index.lock", "");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("git-refused");
    expect(r.line).toBe(
      "Local dev: not moved — 1 behind; git refused the fast-forward. Run bkit branches sync-dev to see why.",
    );
    expect(devTip(clone)).toBe(before);
    expect(r.logs).toMatch(/local dev sync: git refused the fast-forward: [\s\S]*index\.lock/);
  });

  it("an edit in the way logs git's error text with the file name and reports blocked: edited-files", async () => {
    const { origin, clone } = withOrigin("local-edit-logged");
    landOnDev(origin, { "src.txt": "landed\n" });
    write(clone, "src.txt", "my edit\n");
    const before = devTip(clone);

    const r = await sync(clone);

    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(r.line).toBe(
      "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. " +
        "Move it aside, then run bkit branches sync-dev.",
    );
    expect(devTip(clone)).toBe(before);
    expect(read(clone, "src.txt")).toBe("my edit\n");
    expect(r.logs).toMatch(/local dev sync: git refused the fast-forward: [\s\S]*src\.txt/);
  });

  it("an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted", async () => {
    const { origin, clone } = withOrigin("local-deleted");
    landOnDev(origin, { "src.txt": "landed\n" });
    fs.rmSync(path.join(clone, "src.txt"));
    const before = devTip(clone);

    const r = await sync(clone);

    expect(fs.existsSync(path.join(clone, "src.txt"))).toBe(false);
    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(r.logs).toContain("src.txt");
    expect(devTip(clone)).toBe(before);

    // A deletion the update does not touch is no obstacle, and stays.
    const other = withOrigin("local-deleted-unrelated");
    landOnDev(other.origin, { "src.txt": "landed\n" });
    fs.rmSync(path.join(other.clone, "docs/testing.md"));

    const moved = await sync(other.clone);

    expect(moved.state).toBe("fast-forwarded");
    expect(sha(other.clone)).toBe(devTip(other.origin));
    expect(fs.existsSync(path.join(other.clone, "docs/testing.md"))).toBe(false);
  });

  it("a folder replaced by a link keeps the link when the update changes a file of that folder", async () => {
    const { origin, clone } = withOrigin("local-linked-folder");
    landOnDev(origin, { "lib/a.txt": "v1\n" });
    expect((await sync(clone)).state).toBe("fast-forwarded");
    // The linked folder lacks a.txt, so git takes the tracked file for deleted.
    const elsewhere = tmp("local-linked-folder-target");
    write(elsewhere, "other.txt", "mine\n");
    const lib = path.join(clone, "lib");
    fs.rmSync(lib, { recursive: true });
    fs.symlinkSync(elsewhere, lib);
    landOnDev(origin, { "lib/a.txt": "v2\n" });
    const before = devTip(clone);

    const r = await sync(clone);

    expect(fs.lstatSync(lib).isSymbolicLink()).toBe(true);
    expect(fs.readdirSync(elsewhere)).toEqual(["other.txt"]);
    expect(r.state).toBe("blocked");
    expect(r.reason).toBe("edited-files");
    expect(devTip(clone)).toBe(before);
  });

  it("an install that outlives its time limit reports installed false", async () => {
    const { origin, clone } = withOrigin("local-install-slow");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    fault.installTimeoutS = 1;
    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: "exec sleep 5" })));

    const r = await sync(clone);

    expect(r.installed).toBe(false);
    expect(r.state).toBe("fast-forwarded");
    expect(r.line).toContain("the dependency install failed");
    expect(r.line).toContain(`${PACKAGE_RUNNER} install --frozen-lockfile`);
    expect(sha(clone)).toBe(devTip(origin));
  });

  it("an install that outlives its time limit ends with every process it started", async () => {
    const { origin, clone } = withOrigin("local-install-tree");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    fault.installTimeoutS = 1;
    const beats = path.join(tmp("install-tree-record"), "beats");
    // The writer is two processes below the runner and ends by itself after 8 s.
    const beat = `i=0; while [ $i -lt 40 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: `( ( ${beat} ) & wait ) &\nwait` })));

    const r = await sync(clone);
    const atReturn = fs.statSync(beats).size;
    await delay(1000);

    expect(r.installed).toBe(false);
    expect(r.logs).toContain("did not finish in 1 s and was stopped");
    expect(fs.statSync(beats).size).toBe(atReturn);
  });

  it("the time limit still ends the install when the process list cannot be read", async () => {
    const { origin, clone } = withOrigin("local-install-no-ps");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    fault.installTimeoutS = 1;
    const done = path.join(tmp("install-no-ps-record"), "done");
    const bin = stubBin({ [PACKAGE_RUNNER]: `sleep 3\necho . > "${done}"`, ps: "exit 1" });
    vi.stubEnv("PATH", withBin(bin));

    const r = await sync(clone);
    await delay(3000);

    expect(r.state).toBe("fast-forwarded");
    expect(r.installed).toBe(false);
    expect(r.logs).toContain("could not list every process of the install");
    expect(fs.existsSync(done)).toBe(false);
  });

  it("a stop signal to the caller's process group ends the install", async () => {
    const root = tmp("local-install-stopped");
    write(root, "package.json", "{}\n");
    const beats = path.join(root, "beats");
    // The stub ends by itself after 20 s, so a failing run leaves nothing behind.
    const beat = `i=0\nwhile [ $i -lt 100 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: beat })));
    const script = path.join(tmp("local-install-caller"), "install.mjs");
    const moduleUrl = pathToFileURL(path.join(__dirname, "local-dev.ts")).href;
    fs.writeFileSync(
      script,
      `import { install } from ${JSON.stringify(moduleUrl)};\n` +
        `install(process.argv[2], () => {});\n`,
    );
    const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
    // Its own process group, as the group of a command the host or a user stops.
    const caller = spawn(process.execPath, ["--import", loader, script, root], {
      detached: true,
      stdio: "ignore",
    });
    const exited = new Promise((resolve) => caller.on("exit", resolve));
    await vi.waitFor(() => expect(fs.existsSync(beats)).toBe(true), { timeout: GIT_TIMEOUT / 2 });

    process.kill(-caller.pid!, "SIGKILL");
    await exited;
    await delay(500);
    const stopped = fs.statSync(beats).size;
    await delay(1000);

    expect(fs.statSync(beats).size).toBe(stopped);
  });

  it.each(["SIGHUP", "SIGINT", "SIGTERM"] as const)(
    "%s to the caller's process group while the time limit ends the install leaves no process behind",
    async (stop) => {
      const root = tmp("local-install-limit-stopped");
      write(root, "package.json", "{}\n");
      const beats = path.join(root, "beats");
      const listing = path.join(root, "listing");
      // The runner and its child ignore the signal and end by themselves after 8 s.
      const beat = `i=0; while [ $i -lt 40 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
      const bin = stubBin({
        [PACKAGE_RUNNER]: `trap '' HUP INT TERM\n( ${beat} ) &\n${beat}`,
        // The first list waits for the signal, which ends it; the next ones are real. As
        // the `ps` of Linux does, it exits 1 on SIGHUP.
        ps: `trap 'exit 1' HUP\n[ -e "${listing}" ] || { echo . > "${listing}"; sleep 4; }\nPATH="${process.env.PATH}"\nexec ps "$@"`,
      });
      vi.stubEnv("PATH", withBin(bin));
      const script = path.join(tmp("local-install-limit-caller"), "install.mjs");
      const moduleUrl = (file: string) => pathToFileURL(path.join(__dirname, file)).href;
      fs.writeFileSync(
        script,
        `import { TIMEOUTS } from ${JSON.stringify(moduleUrl("../../shared/timeouts.ts"))};\n` +
          `import { install } from ${JSON.stringify(moduleUrl("local-dev.ts"))};\n` +
          `TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S = 1;\n` +
          `await install(process.argv[2], () => {});\n` +
          `setTimeout(() => undefined, 5000);\n`,
      );
      const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
      const caller = spawn(process.execPath, ["--import", loader, script, root], {
        detached: true,
        stdio: "ignore",
      });
      const endedBy = new Promise((resolve) => caller.on("exit", (_code, sig) => resolve(sig)));
      await vi.waitFor(() => expect(fs.existsSync(listing)).toBe(true), {
        timeout: GIT_TIMEOUT / 2,
      });

      process.kill(-caller.pid!, stop);
      expect(await endedBy).toBe(stop);
      const atExit = fs.statSync(beats).size;
      // Wakes a process that was left paused, so that it writes again; fails when none is left.
      spawnSync("sh", ["-c", `kill -s CONT -- -${caller.pid}`]);
      await delay(1000);

      expect(fs.statSync(beats).size).toBe(atExit);
    },
  );

  it("the time limit ends no process whose parent was not paused before the list was read", async () => {
    const { origin, clone } = withOrigin("local-install-foreign");
    write(clone, "package.json", "{}\n");
    landOnDev(origin, { "src.txt": "landed\n" });
    fault.installTimeoutS = 1;
    const other = spawn("sleep", ["30"], { stdio: "ignore" });
    const endedBy = new Promise((resolve) => other.on("exit", (_code, sig) => resolve(sig)));
    const dir = tmp("install-foreign-record");
    // Above every system's highest process number, so it answers as an ended process does.
    const gone = 2 ** 30;
    // The first list names `other` below a child that still runs, the later ones below a
    // process that has ended.
    const bin = stubBin({
      [PACKAGE_RUNNER]: `sleep 5 &\necho "$! $$" > "${dir}/child"\nwait`,
      ps:
        `read child runner < "${dir}/child"\necho "$child $runner"\n` +
        `if [ -e "${dir}/listed" ]; then echo "${gone} $runner"; echo "${other.pid} ${gone}"\n` +
        `else echo . > "${dir}/listed"; echo "${other.pid} $child"; fi`,
    });
    vi.stubEnv("PATH", withBin(bin));

    try {
      const r = await sync(clone);

      expect(r.installed).toBe(false);
      expect(r.logs).not.toContain("could not list every process");
      expect(fs.existsSync(path.join(dir, "listed"))).toBe(true);
      other.kill("SIGTERM");
      expect(await endedBy).toBe("SIGTERM");
    } finally {
      other.kill("SIGKILL");
    }
  });
});
