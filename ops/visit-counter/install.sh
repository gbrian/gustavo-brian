#!/usr/bin/env bash
# Install the self-hosted visit counter on the site server.
# Run as root from the copied ops/visit-counter directory.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
site_config="/etc/nginx/sites-available/cj-static"

install -d -m 755 /opt/cj-visits
install -m 644 "$here/visits.py" /opt/cj-visits/visits.py
install -m 644 "$here/cj-visits.service" /etc/systemd/system/cj-visits.service
install -d -m 755 /etc/nginx/snippets
install -m 644 "$here/nginx-cj-visits.conf" /etc/nginx/snippets/cj-visits.conf

if [ -f "$site_config" ] && ! grep -q "cj-visits.conf" "$site_config"; then
  sed -i '/index index.html;/a\  include /etc/nginx/snippets/cj-visits.conf;' "$site_config"
fi

systemctl daemon-reload
systemctl enable --now cj-visits.service
nginx -t
systemctl reload nginx

for _ in $(seq 1 40); do
  if response="$(curl -fsS http://127.0.0.1:8099/api/visits 2>/dev/null)"; then
    echo "$response"
    exit 0
  fi
  sleep 0.25
done

echo "cj-visits did not become ready" >&2
exit 1
