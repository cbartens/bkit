<!-- Example. Copy into the repo and own it. -->
<!-- bkit install does not write this file and does not overwrite a copy. -->

# graphify — capability register in cloud sessions

Use this template after adopting the graphify scripts in `.bkit/templates.md` § graphify. The provision block installs the `graphify` CLI in Claude, Codex, Antigravity and Cursor cloud sessions, so the pre-push check of `docs/capabilities.md` runs there too. This template provides no fetch block.

- Secret: none.
- CLI: `uv`, which is pre-installed on the Claude cloud image. When `uv` is absent on another cloud image, the block prints `graphify unavailable: uv not installed` to stderr and exits 1, so setup records the gap in `.bkit/.unavailable`.
- User: the setup script runs as root on Claude cloud and as the session user on Codex cloud. The block installs into system paths only as root, because any other user gets `Permission denied` there.
- Pin: set `GRAPHIFY_SPEC` in the block to the value in your `scripts/graphify/bkit-graphify.sh`, because the pre-push check refuses any other release. The block cannot read the script, because the Claude setup script runs before the repo is cloned.
- Domains: none to declare, because PyPI comes with the cloud allowlist's default package-manager list.

Copy the block below into `.agents/context.md`, below `<!-- bkit:end -->`.

<!-- context-fetch:provision graphify -->

```bash
# Install graphify in cloud when it is absent or another release. The block does nothing when the
# pinned release is present. Keep GRAPHIFY_SPEC equal to the one in scripts/graphify/bkit-graphify.sh.
# A setup script that runs as root would put uv's default paths in /root (mode 0700), which the
# session user cannot read, so root pins the tool venv and its bin dir to world-readable paths.
# Any other user is the session user, so uv's defaults under $HOME work.
GRAPHIFY_SPEC='graphifyy[sql]==0.9.127'
[ "$(graphify --version 2>/dev/null | awk '{print $2}')" = "${GRAPHIFY_SPEC##*==}" ] || {
  command -v uv >/dev/null 2>&1 || { echo "graphify unavailable: uv not installed" >&2; exit 1; }
  if [ "$(id -u)" -eq 0 ]; then
    UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
      uv tool install --force "$GRAPHIFY_SPEC" && chmod -R a+rX /opt/uv-tools
  else
    uv tool install --force "$GRAPHIFY_SPEC"
  fi
}
```

<!-- context-fetch:end -->
