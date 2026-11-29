#!/usr/bin/env bash
# Trigger: after every code-edit session → fast checks only.
# No separate fast verify (no tests, single gate is fast) → call the one entry point.
DIR="$(cd "$(dirname "$0")/.." && pwd)"
exec bash "$DIR/verify/verify.sh"
