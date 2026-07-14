# MySQL Docker setup

Khong sua cac file config hien co. Setup nay chi them MySQL Docker va cho phep app override datasource bang environment variables khi chay local.

## Chay MySQL

```sh
docker compose -f docker-compose.mysql.yml up -d mysql
```

Lan dau container khoi tao, Docker se import `tourify.sql` vao database `Tourify`. Du lieu duoc luu trong volume `tourify_mysql_data`, nen nhung lan sau se khong import lai.

## Chay app voi MySQL Docker

```sh
sh scripts/create-local-secrets.sh
sh scripts/run-local-mysql.sh
```

Hai lenh tren se:

- tao `config/application-secrets.yml` local voi placeholder neu ban chua co file nay;
- bat container MySQL;
- doi MySQL healthy;
- override `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` cho dung database `Tourify`;
- chay `./mvnw spring-boot:run`.

## Thong tin ket noi

- Host: `127.0.0.1`
- Port: `3306`
- Database: `Tourify`
- Username: `root`
- Password mac dinh: `Root@123456`

Neu port `3306` dang bi chiem, chay voi port khac:

```sh
TOURIFY_MYSQL_PORT=3307 sh scripts/run-local-mysql.sh
```

## Import lai SQL tu dau

Chi dung lenh nay khi muon xoa sach database local trong Docker:

```sh
docker compose -f docker-compose.mysql.yml down -v
docker compose -f docker-compose.mysql.yml up -d mysql
```
