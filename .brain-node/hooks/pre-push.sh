#!/usr/bin/env bash
# Trigger: before every push → full verify.
DIR="$(cd "$(dirname "$0")/.." && pwd)"
exec bash "$DIR/verify/verify.sh"
