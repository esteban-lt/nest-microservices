# Nest Microservices

![NestJS](https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)

Hands-on NestJS microservices, based on Fernando Herrera's course, with my own tweaks.

## Projects

| Folder | Project | Description |
|--------|---------|-------------|
| `01-reinforcements` | [products](01-reinforcements/products) | REST API with an in-memory CRUD, as a NestJS refresher |
| `02-products` | [client-gateway](02-products/client-gateway) | HTTP API that forwards requests to the microservices |
| `02-products` | [products](02-products/products) | Products microservice with SQLite |
| `02-products` | [orders](02-products/orders) | Orders microservice with PostgreSQL |

Each project is independent, with its own dependencies, environment variables and README.

## Architecture

This is how the projects in `02-products` connect:

```mermaid
flowchart LR
  client[Client] -->|HTTP :3000| gateway[client-gateway]
  gateway -->|TCP :3001| products[products]
  gateway -->|TCP :3002| orders[orders]
  products --> sqlite[(SQLite)]
  orders --> postgres[(PostgreSQL)]
```

## Running `02-products`

You need Node.js, Bun and a PostgreSQL database (Docker or hosted).

1. Set up [products](02-products/products) and [orders](02-products/orders), following their READMEs. Use `PORT=3001` for products.
2. Set up the [client-gateway](02-products/client-gateway).
3. Run `bun run start:dev` in each of the three projects.

The API is then available at `http://localhost:3000/api`.
