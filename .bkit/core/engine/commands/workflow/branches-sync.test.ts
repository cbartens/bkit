// branches-sync.test.ts — `bkit branches sync`, `sync-dev` and `land`; the other verbs are in
// branches.test.ts.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";

import { describe, expect, it, vi } from "vitest";
import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";

import { LOCKFILE_REGENERATE, PACKAGE_RUNNER } from "../../shared/package-manager";
import { EXIT_REFUSED, INSTALL_RECORD } from "./branches";
import {
  tmp,
  git,
  sha,
  read,
  write,
  run,
  stubBin,
  withBin,
  GIT_TIMEOUT,
  REAL_GIT,
  withOrigin,
  landOnDev,
  commit,
  REGISTER,
  REGISTER_SCRIPT,
  registerBody,
  REBUILD_OK,
  EMBED_DOC,
  embedBody,
  EMBED_REBUILD,
  record,
  BASE_HASHES,
  REPO_ROOT,
} from "../../../../../vitest.branches-fixture";

useGateRunner();

// `branches land` retries without waiting, three tries in all.
vi.mock("../../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
  return {
    TIMEOUTS: {
      ...actual.TIMEOUTS,
      LAND_ATTEMPTS: 3,
      LAND_BACKOFF_START_S: 0,
    },
  };
});

describe("branches sync feature coverage", { timeout: GIT_TIMEOUT }, () => {
  const coverage = async (cwd: string) => {
    const result = await run(cwd, ["sync", "--feature-state", "--month=202611", "--fid=1-x"]);
    expect(result.code, result.err).toBe(0);
    expect(typeof result.json?.featureCodeState).toBe("string");
    return result.json?.featureCodeState;
  };

  it("invalidates coverage when only an imported merge result changes", async () => {
    const { clone } = withOrigin("coverage-imported-merge");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "feature\n" }, "feature");
    git(clone, "switch", "-q", "-c", "side", "origin/dev");
    commit(clone, { "side.txt": "side\n" }, "side");
    git(clone, "switch", "-q", "feat/1-x");
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "feature merge", "side").ok).toBe(true);
    const ancestors = git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out;
    const before = await coverage(clone);
    write(clone, "merge-only.txt", "feature semantics introduced only by the merge\n");
    expect(git(clone, "add", "merge-only.txt").ok).toBe(true);
    expect(git(clone, "commit", "-q", "--amend", "--no-edit").ok).toBe(true);
    expect(git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out).toBe(ancestors);
    expect(await coverage(clone)).not.toBe(before);
  });

  it("retains coverage across proven automatic dev integration and bookkeeping", async () => {
    const { origin, clone } = withOrigin("coverage-base-only");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "feature\n" }, "feature");
    const before = await coverage(clone);
    commit(clone, { "docs/plans/202611/logs/1-x/status.jsonl": "{}\n" }, "bookkeeping");
    expect(await coverage(clone)).toBe(before);
    landOnDev(origin, { "base-only.txt": "new base content\n" });
    expect(git(clone, "fetch", "-q", "origin", "dev").ok).toBe(true);
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(true);
    expect(await coverage(clone)).toBe(before);
    git(clone, "switch", "-q", "-c", "imported", "origin/dev");
    commit(clone, { "imported-feature.txt": "new feature\n" }, "imported feature");
    git(clone, "switch", "-q", "feat/1-x");
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "import feature", "imported").ok).toBe(true);
    expect(await coverage(clone)).not.toBe(before);
  });

  it("invalidates coverage for feature content resolved inside a dev merge", async () => {
    const { origin, clone } = withOrigin("coverage-resolved-dev");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    write(clone, "src.txt", "feature version\n");
    git(clone, "add", "src.txt");
    git(clone, "commit", "-q", "-m", "feature");
    const before = await coverage(clone);
    landOnDev(origin, { "src.txt": "dev version\n" });
    git(clone, "fetch", "-q", "origin", "dev");
    expect(git(clone, "merge", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(false);
    write(clone, "src.txt", "resolved feature semantics\n");
    git(clone, "add", "src.txt");
    expect(git(clone, "commit", "-q", "--no-edit").ok).toBe(true);
    expect(await coverage(clone)).not.toBe(before);
  });
});

describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () => {
  function published(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "shared\n" }, "feat: shared work");
    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const other = tmp(`${name}-cloud`);
    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
    return { origin, clone, other };
  }

  function cloudCommit(other: string, files: Record<string, string>) {
    commit(other, files, "feat: cloud work");
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    return sha(other);
  }

  const reconcile = (cwd: string, ...flags: string[]) =>
    run(cwd, ["sync", "--reconcile-feature", "--fid=1-x", ...flags]);

  it("reconciles with tracked workflow bookkeeping but refuses unrelated dirty code", async () => {
    const status = "docs/plans/202611/logs/1-x/status.jsonl";
    const clean = published("feature-run-bookkeeping");
    commit(clean.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
    const cloud = cloudCommit(clean.other, { "cloud.txt": "cloud work\n" });
    fs.appendFileSync(path.join(clean.clone, status), '{"type":"runtime-resolved"}\n');
    const result = await reconcile(clean.clone, `--file=${status}`);
    expect(result.code, result.err).toBe(0);
    expect(git(clean.clone, "merge-base", "--is-ancestor", cloud, "HEAD").ok).toBe(true);
    expect(read(clean.clone, status)).toContain('"runtime-resolved"');
    expect(git(clean.clone, "status", "--porcelain").out).toBe(`M ${status}`);
    expect(git(clean.clone, "show", `HEAD:${status}`).out).toContain('"runtime-resolved"');
    expect(git(clean.clone, "log", "-2", "--format=%s").out).not.toMatch(/\[skip ci\]/i);

    const dirty = published("feature-run-dirty-code");
    commit(dirty.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
    fs.appendFileSync(path.join(dirty.clone, status), '{"type":"runtime-resolved"}\n');
    write(dirty.clone, "src.txt", "uncommitted code\n");
    expect(git(dirty.clone, "add", "src.txt").ok).toBe(true);
    const before = sha(dirty.clone);
    const index = git(dirty.clone, "diff", "--cached", "--binary").out;
    const refused = await reconcile(dirty.clone, `--file=${status}`);
    expect(refused.code).not.toBe(0);
    expect(sha(dirty.clone)).toBe(before);
    expect(read(dirty.clone, status)).toContain('"runtime-resolved"');
    expect(git(dirty.clone, "diff", "--cached", "--binary").out).toBe(index);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted code\n");
  });

  it("continues only the explicitly recorded target through the public merge command", async () => {
    const { clone, other } = published("feature-public-target");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop");
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    expect((await reconcile(clone)).code).toBe(24);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    const wrong = await run(clone, ["sync", "--merge", "--target=origin/dev"]);
    expect(wrong.code).not.toBe(0);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    write(clone, "src.txt", "laptop\ncloud\n");
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    const result = await run(clone, ["sync", "--merge", `--target=${remote}`, "--fid=1-x"]);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ target: remote, outcome: "merged" });
    expect(sha(clone, "HEAD^2")).toBe(remote);
    expect(git(clone, "rev-parse", "--verify", "MERGE_HEAD").ok).toBe(false);
    expect(read(clone, "src.txt")).toBe("laptop\ncloud\n");
  });

  it("fetches the unseen feature head before classifying the base", async () => {
    const { clone, other } = published("feature-unseen");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/dev:refs/remotes/origin/dev");
    const remote = cloudCommit(other, { "cloud.txt": "remote only\n" });
    expect(git(clone, "cat-file", "-e", remote).ok).toBe(false);
    const result = await reconcile(clone, `--head=${remote}`);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ head: remote, basePath: "A" });
    expect(sha(clone)).toBe(remote);
    expect(read(clone, "cloud.txt")).toBe("remote only\n");
  });

  it("fast forwards the feature before either base path is chosen", async () => {
    const a = published("feature-path-a");
    const aTip = cloudCommit(a.other, { "cloud.txt": "cloud A\n" });
    const pathA = await reconcile(a.clone);
    expect(pathA.code, pathA.err).toBe(0);
    expect(pathA.json).toMatchObject({ basePath: "A", head: aTip });
    expect(sha(a.clone)).toBe(aTip);

    const b = published("feature-path-b");
    const bTip = cloudCommit(b.other, { "cloud.txt": "cloud B\n" });
    landOnDev(b.origin, { "dev.txt": "dev advanced\n" });
    const pathB = await reconcile(b.clone);
    expect(pathB.code, pathB.err).toBe(0);
    expect(pathB.json).toMatchObject({ basePath: "B", head: bTip });
    expect(sha(b.clone)).toBe(bTip);
    expect(read(b.clone, "cloud.txt")).toBe("cloud B\n");
  });

  it("merges divergent feature tips without rebasing either side", async () => {
    const { clone, other } = published("feature-diverged");
    commit(clone, { "laptop.txt": "local only\n" }, "feat: laptop work");
    const local = sha(clone);
    git(other, "switch", "-q", "-c", "cloud-side");
    commit(other, { "cloud.txt": "cloud side\n" }, "feat: cloud side");
    const side = sha(other);
    git(other, "switch", "-q", "feat/1-x");
    expect(git(other, "merge", "--no-ff", "-m", "feat: retain cloud merge", "cloud-side").ok).toBe(
      true,
    );
    const remote = sha(other);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const result = await reconcile(clone);
    expect(result.code, result.err).toBe(0);
    expect(git(clone, "merge-base", "--is-ancestor", local, "HEAD").ok).toBe(true);
    expect(git(clone, "merge-base", "--is-ancestor", remote, "HEAD").ok).toBe(true);
    expect(git(clone, "merge-base", "--is-ancestor", side, "HEAD").ok).toBe(true);
    expect(git(clone, "rev-list", "--parents", "-1", "HEAD").out.split(" ")).toHaveLength(3);
    expect(read(clone, "laptop.txt")).toBe("local only\n");
    expect(read(clone, "cloud.txt")).toBe("cloud side\n");
    expect(result.json?.head).toBe(sha(clone));
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("continues the feature merge before starting a dev merge", async () => {
    const { origin, clone, other } = published("feature-continue");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    const local = sha(clone);
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    landOnDev(origin, { "dev.txt": "new base\n" });
    const first = await reconcile(clone);
    expect(first.code).toBe(24);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(false);
    write(clone, "src.txt", "code v0\nlaptop\ncloud\n");
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    const continued = await reconcile(clone);
    expect(continued.code, continued.err).toBe(0);
    expect(git(clone, "rev-parse", "HEAD^1").out).toBe(local);
    expect(git(clone, "rev-parse", "HEAD^2").out).toBe(remote);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(continued.json).toMatchObject({ basePath: "B", head: sha(clone) });
    const integrated = await run(clone, ["sync", "--merge", "--fid=1-x"]);
    expect(integrated.code, integrated.err).toBe(0);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    expect(read(clone, "src.txt")).toBe("code v0\nlaptop\ncloud\n");
    expect(read(clone, "dev.txt")).toBe("new base\n");
  });

  it("publishes local code with a CI running head before bookkeeping", async () => {
    const a = published("feature-publish-a");
    commit(a.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
    commit(a.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
    const pathA = await reconcile(a.clone);
    expect(pathA.code, pathA.err).toBe(0);
    expect(git(a.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
    expect((await run(a.clone, ["push", "--mode=plain"])).code).toBe(0);
    expect(sha(a.origin, "refs/heads/feat/1-x")).toBe(sha(a.clone));
    expect(git(a.origin, "show", "refs/heads/feat/1-x:local.ts").out).toBe(
      "export const local = true;",
    );

    const b = published("feature-publish-b");
    commit(b.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
    commit(b.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
    landOnDev(b.origin, { "dev.txt": "advanced\n" });
    const pathB = await reconcile(b.clone);
    expect(pathB.code, pathB.err).toBe(0);
    expect(pathB.json?.basePath).toBe("B");
    expect(git(b.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
    expect((await run(b.clone, ["push", "--mode=plain"])).code).toBe(0);
    expect(sha(b.origin, "refs/heads/feat/1-x")).toBe(sha(b.clone));
  });

  it("refuses feature reconciliation without losing work when fetch or merge fails", async () => {
    const unavailable = published("feature-fetch-failed");
    const original = sha(unavailable.clone);
    git(
      unavailable.clone,
      "remote",
      "set-url",
      "origin",
      path.join(unavailable.clone, "absent.git"),
    );
    const fetchFailed = await reconcile(unavailable.clone);
    expect(fetchFailed.code).not.toBe(0);
    expect(fetchFailed.err).toMatch(/fetch.*failed|cannot fetch/i);
    expect(sha(unavailable.clone)).toBe(original);
    expect(git(unavailable.clone, "status", "--porcelain").out).toBe("");

    const unknown = published("feature-unknown-head");
    const unknownBefore = sha(unknown.clone);
    const unreadHead = await reconcile(
      unknown.clone,
      "--head=0000000000000000000000000000000000000000",
    );
    expect(unreadHead.code).not.toBe(0);
    expect(unreadHead.err).toMatch(/commit|head|resolve|ref/i);
    expect(sha(unknown.clone)).toBe(unknownBefore);

    const dirty = published("feature-dirty");
    const dirtyBefore = sha(dirty.clone);
    const cloud = cloudCommit(dirty.other, { "cloud.txt": "new cloud work\n" });
    write(dirty.clone, "src.txt", "uncommitted work\n");
    const dirtyResult = await reconcile(dirty.clone);
    expect(dirtyResult.code).not.toBe(0);
    expect(dirtyResult.err).toMatch(/dirty|uncommitted|commit.*work/i);
    expect(sha(dirty.clone)).toBe(dirtyBefore);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
    expect(sha(dirty.origin, "refs/heads/feat/1-x")).toBe(cloud);

    const conflicted = published("feature-conflict");
    commit(conflicted.clone, { "src.txt": "laptop\n" }, "feat: local edit");
    const local = sha(conflicted.clone);
    const remote = cloudCommit(conflicted.other, { "src.txt": "cloud\n" });
    const pending = await reconcile(conflicted.clone);
    expect(pending.code).toBe(24);
    expect(sha(conflicted.clone)).toBe(local);
    expect(git(conflicted.clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(read(conflicted.clone, "src.txt")).toContain("<<<<<<<");
    expect(sha(conflicted.origin, "refs/heads/feat/1-x")).toBe(remote);
  });

  function unpublishedDev(name: string, diverged = false) {
    const f = published(name);
    git(f.clone, "switch", "-q", "dev");
    commit(f.clone, { "unpublished.txt": "belongs to dev\n" }, "feat: unpublished dev work");
    const inherited = sha(f.clone);
    git(f.clone, "switch", "-q", "feat/1-x");
    if (diverged) commit(f.clone, { "laptop.txt": "independent laptop work\n" }, "feat: laptop");
    const local = sha(f.clone);
    const importDev = () => {
      expect(git(f.other, "fetch", "-q", f.clone, "dev").ok).toBe(true);
      expect(git(f.other, "merge", "--no-edit", "FETCH_HEAD").ok).toBe(true);
      expect(git(f.other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
      return sha(f.other);
    };
    return { ...f, inherited, local, importDev };
  }

  it("refuses remote feature work that imports unpublished local dev ancestry", async () => {
    const ahead = unpublishedDev("remote-inherited-ahead");
    const aheadRemote = ahead.importDev();
    const aheadResult = await reconcile(ahead.clone);
    expect(aheadResult.code).not.toBe(0);
    expect(aheadResult.err).toContain(ahead.inherited.slice(0, 7));
    expect(aheadResult.err).toMatch(/unpublished|unpushed/);
    expect(sha(ahead.clone)).toBe(ahead.local);
    expect(sha(ahead.origin, "refs/heads/feat/1-x")).toBe(aheadRemote);
    expect(fs.existsSync(path.join(ahead.clone, "unpublished.txt"))).toBe(false);

    const diverged = unpublishedDev("remote-inherited-diverged", true);
    const divergedRemote = diverged.importDev();
    const divergedResult = await reconcile(diverged.clone);
    expect(divergedResult.code).not.toBe(0);
    expect(divergedResult.err).toContain(diverged.inherited.slice(0, 7));
    expect(divergedResult.err).toMatch(/unpublished|unpushed/);
    expect(sha(diverged.clone)).toBe(diverged.local);
    expect(sha(diverged.origin, "refs/heads/feat/1-x")).toBe(divergedRemote);
    expect(read(diverged.clone, "laptop.txt")).toBe("independent laptop work\n");
  });

  it("rechecks inherited dev work when a retry observes a new feature candidate", async () => {
    const f = unpublishedDev("remote-inherited-retry");
    const eligible = await reconcile(f.clone);
    expect(eligible.code, eligible.err).toBe(0);
    expect(sha(f.clone)).toBe(f.local);
    const remote = f.importDev();
    const retry = await reconcile(f.clone);
    expect(retry.code).not.toBe(0);
    expect(retry.err).toContain(f.inherited.slice(0, 7));
    expect(retry.err).toMatch(/unpublished|unpushed/);
    expect(sha(f.clone)).toBe(f.local);
    expect(sha(f.origin, "refs/heads/feat/1-x")).toBe(remote);
    expect(fs.existsSync(path.join(f.clone, "unpublished.txt"))).toBe(false);
  });

  const FEATURE_SENTINEL = "docs/plans/202611/logs/1-x/.rebase-failed";

  it("--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)", async () => {
    const { clone, other } = published("feature-sentinel-pending");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    const local = sha(clone);
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(pending.code).toBe(24);
    expect(pending.json).toMatchObject({
      outcome: "pending",
      merged: false,
      pending: ["src.txt"],
      target: remote,
      remoteHead: remote,
      head: local,
      sentinel: FEATURE_SENTINEL,
    });
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: "exit 1" });
    const diverged = published("feature-sentinel-refused-merge");
    commit(diverged.clone, { [lockfile]: "laptop pin\n" }, "feat: laptop pin");
    const local = sha(diverged.clone);
    const remote = cloudCommit(diverged.other, { [lockfile]: "cloud pin\n" });
    const refusedMerge = await run(
      diverged.clone,
      ["sync", "--reconcile-feature", "--fid=1-x", `--sentinel=${FEATURE_SENTINEL}`],
      { PATH: withBin(bin) },
    );
    expect(refusedMerge.code).toBe(11);
    expect(refusedMerge.json).toMatchObject({
      outcome: "refused",
      merged: false,
      aborted: true,
      head: local,
      remoteHead: remote,
      target: remote,
      sentinel: FEATURE_SENTINEL,
    });
    expect(fs.existsSync(path.join(diverged.clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(fs.existsSync(path.join(diverged.clone, FEATURE_SENTINEL))).toBe(true);

    const dirty = published("feature-sentinel-refused-precheck");
    const dirtyBefore = sha(dirty.clone);
    write(dirty.clone, "src.txt", "uncommitted work\n");
    const precheck = await reconcile(dirty.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(precheck.code).toBe(EXIT_REFUSED);
    expect(sha(dirty.clone)).toBe(dirtyBefore);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
    expect(fs.existsSync(path.join(dirty.clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature clears a stale --sentinel and emits sentinel null when clean", async () => {
    const { clone, other } = published("feature-sentinel-clean");
    const remote = cloudCommit(other, { "cloud.txt": "cloud clean\n" });
    write(clone, FEATURE_SENTINEL, "");
    const result = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({
      head: remote,
      reconciledHead: remote,
      remoteHead: remote,
      basePath: "A",
      sentinel: null,
    });
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(false);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)", async () => {
    const { clone, other } = published("feature-sentinel-generate-fail");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
        }),
      },
      "chore: failing generate script",
    );
    const remote = cloudCommit(other, { "cloud.txt": "cloud work\n" });
    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({
      outcome: "merged",
      merged: true,
      generated: false,
      remoteHead: remote,
      target: remote,
      sentinel: FEATURE_SENTINEL,
    });
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry", async () => {
    const remoteCase = unpublishedDev("remote-inherited-sentinel");
    const remoteHead = remoteCase.importDev();
    const remoteRefused = await reconcile(remoteCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(remoteRefused.code).toBe(7);
    expect(remoteRefused.err).toContain(remoteCase.inherited.slice(0, 7));
    expect(remoteRefused.err).toMatch(/unpublished|unpushed/);
    expect(sha(remoteCase.clone)).toBe(remoteCase.local);
    expect(sha(remoteCase.origin, "refs/heads/feat/1-x")).toBe(remoteHead);
    expect(fs.existsSync(path.join(remoteCase.clone, FEATURE_SENTINEL))).toBe(true);

    const localCase = unpublishedDev("local-inherited-sentinel");
    expect(git(localCase.clone, "merge", "--no-edit", "dev").ok).toBe(true);
    const localHead = sha(localCase.clone);
    const localRefused = await reconcile(localCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(localRefused.code).toBe(7);
    expect(localRefused.err).toContain(localCase.inherited.slice(0, 7));
    expect(localRefused.err).toMatch(/unpublished|unpushed/);
    expect(sha(localCase.clone)).toBe(localHead);
    expect(fs.existsSync(path.join(localCase.clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out", async () => {
    const { clone, other } = published("feature-sentinel-leaf-link");
    const outside = tmp("feature-sentinel-leaf-outside");
    const victim = path.join(outside, "victim.txt");
    fs.writeFileSync(victim, "precious content\n");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    // The remote feature commit conflicts on src.txt and adds the marker path as a link out of the repository.
    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
    fs.symlinkSync(victim, path.join(other, FEATURE_SENTINEL));
    git(other, "add", "-A");
    expect(git(other, "commit", "-q", "-m", "feat: cloud work with link").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);

    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
  });

  it("--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel", async () => {
    const { clone, other } = published("feature-sentinel-leaf-link-inside");
    commit(clone, { "src.txt": "laptop\n", ".gitignore": "local.env\n" }, "feat: laptop edit");
    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");
    // The remote feature commit conflicts on src.txt and adds the marker path as a link to local.env.
    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
    fs.symlinkSync(
      path.relative(path.dirname(FEATURE_SENTINEL), "local.env"),
      path.join(other, FEATURE_SENTINEL),
    );
    git(other, "add", "-A");
    expect(git(other, "commit", "-q", "-m", "feat: cloud work with inside link").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);

    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
  });

  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
  const unlessRoot = async (fn: () => Promise<void>): Promise<void> => {
    if (process.getuid?.() === 0) return;
    await fn();
  };

  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation", async () => {
    await unlessRoot(async () => {
      const { clone } = published("feature-sentinel-error-dirty");
      const readOnly = path.join(clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      write(clone, "src.txt", "uncommitted work\n");
      try {
        const refused = await reconcile(clone, "--sentinel=read-only-logs/.rebase-failed");
        expect(refused.code, refused.err).toBe(EXIT_REFUSED);
        expect(typeof refused.json?.sentinelError).toBe("string");
        expect(String(refused.json?.sentinelError)).not.toBe("");
        expect(refused.json?.sentinel).toBeNull();
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });

  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work", async () => {
    await unlessRoot(async () => {
      const f = unpublishedDev("feature-sentinel-error-unpublished");
      expect(git(f.clone, "merge", "--no-edit", "dev").ok).toBe(true);
      const readOnly = path.join(f.clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      try {
        const refused = await reconcile(f.clone, "--sentinel=read-only-logs/.rebase-failed");
        expect(refused.code, refused.err).not.toBe(0);
        expect(refused.err).toMatch(/unpublished|unpushed/);
        expect(typeof refused.json?.sentinelError).toBe("string");
        expect(String(refused.json?.sentinelError)).not.toBe("");
        expect(refused.json?.sentinel).toBeNull();
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });
});

describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
  function feature(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat: work");
    return { origin, clone };
  }

  it("Path A when origin/dev is an ancestor of HEAD", async () => {
    const { clone } = feature("sync-a");
    const r = await run(clone, ["sync"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      branch: "feat/1-x",
      basePath: "A",
      behind: 0,
      docsBehind: 0,
      merged: false,
    });
  });

  it("Path B once dev moved; --head checks a given commit", async () => {
    const { origin, clone } = feature("sync-b");
    const entry = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", `--head=${entry}`]);
    expect(r.json).toMatchObject({ head: entry, basePath: "B", behind: 1, docsBehind: 0 });
  });

  it("Path B once dev moved, from a clone whose fetch refspec omits dev", async () => {
    const { origin, clone } = feature("sync-narrow");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync"]);
    expect(r.json).toMatchObject({ basePath: "B", behind: 1 });
  });

  it("--merge-docs merges dev when docs/ is behind", async () => {
    const { origin, clone } = feature("sync-merge");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ docsBehind: 1, merged: true, resolved: [] });
    expect(read(clone, "docs/testing.md")).toBe("testing v0\ndev docs\n");
    expect(r.json?.head).toBe(sha(clone));
    // A docs merge may carry dev's code, so its commit is a plain code commit: no [skip ci].
    expect(subject(clone)).toBe("chore(1-x): merge dev");
  });

  it("--merge-docs merges dev when only a ledger outside docs/ moved on dev", async () => {
    const { origin, clone } = feature("sync-ledger-only");
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"I1"}\n' });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ behind: 1, docsBehind: 1, merged: true });
    expect(read(clone, ".bkit/issues.jsonl")).toBe('{"key":"I1"}\n');
  });

  /** A feature branch declaring bkit:generate as `body`, with dev's docs/ one commit ahead. */
  function withGenerate(name: string, body: string) {
    const { origin, clone } = feature(name);
    commit(
      clone,
      { "package.json": JSON.stringify({ name: "x", scripts: { "bkit:generate": body } }) },
      "chore: generate script",
    );
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    return clone;
  }

  it("--merge-docs runs a declared bkit:generate after the merge and commits its output", async () => {
    const clone = withGenerate(
      "sync-generate",
      "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
    );
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: true, head: sha(clone) });
    expect(read(clone, "docs/gen.md")).toBe("gen\n");
    expect(git(clone, "log", "-1", "--format=%s").out).toBe(
      "chore(1-x): regenerate after merging dev",
    );
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge-docs commits only what bkit:generate changed; other uncommitted work stays out", async () => {
    const clone = withGenerate(
      "sync-generate-dirty",
      "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
    );
    write(clone, "notes.txt", "wip\n");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: true, head: sha(clone) });
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).toBe("docs/gen.md");
    expect(git(clone, "status", "--porcelain").out).toBe("?? notes.txt");
  });

  it("--merge-docs exits 25 when bkit:generate fails after the merge, logging its output", async () => {
    const clone = withGenerate("sync-generate-fail", "echo 'snapshot gen.md is stale' >&2; exit 3");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({ merged: true, generated: false });
    expect(r.err).toContain("exited 3 after the merge");
    expect(r.err).toContain("snapshot gen.md is stale");
  });

  it("--merge-docs skips an empty bkit:generate script", async () => {
    const clone = withGenerate("sync-generate-empty", "");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: null });
  });

  it("--merge-docs leaves the branch alone when only code moved on dev", async () => {
    const { origin, clone } = feature("sync-codeonly");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.json).toMatchObject({ behind: 1, docsBehind: 0, merged: false });
    expect(sha(clone)).toBe(before);
  });

  it("--merge-docs never merges on dev itself", async () => {
    const { origin, clone } = withOrigin("sync-ondev");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.json).toMatchObject({ branch: "dev", docsBehind: 1, merged: false });
  });

  it("--merge-docs takes dev's side for a conflicted docs/ file", async () => {
    const { origin, clone } = feature("sync-docs-conflict");
    commit(clone, { "docs/testing.md": "branch docs\n" }, "docs: branch");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      merged: true,
      resolved: [{ path: "docs/testing.md", how: "dev" }],
    });
    expect(read(clone, "docs/testing.md")).toBe("testing v0\ndev docs\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge-docs unions a conflicted ledger instead of dropping the branch's rows", async () => {
    // Ledgers union, unlike "prefer dev for docs/": every row this branch appended survives.
    const { origin, clone } = feature("sync-ledger");
    commit(clone, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "docs: branch row");
    landOnDev(origin, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resolved: [{ path: "docs/knowledge.jsonl", how: "union" }] });
    const keys = read(clone, "docs/knowledge.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "C"]);
  });

  it("--merge-docs aborts (11) on a conflict outside docs/", async () => {
    const { origin, clone } = feature("sync-code-conflict");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "dev\n", "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(11);
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  // --- --merge: ship Step 4 ---

  const MERGE_MSG = "chore(1-x): merge dev";
  const SENTINEL = "docs/plans/202610/logs/1-x/.rebase-failed";
  const subject = (cwd: string, rev = "HEAD") => git(cwd, "log", "-1", "--format=%s", rev).out;
  const inMerge = (cwd: string) => fs.existsSync(path.join(cwd, ".git/MERGE_HEAD"));
  const ledgerKeys = (cwd: string, rel: string) =>
    read(cwd, rel)
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key)
      .sort();

  it("--merge merges dev into the feature branch with a merge commit, never a rebase", async () => {
    const { origin, clone } = feature("merge-clean");
    const own = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      basePath: "B",
      behind: 1,
      merged: true,
      outcome: "merged",
      carried: null,
      resolved: [],
      pending: [],
      aborted: false,
      sentinel: null,
      generated: null,
      head: sha(clone),
    });
    expect(subject(clone)).toBe(MERGE_MSG);
    // The merge carries dev's code, and the pre-push hook refuses a skip-token head that
    // carries code while the PR is open.
    expect(git(clone, "log", "-1", "--format=%B").out).not.toMatch(/\[skip ci\]/i);
    // A merge keeps the branch's own commit as first parent; a rebase would rewrite it.
    expect(sha(clone, "HEAD^1")).toBe(own);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    expect(read(clone, "src.txt")).toBe("code v0\nmoved\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel", async () => {
    const { clone } = feature("merge-current");
    const before = sha(clone);
    write(clone, SENTINEL, "");
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      basePath: "A",
      merged: false,
      outcome: "current",
      head: before,
      sentinel: null,
    });
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
  });

  it("--merge commits the run's uncommitted work first, so a ledger dev also appended to can merge", async () => {
    // Ship keeps status.jsonl uncommitted until Step 8; a merge refuses to overwrite it.
    const { origin, clone } = feature("merge-carry");
    const status = "docs/plans/202610/logs/1-x/status.jsonl";
    commit(
      clone,
      { [status]: '{"type":"workflow-started","workflow":"build"}\n' },
      "build: status",
    );
    landOnDev(origin, { [status]: '{"type":"workflow-failed","workflow":"ship"}\n' });
    fs.appendFileSync(path.join(clone, status), '{"type":"workflow-started","workflow":"ship"}\n');
    write(clone, "docs/plans/202610/logs/1-x/ship-output.md", "log\n");
    const r = await run(clone, ["sync", "--merge", "--fid=1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      merged: true,
      outcome: "merged",
      resolved: [{ path: status, how: "union" }],
      carried: sha(clone, "HEAD^1"),
    });
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(subject(clone, "HEAD^1")).toBe("chore(1-x): carry uncommitted work before merging dev");
    expect(read(clone, status).split("\n").filter(Boolean)).toHaveLength(3);
    expect(read(clone, "docs/plans/202610/logs/1-x/ship-output.md")).toBe("log\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge regenerates a conflicted lockfile from dev's copy", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: `echo "# regenerated" >> ${lockfile}` });
    const { origin, clone } = feature("merge-lockfile");
    commit(clone, { [lockfile]: "feat pin\n" }, "feat: pin");
    landOnDev(origin, { [lockfile]: "dev pin\n" });
    const r = await run(clone, ["sync", "--merge"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: lockfile, how: "lockfile" }],
    });
    expect(read(clone, lockfile)).toBe("dev pin\n# regenerated\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge leaves a code conflict for a hand resolution (24) and completes once it is staged", async () => {
    const { origin, clone } = feature("merge-pending");
    commit(
      clone,
      { "src.txt": "branch\n", "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      "feat: code + row",
    );
    landOnDev(origin, { "src.txt": "dev\n", "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' });
    const first = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(first.code).toBe(24);
    expect(first.json).toMatchObject({
      outcome: "pending",
      merged: false,
      pending: ["src.txt"],
      resolved: [{ path: "docs/knowledge.jsonl", how: "union" }],
      aborted: false,
      sentinel: SENTINEL,
    });
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    expect(first.err).toContain("PENDING src.txt");
    // Run again with nothing resolved: still pending, merge still in progress.
    const again = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(again.code).toBe(24);
    expect(again.json).toMatchObject({
      outcome: "pending",
      pending: ["src.txt"],
      sentinel: SENTINEL,
    });
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    // The hand resolution: fix the file, stage it, run again.
    write(clone, "src.txt", "code v0\nbranch\ndev\n");
    git(clone, "add", "src.txt");
    const done = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(done.code).toBe(0);
    expect(done.json).toMatchObject({
      outcome: "merged",
      merged: true,
      pending: [],
      sentinel: null,
      head: sha(clone),
    });
    expect(inMerge(clone)).toBe(false);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(read(clone, "src.txt")).toBe("code v0\nbranch\ndev\n");
    expect(ledgerKeys(clone, "docs/knowledge.jsonl")).toEqual(["A", "B", "C"]);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: "exit 1" });
    const { origin, clone } = feature("merge-refuse");
    commit(clone, { [lockfile]: "feat pin\n" }, "feat: pin");
    const before = sha(clone);
    landOnDev(origin, { [lockfile]: "dev pin\n" });
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`], {
      PATH: withBin(bin),
    });
    expect(r.code).toBe(11);
    expect(r.json).toMatchObject({
      outcome: "refused",
      merged: false,
      aborted: true,
      sentinel: SENTINEL,
      head: before,
    });
    expect(sha(clone)).toBe(before);
    expect(inMerge(clone)).toBe(false);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    expect(git(clone, "status", "--porcelain", "--", ".", ":(exclude)docs/plans").out).toBe("");
  });

  it("--merge runs a declared bkit:generate after the merge and commits its output", async () => {
    const { origin, clone } = feature("merge-generate");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: {
            "bkit:generate": "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
          },
        }),
      },
      "chore: generate script",
    );
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "merged", generated: true, head: sha(clone) });
    expect(read(clone, "docs/gen.md")).toBe("gen\n");
    expect(subject(clone)).toBe("chore(1-x): regenerate after merging dev");
    expect(subject(clone, "HEAD^")).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution", async () => {
    const { origin, clone } = withOrigin("merge-register");
    landOnDev(origin, { [REGISTER]: registerBody("v0"), [REGISTER_SCRIPT]: REBUILD_OK });
    git(clone, "pull", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { [REGISTER]: "feat line\n" }, "feat: register");
    landOnDev(origin, { [REGISTER]: "dev line\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: REGISTER, how: "register" }],
      pending: [],
      rebuilt: true,
    });
    expect(read(clone, REGISTER)).toBe(`${registerBody("v0")}dev line\nrebuilt\n`);
    expect(subject(clone)).toBe(`chore(1-x): rebuild ${REGISTER} after merging dev`);
    expect(subject(clone, "HEAD^")).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge merges the install record entry by entry, taking dev's value where both sides changed one", async () => {
    const { origin, clone } = withOrigin("merge-record-file");
    write(clone, INSTALL_RECORD, record(BASE_HASHES));
    git(clone, "add", "-A");
    git(clone, "commit", "-q", "-m", "record");
    git(clone, "push", "-q", "origin", "dev");
    const other = tmp("merge-record-file-other");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    write(other, INSTALL_RECORD, record({ ...BASE_HASHES, "docs/testing.md": "t-dev" }));
    git(other, "commit", "-q", "-am", "dev record");
    git(other, "push", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    write(
      clone,
      INSTALL_RECORD,
      record({ ...BASE_HASHES, "docs/deployments.md": "d-feat", "docs/testing.md": "t-feat" }),
    );
    git(clone, "commit", "-q", "-am", "feat record");
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: INSTALL_RECORD, how: "record" }],
      pending: [],
    });
    expect(read(clone, INSTALL_RECORD)).toBe(
      record({ ...BASE_HASHES, "docs/deployments.md": "d-feat", "docs/testing.md": "t-dev" }),
    );
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge settles a doc's generated block on dev's copy and rebuilds its register", async () => {
    const { origin, clone } = withOrigin("merge-embed");
    write(clone, EMBED_DOC, embedBody("v0"));
    write(clone, REGISTER_SCRIPT, EMBED_REBUILD);
    git(clone, "add", "-A");
    git(clone, "commit", "-q", "-m", "readme");
    git(clone, "push", "-q", "origin", "dev");
    const other = tmp("merge-embed-other");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    write(other, EMBED_DOC, embedBody("dev", "intro", "dev outro"));
    git(other, "commit", "-q", "-am", "dev readme");
    git(other, "push", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    write(clone, EMBED_DOC, embedBody("feat", "feat intro"));
    git(clone, "commit", "-q", "-am", "feat readme");
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: EMBED_DOC, how: "embed" }],
      pending: [],
      rebuilt: true,
    });
    expect(read(clone, EMBED_DOC)).toBe(`${embedBody("dev", "feat intro", "dev outro")}rebuilt\n`);
    expect(subject(clone)).toBe(`chore(1-x): rebuild ${REGISTER} after merging dev`);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge --file records an engine-action row keyed on the tip it merged from", async () => {
    const { origin, clone } = feature("merge-record");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const status = "docs/plans/202610/logs/1-x/status.jsonl";
    const r = await run(clone, ["sync", "--merge", `--file=${status}`]);
    expect(r.code).toBe(0);
    const rows = read(clone, status)
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "engine-action",
      action: "merge",
      key: `merge/${before}`,
      ref: sha(clone),
    });
  });

  it("refuses --merge with --head or --merge-docs, on dev, and detached (5)", async () => {
    const { clone } = feature("merge-usage");
    expect((await run(clone, ["sync", "--merge", "--head=HEAD"])).code).toBe(2);
    expect((await run(clone, ["sync", "--merge", "--merge-docs"])).code).toBe(2);
    git(clone, "checkout", "-q", "dev");
    expect((await run(clone, ["sync", "--merge"])).code).toBe(2);
    git(clone, "checkout", "-q", "--detach");
    expect((await run(clone, ["sync", "--merge"])).code).toBe(5);
  });

  it("exits 10 when the fetch fails", async () => {
    const { clone } = feature("sync-nofetch");
    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    expect((await run(clone, ["sync"])).code).toBe(10);
  });

  it("refuses --merge-docs with --head, and an unknown --head", async () => {
    const { clone } = feature("sync-usage");
    expect((await run(clone, ["sync", "--merge-docs", "--head=HEAD"])).code).toBe(2);
    expect((await run(clone, ["sync", "--head=nope"])).code).toBe(2);
  });

  it("--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)", async () => {
    const { origin, clone } = feature("merge-generate-fail");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
        }),
      },
      "chore: failing generate script",
    );
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({
      outcome: "merged",
      merged: true,
      generated: false,
      sentinel: SENTINEL,
    });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
  });

  it("--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge", async () => {
    const { origin, clone } = feature("merge-preserve-sentinel");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });
    const first = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(first.code).toBe(24);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    const badTarget = await run(clone, [
      "sync",
      "--merge",
      "--target=not-a-commit",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(badTarget.code).toBe(2);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    const emptyTarget = await run(clone, [
      "sync",
      "--merge",
      "--target=",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(emptyTarget.code).toBe(2);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    const fetchFailed = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(fetchFailed.code).toBe(10);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
  });

  it("sync writes --sentinel under a linked folder inside the repository", async () => {
    const { origin, clone } = feature("sync-sentinel-linked-folder");
    fs.mkdirSync(path.join(clone, "real-logs"), { recursive: true });
    fs.symlinkSync(path.join(clone, "real-logs"), path.join(clone, "linked-logs"));
    const linkedSentinel = "linked-logs/.rebase-failed";

    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${linkedSentinel}`]);
    expect(pending.err).not.toContain("must not traverse a symlink or non-file target");
    expect(pending.code, pending.err).toBe(24);
    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: linkedSentinel });
    expect(fs.existsSync(path.join(clone, "real-logs/.rebase-failed"))).toBe(true);
  });

  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
  const whenNonRoot = async (fn: () => Promise<void>): Promise<void> => {
    if (process.getuid?.() === 0) return;
    await fn();
  };

  it("sync reports a failed --sentinel write as sentinelError and keeps its exit code", async () => {
    await whenNonRoot(async () => {
      const { origin, clone } = feature("sync-sentinel-write-fails");
      const readOnly = path.join(clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      const roSentinel = "read-only-logs/.rebase-failed";

      commit(clone, { "src.txt": "branch\n" }, "feat: code");
      landOnDev(origin, { "src.txt": "dev\n" });

      try {
        const pending = await run(clone, ["sync", "--merge", `--sentinel=${roSentinel}`]);
        expect(pending.code, pending.err).toBe(24);
        expect(pending.json).toMatchObject({ outcome: "pending", sentinel: null });
        expect(typeof pending.json?.sentinelError).toBe("string");
        expect(String(pending.json?.sentinelError)).not.toBe("");
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });

  it("--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out", async () => {
    const { origin, clone } = feature("sync-sentinel-leaf-link-merge");
    const outside = tmp("sentinel-leaf-outside");
    const victim = path.join(outside, "victim.txt");
    fs.writeFileSync(victim, "precious content\n");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");

    // origin/dev conflicts on src.txt and carries a link at the --sentinel path.
    const devClone = tmp("sentinel-leaf-dev");
    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
    fs.symlinkSync(victim, path.join(devClone, SENTINEL));
    git(devClone, "add", "-A");
    expect(git(devClone, "commit", "-q", "-m", "dev change with link").ok).toBe(true);
    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
  });

  it("--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel", async () => {
    const { origin, clone } = feature("sync-sentinel-leaf-link-inside-merge");
    commit(clone, { "src.txt": "branch\n", ".gitignore": "local.env\n" }, "feat: code");
    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");

    // origin/dev conflicts on src.txt and carries a link at the --sentinel path to local.env.
    const devClone = tmp("sentinel-leaf-inside-dev");
    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
    fs.symlinkSync(
      path.relative(path.dirname(SENTINEL), "local.env"),
      path.join(devClone, SENTINEL),
    );
    git(devClone, "add", "-A");
    expect(git(devClone, "commit", "-q", "-m", "dev change with inside link").ok).toBe(true);
    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
  });

  it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
    const { clone } = feature("sync-sentinel-outside");
    const outsideDir = tmp("sentinel-outside");
    const externalFile = path.join(outsideDir, "keep.txt");
    fs.writeFileSync(externalFile, "must survive\n");
    const relOutside = path.relative(clone, externalFile);
    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
    fs.symlinkSync(outsideDir, path.join(clone, "docs/plans/escape"));
    fs.symlinkSync(externalFile, path.join(clone, "docs/plans/leaf-link"));

    for (const bad of [
      externalFile,
      relOutside,
      "",
      ".",
      clone,
      "docs/plans/escape/keep.txt",
      "docs/plans/leaf-link",
    ]) {
      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
      expect(fs.existsSync(externalFile)).toBe(true);
      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");

      const reconcileAttempt = await run(clone, [
        "sync",
        "--reconcile-feature",
        "--fid=1-x",
        `--sentinel=${bad}`,
      ]);
      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
      expect(fs.existsSync(externalFile)).toBe(true);
      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");
    }
    expect(fs.lstatSync(path.join(clone, "docs/plans/leaf-link")).isSymbolicLink()).toBe(true);
  });

  it("sync rejects --sentinel traversing a regular-file ancestor with usage exit 2", async () => {
    const { clone } = feature("sync-sentinel-enotdir-eloop");
    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
    fs.symlinkSync(path.join(clone, "src.txt"), path.join(clone, "docs/plans/file-link"));

    for (const bad of [
      "src.txt/.rebase-failed",
      "src.txt/nested/.rebase-failed",
      path.join(clone, "src.txt/.rebase-failed"),
      "docs/plans/file-link/.rebase-failed",
    ]) {
      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
      expect(mergeAttempt.err).toContain("--sentinel");

      const reconcileAttempt = await run(clone, [
        "sync",
        "--reconcile-feature",
        "--fid=1-x",
        `--sentinel=${bad}`,
      ]);
      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
      expect(reconcileAttempt.err).toContain("--sentinel");
    }
    expect(read(clone, "src.txt")).toBe("code v0\n");
  });

  it("sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root", async () => {
    const { origin, clone } = feature("sync-sentinel-symlink-root");
    const alias = path.join(tmp("sync-symlink-holder"), "checkout");
    fs.symlinkSync(clone, alias);
    fs.mkdirSync(path.join(clone, "sub"), { recursive: true });
    const subAlias = path.join(alias, "sub");
    const subSentinel = `../${SENTINEL}`;

    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });

    const pending = await run(alias, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(pending.code, pending.err).toBe(24);
    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    write(clone, "src.txt", "code v0\nbranch\ndev\n");
    git(clone, "add", "src.txt");
    const merged = await run(subAlias, ["sync", "--merge", `--sentinel=${subSentinel}`]);
    expect(merged.code, merged.err).toBe(0);
    expect(merged.json).toMatchObject({ outcome: "merged", sentinel: null });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);

    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const other = tmp("sync-symlink-cloud");
    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
    commit(other, { "src.txt": "cloud\n" }, "feat: cloud");
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    commit(clone, { "src.txt": "local\n" }, "feat: local");

    const recPending = await run(alias, [
      "sync",
      "--reconcile-feature",
      "--fid=1-x",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(recPending.code, recPending.err).toBe(24);
    expect(recPending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    write(clone, "src.txt", "code v0\nbranch\ndev\nlocal\ncloud\n");
    git(clone, "add", "src.txt");
    const recClean = await run(subAlias, [
      "sync",
      "--reconcile-feature",
      "--fid=1-x",
      `--sentinel=${subSentinel}`,
    ]);
    expect(recClean.code, recClean.err).toBe(0);
    expect(recClean.json).toMatchObject({ sentinel: null });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// sync-dev
// ---------------------------------------------------------------------------

describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
  /** A clone on feat/1-x whose local dev is one squash-merge behind origin/dev. */
  function shipped(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat: work");
    landOnDev(origin, { "a.txt": "a\n" }, "feat(1-x): squash-merged");
    return { origin, clone };
  }

  it("fast-forwards local dev without checking it out", async () => {
    const { origin, clone } = shipped("sync-ff");
    const r = await run(clone, ["sync-dev"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      localDev: expect.objectContaining({ state: "fast-forwarded" }),
      branch: "feat/1-x",
      installed: null,
    });
    expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
    expect(currentBranchOf(clone)).toBe("feat/1-x");
  });

  it("schedules a detached disk prune sweep when step files exist without blocking sync-dev", async () => {
    const { clone } = shipped("sync-disk-prune");
    write(clone, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
    const cacheDir = tmp("sync-disk-cache");
    const configDir = tmp("sync-disk-config");
    const r = await run(clone, ["sync-dev"], {
      CI: "",
      CLAUDE_CODE_REMOTE: "",
      CURSOR_REMOTE_AGENT: "",
      XDG_CACHE_HOME: cacheDir,
      XDG_CONFIG_HOME: configDir,
    });
    expect(r.code).toBe(0);
    const stamps = fs
      .readdirSync(path.join(cacheDir, "bkit"))
      .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
    expect(stamps.length).toBeGreaterThanOrEqual(1);
    expect(r.err).toContain("disk prune");
  });

  it("on dev: moves the checkout too, and installs only because dev moved", async () => {
    const { origin, clone } = shipped("sync-on-dev");
    git(clone, "checkout", "-q", "dev");
    write(clone, "package.json", "{}\n");
    const env = { PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 0" })) };
    const r = await run(clone, ["sync-dev"], env);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      localDev: expect.objectContaining({ state: "fast-forwarded" }),
      branch: "dev",
      installed: true,
    });
    expect(sha(clone)).toBe(git(origin, "rev-parse", "dev").out);
    const again = await run(clone, ["sync-dev"], env);
    expect(again.json).toEqual({
      localDev: expect.objectContaining({ state: "equal" }),
      branch: "dev",
      installed: null,
    });
  });

  it("a failed install stops ship (16)", async () => {
    const { clone } = shipped("sync-install-fail");
    git(clone, "checkout", "-q", "dev");
    write(clone, "package.json", "{}\n");
    const r = await run(clone, ["sync-dev"], {
      PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
    });
    expect(r.code).toBe(16);
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" }, installed: false });
    expect(r.err).toContain("dependency install failed");
  });

  it("names the command that shows local-only dev commits, and pushes nothing", async () => {
    const { origin, clone } = shipped("sync-ahead");
    git(clone, "checkout", "-q", "dev");
    commit(clone, { "src.txt": "local code\n" }, "feat: local code");
    git(clone, "checkout", "-q", "feat/1-x");
    const local = sha(clone, "dev");
    const remoteBefore = git(origin, "rev-parse", "dev").out;
    const r = await run(clone, ["sync-dev"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
    expect(r.err).toContain("git log --oneline origin/dev..dev");
    expect(r.err).not.toContain("git pull --rebase");
    expect(git(origin, "rev-parse", "dev").out).toBe(remoteBefore);
    expect(sha(clone, "dev")).toBe(local);
  });

  it("fast-forwards local dev from a clone whose fetch refspec omits dev", async () => {
    const { origin, clone } = shipped("sync-narrow");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    const r = await run(clone, ["sync-dev"]);
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
    expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
  });

  it("exits 10 when the fetch fails", async () => {
    const { clone } = shipped("sync-nofetch");
    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    expect((await run(clone, ["sync-dev"])).code).toBe(10);
  });

  it("emits localDev and keeps exit 16 when the install fails", async () => {
    const { origin, clone } = shipped("sync-localdev-install-fail");
    git(clone, "checkout", "-q", "dev");
    write(clone, "package.json", "{}\n");
    const r = await run(clone, ["sync-dev"], {
      PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
    });
    expect(r.code).toBe(16);
    expect(r.json).toMatchObject({
      localDev: { state: "fast-forwarded", installed: false, target: sha(origin, "dev") },
      branch: "dev",
      installed: false,
    });
    expect(r.json).not.toHaveProperty("devLocal");
    expect(r.json).toHaveProperty(
      "localDev.line",
      expect.stringContaining("the dependency install failed"),
    );
  });

  it("ahead: reports the counts and no git pull --rebase advice", async () => {
    const { origin, clone } = withOrigin("sync-localdev-ahead");
    commit(clone, { "src.txt": "local code\n" }, "feat: local code");
    const local = sha(clone, "dev");
    const r = await run(clone, ["sync-dev"]);
    expect(r.code, r.err).toBe(0);
    expect(r.err).not.toContain("git pull --rebase");
    expect(JSON.stringify(r.json)).not.toContain("git pull --rebase");
    expect(r.json).toMatchObject({ localDev: { state: "ahead", ahead: 1, behind: 0 } });
    expect(r.json).toHaveProperty("localDev.line", expect.stringContaining("1 ahead"));
    expect(sha(clone, "dev")).toBe(local);
    expect(git(origin, "rev-parse", "dev").out).not.toBe(local);
  });
});

const currentBranchOf = (cwd: string) => git(cwd, "branch", "--show-current").out;

describe("shared landed comparison", { timeout: GIT_TIMEOUT }, () => {
  it("preserves unlanded executable bit changes in the shared landed comparison", async () => {
    const { clone } = withOrigin("land-executable");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    fs.chmodSync(path.join(clone, "src.txt"), 0o755);
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: executable mode").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).toBe(sha(clone, "origin/dev:src.txt"));
    expect(git(clone, "ls-tree", "HEAD", "src.txt").out).toMatch(/^100755 /);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toContain("src.txt");
  });

  it("preserves unlanded file type changes in the shared landed comparison", async () => {
    const { clone } = withOrigin("land-symlink");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    fs.rmSync(path.join(clone, "src.txt"));
    fs.symlinkSync("code v0\n", path.join(clone, "src.txt"));
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: symlink mode").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).toBe(sha(clone, "origin/dev:src.txt"));
    expect(git(clone, "ls-tree", "HEAD", "src.txt").out).toMatch(/^120000 /);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toContain("src.txt");
  });

  it("a later dev commit on the same file does not turn a landed branch back into unlanded", async () => {
    const { origin, clone } = withOrigin("land-later");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "src.txt": "code v1\n" }, "feat: change src");
    landOnDev(origin, { "src.txt": "code v1\n" }, "dev carries the branch change");
    landOnDev(origin, { "src.txt": "later dev edit\n" }, "later dev edit");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).not.toBe(sha(clone, "origin/dev:src.txt"));
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([]);
  });

  it("names only the file whose branch version never reached dev", async () => {
    const { origin, clone } = withOrigin("land-partial");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "a.txt": "a one\n", "src.txt": "branch only\n" }, "feat: two files");
    landOnDev(origin, { "a.txt": "a one\n" }, "dev carries a.txt");
    landOnDev(origin, { "a.txt": "a later\n" }, "later dev edit of a.txt");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual(["src.txt"]);
  });

  it("a deleted file that dev deleted and a later commit re-added counts as landed", async () => {
    const { origin, clone } = withOrigin("land-deleted");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    expect(git(clone, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: delete src").ok).toBe(true);
    const other = tmp("other-del");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    expect(git(other, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(other, "commit", "-qm", "dev deletes src").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "re-added\n" }, "later re-add");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    expect(git(clone, "ls-tree", "origin/dev", "src.txt").out).not.toBe("");
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([]);
  });

  it("names a path under a directory named : when dev deleted, re-added and later edited the top-level file", async () => {
    const { origin, clone } = withOrigin("land-colon-readded");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { ":/src.txt": "branch colon file\n" }, "feat: add file under colon dir");
    const other = tmp("other-colon-del");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    expect(git(other, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(other, "commit", "-qm", "dev deletes src").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "code v0\n" }, "dev re-adds src with its original content");
    landOnDev(origin, { "src.txt": "later dev edit\n" }, "later dev edit of src");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([":/src.txt"]);
  });

  it("a path under a directory named : that dev never touched is not reported landed", async () => {
    const { clone } = withOrigin("land-colon-untouched");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { ":/src.txt": "branch colon file\n" }, "feat: add file under colon dir");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([":/src.txt"]);
  });
});

describe("branches land", { timeout: GIT_TIMEOUT }, () => {
  const FID = "12-x";
  const M = "202610";
  /** A main checkout on dev with a bare remote, feat/12-x carrying this run's design. */
  function fixture() {
    const remote = tmp("land-remote");
    const repo = tmp("land-repo");
    git(remote, "init", "-q", "--bare", "-b", "dev");
    git(repo, "init", "-q", "-b", "dev");
    git(repo, "config", "user.email", "t@t");
    git(repo, "config", "user.name", "t");
    write(repo, ".gitignore", "docs/plans/*/logs/**/.lock\n");
    write(repo, "docs/roadmap.md", "# Roadmap\n");
    write(repo, "package.json", JSON.stringify(gatePackage));
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "init");
    git(repo, "remote", "add", "origin", remote);
    git(repo, "push", "-q", "origin", "dev");
    git(repo, "checkout", "-q", "-b", `feat/${FID}`);
    write(repo, `docs/plans/${M}/${FID}-design.md`, "# design\n");
    write(
      repo,
      `docs/plans/${M}/logs/${FID}/status.jsonl`,
      '{"type":"workflow-started","workflow":"design"}\n',
    );
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "design");
    return { repo, remote };
  }
  const land = (cwd: string, env: Record<string, string>, ...extra: string[]) =>
    run(cwd, ["land", "--workflow=design", `--fid=${FID}`, `--month=${M}`, ...extra], env);

  it("refuses a workflow other than design or plan", async () => {
    const { repo } = fixture();
    expect(
      (await run(repo, ["land", "--workflow=build", `--fid=${FID}`, `--month=${M}`])).code,
    ).toBe(2);
  });

  it("local: stops (17) when this run's artifacts were written to the main checkout, untracked", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, `docs/plans/${M}/logs/${FID}/stray.md`, "oops\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("written to the main checkout instead of the worktree");
  });

  /** The bare remote refuses every push to dev, the way a protected branch does. */
  const protectDev = (remote: string) =>
    fs.writeFileSync(
      path.join(remote, "hooks", "pre-receive"),
      '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
      { mode: 0o755 },
    );
  /** A git that lands a foreign commit on the remote's dev right before each dev push (`once`: the first only). */
  const racingGit = (remote: string, once: boolean) => {
    const base = tmp("race");
    return stubBin({
      git: [
        `case "$*" in *"push origin HEAD:dev"*)`,
        once ? `  if [ ! -f "${base}/raced" ]; then` : `  if true; then`,
        `    : > "${base}/raced"; d="${base}/c$$"`,
        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m foreign && "${REAL_GIT}" push -q origin HEAD:dev)`,
        `  fi ;;`,
        `esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
  };
  const DONE = `docs(${FID}): design DONE bkit [skip ci]`;

  it("local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      shape: "local",
      transport: "git",
      canonicalRef: "origin/dev",
      scanResult: "clean",
      pushAttempts: 1,
      localDev: { state: "fast-forwarded" },
    });
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(git(remote, "show", `dev:docs/plans/${M}/${FID}-design.md`).out).toBe("# design");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
    // The main checkout is never written to: the transport row is logged instead.
    expect(read(repo, `docs/plans/${M}/logs/${FID}/status.jsonl`)).not.toContain(
      '"type":"close-transport"',
    );
    expect(r.err).toContain("close-transport row not written");
    expect(r.err).toContain("Local dev:");
    expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
  });

  it("a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const before = sha(repo, "dev");
    // Every fetch fails once the close is pushed.
    const pushed = path.join(tmp("fetch-after"), "pushed");
    const bin = stubBin({
      git: [
        `[ "$1" = fetch ] && [ -f "${pushed}" ] && exit 1`,
        `case "$*" in *"push origin HEAD:dev"*) "${REAL_GIT}" "$@" && : > "${pushed}"; exit ;; esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ localDev: { state: "unavailable", reason: "fetch-failed" } });
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(sha(repo, "dev")).toBe(before);
  });

  it("fast-forwards local dev to the fetched origin/dev tip and emits localDev", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    // A second close lands on origin/dev right after this close's push.
    const base = tmp("tip-after");
    const bin = stubBin({
      git: [
        `case "$*" in *"push origin HEAD:dev"*)`,
        `  "${REAL_GIT}" "$@"; rc=$?`,
        `  if [ $rc -eq 0 ] && [ ! -f "${base}/raced" ]; then`,
        `    : > "${base}/raced"; d="${base}/c$$"`,
        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m "second close" && "${REAL_GIT}" push -q origin HEAD:dev)`,
        `  fi`,
        `  exit $rc ;;`,
        `esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
    expect(r.code, r.err).toBe(0);
    const tip = sha(remote, "dev");
    expect(r.json?.landedSha).not.toBe(tip);
    expect(sha(repo, "dev")).toBe(tip);
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", target: tip, to: tip } });
    expect(r.json).toHaveProperty(
      "localDev.line",
      expect.stringContaining(`landed on origin/dev (${String(r.json?.landedSha).slice(0, 7)})`),
    );
  });

  it("a runtime that cannot push dev emits localDev not-applicable", async () => {
    const { repo, remote } = fixture();
    const merged = squashOnRemote(repo);
    // origin/dev moves on, so a sync that ran anyway would move local dev.
    landOnDev(remote, { "later.txt": "later\n" });
    const gh = ghMergingOnRetry(merged);
    write(gh.base, "merged", "");
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      localDev: { state: "not-applicable", reason: "no-dev-push-runtime" },
    });
    expect(sha(repo, "dev")).toBe(merged);
  });

  it("a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    // Only the main checkout's install fails; the throwaway checkout and the gate scripts still run.
    const runner = path.join(REPO_ROOT, "tests/fixtures/gates/pnpm.cjs");
    const bin = stubBin({
      [PACKAGE_RUNNER]: `[ "$1" = install ] && [ "$(pwd -P)" = "${repo}" ] && exit 1\nexec node "${runner}" "$@"`,
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", installed: false } });
    expect(r.json).toHaveProperty(
      "localDev.line",
      expect.stringContaining("the dependency install failed"),
    );
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("the landPr fallback on a runtime that pushes dev emits localDev", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
    protectDev(remote);
    // `pr merge` squashes the pushed branch onto the remote's dev, past the pre-receive hook.
    const base = tmp("gh-pr-route");
    const inRemote = `"${REAL_GIT}" -c user.email=t@t -c user.name=t -C "${remote}"`;
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr list") echo '[{"number":5,"url":"https://github.com/o/r/pull/5","title":"docs(${FID}): design DONE"}]' ;;`,
        `  "pr merge") oid=$(${inRemote} commit-tree "refs/heads/feat/${FID}^{tree}" -p refs/heads/dev -m "docs(${FID}): design DONE bkit [skip ci]") &&`,
        `    ${inRemote} update-ref refs/heads/dev "$oid" && echo "$oid" > "${base}/merged" ;;`,
        `  "pr view") if [ -f "${base}/merged" ]; then echo "{\\"number\\":5,\\"state\\":\\"MERGED\\",\\"baseRefName\\":\\"dev\\",\\"mergeCommit\\":{\\"oid\\":\\"$(cat "${base}/merged")\\"}}"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
        `esac`,
      ].join("\n"),
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) }, "--issue=12");
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ shape: "pr", transport: "gh", prNumber: 5 });
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("local: lands with files staged in the main checkout and leaves them staged", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, "notes.txt", "mine\n");
    git(repo, "add", "notes.txt");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(git(remote, "show", "dev:notes.txt").ok).toBe(false);
    expect(git(repo, "diff", "--cached", "--name-only").out).toBe("notes.txt");
  });

  it("local: dev with commits of its own is left alone; only the close is pushed", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "commit", "-q", "--allow-empty", "-m", "wip");
    const wip = sha(repo, "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
    expect(sha(repo, "dev")).toBe(wip);
    expect(git(remote, "log", "--format=%s", "dev").out).not.toContain("wip");
    expect(r.err).toContain("close-transport row not written");
  });

  it("local: the main checkout on another branch stays there; only the dev pointer moves", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "-b", "other", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
    expect(git(repo, "branch", "--show-current").out).toBe("other");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("dev moved during the push: rebuilds on the new dev and pushes again", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(racingGit(remote, true)) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushAttempts: 2 });
    expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`${DONE}\nforeign`);
    expect(r.err).toContain("dev moved before push 1 of 3");
  });

  it("dev moved before every push: stops (8) with nothing landed and the branch kept", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(racingGit(remote, false)) });
    expect(r.code).toBe(8);
    expect(r.err).toContain("dev moved before each of 3 pushes");
    expect(git(remote, "log", "--format=%s", "dev").out).not.toContain(DONE);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
    expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
  });

  it("local: stops (17) when the squash would bring non-doc files to dev", async () => {
    const { repo } = fixture();
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "code on a design branch");
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("close staged non-doc files");
  });

  it("local: names unpushed dev as the cause when the branch carries it", async () => {
    const { repo } = fixture();
    // The branch's own base is an unpushed dev commit: the squash carries its paths.
    git(repo, "checkout", "-q", "dev");
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "unpushed dev work");
    git(repo, "checkout", "-q", `feat/${FID}`);
    git(repo, "rebase", "-q", "dev");

    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("close staged non-doc files");
    expect(r.err).toContain("src/app.ts");
    expect(r.err).toContain("all of them are local dev's content");
    expect(r.err).toContain("1 commit(s) ahead of origin/dev");
    expect(r.err).toContain("inspect it with git log --oneline origin/dev..dev");
    expect(git(repo, "log", "--format=%s", "origin/dev")).not.toContain(DONE);
  });

  it("unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "unpushed dev work");
    git(repo, "checkout", "-q", `feat/${FID}`);
    git(repo, "rebase", "-q", "dev");

    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).not.toContain("git push origin dev");
    expect(r.err).toContain("git log --oneline origin/dev..dev");
    expect(r.err).toMatch(/by hand/);
  });

  it("local: separates this run's own non-doc file from the unpushed dev work it inherited", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "unpushed dev work");
    git(repo, "checkout", "-q", `feat/${FID}`);
    write(repo, "src/mine.ts", "export const mine = 1;\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "code this run made");
    git(repo, "rebase", "-q", "dev");

    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("src/app.ts");
    expect(r.err).toContain("src/mine.ts");
    expect(r.err).toContain("1 of them are local dev's content");
  });

  it("PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh", async () => {
    const { repo, remote } = fixture();
    protectDev(remote);
    const bin = stubBin({ gh: "exit 4" });
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
      "--issue=12",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ stage: "open" });
    expect(r.err).toContain("refused the dev push — closing through a PR instead");
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`).out).toBe(
      `docs(${FID}): design roadmap update bkit [skip ci]`,
    );
  });

  it("PR shape on a laptop: commits the roadmap row in the worktree holding the branch", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
    protectDev(remote);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(stubBin({ gh: "exit 4" })) },
      "--issue=12",
    );
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ stage: "open" });
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`).out).toBe(
      `docs(${FID}): design roadmap update bkit [skip ci]`,
    );
    expect(git(repo, "branch", "--show-current").out).toBe("dev");
  });

  /** gh for PR 5: the first merge refuses, the second lands `merged`; every update-branch is logged. */
  const ghMergingOnRetry = (merged: string, state = "OPEN", prBase = "dev") => {
    const base = tmp("gh");
    return {
      base,
      bin: stubBin({
        gh: [
          `case "$1 $2" in`,
          `  "pr merge") n=$(cat "${base}/n" 2>/dev/null || echo 0); n=$((n+1)); echo $n > "${base}/n"`,
          `    [ $n -ge 2 ] && { : > "${base}/merged"; exit 0; }; echo "not mergeable" >&2; exit 1 ;;`,
          `  "pr update-branch") echo update >> "${base}/updates"; exit 0 ;;`,
          `  "pr view") if [ -f "${base}/merged" ]; then echo '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"${merged}"}}'; elif [ "${state}" = UNREAD ] && [ ! -f "${base}/read" ]; then : > "${base}/read"; echo "HTTP 502" >&2; exit 1; elif [ "${state}" = UNREAD ]; then echo '{"number":5,"state":"OPEN","baseRefName":"${prBase}"}'; else echo '{"number":5,"state":"${state}","baseRefName":"${prBase}"}'; fi ;;`,
          `esac`,
        ].join("\n"),
      }),
    };
  };
  /** What GitHub's squash-merge of feat/{fid} would put on the remote's dev. */
  const squashOnRemote = (repo: string) => {
    git(repo, "checkout", "-q", "dev");
    git(repo, "merge", "-q", "--squash", `feat/${FID}`);
    git(repo, "commit", "-qm", `docs(${FID}): design DONE`);
    git(repo, "push", "-q", "origin", "dev");
    const merged = sha(repo, "dev");
    git(repo, "checkout", "-q", `feat/${FID}`);
    return merged;
  };

  it("PR merge refused: updates the PR branch from dev and merges on the next try", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    const gh = ghMergingOnRetry(merged);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      shape: "pr",
      transport: "gh",
      prNumber: 5,
      landedSha: merged,
      pushAttempts: 0,
    });
    // The retry merged dev in locally and pushed; GitHub was never asked to update the branch.
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
    expect(git(repo, "merge-base", "--is-ancestor", "origin/dev", `origin/feat/${FID}`).ok).toBe(
      true,
    );
  });

  /** `.worktrees/12-x` holding feat/12-x, owned by a workflow (so the close would remove it). */
  const ownedWorktree = (repo: string) => {
    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
    const common = git(repo, "rev-parse", "--path-format=absolute", "--git-common-dir").out;
    write(common, `bkit-outbox/${FID}/.worktree-owned`, "");
    return path.join(repo, ".worktrees", FID);
  };

  async function landEntryShape(workflow: "design" | "plan", executable: boolean) {
    const { repo } = fixture();
    const artifact = `docs/plans/${M}/${FID}-${workflow}.md`;
    write(repo, artifact, `# ${workflow}\n`);
    git(repo, "add", artifact);
    git(repo, "commit", "-qm", `docs: ${workflow} artifact`);
    const merged = squashOnRemote(repo);
    if (executable) {
      fs.chmodSync(path.join(repo, artifact), 0o755);
      git(repo, "add", artifact);
      git(repo, "commit", "-qm", "docs: executable artifact after squash");
    }
    expect(sha(repo, `HEAD:${artifact}`)).toBe(sha(repo, `origin/dev:${artifact}`));
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    const gh = ghMergingOnRetry(merged);
    write(gh.base, "merged", "");
    const result = await run(
      repo,
      [
        "land",
        `--workflow=${workflow}`,
        `--fid=${FID}`,
        `--month=${M}`,
        "--pr=5",
        `--branch=feat/${FID}`,
      ],
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(gh.bin) },
    );
    return {
      code: result.code,
      err: result.err,
      branchRetained: git(repo, "rev-parse", "--verify", "--quiet", `refs/heads/feat/${FID}`).ok,
      worktreeRetained: fs.existsSync(wt),
    };
  }

  it("uses tree entry equivalence for design and plan land cleanup", async () => {
    const designMode = await landEntryShape("design", true);
    const planMode = await landEntryShape("plan", true);
    expect(designMode.code, designMode.err).toBe(18);
    expect(planMode.code, planMode.err).toBe(18);
    expect(designMode).toMatchObject({ branchRetained: true, worktreeRetained: true });
    expect(planMode).toMatchObject({ branchRetained: true, worktreeRetained: true });
    const designEquivalent = await landEntryShape("design", false);
    const planEquivalent = await landEntryShape("plan", false);
    expect(designEquivalent.code, designEquivalent.err).toBe(0);
    expect(planEquivalent.code, planEquivalent.err).toBe(0);
    expect(designEquivalent).toMatchObject({ branchRetained: false, worktreeRetained: false });
    expect(planEquivalent).toMatchObject({ branchRetained: false, worktreeRetained: false });
  });

  it("local: uncommitted work in the feature worktree keeps the worktree and the branch", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: false, reason: "uncommitted" } });
    expect(r.err).toContain("holds work that was never committed");
    expect(read(wt, `docs/plans/${M}/logs/${FID}/notes.md`)).toBe("never committed\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("land detects uncommitted work in a registered linked worktree outside .worktrees", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = path.join(tmp("host-wt"), FID);
    git(repo, "worktree", "add", "-q", wt, `feat/${FID}`);
    const realWt = fs.realpathSync(wt);
    write(realWt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: false, reason: "uncommitted" } });
    expect(r.err).toContain("holds work that was never committed");
    expect(r.err).toContain(realWt);
    expect(read(realWt, `docs/plans/${M}/logs/${FID}/notes.md`)).toBe("never committed\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("branch work missing from dev: stops (18) and keeps the branch and its worktree", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    write(repo, `docs/plans/${M}/logs/${FID}/late.md`, "committed after the merge\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "late");
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    const gh = ghMergingOnRetry(merged);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(18);
    expect(r.err).toContain("carries work origin/dev does not");
    expect(r.err).toContain(`docs/plans/${M}/logs/${FID}/late.md`);
    expect(read(wt, `docs/plans/${M}/logs/${FID}/late.md`)).toBe("committed after the merge\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("PR state unread (one gh view failed): retried like an open PR, then merges", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    const gh = ghMergingOnRetry(merged, "UNREAD");
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ shape: "pr", landedSha: merged });
    // Try 1 lost to the failed read, try 2 to the refused merge, try 3 merges.
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
  });

  it("PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open", async () => {
    const { repo } = fixture();
    const base = tmp("gh-never");
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr merge") echo "not mergeable" >&2; exit 1 ;;`,
        `  "pr update-branch") echo update >> "${base}/updates"; exit 0 ;;`,
        `  "pr view") echo '{"number":5,"state":"OPEN","baseRefName":"dev"}' ;;`,
        `esac`,
      ].join("\n"),
    });
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("PR 5 still not merged after 3 tries — left open");
    expect(fs.existsSync(path.join(base, "updates"))).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("local: a squash that drops the branch's ledger rows puts them back (no merge=union)", async () => {
    const { repo, remote } = fixture();
    const LEDGER = ".bkit/friction.jsonl";
    // The ledger exists on dev with one row; dev and the branch each append one.
    git(repo, "checkout", "-q", "dev");
    write(repo, LEDGER, '{"id":"a"}\n');
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "ledger");
    git(repo, "push", "-q", "origin", "dev");
    write(repo, LEDGER, '{"id":"a"}\n{"id":"dev"}\n');
    git(repo, "commit", "-qam", "dev row");
    git(repo, "push", "-q", "origin", "dev");
    git(repo, "checkout", "-q", `feat/${FID}`);
    git(repo, "merge", "-q", "dev~1");
    write(repo, LEDGER, '{"id":"a"}\n{"id":"branch"}\n');
    git(repo, "commit", "-qam", "branch row");
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "show", `dev:${LEDGER}`).out.split("\n")).toEqual([
      '{"id":"a"}',
      '{"id":"dev"}',
      '{"id":"branch"}',
    ]);
  });

  it("land removes the worktree when only the copied .env is untracked", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, ".env", "TOKEN=x\n");
    write(wt, ".bkit/.env", "BKIT_TOKEN=x\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: true } });
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
  });

  it("land keeps the worktree for real leftovers and names only them, not the copied .env", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, ".env", "TOKEN=x\n");
    write(wt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      worktree: {
        removed: false,
        reason: "uncommitted",
        files: [`?? docs/plans/${M}/logs/${FID}/notes.md`],
      },
    });
  });

  it("local: lands and audits from a clone whose fetch refspec omits dev", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(sha(repo, "origin/dev")).toBe(sha(remote, "dev"));
    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
  });

  it("a concurrent landing already moved local dev past this close: localDev is equal, no publish advice", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    // Right after this close's push lands, a second close lands on top of it and
    // fast-forwards the main checkout's dev, before this close's own fast-forward.
    const base = tmp("race-after");
    const bin = stubBin({
      git: [
        `case "$*" in *"push origin HEAD:dev"*)`,
        `  "${REAL_GIT}" "$@"; rc=$?`,
        `  if [ $rc -eq 0 ] && [ ! -f "${base}/raced" ]; then`,
        `    : > "${base}/raced"; d="${base}/c$$"`,
        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m "second close" && "${REAL_GIT}" push -q origin HEAD:dev)`,
        `    "${REAL_GIT}" -C "${repo}" fetch -q origin +refs/heads/dev:refs/remotes/origin/dev`,
        `    "${REAL_GIT}" -C "${repo}" merge -q --ff-only origin/dev`,
        `  fi`,
        `  exit $rc ;;`,
        `esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`second close\n${DONE}`);
    expect(r.json).toMatchObject({ localDev: { state: "equal" } });
    expect(r.err).not.toContain("git pull --rebase origin dev && git push origin dev");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("local: a locked throwaway checkout left by a killed close is removed, then the close lands", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const left = path.join(repo, ".worktrees", `_land-${FID}`);
    git(repo, "worktree", "add", "-q", "--lock", "--detach", left, "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(fs.existsSync(left)).toBe(false);
  });

  /** gh for PR 5 that logs every call; `pr view` prints `view` (JSON), `pr merge` always succeeds. */
  const ghLogging = (view: string) => {
    const base = tmp("gh-log");
    return {
      base,
      bin: stubBin({
        gh: [
          `echo "$*" >> "${base}/calls"`,
          `case "$1 $2" in`,
          `  "pr merge") : > "${base}/merged"; exit 0 ;;`,
          `  "pr update-branch") exit 0 ;;`,
          `  "pr view") echo '${view}' ;;`,
          `esac`,
        ].join("\n"),
      }),
    };
  };
  const callsOf = (base: string) =>
    fs.existsSync(path.join(base, "calls")) ? read(base, "calls").trim().split("\n") : [];

  it("landPr refuses a main-based PR without retrying", async () => {
    const { repo } = fixture();
    const gh = ghLogging('{"number":5,"state":"OPEN","baseRefName":"main"}');
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("releases stay manual");
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr merge"))).toEqual([]);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr update-branch"))).toEqual([]);
  });

  it("landPr refuses when the PR base is unknown", async () => {
    const { repo } = fixture();
    const gh = ghLogging('{"number":5,"state":"OPEN"}');
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr merge"))).toEqual([]);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr update-branch"))).toEqual([]);
  });

  it("PR not open (closed): stops (17) at once, no retry", async () => {
    const { repo } = fixture();
    const gh = ghMergingOnRetry(squashOnRemote(repo), "CLOSED");
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("did not reach MERGED (state=CLOSED)");
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
  });

  /** Gate or hook shell lines that report a tests-lock wait, as the machine lock's wrapper does. */
  const LOCK_WAIT = `printf 'lock=tests\\noutcome=gave-up\\n' > "$LOCAL_STACK_LOCK_STATUS_FILE"`;
  /** Make `script` every landing gate on origin/dev; leaves the main checkout on dev. */
  const gateOnDev = (repo: string, script: string) => {
    git(repo, "checkout", "-q", "dev");
    const scripts = { "bkit:gate:min": script, "bkit:gate:static-unit": script };
    write(repo, "package.json", JSON.stringify({ scripts }));
    git(repo, "commit", "-qam", "gate");
    git(repo, "push", "-q", "origin", "dev");
  };
  /** Every push from `repo` runs into the held tests lock in its pre-push hook. */
  const pushWaitsOnLock = (repo: string) =>
    fs.writeFileSync(
      path.join(repo, ".git", "hooks", "pre-push"),
      `#!/bin/sh\n${LOCK_WAIT}\nexit 1\n`,
      { mode: 0o755 },
    );

  it("returns exit 81 when the direct landing waits on the tests lock", async () => {
    const { repo, remote } = fixture();
    gateOnDev(repo, `${LOCK_WAIT}; exit 75`);
    const before = sha(remote, "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code, r.err).toBe(81);
    expect(sha(remote, "dev")).toBe(before);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("returns exit 81 when a PR-close push waits on the tests lock", async () => {
    const first = fixture();
    protectDev(first.remote);
    pushWaitsOnLock(first.repo);
    const opening = await land(
      first.repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
      "--issue=12",
      `--branch=feat/${FID}`,
    );
    expect(opening.code, opening.err).toBe(81);
    expect(git(first.remote, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(
      false,
    );

    const second = fixture();
    const gh = ghMergingOnRetry(squashOnRemote(second.repo));
    pushWaitsOnLock(second.repo);
    const merging = await land(
      second.repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(merging.code, merging.err).toBe(81);
    // The wait is the one of the push that follows the merge of dev, after one refused merge.
    expect(read(gh.base, "n").trim()).toBe("1");
    expect(git(second.repo, "merge-base", "--is-ancestor", "origin/dev", `feat/${FID}`).ok).toBe(
      true,
    );
  });

  it("returns exit 19 when removing the workflow lock throws after the landing", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "-b", "other", "dev");
    const lock = `docs/plans/${M}/logs/${FID}/.lock`;
    write(repo, lock, `2027-01-01T00:00:00Z design ${FID} abcd1234\n`);
    // A read-only folder refuses the removal; `bkit:test:file` drops root's override of it.
    const logs = path.dirname(path.join(repo, lock));
    fs.chmodSync(logs, 0o555);
    try {
      const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
      expect(r.code, r.err).toBe(19);
      expect(r.err).toContain("Lock removal failed");
      expect(r.err).toContain(lock);
      expect(r.err).not.toMatch(/\bbranches\s+land\b/);
      expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
      expect(fs.existsSync(path.join(repo, lock))).toBe(true);
    } finally {
      fs.chmodSync(logs, 0o755);
    }
  });

  /** The command `branches land` prints to repeat: from its `cd` to the end of that line. */
  const repeatOf = (err: string) => /\bcd\s.*\bbranches\s+land\b.*$/m.exec(err)?.[0];
  /**
   * Make a recording stand-in the repo's pinned `bkit`, and return the file it records
   * to. `branches land` names the binary that exists when it prints, so pin it first.
   */
  const pinStandIn = (repo: string) => {
    const calls = path.join(tmp("repeat"), "calls");
    write(repo, ".git/info/exclude", "node_modules/\n");
    write(
      repo,
      "node_modules/.bin/bkit",
      `#!/bin/sh\nprintf '%s\\n' "$(pwd -P)" "$@" > "${calls}"\n`,
    );
    fs.chmodSync(path.join(repo, "node_modules/.bin/bkit"), 0o755);
    return calls;
  };
  /**
   * Run `command` in a POSIX shell from another folder, and read what the stand-in
   * recorded in `calls`: the folder it was called in, and its arguments with
   * `--flag value` read as `--flag=value`.
   */
  const runPrinted = (calls: string, command: string) => {
    const shell = spawnSync("/bin/sh", ["-c", command], {
      cwd: tmp("elsewhere"),
      encoding: "utf-8",
    });
    expect(shell.status, `${command}\n${shell.stderr}`).toBe(0);
    const [cwd, ...args] = fs.readFileSync(calls, "utf-8").trimEnd().split("\n");
    const flags = args
      .join("\n")
      .replace(/^(--[a-z-]+)\n(?!--)/gm, "$1=")
      .split("\n")
      .filter((a) => a !== "--json");
    return { cwd, args: flags.sort() };
  };

  it("prints the command to repeat when nothing landed, and not on exit 18", async () => {
    // A value only correct quoting carries through a shell.
    const token = `it's a $HOME "lock"`;
    const stops: [number, (repo: string, remote: string) => Record<string, string>][] = [
      [
        8,
        (repo, remote) => {
          git(repo, "checkout", "-q", "dev");
          return { PATH: withBin(racingGit(remote, false)) };
        },
      ],
      [
        17,
        (repo) => {
          commit(repo, { "src/app.ts": "export {};\n" }, "code on a design branch");
          git(repo, "checkout", "-q", "dev");
          return {};
        },
      ],
      [
        81,
        (repo) => {
          gateOnDev(repo, `${LOCK_WAIT}; exit 75`);
          return {};
        },
      ],
      [
        1,
        (repo) => {
          gateOnDev(repo, "exit 7");
          return {};
        },
      ],
    ];
    for (const [code, arrange] of stops) {
      const { repo, remote } = fixture();
      const env = arrange(repo, remote);
      const calls = pinStandIn(repo);
      const r = await land(
        repo,
        { BKIT_RUNTIME: "LOCAL", ...env },
        "--issue=12",
        `--branch=feat/${FID}`,
        `--token=${token}`,
      );
      expect(r.code, r.err).toBe(code);
      const command = repeatOf(r.err);
      expect(command, `exit ${code}: ${r.err}`).toBeDefined();
      expect(runPrinted(calls, command!), `exit ${code}`).toEqual({
        cwd: repo,
        args: [
          "branches",
          "land",
          `--branch=feat/${FID}`,
          `--fid=${FID}`,
          "--issue=12",
          `--month=${M}`,
          `--token=${token}`,
          "--workflow=design",
        ].sort(),
      });
    }

    const landed = fixture();
    git(landed.repo, "checkout", "-q", "dev");
    const done = await land(landed.repo, { BKIT_RUNTIME: "LOCAL" });
    expect(done.code, done.err).toBe(0);
    expect(done.err).not.toMatch(/\bbranches\s+land\b/);

    const handed = fixture();
    protectDev(handed.remote);
    const mcp = await land(
      handed.repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
      "--issue=12",
      `--branch=feat/${FID}`,
    );
    expect(mcp.code, mcp.err).toBe(80);
    expect(mcp.err).not.toMatch(/\bbranches\s+land\b/);

    const late = fixture();
    const merged = squashOnRemote(late.repo);
    commit(late.repo, { [`docs/plans/${M}/logs/${FID}/late.md`]: "after the merge\n" }, "late");
    git(late.repo, "checkout", "-q", "dev");
    // The refused first merge needs a checkout of the branch to merge dev into.
    ownedWorktree(late.repo);
    const unverified = await land(
      late.repo,
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(ghMergingOnRetry(merged).bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(unverified.code, unverified.err).toBe(18);
    expect(unverified.err).not.toMatch(/\bbranches\s+land\b/);
  });

  /** stderr without the printed command, which carries every flag of the call again. */
  const causeOf = (err: string) => err.replace(repeatOf(err) ?? "", "");
  /** `--pr=5` with a merge commit passed back, and a `gh` that cannot be asked about the PR. */
  const landGiven = (repo: string, merged: string) =>
    land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
      "--pr=5",
      `--merged-sha=${merged}`,
      `--branch=feat/${FID}`,
    );
  const designDoc = `docs/plans/${M}/${FID}-design.md`;
  const statusFile = `docs/plans/${M}/logs/${FID}/status.jsonl`;

  it("does not report a landing when the merged commit's document is missing on origin/dev", async () => {
    // A branch commit never merged, then the tip of dev, which does not hold the document.
    // The first message may name the commit or the document; the second only lacks the document.
    const cases: [string, (given: string) => RegExp][] = [
      [`feat/${FID}`, (given) => new RegExp(`${designDoc}|${given.slice(0, 7)}`)],
      ["origin/dev", () => new RegExp(designDoc)],
    ];
    for (const [ref, named] of cases) {
      const { repo } = fixture();
      const given = sha(repo, ref);
      const r = await landGiven(repo, given);
      expect(r.code, `${ref}: ${r.err}`).toBe(17);
      const cause = causeOf(r.err);
      expect(cause, ref).toMatch(named(given));
      expect(cause, ref).toContain("--merged-sha");
      expect(cause, ref).toMatch(/merge commit/i);
      expect(read(repo, statusFile), ref).not.toContain('"type":"close-transport"');
    }
  });

  it("does not report a landing when the merge commit is not on origin/dev", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    commit(repo, { [designDoc]: "# older design\n" }, "an earlier design");
    git(repo, "push", "-q", "origin", "dev");
    git(repo, "checkout", "-q", `feat/${FID}`);
    // This commit also fails the body scan and the transport cross-check; neither may answer first.
    commit(
      repo,
      {
        [statusFile]:
          '{"type":"runtime-resolved","runtimeGithubCli":false,"runtimeDevPushes":false}\n',
      },
      "late\n\nci [skip ci]",
    );
    // The branch tip, then a commit that cannot be read.
    for (const given of [sha(repo, "HEAD"), "0".repeat(40)]) {
      const r = await landGiven(repo, given);
      expect(r.code, `${given}: ${r.err}`).toBe(17);
      const cause = causeOf(r.err);
      expect(cause).toContain(given.slice(0, 7));
      expect(cause).toContain("--merged-sha");
      expect(cause).toMatch(/merge commit/i);
      expect(read(repo, statusFile)).not.toContain('"type":"close-transport"');
    }
  });

  it("a --pr re-run after exit 81 pushes the merge of dev that the first run committed", async () => {
    const { repo, remote } = fixture();
    git(repo, "push", "-q", "origin", `feat/${FID}`);
    landOnDev(remote, { "docs/notes.md": "a later note\n" });
    const devMoved = sha(remote, "dev");
    const base = tmp("gh-behind");
    const git_ = `"${REAL_GIT}"`;
    // GitHub refuses the merge until the remote branch contains dev, then squash-merges it.
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr merge")`,
        `    ${git_} -C "${remote}" merge-base --is-ancestor dev feat/${FID} || { echo "not mergeable" >&2; exit 1; }`,
        `    ${git_} clone -q -b dev "${remote}" "${base}/c" && cd "${base}/c" && ${git_} merge -q --squash origin/feat/${FID} && ${git_} -c user.email=t@t -c user.name=t commit -qm "docs(${FID}): design DONE" && ${git_} push -q origin HEAD:dev && ${git_} rev-parse HEAD > "${base}/merged" ;;`,
        `  "pr view") if [ -f "${base}/merged" ]; then printf '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"%s"}}\\n' "$(cat "${base}/merged")"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
        `esac`,
      ].join("\n"),
    });
    const rerun = () =>
      land(
        repo,
        { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
        "--pr=5",
        `--branch=feat/${FID}`,
      );
    const remoteHoldsDev = () =>
      git(remote, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok;

    pushWaitsOnLock(repo);
    const waited = await rerun();
    expect(waited.code, waited.err).toBe(81);
    expect(git(repo, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok).toBe(true);
    expect(remoteHoldsDev()).toBe(false);

    fs.rmSync(path.join(repo, ".git", "hooks", "pre-push"));
    const again = await rerun();

    expect(remoteHoldsDev(), again.err).toBe(true);
    expect(again.code, again.err).toBe(0);
  });

  it("a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds", async () => {
    const { repo, remote } = fixture();
    git(repo, "push", "-q", "origin", `feat/${FID}`);
    landOnDev(remote, { "docs/notes.md": "a later note\n" });
    const base = tmp("gh-behind-theirs");
    const git_ = `"${REAL_GIT}"`;
    // GitHub refuses the merge until the remote branch contains dev, then squash-merges it.
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr merge")`,
        `    ${git_} -C "${remote}" merge-base --is-ancestor dev feat/${FID} || { echo "not mergeable" >&2; exit 1; }`,
        `    ${git_} clone -q -b dev "${remote}" "${base}/c" && cd "${base}/c" && ${git_} merge -q --squash origin/feat/${FID} && ${git_} -c user.email=t@t -c user.name=t commit -qm "docs(${FID}): design DONE" && ${git_} push -q origin HEAD:dev && ${git_} rev-parse HEAD > "${base}/merged" ;;`,
        `  "pr view") if [ -f "${base}/merged" ]; then printf '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"%s"}}\\n' "$(cat "${base}/merged")"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
        `esac`,
      ].join("\n"),
    });
    const rerun = () =>
      land(
        repo,
        { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
        "--pr=5",
        `--branch=feat/${FID}`,
      );

    pushWaitsOnLock(repo);
    const waited = await rerun();
    expect(waited.code, waited.err).toBe(81);
    fs.rmSync(path.join(repo, ".git", "hooks", "pre-push"));

    // Someone else adds a commit to the PR branch while the run waits.
    const other = tmp("theirs");
    git(other, "clone", "-q", "-b", `feat/${FID}`, remote, ".");
    git(other, "config", "user.email", "t@t");
    git(other, "config", "user.name", "t");
    commit(other, { "docs/theirs.md": "their note\n" }, "their commit");
    git(other, "push", "-q", "origin", `feat/${FID}`);
    const theirs = sha(other, "HEAD");

    const again = await rerun();

    expect(
      git(remote, "merge-base", "--is-ancestor", theirs, `feat/${FID}`).ok,
      `the remote branch lost ${theirs}: ${again.err}`,
    ).toBe(true);
    expect(again.code, again.err).toBe(17);
    expect(causeOf(again.err)).toContain(`feat/${FID}`);
  });

  it("a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook", async () => {
    const { repo, remote } = fixture();
    git(repo, "push", "-q", "origin", `feat/${FID}`);
    // dev gains a doc, so the retry merges it, and a code file, which CI has to check.
    landOnDev(remote, { "docs/notes.md": "a later note\n", "src.txt": "code from dev\n" });
    const devMoved = sha(remote, "dev");
    protectDev(remote);
    const base = tmp("gh-reuse");
    const git_ = `"${REAL_GIT}"`;
    // PR 5 is already open. GitHub refuses the merge until the remote branch contains dev, then
    // squash-merges it onto the protected dev.
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr list") echo '[{"number":5,"url":"u","title":"t","state":"OPEN","baseRefName":"dev"}]' ;;`,
        `  "pr merge")`,
        `    ${git_} -C "${remote}" merge-base --is-ancestor dev feat/${FID} || { echo "not mergeable" >&2; exit 1; }`,
        `    ${git_} clone -q -b dev "${remote}" "${base}/c" && cd "${base}/c" && ${git_} merge -q --squash origin/feat/${FID} && ${git_} -c user.email=t@t -c user.name=t commit -qm "docs(${FID}): design DONE" && ${git_} push -q origin HEAD:refs/heads/gh-merge && ${git_} -C "${remote}" update-ref refs/heads/dev "$(${git_} rev-parse HEAD)" && ${git_} rev-parse HEAD > "${base}/merged" ;;`,
        `  "pr view") if [ -f "${base}/merged" ]; then printf '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"%s"}}\\n' "$(cat "${base}/merged")"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
        `esac`,
      ].join("\n"),
    });
    const rerun = () =>
      land(
        repo,
        { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
        "--issue=12",
        `--branch=feat/${FID}`,
      );
    const remoteHoldsDev = () =>
      git(remote, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok;
    // As the shipped pre-push hook does with a PR open: a [skip ci] HEAD is refused when the push
    // changes code. While `busy` exists, the push of a merge commit waits on the tests lock.
    const busy = path.join(base, "busy");
    write(base, "busy", "");
    fs.writeFileSync(
      path.join(repo, ".git", "hooks", "pre-push"),
      [
        "#!/bin/sh",
        "while read -r _ new ref old; do",
        '  [ "$ref" = refs/heads/dev ] && continue',
        `  if [ -f "${busy}" ] && git rev-parse -q --verify "$new^2" >/dev/null; then ${LOCK_WAIT}; exit 1; fi`,
        '  case "$(git log -1 --format=%B "$new")" in *"[skip ci]"*) ;; *) continue ;; esac',
        '  case "$old" in *[!0]*) since=$old ;; *) since=origin/dev ;; esac',
        '  if git diff --name-only "$since" "$new" | grep -qvE \'^(docs/|\\.bkit/issues\\.jsonl$)\'; then',
        '    echo "[pre-push] BLOCKED: HEAD carries a CI-suppressing token and the push changes code" >&2; exit 1',
        "  fi",
        "done",
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );

    const waited = await rerun();
    expect(waited.code, waited.err).toBe(81);
    expect(git(repo, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok).toBe(true);
    expect(remoteHoldsDev()).toBe(false);

    fs.rmSync(busy);
    const again = await rerun();

    expect({ code: again.code, remoteHoldsDev: remoteHoldsDev() }, again.err).toEqual({
      code: 0,
      remoteHoldsDev: true,
    });
  });

  it("a --pr run with nothing to push does not push the PR branch", async () => {
    const { repo, remote } = fixture();
    git(repo, "push", "-q", "origin", `feat/${FID}`);
    const pushes = path.join(tmp("pushes"), "calls");
    // git runs this hook on every push, also on one that updates nothing.
    fs.writeFileSync(
      path.join(repo, ".git", "hooks", "pre-push"),
      `#!/bin/sh\necho push >> "${pushes}"\n`,
      { mode: 0o755 },
    );
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr merge") echo "not mergeable" >&2; exit 1 ;;`,
        `  "pr view") echo '{"number":5,"state":"OPEN","baseRefName":"dev"}' ;;`,
        `esac`,
      ].join("\n"),
    });
    const before = sha(remote, `feat/${FID}`);

    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );

    // Every merge is refused, and dev holds nothing the PR branch lacks.
    expect(r.code, r.err).toBe(17);
    expect(r.err).toContain("still not merged after 3 tries");
    expect(fs.existsSync(pushes), r.err).toBe(false);
    expect(sha(remote, `feat/${FID}`)).toBe(before);
  });
});
