# Orders Microservice

TCP microservice that creates, lists and updates orders. It has no HTTP routes: the [client gateway](../client-gateway) sends it messages.

## Stack

- NestJS 12 microservices (TCP) and TypeScript 6, using ES modules
- Prisma 7 with PostgreSQL (`@prisma/adapter-pg`)
- `class-validator` and `class-transformer` for DTO validation
- `joi` and `dotenv` for environment variables
- Vitest and oxlint
- Bun as package manager

## Getting started

```bash
bun install
cp .env.template .env
```

Set `DATABASE_URL` in `.env`. It can point to a hosted database, such as [Neon](https://neon.tech), or to the local one in `docker-compose.yml`:

```bash
docker compose up -d
# DATABASE_URL=postgresql://postgres:123456@localhost:5432/orders
```

Then apply the migrations and start the service:

```bash
bunx prisma migrate deploy
bun run start:dev
```

| Variable | Description | Template value |
|----------|-------------|----------------|
| `PORT` | TCP port | `3002` |
| `DATABASE_URL` | PostgreSQL connection string | (empty) |

## Message patterns

| Pattern | Payload | Description |
|---------|---------|-------------|
| `createOrder` | `{ totalAmount, totalItems }` | Create an order |
| `findAllOrders` | `{ page?, limit?, status? }` | List orders, with pagination and status filter |
| `findOneOrder` | `{ id }` | Get an order |
| `changeOrderStatus` | `{ id, status }` | Change the status of an order |

## Technical notes

- Ids are UUIDs. Status is `PENDING`, `DELIVERED` or `CANCELLED`.
- New orders are always `PENDING` and unpaid. Clients cannot set `status` or `paid` when creating one.
- Pagination defaults to `page: 1` and `limit: 10`, with a maximum `limit` of 100.
- Validation and not-found errors are sent as an `RpcException` with `status` and `message`, so the gateway can turn them into HTTP responses.
- The Prisma client is generated in `src/generated/prisma`, which is not committed. `bun install` and `bun run build` generate it.
- Path aliases: `@common`, `@config`, `@database` (`src/prisma`), `@generated` and `@orders`.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run start:dev` | Run in watch mode |
| `bun run build` | Generate the Prisma client and compile to `dist/` |
| `bun run start:prod` | Run the compiled app |
| `bun run lint` | Lint with oxlint |
| `bun run test:e2e` | End-to-end tests (needs the database) |
