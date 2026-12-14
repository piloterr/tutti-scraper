#!/usr/bin/env bash
# Tutti Search API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./search.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/tutti/search" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.tutti.ch/de/q/e-bike-velos/Ak6ZFLUJpa2WoYmljeWNsZXOUwMDAwA
