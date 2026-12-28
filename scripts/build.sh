#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist/server dist/.openai
if [[ -f .openai/hosting.json ]]; then
  cp .openai/hosting.json dist/.openai/hosting.json
else
  cp .openai/hosting.example.json dist/.openai/hosting.json
fi
node scripts/embed.mjs
