# Products Microservice

TCP microservice with a products CRUD. It has no HTTP routes: the [client gateway](../client-gateway) sends it messages.

## Stack

- NestJS 12 microservices (TCP) and TypeScript 6, using ES modules
- Prisma 7 with SQLite (`@prisma/adapter-better-sqlite3`)
- `class-validator` and `class-transformer` for DTO validation
- `joi` and `dotenv` for environment variables
- Vitest and oxlint
- Bun as package manager

## Getting started

```bash
bun install
cp .env.template .env
bunx prisma migrate deploy
bun run start:dev
```

To run it together with the gateway, set `PORT=3001` in `.env`. The template value is the port the gateway uses.

| Variable | Description | Template value |
|----------|-------------|----------------|
| `PORT` | TCP port | `3000` |
| `DATABASE_URL` | SQLite file | `file:./dev.db` |

## Message patterns

| Pattern | Payload | Description |
|---------|---------|-------------|
| `{ cmd: 'create' }` | `{ name, price }` | Create a product |
| `{ cmd: 'find-all' }` | `{ page?, limit? }` | List available products, with pagination |
| `{ cmd: 'find-one' }` | `{ id }` | Get an available product |
| `{ cmd: 'update' }` | `{ id, name?, price? }` | Update a product |
| `{ cmd: 'soft-delete' }` | `{ id }` | Mark a product as unavailable |
| `{ cmd: 'delete' }` | `{ id }` | Delete a product permanently |

## Technical notes

- Ids are auto-incremented integers, and `name` is unique.
- `price` must be 0 or more, with up to 2 decimals.
- A soft-deleted product has `isAvailable: false`. It no longer appears in lists, and any operation on it returns a 404 error.
- Pagination defaults to `page: 1` and `limit: 10`, with a maximum `limit` of 100.
- Validation and not-found errors are sent as an `RpcException` with `status` and `message`, so the gateway can turn them into HTTP responses.
- The Prisma client is generated in `src/generated/prisma`, which is not committed. `bun install` and `bun run build` generate it.
- Path aliases: `@common`, `@config`, `@database` (`src/prisma`), `@generated` and `@products`.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run start:dev` | Run in watch mode |
| `bun run build` | Generate the Prisma client and compile to `dist/` |
| `bun run start:prod` | Run the compiled app |
| `bun run lint` | Lint with oxlint |
| `bun run test` | Unit tests |
| `bun run test:e2e` | End-to-end tests |
