# Run MemoryClutch Phase 1A on a laptop

This guide runs the web starter and the API health endpoints. PostgreSQL, Qdrant, and Redis are optional for Phase 1A. You can start them separately to check the local infrastructure.

## 1. Get the code and install tools

Install Git and [Node.js 24.22.3](https://nodejs.org/en/download). If you already use `nvm` on macOS, Linux, or WSL, run `nvm install` and `nvm use` from the repository root to use the version in `.nvmrc`. Install [Docker Desktop or Docker Engine with Compose](https://docs.docker.com/get-docker/) if you plan to start the local services.

Clone the repository if needed. Use the branch or checkout that contains the Phase 1A files. You should see both `package.json` and `pnpm-lock.yaml` at the root.

```sh
git clone https://github.com/ujwalap801/Memory-clutch.git
cd Memory-clutch
```

Install the pinned pnpm version and all workspace dependencies.

```sh
node --version
npm install --global pnpm@11.25.0
pnpm --version
pnpm install --frozen-lockfile
```

## 2. Create your local dotenv file

Run the command for your shell once, if `.env` doesn't already exist.

```sh
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env`.

| Variable            | What to put in your local `.env`                                                           |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `NODE_ENV`          | Leave blank for `development`. The API also accepts `test` and `production`.               |
| `PORT`              | Leave blank for API port `3000`, or set an unused port if needed.                          |
| `POSTGRES_PASSWORD` | Leave blank when running just the apps. Set a local-only password before starting Compose. |

The API loads the root `.env` when started with `pnpm dev:api`. Compose loads it through the explicit `--env-file .env` flag below. Keep your values in `.env`, which Git ignores. The web starter needs no environment variables. Phase 1A requires no Google, AI, or other external API credentials.

## 3. Start the apps

From the repository root, open two terminals. In the first, run the web app.

```sh
pnpm dev:web
```

Open the address Vite prints, usually `http://localhost:5173`. In the second terminal, build and start the API.

```sh
pnpm dev:api
```

In a third terminal, check both health endpoints. Replace `3000` if you set a different `PORT`. Each returns `{"status":"ok"}`.

```sh
curl --fail http://127.0.0.1:3000/api/v1/health/live
curl --fail http://127.0.0.1:3000/api/v1/health/ready
```

On Windows PowerShell, use `curl.exe`. Readiness reports API initialization. Press Ctrl+C in the web and API terminals to stop them.

## 4. Start the optional local services

Start Docker and set `POSTGRES_PASSWORD` in `.env` first. From the repository root, run:

```sh
docker compose version
docker compose --env-file .env -f infra/compose.yaml config --quiet
docker compose --env-file .env -f infra/compose.yaml up -d
docker compose --env-file .env -f infra/compose.yaml ps
```

Check each service once it has started.

```sh
docker compose --env-file .env -f infra/compose.yaml exec -T postgres pg_isready -U memoryclutch -d memoryclutch
curl --fail http://127.0.0.1:6333/collections
docker compose --env-file .env -f infra/compose.yaml exec -T redis redis-cli PING
```

To stop the services while keeping their data volumes:

```sh
docker compose --env-file .env -f infra/compose.yaml down
```

## 5. Run checks and build

```sh
pnpm check
```

This runs formatting, lint, type checks, builds, and the foundation tests. To run just the tests or rebuild the apps, use `pnpm test` or `pnpm build`.

## Phase 1B.1 PostgreSQL setup

Start PostgreSQL using the Compose commands above. Set `DATABASE_URL` in the root `.env` to a PostgreSQL connection URL in this format:

```text
postgresql://memoryclutch:<url-encoded-local-password>@127.0.0.1:5432/memoryclutch?schema=public
```

Replace the placeholder with the URL-encoded value of your local `POSTGRES_PASSWORD`. Keep the actual URL in `.env`. URL-encode characters such as `@`, `#`, and `%` if they occur in the password.

Prisma downloads a platform-specific schema engine and checksum from `binaries.prisma.sh` on first use. In a network-restricted environment, allow HTTPS access to that host before building or migrating.

Apply pending migrations, then run the integration tests against the migrated local development database.

```sh
pnpm --filter @memoryclutch/api db:migrate
pnpm --filter @memoryclutch/api test:db
```

The database tests use synthetic users and roll back their fixtures. Point `DATABASE_URL` at local development data when running them. If you change the Prisma schema during development, run `pnpm --filter @memoryclutch/api db:generate` to refresh the client. API build and type-check commands also generate it automatically. The web starter and API health endpoints require no running database.
