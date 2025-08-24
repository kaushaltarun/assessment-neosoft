#!/usr/bin/env bash
# wait-for-it.sh
# Usage: ./wait-for-it.sh host:port [-- command args]

set -e

host_port="$1"
shift

host="${host_port%:*}"
port="${host_port##*:}"

# Timeout in seconds
timeout=60
start_ts=$(date +%s)

echo "Waiting for $host:$port..."

while ! nc -z "$host" "$port"; do
  now_ts=$(date +%s)
  elapsed=$((now_ts - start_ts))
  if [ $elapsed -ge $timeout ]; then
    echo "Timeout after $timeout seconds waiting for $host:$port"
    exit 1
  fi
  sleep 2
done

echo "$host:$port is available!"

# If additional command is provided, execute it
if [ $# -gt 0 ]; then
  exec "$@"
fi
