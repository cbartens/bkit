#!/bin/sh
# Probe 1b: C5's fix (refs/heads/dev -> baseSha) in a clone shaped like the live Claude cloud
# clone: shallow, single branch, no origin/dev. Then the same after fetching origin/dev.
set -u
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=probe GIT_AUTHOR_EMAIL=probe@localhost GIT_COMMITTER_NAME=probe GIT_COMMITTER_EMAIL=probe@localhost
WT=/Users/christian/Documents/GitHub/bkit/.worktrees/1293-feature-run-cloud
SPIKE="$WT/docs/plans/202612/logs/1293-feature-run-cloud/spike"
mkdir -p /private/tmp/claude-501/s/733900925714/scratchpad/spike1293
T=$(mktemp -d /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p1b.XXXX)
FID=1234-probe
ROWS=docs/plans/202612/logs/$FID/status.jsonl
fb() { (cd "$WT" && ./node_modules/.bin/tsx "$SPIKE/fb.ts" "$1"); }

git init -q --bare -b dev "$T/remote.git"
git clone -q "$T/remote.git" "$T/here" 2>/dev/null
cd "$T/here" || exit 1
git switch -q -c dev
echo a > a.txt && git add a.txt && git commit -q -m "A: on origin/dev" && git push -q origin dev
echo l1 > landed1.txt && git add landed1.txt && git commit -q -m "L1: landed build, unpushed"
echo l2 > landed2.txt && git add landed2.txt && git commit -q -m "L2: landed build, unpushed"
BASE=$(git rev-parse HEAD)
git switch -q -c "feat/$FID"
mkdir -p "$(dirname "$ROWS")"
printf '{"type":"manage-bound","baseSha":"%s"}\n' "$BASE" > "$ROWS"
git add "$ROWS" && git commit -q -m "chore($FID): bind bkit [skip ci]"
git push -q -u origin "feat/$FID"

git clone -q --depth 2 --single-branch --branch "feat/$FID" "file://$T/remote.git" "$T/cloud" 2>&1
cd "$T/cloud" || exit 1
echo own > own.txt && git add own.txt && git commit -q -m "W1: own work"
echo "is-shallow: $(git rev-parse --is-shallow-repository)"
git for-each-ref --format='%(refname) %(objectname:short)'
echo "baseSha present: $(git cat-file -e "$BASE^{commit}" 2>/dev/null && echo yes || echo no)"
git update-ref refs/heads/dev "$BASE"
echo "== case 4: shallow, no origin/dev, refs/heads/dev = baseSha =="
fb "$T/cloud"
echo "git diff --name-only origin/dev...HEAD:"; git diff --name-only "origin/dev...HEAD" 2>&1; echo "exit=$?"
echo "== case 5: same clone after git fetch origin dev:refs/remotes/origin/dev =="
git fetch -q origin dev:refs/remotes/origin/dev 2>&1; echo "fetch exit=$?"
fb "$T/cloud"
echo "git diff --name-only origin/dev...HEAD:"; git diff --name-only "origin/dev...HEAD" 2>&1; echo "exit=$?"
echo "== case 6: the same with refs/heads/dev deleted =="
git update-ref -d refs/heads/dev
fb "$T/cloud"
echo "== case 7: git fetch --unshallow, then refs/heads/dev = baseSha =="
git fetch -q --unshallow origin 2>&1; echo "unshallow exit=$?"
git update-ref refs/heads/dev "$BASE"
fb "$T/cloud"
echo "git diff --name-only $(git rev-parse --short "$BASE")..HEAD:"; git diff --name-only "$BASE..HEAD"
echo "baseSha=$(git rev-parse --short "$BASE")"
echo "probe dir: $T"
