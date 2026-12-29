#!/bin/sh
# Probe 2: the fence. A plain push from a stale clone after the fence commit, and what a
# clone that fetches and fast-forwards onto the fence can still push. Uses the real engine
# verbs `bkit branches push --mode=plain` and `bkit branches fast-forward`.
set -u
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=probe GIT_AUTHOR_EMAIL=probe@localhost GIT_COMMITTER_NAME=probe GIT_COMMITTER_EMAIL=probe@localhost
WT=/Users/christian/Documents/GitHub/bkit/.worktrees/1293-feature-run-cloud
T=$(mktemp -d /private/tmp/claude-501/s/733900925714/scratchpad/spike1293/p2.XXXX)
FID=1234-probe
B="feat/$FID"
ROWS=docs/plans/202612/logs/$FID/status.jsonl
bkit() { "$WT/node_modules/.bin/tsx" "$WT/.bkit/core/engine/cli.ts" "$@"; }
row() { mkdir -p "$(dirname "$ROWS")"; printf '%s\n' "$1" >> "$ROWS"; git add "$ROWS"; git commit -q -m "$2"; }

git init -q --bare -b dev "$T/remote.git"
git clone -q "$T/remote.git" "$T/here" 2>/dev/null
cd "$T/here" || exit 1
git switch -q -c dev
# The repo's own attribute line for status rows (.gitattributes:35 in bkit).
echo 'docs/plans/**/status.jsonl merge=union' > .gitattributes
echo a > a.txt && git add a.txt .gitattributes && git commit -q -m "A" && git push -q origin dev
git switch -q -c "$B"
row '{"type":"manage-bound","workflow":"build","parent":"1293-feature-run-cloud"}' "chore($FID): bind bkit [skip ci]"
git push -q -u origin "$B"

# Two cloud sessions on the same branch: "stale" will hold an unpushed commit at fence time,
# "clean" pushed everything before its turn ended (D9) and is woken later.
git clone -q --branch "$B" "$T/remote.git" "$T/stale" 2>&1
cd "$T/stale" && row '{"type":"step-done","step":"build-task-1"}' "chore($FID): build-task-1 bkit [skip ci]"
echo "== stale: step push before the fence =="; bkit branches push --mode=plain; echo "exit=$?"
git clone -q --branch "$B" "$T/remote.git" "$T/clean" 2>&1

echo "== here: fast-forward, write the fence, push plain =="
cd "$T/here" && bkit branches fast-forward --onto="origin/$B"; echo "exit=$?"
row '{"type":"manage-handover","workflow":"build","reason":"silent"}' "chore($FID): handover silent bkit [skip ci]"
bkit branches push --mode=plain; echo "exit=$?"

echo "== case A: stale clone, unpushed commit made before it fetched =="
cd "$T/stale" && row '{"type":"step-done","step":"build-task-2"}' "chore($FID): build-task-2 bkit [skip ci]"
echo "-- git push origin $B"; git push origin "$B" 2>&1; echo "exit=$?"
echo "-- bkit branches push --mode=plain"; bkit branches push --mode=plain; echo "exit=$?"
echo "-- bkit branches fast-forward --onto=origin/$B"; bkit branches fast-forward --onto="origin/$B"; echo "exit=$?"
echo "-- git pull --no-rebase --no-edit, then plain push (an agent that merges by hand)"
git pull -q --no-rebase --no-edit origin "$B" 2>&1; echo "pull exit=$?"
bkit branches push --mode=plain; echo "exit=$?"
echo "remote tip after case A: $(git -C "$T/remote.git" log -1 --format='%h %s' "$B")"

echo "== case B: clean clone woken after the fence =="
cd "$T/clean" && bkit branches fast-forward --onto="origin/$B"; echo "exit=$?"
echo "fence row in the clean clone's file: $(grep -c manage-handover "$ROWS")"
row '{"type":"step-done","step":"build-task-3"}' "chore($FID): build-task-3 bkit [skip ci]"
bkit branches push --mode=plain; echo "exit=$?"
echo "== remote branch log =="
git -C "$T/remote.git" log --format='%h %s' "$B"
echo "probe dir: $T"
