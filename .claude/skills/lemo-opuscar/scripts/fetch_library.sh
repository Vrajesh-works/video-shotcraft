#!/bin/sh
# Shallow-clone (or update) the full Lemo-Opuscar library into .cache/.
# Only the text recipes are needed; demo media stay out via a sparse checkout.
set -eu
ROOT=$(cd "$(dirname "$0")/../../../.." && pwd)
DEST="$ROOT/.cache/lemo-opuscar"
if [ -d "$DEST/.git" ]; then
  git -C "$DEST" pull --ff-only --depth 1 -q
else
  git clone -q --depth 1 --filter=blob:none --sparse https://github.com/lemomo-ai/lemo-opuscar "$DEST"
  git -C "$DEST" sparse-checkout set --no-cone '/*.md' '/styles/*/STYLE.md' '/styles/*/style.json' '/LICENSE' '/LICENSES/'
fi
echo "LIB=$DEST"
ls "$DEST/styles" | head -200
