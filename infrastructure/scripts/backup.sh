#!/usr/bin/env bash
# Daily database backup (Section 25). Cron: 30 2 * * * root /opt/finwise/backup.sh
set -euo pipefail
mkdir -p /backups
docker exec finwise-postgres pg_dump -U finwise -Fc finwise > "/backups/finwise-$(date +%F).dump"
find /backups -name 'finwise-*.dump' -mtime +14 -delete
