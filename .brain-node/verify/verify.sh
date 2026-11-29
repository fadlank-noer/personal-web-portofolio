#!/usr/bin/env bash
# .brain-node/verify/verify.sh — single verification gate for personal-web-portofolio
#
# Contract: exit 0 = verified. Non-zero = STOP — do NOT claim done/sealed/success.
#
# Stack: Astro 7 + TypeScript + Tailwind 4 + Cloudflare Pages (wrangler).
# No test suite, no linter configured → astro check is the lint+types gate.
#
# Commands below are ✅-verified (exit 0 observed on 2026-11-29):
#   npm run check → astro check: 0 errors, 0 warnings (81 files, ~45s)
# Only ✅-verified commands may live here; candidates without a seen exit code stay out.

set -euo pipefail

# Anchor to repo root regardless of caller cwd
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || (cd "$(dirname "$0")/../.." && pwd))"
cd "$REPO_ROOT"

echo "[verify] astro check (types + diagnostics)..."
npm run check

echo "[verify] OK — all checks passed."
