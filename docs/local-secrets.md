# Local secrets setup

`src/main/resources/application.yaml` imports local secrets from:

```text
config/application-secrets.yml
```

This file is intentionally ignored by Git. Create it locally after clone/pull.

## Quick create

```sh
sh scripts/create-local-secrets.sh
```

Then edit:

```sh
config/application-secrets.yml
```

and replace placeholder values with your real DB, mail, PayOS, Google, Cloudinary, and Gemini values.

## Create with environment variables

You can create the file and inject values in one command:

```sh
PAYOS_CLIENT_ID="your-payos-client-id" \
PAYOS_API_KEY="your-payos-api-key" \
PAYOS_CHECKSUM_KEY="your-payos-checksum-key" \
MAIL_USERNAME="your-mail@gmail.com" \
MAIL_PASSWORD="your-mail-app-password" \
CLIENT_ID="your-google-client-id" \
CLIENT_SECRET="your-google-client-secret" \
CLOUDINARY_NAME="your-cloudinary-name" \
CLOUDINARY_API_KEY="your-cloudinary-api-key" \
CLOUDINARY_SECRET_KEY="your-cloudinary-secret-key" \
GEMINI_KEY="your-gemini-key" \
sh scripts/create-local-secrets.sh
```

If the file already exists, the script will not overwrite it. To recreate it:

```sh
FORCE=1 sh scripts/create-local-secrets.sh
```

## Docker MySQL defaults

The script defaults to the Docker MySQL setup:

```yaml
DB_URL: "jdbc:mysql://127.0.0.1:3306/Tourify?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_unicode_ci&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
DB_USERNAME: "root"
DB_PASSWORD: "Root@123456"
```

If your local database name is different, override `DB_URL` when creating the file or edit it afterward.

## Security note

Do not commit real secrets. If a secret has been pasted into chat, logs, screenshots, or Git history, rotate it from the provider dashboard before using it for shared environments.
