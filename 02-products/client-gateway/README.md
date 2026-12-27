# Client Gateway

HTTP entry point for the microservices. It validates each request, forwards it over TCP to [products](../products) or [orders](../orders), and returns the response.

## Stack

- NestJS 12 (Express) with TCP clients, and TypeScript 6, using ES modules
- `class-validator` and `class-transformer` for DTO validation
- `joi` and `dotenv` for environment variables
- Vitest and oxlint
- Bun as package manager

## Getting started

```bash
bun install
cp .env.template .env
bun run start:dev
```

The products and orders microservices must be running for their routes to work.

| Variable | Description | Template value |
|----------|-------------|----------------|
| `PORT` | HTTP port | `3000` |
| `PRODUCTS_MICROSERVICE_HOST` | Products host | `localhost` |
| `PRODUCTS_MICROSERVICE_PORT` | Products TCP port | `3001` |
| `ORDERS_MICROSERVICE_HOST` | Orders host | `localhost` |
| `ORDERS_MICROSERVICE_PORT` | Orders TCP port | `3002` |

## Endpoints

All routes use the `/api` prefix.

### Products

| Method | Route | Message pattern |
|--------|-------|-----------------|
| `POST` | `/api/products` | `{ cmd: 'create' }` |
| `GET` | `/api/products?page=1&limit=10` | `{ cmd: 'find-all' }` |
| `GET` | `/api/products/:id` | `{ cmd: 'find-one' }` |
| `PATCH` | `/api/products/:id` | `{ cmd: 'update' }` |
| `PATCH` | `/api/products/:id/soft-delete` | `{ cmd: 'soft-delete' }` |
| `DELETE` | `/api/products/:id` | `{ cmd: 'delete' }` |

### Orders

| Method | Route | Message pattern |
|--------|-------|-----------------|
| `POST` | `/api/orders` | `createOrder` |
| `GET` | `/api/orders?page=1&limit=10&status=PENDING` | `findAllOrders` |
| `GET` | `/api/orders/:id` | `findOneOrder` |
| `PATCH` | `/api/orders/:id` | `changeOrderStatus` |

Example bodies:

```jsonc
// POST /api/products
{ "name": "Keyboard", "price": 49.99 }

// POST /api/orders
{ "totalAmount": 99.98, "totalItems": 2 }

// PATCH /api/orders/:id
{ "status": "DELIVERED" }
```

## Technical notes

- `GlobalRpcExceptionFilter` turns microservice errors into HTTP responses with the same status code.
- The global `ValidationPipe` rejects unknown properties with a `400`, before anything reaches a microservice.
- `OrderStatus` is a copy of the Prisma enum in the orders microservice, so both must be updated together.
- Path aliases: `@common`, `@config`, `@orders` and `@products`.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run start:dev` | Run in watch mode |
| `bun run build` | Compile to `dist/` |
| `bun run start:prod` | Run the compiled app |
| `bun run lint` | Lint with oxlint |
| `bun run test:e2e` | End-to-end tests (no microservices needed) |
