# --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
# source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
# and no other file, never blocks a session and never changes the exit code. Needs
# `emit_context`, the hook payload in `INPUT`, the host's name in `BKIT_HOST` and the payload
# field holding its session id in `BKIT_SESSION_FIELD`, which the host's own code above defines.

BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'

# A session start whose payload carries `"source": "compact"` follows a context
# compaction: the summary replaced the earlier read of the rules, so the nudge says so.
BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.'
BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'

if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
  emit_context "$BKIT_RULES_COMPACT_ADVISORY"
else
  emit_context "$BKIT_RULES_ADVISORY"
fi

# The host record: the host's name in the session's state file, in the same per-user temp dir
# the JS hooks keep theirs in, so `bkit workflows start` in this chat can confirm its host.
# Fail-open: any error skips the record and leaves the advisory and the exit code alone.
bkit_record_host() {
  local re="\"${BKIT_SESSION_FIELD}\"[[:space:]]*:[[:space:]]*\"([^\"]*)\""
  [[ "${INPUT:-}" =~ $re ]] || return 0
  local id=${BASH_REMATCH[1]//[^a-zA-Z0-9_-]/_}
  id=${id:0:128}
  [[ -n "$id" ]] || return 0
  local dir="${TMPDIR:-/tmp}"
  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
  mkdir -p -m 700 "$dir" || return 0
  # Only a dir this user owns that no one else can write, as the JS hooks require.
  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || return 0
  local perms
  perms=$(ls -ld "$dir") || return 0
  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || return 0
  local tmp
  tmp=$(mktemp "$dir/.host.XXXXXX") || return 0
  if printf '{"at":%s000,"host":"%s"}' "$(date +%s)" "$BKIT_HOST" >"$tmp"; then
    mv -f "$tmp" "$dir/$id.json" || rm -f "$tmp"
  else
    rm -f "$tmp"
  fi
}
bkit_record_host 2>/dev/null || true
