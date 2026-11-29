#!/usr/bin/env bash
# Trigger: before every commit → verify-fast.
# verify-fast.sh == verify.sh here (no test suite); hooks never duplicate verify logic.
DIR="$(cd "$(dirname "$0")/.." && pwd)"
exec bash "$DIR/verify/verify.sh"
