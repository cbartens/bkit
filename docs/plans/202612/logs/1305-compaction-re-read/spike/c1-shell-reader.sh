#!/bin/bash
# C1 probe: a bash 3.2 reader (no python3, no node) picks `compactAdvice` out of a state file
# written by the real hook part's writer (loaded through the advisoryHook vm pattern), under
# `set -euo pipefail`, and fails open on every bad file. Run with /bin/bash.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../../../.." && pwd)"
PART="$ROOT/.bkit/core/hooks/session-rules-advisory.js"
SCRATCH="$(mktemp -d "${SCRATCH_BASE:-/tmp}/c1.XXXXXX")"
export TMPDIR="$SCRATCH/"
echo "bash: $BASH_VERSION  shell: $0"
echo "part: $PART"

FIXED='FIXED'
RULES='RULES_ONLY'

# Candidate reader: returns 0 always when called with `|| true`; prints one outcome.
bkit_compact_advice() {
  local id=$1
  local dir="${TMPDIR:-/tmp}"
  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || { printf '%s' "$FIXED"; return 0; }
  local perms
  perms=$(ls -ld "$dir") || { printf '%s' "$FIXED"; return 0; }
  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || { printf '%s' "$FIXED"; return 0; }
  local f="$dir/$id.json"
  [[ -f "$f" && ! -L "$f" ]] || { printf '%s' "$FIXED"; return 0; }
  local raw='' LC_ALL=C
  IFS= read -r -d '' -n 4097 raw <"$f" || true
  [[ ${#raw} -le 4096 ]] || { printf '%s' "$FIXED"; return 0; }
  [[ "$raw" == *'}' ]] || { printf '%s' "$FIXED"; return 0; }
  if [[ "$raw" != *'"run":{'* ]]; then printf '%s' "$RULES"; return 0; fi
  local re='"compactAdvice":"([^"\\]*)"'
  if [[ "$raw" =~ $re ]]; then
    local msg=${BASH_REMATCH[1]}
    case "$msg" in *[[:cntrl:]]*) printf '%s' "$FIXED"; return 0 ;; esac
    printf '%s' "$msg"
    return 0
  fi
  printf '%s' "$FIXED"
}

# Engine side: write through the part's own writer in a vm context, as advisoryHook loads it.
write_via_part() { # $1 id, $2 JSON body
  node -e '
    const fs=require("fs"),os=require("os"),path=require("path"),vm=require("vm");
    const part=fs.readFileSync(process.argv[1],"utf-8");
    const ctx=vm.createContext({fs,os,path,Buffer,process,Set,JSON,Error,STATE_DIR:undefined});
    const h=vm.runInContext(part+"\n({rulesAdvisoryFile,writeRulesStateFile,readRulesStateFile,rulesReadAdviceOnce,rulesAdvisoryStateDir});",ctx);
    const f=h.rulesAdvisoryFile(process.argv[2]);
    h.writeRulesStateFile(f, JSON.parse(process.argv[3]));
    const back=h.readRulesStateFile(f);
    process.stdout.write("dir="+h.rulesAdvisoryStateDir()+" bytes="+Buffer.byteLength(back)+"\n");
  ' "$PART" "$1" "$2"
}

ADV='[bkit] Your context was just summarised, so your earlier reads are gone. Before your next action, read these files again, each to its last line, and follow them: `.agents/rules.md`; the workflow you are running, build run 2 of 1305-x, `/Users/me/repo/.worktrees/1305-x/.claude/commands/bkit-build.md` (1533 lines); and its input, `/Users/me/repo/.worktrees/1305-x/docs/plans/202612/logs/1305-x/build-input-2.md` (412 lines). Where one read stops before the last line, continue from where it stopped.'

check() { # $1 label, $2 expected, $3 got
  if [[ "$3" == "$2" ]]; then echo "PASS $1"; else echo "FAIL $1: expected [$2] got [${3:0:120}]"; FAILS=$((FAILS+1)); fi
}
FAILS=0

write_via_part chat-a "$(node -e 'console.log(JSON.stringify({at:Date.now(),host:"claude-code",run:{workflow:"build",fid:"1305-x",run:2},compactAdvice:process.argv[1]}))' "$ADV")"
check "valid record -> exact message" "$ADV" "$(bkit_compact_advice chat-a || true)"

write_via_part chat-b '{"at":1,"host":"claude-code"}'
check "no run -> rules only" "$RULES" "$(bkit_compact_advice chat-b || true)"

check "missing file -> fixed" "$FIXED" "$(bkit_compact_advice chat-none || true)"

D="${TMPDIR%/}/bkit-rules-advisory-$(id -u)"
FULL=$(cat "$D/chat-a.json")
# Torn writes: every prefix of the valid record must read as FIXED, never as RULES_ONLY or a partial message.
torn_bad=0
for ((n=0; n<${#FULL}; n++)); do
  printf '%s' "${FULL:0:n}" >"$D/torn.json"
  got=$(bkit_compact_advice torn || true)
  if [[ "$got" != "$FIXED" ]]; then torn_bad=$((torn_bad+1)); [[ $torn_bad -le 3 ]] && echo "  torn prefix $n -> [${got:0:60}]"; fi
done
check "every torn prefix (${#FULL}) -> fixed" "0" "$torn_bad"

head -c 5000 /dev/zero | tr '\0' 'a' >"$D/big.json"
check "over 4096 bytes -> fixed" "$FIXED" "$(bkit_compact_advice big || true)"

printf '%s' "$FULL" >"$D/real.json"; ln -s "$D/real.json" "$D/link.json"
check "symlink -> fixed" "$FIXED" "$(bkit_compact_advice link || true)"

mkdir "$D/dirent.json"
check "directory entry -> fixed" "$FIXED" "$(bkit_compact_advice dirent || true)"

printf '{"at":1,"run":{"workflow":"build"},"compactAdvice":"bad\\"quote"}' >"$D/esc.json"
check "escaped quote in advice -> fixed" "$FIXED" "$(bkit_compact_advice esc || true)"

printf '{"at":1,"run":{"workflow":"build"},"compactAdvice":"tab\there"}' >"$D/ctl.json"
check "control char in advice -> fixed" "$FIXED" "$(bkit_compact_advice ctl || true)"

printf '\x00\x01garbage}' >"$D/bin.json"
check "binary garbage -> fixed" "$FIXED" "$(bkit_compact_advice bin || true)"

chmod 777 "$D"
check "group/other-writable dir -> fixed" "$FIXED" "$(bkit_compact_advice chat-a || true)"
chmod 700 "$D"

# Fail-open: the reader under set -e in the caller's shell, as the hook calls it.
bkit_compact_advice chat-none >/dev/null || true
echo "survived set -euo pipefail: exit-status-path ok"

# Size headroom: a realistic record with long paths and every key the design names.
LONG=$(printf '/Users/%s/Documents/GitHub/some-long-repository-name/.worktrees/1305-compaction-re-read-across-hosts' "averyveryverylongusername")
ADV2="${ADV//\/Users\/me\/repo\/.worktrees\/1305-x/$LONG}"
write_via_part chat-c "$(node -e 'console.log(JSON.stringify({at:Date.now(),host:"antigravity",compactPending:true,agSize:512345,run:{workflow:"build",fid:"1305-compaction-re-read-across-hosts",run:12},compactAdvice:process.argv[1]}))' "$ADV2")"
check "long-path record -> exact message" "$ADV2" "$(bkit_compact_advice chat-c || true)"
echo "compactAdvice bytes (example): $(printf '%s' "$ADV" | wc -c | tr -d ' ')  long-path: $(printf '%s' "$ADV2" | wc -c | tr -d ' ')  long record file: $(wc -c <"$D/chat-c.json" | tr -d ' ')"

rm -rf "$SCRATCH"
echo "FAILS=$FAILS"
exit "$FAILS"
