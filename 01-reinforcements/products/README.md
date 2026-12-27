# Products API

REST API with an in-memory products CRUD. It is a NestJS refresher before moving on to microservices, so there is no database: data is lost on restart.

## Stack

- NestJS 12 (Express) and TypeScript 6, using ES modules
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

| Variable | Description | Template value |
|----------|-------------|----------------|
| `PORT` | HTTP port | `3000` |

## Endpoints

All routes use the `/api` prefix.

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/products` | Create a product |
| `GET` | `/api/products` | List all products |
| `GET` | `/api/products/:id` | Get a product |
| `PATCH` | `/api/products/:id` | Update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

Example body for `POST`:

```json
{
  "name": "Keyboard",
  "description": "Mechanical keyboard",
  "price": 49.99
}
```

## Technical notes

- Ids are UUIDs, checked with `ParseUUIDPipe`.
- `description` is optional, and `price` must be a positive number.
- The global `ValidationPipe` rejects unknown properties with a `400`.
- The app does not start if a required environment variable is missing.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run start:dev` | Run in watch mode |
| `bun run build` | Compile to `dist/` |
| `bun run start:prod` | Run the compiled app |
| `bun run lint` | Lint with oxlint |
| `bun run test` | Unit tests |
| `bun run test:e2e` | End-to-end tests |
