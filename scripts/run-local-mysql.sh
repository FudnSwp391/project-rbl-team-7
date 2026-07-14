#!/usr/bin/env sh
set -eu

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.mysql.yml}"
MYSQL_SERVICE="${MYSQL_SERVICE:-mysql}"
MYSQL_CONTAINER="${MYSQL_CONTAINER:-tourify-mysql}"
MYSQL_PORT="${TOURIFY_MYSQL_PORT:-3306}"
MYSQL_ROOT_PASSWORD="${TOURIFY_MYSQL_ROOT_PASSWORD:-Root@123456}"

DB_URL_DEFAULT="jdbc:mysql://127.0.0.1:${MYSQL_PORT}/Tourify?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_unicode_ci&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Ho_Chi_Minh"

export DB_URL="${DB_URL:-$DB_URL_DEFAULT}"
export DB_USERNAME="${DB_USERNAME:-root}"
export DB_PASSWORD="${DB_PASSWORD:-$MYSQL_ROOT_PASSWORD}"

docker compose -f "$COMPOSE_FILE" up -d "$MYSQL_SERVICE"

printf 'Waiting for MySQL to become healthy'
status=""
for _ in $(seq 1 60); do
  status="$(docker inspect -f '{{.State.Health.Status}}' "$MYSQL_CONTAINER" 2>/dev/null || true)"
  if [ "$status" = "healthy" ]; then
    printf '\n'
    break
  fi
  printf '.'
  sleep 2
done

if [ "$status" != "healthy" ]; then
  printf '\nMySQL is not healthy yet. Check logs with:\n'
  printf '  docker compose -f %s logs -f %s\n' "$COMPOSE_FILE" "$MYSQL_SERVICE"
  exit 1
fi

if [ -x ./mvnw ]; then
  exec ./mvnw spring-boot:run
fi

if command -v mvn >/dev/null 2>&1; then
  exec mvn spring-boot:run
fi

printf 'Cannot find an executable Maven command.\n'
printf 'Run with Maven installed, or make mvnw executable with: chmod +x mvnw\n'
exit 1
