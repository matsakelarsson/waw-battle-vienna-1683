#!/bin/sh
# Fetches what the research scripts read into research/downloads/ (out of git),
# and the elevation tiles into .terrain-cache/. Each piece of research keeps its
# own block in fetch.d/*.sh; this runs them all in turn and stops at the first
# that fails.
#   sh research/fetch.sh            # fetch what is missing
#   REFETCH=1 sh research/fetch.sh  # fetch everything again
set -e
cd "$(dirname "$0")"
for f in fetch.d/*.sh; do
  echo "== $f"
  sh "$f"
done
