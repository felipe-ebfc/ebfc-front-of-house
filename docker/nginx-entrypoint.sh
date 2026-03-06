#!/bin/sh
# EBFC AI — Nginx Entrypoint
# Injects the gateway token into nginx.conf at runtime.
# This avoids baking secrets into the image.

set -e

TOKEN="${OPENCLAW_GATEWAY_TOKEN:-}"
CONF="/etc/nginx/conf.d/default.conf"

if [ -n "$TOKEN" ]; then
  sed -i "s/__GATEWAY_TOKEN__/${TOKEN}/g" "$CONF"
  echo "[nginx-entrypoint] Token injected into nginx config"
else
  echo "[nginx-entrypoint] WARNING: No OPENCLAW_GATEWAY_TOKEN set"
fi

exec nginx -g 'daemon off;'
