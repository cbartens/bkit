# Cursor Background Agents Dockerfile.
# Example. Copy into the repo and own it.
# bkit install does not write this file and does not overwrite a copy.
#
# The `bkit toolchain` section below installs the toolchain bkit's workflows use
# (vale, gh, jq, python3, corepack-pinned pnpm). The image targets linux/amd64.
# Adapt the rest to your stack:
#   - `FROM` base image
#   - Node version (default 24, checksum-pinned; match `engines.node` / `.nvmrc`)
#   - System deps (curl, ca-certificates baseline; add libpq, ruby, etc.)
#   - Per-repo dev tooling (Playwright, Supabase CLI, AWS CLI, etc.)

# Base image digest-pinned — an `ubuntu:26.04` tag is mutable, so pinning the digest keeps builds
# reproducible and the supply chain fixed. Refresh with `docker pull ubuntu:26.04` (prints `Digest:`),
# or let Renovate's dockerfile manager bump it. Consumer-owned — repin to your own base as needed.
FROM ubuntu:26.04@sha256:2260313b31c8c011cd2eebe728008efac1b3982be73eb71348ea2648d2c0e09b

# --- Consumer-owned: base system + Node ------------------------------------
# bkit's toolchain assumes curl, ca-certificates, and Node >=24.22.0 are on PATH
# before the bkit toolchain section runs. Pin Node to match your repo's `engines.node`.
# apt packages here and below carry no version: they track the pinned base release,
# security updates included. `pkg=<version>` pins break rebuilds once Ubuntu drops
# the superseded version from its mirrors; tools whose version matters are pinned
# and checksum-checked outside apt.
RUN apt-get update && apt-get install -y --no-install-recommends \
      curl ca-certificates xz-utils \
    && rm -rf /var/lib/apt/lists/*
# Node — nodejs.org tarball checked against SHASUMS256.txt (linux-x64).
# renovate: datasource=node-version depName=node
ARG NODE_VERSION=24.22.2
ARG NODE_SHA256=48cc0e21e048790e54c0cf5749c2725005313d652651c40b7a21feb9697aaf75
RUN cd /tmp \
    && curl -fsSLO --retry 3 --retry-all-errors "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.xz" \
    && echo "${NODE_SHA256}  node-v${NODE_VERSION}-linux-x64.tar.xz" | sha256sum -c - \
    && tar -xJf "node-v${NODE_VERSION}-linux-x64.tar.xz" -C /usr/local --strip-components=1 \
    && rm -f "node-v${NODE_VERSION}-linux-x64.tar.xz"

# --- bkit toolchain (keep as shipped; diff against bkit's template) ---------
# Aligned with the Claude Code on the web setup script in bkit's `cloud.md`.
# Updates arrive in `.bkit/templates/.cursor/Dockerfile` on `bkit upgrade`; put repo
# extensions under Consumer extensions below.

# System deps the preflight hook + bkit workflows depend on.
RUN apt-get update && apt-get install -y --no-install-recommends \
      git jq python3 \
    && rm -rf /var/lib/apt/lists/*

# gh CLI — git push, PR ops, CI cache lookup. Release tarball checked against the release's checksums.txt.
# renovate: datasource=github-releases depName=cli/cli
ARG GH_VERSION=2.103.3
ARG GH_SHA256=4c806978ffce1cec70853302a56d70ac6da4f19bae7adca4e1a8ab00633dd91d
RUN cd /tmp \
    && curl -fsSLO --retry 3 --retry-all-errors "https://github.com/cli/cli/releases/download/v${GH_VERSION}/gh_${GH_VERSION}_linux_amd64.tar.gz" \
    && echo "${GH_SHA256}  gh_${GH_VERSION}_linux_amd64.tar.gz" | sha256sum -c - \
    && tar -xzf "gh_${GH_VERSION}_linux_amd64.tar.gz" -C /usr/local/bin --strip-components=2 "gh_${GH_VERSION}_linux_amd64/bin/gh" \
    && rm -f "gh_${GH_VERSION}_linux_amd64.tar.gz"

# vale — `pnpm bkit:lint:prose`. Version pinned for snapshot reproducibility; tarball checked before extract.
# renovate: datasource=github-releases depName=errata-ai/vale
ARG VALE_VERSION=3.26.0
ARG VALE_SHA256=22aa69a556558e4a9dfc63c17030777383d8d3c48dcdfad655fa98e839d666ed
RUN cd /tmp \
    && curl -fsSLO --retry 3 --retry-all-errors "https://github.com/errata-ai/vale/releases/download/v${VALE_VERSION}/vale_${VALE_VERSION}_Linux_64-bit.tar.gz" \
    && echo "${VALE_SHA256}  vale_${VALE_VERSION}_Linux_64-bit.tar.gz" | sha256sum -c - \
    && tar -xzf "vale_${VALE_VERSION}_Linux_64-bit.tar.gz" -C /usr/local/bin vale \
    && chmod +x /usr/local/bin/vale \
    && rm -f "vale_${VALE_VERSION}_Linux_64-bit.tar.gz"

# pnpm — corepack-pinned to match `packageManager` in package.json.
# Keep the Corepack cache outside /root so the non-root runtime user below can read and refresh it.
ENV COREPACK_HOME=/usr/local/share/corepack
# renovate: datasource=npm depName=pnpm
ARG PNPM_VERSION=10.34.9
RUN corepack enable && corepack prepare "pnpm@${PNPM_VERSION}" --activate

# --- Consumer extensions ---------------------------------------------------
# Add per-repo install steps here (they run as root before the USER switch below).
# Uncomment / adapt as needed:
#
# Playwright Chromium for E2E (drop if your repo has no Playwright tests):
# ENV PLAYWRIGHT_BROWSERS_PATH=/usr/local/share/ms-playwright
# RUN npx playwright install --with-deps chromium
#
# Supabase CLI (postgres-backed apps):
# RUN curl -fsSL https://github.com/supabase/cli/releases/latest/download/supabase_linux_amd64.tar.gz \
#     | tar -xz -C /usr/local/bin supabase
#
# Postgres client (psql) for inspect / db: scripts:
# RUN apt-get update && apt-get install -y --no-install-recommends postgresql-client \
#     && rm -rf /var/lib/apt/lists/*

# --- Non-root runtime user (keep last) -------------------------------------
# Run the cloud agent as a non-root user (Trivy DS-0002). Keep root-only installs above.
# Ubuntu 24.04+ ships the `ubuntu` user (UID 1000); create it when the base image omits it.
# Cursor puts its own Node ahead of /usr/local/bin. Agent shells search ~/.local/bin first,
# so the links there make plain `node` the pinned one.
RUN (id -u ubuntu >/dev/null 2>&1 || useradd -m -s /bin/bash ubuntu) \
    && chown -R ubuntu:ubuntu "$COREPACK_HOME" \
    && mkdir -p /home/ubuntu/.local/bin /home/ubuntu/.local/share/pnpm \
    && chown -R ubuntu:ubuntu /home/ubuntu/.local \
    && ln -s /usr/local/bin/node /usr/local/bin/npm /usr/local/bin/npx /home/ubuntu/.local/bin/
ENV PNPM_HOME=/home/ubuntu/.local/share/pnpm
ENV PATH="${PNPM_HOME}:/home/ubuntu/.local/bin:${PATH}"
USER ubuntu
WORKDIR /home/ubuntu
