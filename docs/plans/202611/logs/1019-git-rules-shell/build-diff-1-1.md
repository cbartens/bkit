diff --git a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
index a04b0b8b8..de2851fe5 100644
--- a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
@@ -11,6 +11,9 @@ import { localLimit } from "../../../../../vitest.timeout-budget";
 const UNWRAP_PUSH_GATE =
   'case "$*" in "-s bkit ci push-gate --gate="*) shift 4; set -- "${1#--gate=}" ;; esac';
 
+const hintLine = (stderr: string) =>
+  stderr.split("\n").find((l) => l.includes("Add a clean trigger commit and re-push")) ?? "";
+
 // ---------------------------------------------------------------------------
 // .husky/pre-push delete-only skip — runs the real hook with a stub `pnpm` on PATH
 // that records each gate call, feeding git's pre-push stdin shape.
@@ -359,6 +362,24 @@ describe(".husky/pre-push CI-suppressor guard", () => {
       expect(r.gates).toBe("");
     });
 
+    it(`${hook}: the open-PR block names bkit branches push, not a raw git push`, () => {
+      const r = pushWithHead(hook, "docs(1): status bkit [skip ci]");
+      expect(r.status).toBe(1);
+      const hint = hintLine(r.stderr);
+      expect(hint).toContain("pnpm bkit branches push --mode=feature");
+      expect(hint).not.toMatch(/&& git push/);
+    });
+
+    it(`${hook}: the full-page PR lookup block names bkit branches push, not a raw git push`, () => {
+      fs.writeFileSync(path.join(tmp, "bin", "gh"), "#!/bin/sh\necho FULL\n", { mode: 0o755 });
+      const r = pushWithHead(hook, "docs(1): status bkit [skip ci]");
+      expect(r.status).toBe(1);
+      expect(r.stderr).toContain("1000 open PRs share this head branch name");
+      const hint = hintLine(r.stderr);
+      expect(hint).toContain("pnpm bkit branches push --mode=feature");
+      expect(hint).not.toMatch(/&& git push/);
+    });
+
     it(`${hook}: HEAD without a token → the gates run`, () => {
       const r = pushWithHead(hook, "feat(1): change");
       expect(r.stderr).not.toContain("BLOCKED");
@@ -1211,6 +1232,16 @@ describe(".husky/pre-push min push", () => {
       expect(r.calls).toEqual([]);
     });
 
+    it(`${hook}: the dev-push block names bkit branches push, not a raw git push`, () => {
+      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
+      const head = commitFiles(PLAN, "docs(1): status bkit [skip ci]");
+      const r = push(hook, head, "refs/heads/dev");
+      expect(r.status).toBe(1);
+      const hint = hintLine(r.stderr);
+      expect(hint).toContain("pnpm bkit branches push --mode=feature");
+      expect(hint).not.toMatch(/&& git push/);
+    });
+
     it(`${hook}: min push to dev under a [skip ci] head → allowed, light gate`, () => {
       const r = push(hook, commitFiles(PLAN, "docs(1): plan bkit [skip ci]"), "refs/heads/dev");
       expect(r.status).toBe(0);
diff --git a/.bkit/templates/.husky/pre-push b/.bkit/templates/.husky/pre-push
index c6d3e37ec..6afc201c8 100755
--- a/.bkit/templates/.husky/pre-push
+++ b/.bkit/templates/.husky/pre-push
@@ -206,12 +206,12 @@ case "$BRANCH" in
             echo "[pre-push] HEAD on '$BRANCH' carries a CI-suppressing token and PR #$OPEN_PR is open, but every file changed since the remote head $PUSH_BRANCH_REMOTE_SHA is bookkeeping — the PR's checks at that head still cover the code; allowing." >&2
           else
             echo "[pre-push] BLOCKED: HEAD on '$BRANCH' carries a CI-suppressing token and PR #$OPEN_PR is open — its checks would stay vacuously green." >&2
-            echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+            echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
             exit 1
           fi
         elif [ "$PR_LOOKUP_FULL" = "1" ]; then
           echo "[pre-push] BLOCKED: HEAD on '$BRANCH' carries a CI-suppressing token and $PR_LOOKUP — an open PR for this branch cannot be ruled out." >&2
-          echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+          echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
           exit 1
         fi
       else
@@ -243,7 +243,7 @@ for push_sha in $PUSH_SHARED_SHAS; do
     # shellcheck disable=SC2086 # the target flag is one fixed word or empty
     if ! pnpm -s bkit ci min-push --ref="$push_sha" $push_target < /dev/null > /dev/null; then
       echo "[pre-push] BLOCKED: $push_sha carries a CI-suppressing token and changes files outside the min-push paths (what bkit writes, plus bkit.testing.minPushPaths) — that code would land on dev / main with no CI run." >&2
-      echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+      echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
       exit 1
     fi
   fi
diff --git a/.husky/pre-push b/.husky/pre-push
index 2c4ea407e..13dd7ec8c 100755
--- a/.husky/pre-push
+++ b/.husky/pre-push
@@ -263,12 +263,12 @@ case "$BRANCH" in
             echo "[pre-push] HEAD on '$BRANCH' carries a CI-suppressing token and PR #$OPEN_PR is open, but every file changed since the remote head $PUSH_BRANCH_REMOTE_SHA is bookkeeping — the PR's checks at that head still cover the code; allowing." >&2
           else
             echo "[pre-push] BLOCKED: HEAD on '$BRANCH' carries a CI-suppressing token and PR #$OPEN_PR is open — its checks would stay vacuously green." >&2
-            echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+            echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
             exit 1
           fi
         elif [ "$PR_LOOKUP_FULL" = "1" ]; then
           echo "[pre-push] BLOCKED: HEAD on '$BRANCH' carries a CI-suppressing token and $PR_LOOKUP — an open PR for this branch cannot be ruled out." >&2
-          echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+          echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
           exit 1
         fi
       else
@@ -300,7 +300,7 @@ for push_sha in $PUSH_SHARED_SHAS; do
     # shellcheck disable=SC2086 # the target flag is one fixed word or empty
     if ! pnpm -s bkit ci min-push --ref="$push_sha" $push_target < /dev/null > /dev/null; then
       echo "[pre-push] BLOCKED: $push_sha carries a CI-suppressing token and changes files outside the min-push paths (what bkit writes, plus bkit.testing.minPushPaths) — that code would land on dev / main with no CI run." >&2
-      echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && git push" >&2
+      echo "[pre-push] Add a clean trigger commit and re-push:  git commit --allow-empty -m \"chore: trigger CI\" && pnpm bkit branches push --mode=feature" >&2
       exit 1
     fi
   fi
