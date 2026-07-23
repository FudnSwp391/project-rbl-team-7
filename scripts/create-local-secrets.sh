#!/usr/bin/env sh
set -eu

SECRETS_FILE="${SECRETS_FILE:-config/application-secrets.yml}"
MYSQL_PORT="${TOURIFY_MYSQL_PORT:-3306}"

DB_URL_DEFAULT="jdbc:mysql://127.0.0.1:${MYSQL_PORT}/Tourify?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_unicode_ci&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"

if [ -f "$SECRETS_FILE" ] && [ "${FORCE:-0}" != "1" ]; then
  printf '%s already exists.\n' "$SECRETS_FILE"
  printf 'Edit it manually, or overwrite with: FORCE=1 sh %s\n' "$0"
  exit 0
fi

mkdir -p "$(dirname "$SECRETS_FILE")"

cat > "$SECRETS_FILE" <<EOF
DB_URL: "${DB_URL:-$DB_URL_DEFAULT}"
DB_USERNAME: "${DB_USERNAME:-root}"
DB_PASSWORD: "${DB_PASSWORD:-Root@123456}"

MAIL_USERNAME: "${MAIL_USERNAME:-your-mail@gmail.com}"
MAIL_PASSWORD: "${MAIL_PASSWORD:-your-mail-app-password}"

PAYOS_CLIENT_ID: "${PAYOS_CLIENT_ID:-your-payos-client-id}"
PAYOS_API_KEY: "${PAYOS_API_KEY:-your-payos-api-key}"
PAYOS_CHECKSUM_KEY: "${PAYOS_CHECKSUM_KEY:-your-payos-checksum-key}"
RETURN_URL: "${RETURN_URL:-api/payment-success}"
CANCEL_URL: "${CANCEL_URL:-payment-cancel}"

CLIENT_ID: "${CLIENT_ID:-your-google-client-id}"
CLIENT_SECRET: "${CLIENT_SECRET:-your-google-client-secret}"

CLOUDINARY_NAME: "${CLOUDINARY_NAME:-your-cloudinary-name}"
CLOUDINARY_API_KEY: "${CLOUDINARY_API_KEY:-your-cloudinary-api-key}"
CLOUDINARY_SECRET_KEY: "${CLOUDINARY_SECRET_KEY:-your-cloudinary-secret-key}"

GEMINI_KEY: "${GEMINI_KEY:-your-gemini-key}"
EOF

printf 'Created %s\n' "$SECRETS_FILE"
printf 'Fill real secret values locally before running the app.\n'
