import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { OUTPUT_LIMIT } from "../lib";
import {
  RED_PROVEN,
  RED_STEP,
  baselineDiff,
  blobText,
  blockHash,
  isGitObjectSha,
  judgeGreen,
  judgeRed,
  lineDiff,
  redKey,
  resolveContainedPath,
  sameTestName,
  testBlock,
  testSpan,
} from "./test-identity";

const SAMPLE_TEST_FILE = [
  'import { describe, expect, it } from "vitest";',
  "",
  'describe("widget", () => {',
  '  it("rejects empty input", () => {',
  '    expect("").toBe("");',
  "  });",
  "",
  '  it("accepts valid input", () => {',
  "    expect(1 + 1).toBe(2);",
  "  });",
  "});",
].join("\n");

describe("test-identity", () => {
  it("extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts", () => {
    const sourcePath = path.resolve(import.meta.dirname, "test-identity.ts");
    const source = fs.readFileSync(sourcePath, "utf-8");
    expect(source).not.toMatch(/from\s+["']\.\/tests(?:\.js|\.ts)?["']/);
    expect(source).not.toMatch(/import\s*\(\s*["']\.\/tests(?:\.js|\.ts)?["']\s*\)/);

    const span = testSpan(SAMPLE_TEST_FILE, "rejects empty input");
    expect(span).toEqual({ start: 4, end: 6 });

    const block = testBlock(SAMPLE_TEST_FILE, "rejects empty input");
    expect(block).toBe(
      ['  it("rejects empty input", () => {', '    expect("").toBe("");', "  });"].join("\n"),
    );

    const expectedSha1 = createHash("sha1").update(block!).digest("hex");
    expect(blockHash(SAMPLE_TEST_FILE, "rejects empty input")).toBe(expectedSha1);
    expect(blockHash(null, "rejects empty input")).toBeNull();
    expect(blockHash(SAMPLE_TEST_FILE, "nonexistent test")).toBeNull();

    expect(redKey(1, "a.test.ts", "rejects empty input")).toBe(
      JSON.stringify([1, "a.test.ts", "rejects empty input"]),
    );
    expect(sameTestName("suite > rejects empty input", "rejects empty input")).toBe(true);
    expect(sameTestName("a > works", "b > works")).toBe(false);
    expect(isGitObjectSha(expectedSha1)).toBe(true);
    expect(isGitObjectSha("not-a-sha")).toBe(false);
    expect(RED_STEP).toBe("build-tests-red");
    expect(RED_PROVEN.has("red")).toBe(true);

    expect(
      judgeRed(
        [{ name: "widget > rejects empty input", state: "failed", message: "boom" }],
        "rejects empty input",
        "widget.test.ts",
      ).state,
    ).toBe("red");
    expect(judgeRed([], "rejects empty input", "widget.test.ts").state).toBe("red-not-loaded");
    expect(
      judgeRed(
        [{ name: "widget > rejects empty input", state: "passed" }],
        "rejects empty input",
        "widget.test.ts",
      ).state,
    ).toBe("vacuous");
    expect(judgeRed(null, "rejects empty input", "widget.test.ts").state).toBe("no-report");

    expect(
      judgeGreen(
        [{ name: "widget > rejects empty input", state: "passed" }],
        "rejects empty input",
      ),
    ).toBeNull();
    expect(
      judgeGreen(
        [{ name: "widget > rejects empty input", state: "failed", message: "boom" }],
        "rejects empty input",
      ),
    ).toContain("failed");
    expect(judgeGreen(null, "rejects empty input")).toContain("no JUnit report");
  });

  it("computes lineDiff and baselineDiff across edits and missing baselines", () => {
    const additive = lineDiff("a\nb", "a\nb\nc");
    expect(additive).toEqual({ text: " a\n b\n+c", removed: 0, added: 1 });

    const removing = lineDiff("a\nb\nc", "a\nc");
    expect(removing).toEqual({ text: " a\n-b\n c", removed: 1, added: 0 });

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-identity-"));
    try {
      execFileSync("git", ["init", "-q"], { cwd: tmp });
      const testFile = "widget.test.ts";
      fs.writeFileSync(path.join(tmp, testFile), SAMPLE_TEST_FILE, "utf-8");
      const blob = execFileSync("git", ["hash-object", "-w", testFile], {
        cwd: tmp,
        encoding: "utf-8",
      }).trim();

      // Missing baseline (blob === null): every line of the current block is added.
      const fromMissing = baselineDiff(tmp, null, testFile, "rejects empty input");
      expect(fromMissing).not.toBeNull();
      expect(fromMissing!.additive).toBe(true);
      expect(fromMissing!.diff).toContain('+  it("rejects empty input", () => {');

      // Additive edit on disk.
      const added = SAMPLE_TEST_FILE.replace(
        '    expect("").toBe("");',
        '    expect("").toBe("");\n    expect(true).toBe(true);',
      );
      fs.writeFileSync(path.join(tmp, testFile), added, "utf-8");
      const diffAdded = baselineDiff(tmp, blob, testFile, "rejects empty input");
      expect(diffAdded).toEqual({
        additive: true,
        diff: expect.stringContaining("+    expect(true).toBe(true);"),
      });

      // Removing edit on disk.
      const removed = SAMPLE_TEST_FILE.replace(
        '    expect("").toBe("");',
        "    expect(1).toBe(1);",
      );
      fs.writeFileSync(path.join(tmp, testFile), removed, "utf-8");
      const diffRemoved = baselineDiff(tmp, blob, testFile, "rejects empty input");
      expect(diffRemoved).not.toBeNull();
      expect(diffRemoved!.additive).toBe(false);
      expect(diffRemoved!.diff).toContain('-    expect("").toBe("");');
      expect(diffRemoved!.diff).toContain("+    expect(1).toBe(1);");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("rejects dangling leaf and parent symlinks in resolveContainedPath with allowMissing", () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-root-")));
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-out-")));
    try {
      fs.mkdirSync(path.join(root, "tests"), { recursive: true });
      fs.writeFileSync(path.join(root, "tests", "ok.test.ts"), "ok");
      // Dangling leaf symlink pointing outside root
      fs.symlinkSync(
        path.join(outside, "dangling-leaf.test.ts"),
        path.join(root, "tests", "dangling-leaf.test.ts"),
      );
      // Dangling parent directory symlink pointing outside root
      fs.symlinkSync(path.join(outside, "missing-dir"), path.join(root, "tests", "dangling-dir"));
      // Existing parent directory symlink pointing outside root
      fs.symlinkSync(outside, path.join(root, "tests", "escape-dir"));

      expect(resolveContainedPath(root, "tests/ok.test.ts", { allowMissing: true })).toBe(
        path.join(root, "tests", "ok.test.ts"),
      );
      expect(resolveContainedPath(root, "tests/new-sub/new.test.ts", { allowMissing: true })).toBe(
        path.join(root, "tests", "new-sub", "new.test.ts"),
      );
      expect(
        resolveContainedPath(root, "tests/dangling-leaf.test.ts", { allowMissing: true }),
      ).toBeNull();
      expect(
        resolveContainedPath(root, "tests/dangling-dir/sub.test.ts", { allowMissing: true }),
      ).toBeNull();
      expect(
        resolveContainedPath(root, "tests/escape-dir/new.test.ts", { allowMissing: true }),
      ).toBeNull();
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("rejects existing directory paths in resolveContainedPath with and without allowMissing", () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-dir-")));
    try {
      fs.mkdirSync(path.join(root, "tests", "subdir"), { recursive: true });
      fs.writeFileSync(path.join(root, "tests", "subdir", "ok.test.ts"), "ok");
      fs.symlinkSync(path.join(root, "tests", "subdir"), path.join(root, "tests", "dir-link"));

      expect(resolveContainedPath(root, "tests/subdir/ok.test.ts")).toBe(
        path.join(root, "tests", "subdir", "ok.test.ts"),
      );
      expect(resolveContainedPath(root, "tests/subdir/ok.test.ts", { allowMissing: true })).toBe(
        path.join(root, "tests", "subdir", "ok.test.ts"),
      );
      expect(resolveContainedPath(root, "tests/subdir")).toBeNull();
      expect(resolveContainedPath(root, "tests/subdir", { allowMissing: true })).toBeNull();
      expect(resolveContainedPath(root, "tests/dir-link")).toBeNull();
      expect(resolveContainedPath(root, "tests/dir-link", { allowMissing: true })).toBeNull();
      expect(resolveContainedPath(root, "tests/subdir/new.test.ts", { allowMissing: true })).toBe(
        path.join(root, "tests", "subdir", "new.test.ts"),
      );
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("blobText", () => {
  const dirs: string[] = [];
  const tempDir = () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-blob-text-"));
    dirs.push(dir);
    return dir;
  };

  afterEach(() => {
    vi.unstubAllEnvs();
    for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
  });

  it("blobText returns a blob over 1 MiB in full", () => {
    const repo = tempDir();
    execFileSync("git", ["init", "-q"], { cwd: repo });
    const content = `${"x".repeat(2 * 1024 * 1024)}\nlast line\n`;
    const blob = execFileSync("git", ["hash-object", "-w", "--stdin"], {
      cwd: repo,
      input: content,
      encoding: "utf-8",
    }).trim();

    const text = blobText(repo, blob);

    expect(text?.length).toBe(content.length);
    expect(text === content).toBe(true);
  });

  it("blobText returns null when git output is cut and git still exits 0", () => {
    const bin = tempDir();
    // This `git` has exited 0 before its output passes any limit: a background child that
    // ignores TERM and PIPE writes it, so no kill can change the exit status.
    fs.writeFileSync(
      path.join(bin, "git"),
      [
        "#!/bin/sh",
        "trap '' TERM PIPE",
        `{ sleep 1; head -c ${OUTPUT_LIMIT + (1 << 22)} /dev/zero; } 2>/dev/null &`,
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);

    const text = blobText(bin, "a".repeat(40));

    expect(text === null).toBe(true);
  });
});
