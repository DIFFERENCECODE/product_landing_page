#!/usr/bin/env bash
# Applies pending Meo Pro grants (buyers who have since signed up) and
# expires lapsed ones. Reads the secret from .env.local so it is never
# baked into crontab, which is world-readable on this box.
set -euo pipefail
APP=/home/ubuntu/apps/product-landing-page
SECRET=$(grep -E '^CRON_SECRET=' "$APP/.env.local" | cut -d= -f2-)
[ -n "$SECRET" ] || { echo "$(date -Is) no CRON_SECRET"; exit 1; }
OUT=$(curl -s -m 120 -H "Authorization: Bearer $SECRET" https://meterbolic.com/api/cron/pro-grants || echo '{"ok":false,"error":"curl failed"}')
echo "$(date -Is) $OUT"
