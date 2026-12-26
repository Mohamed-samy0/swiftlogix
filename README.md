<div align="center">

# SwiftLogix

**Track every parcel from pickup to delivery.**

A logistics management system for a delivery company: customers, areas, shipments and payments on one screen.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_7-2D3748?logo=prisma&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)

![A shipment in transit with its route, details and payments](docs/screenshots/shipment-details.png)

</div>

> **Status:** in progress. Shipments, customers and areas are done. Payments and reports are next.

## Overview

Staff sign in, register customers, and create shipments for them. Each shipment moves along a fixed route: **Pending → Picked up → In transit → Delivered**, and can be cancelled until it is in transit. Every step is saved with its time, so anyone can see where a parcel is and what happened to it.

I'm building it to learn full-stack development end to end: database design, API, authentication and UI.

## Features

**Shipments**

- Search by customer or tracking number, and filter by status, area and date
- Filters and page number live in the URL, so a filtered list can be refreshed or shared
- Area and price are suggested from the chosen customer
- Only the valid next step is offered, and the server checks it again
- Cancel with an optional reason, saved in the history
- Edit or delete while the shipment is still pending

**Customers**

- Search, area filter and pages
- A page for each customer with their shipments, total paid and amount still owed

**Areas**

- Delivery fee for each area
- Turn an area off to stop new shipments to it, without losing the old ones

**Accounts**

- Login with a JWT in an httpOnly cookie
- When the session ends, logging in again returns to the same page

**Coming next**

- [ ] Record payments and list them all
- [ ] Reports with charts
- [ ] Live demo

## Screenshots

| Shipments | New shipment |
| --- | --- |
| ![Shipments list with search and filters](docs/screenshots/shipments.png) | ![New shipment form](docs/screenshots/new-shipment.png) |

| Customer | Cancel a shipment |
| --- | --- |
| ![Customer page with totals and shipments](docs/screenshots/customer-details.png) | ![Cancel dialog with an optional reason](docs/screenshots/cancel-shipment.png) |

<details>
<summary>Login and mobile</summary>

![Login page](docs/screenshots/login.png)

<p>
  <img src="docs/screenshots/mobile-shipments.png" alt="Shipments list on a phone" width="300">
  <img src="docs/screenshots/mobile-details.png" alt="Shipment route on a phone" width="300">
</p>

</details>

## Problems worth solving

| Problem | Solution |
| --- | --- |
| Two people change the same shipment at once | The update only runs if the status is still the expected one. Otherwise the API returns `409`, and the page shows the latest status |
| A shipment saved without its history | The shipment and its first history entry are written together, so one can't exist without the other |
| Money rounding errors | Amounts are stored and added as `Decimal`, never as floating point numbers |
| The list getting slow as data grows | Pages are cut in the database, with indexes on the filtered columns |
| Private data leaking | The password hash never leaves the server, and every private endpoint checks the session |

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | Next.js (App Router), React, Tailwind CSS, shadcn/ui |
| Forms and validation | React Hook Form and zod, with the same schemas on both sides |
| Backend | Next.js Route Handlers, Prisma |
| Database | PostgreSQL on Neon |
| Tests | Vitest |

Why I chose each one: [docs/tech-decisions.md](docs/tech-decisions.md).

## Data model

```mermaid
erDiagram
    AREA ||--o{ CUSTOMER : "has"
    AREA ||--o{ SHIPMENT : "is destination of"
    CUSTOMER ||--o{ SHIPMENT : "sends"
    SHIPMENT ||--|{ STATUS_HISTORY : "logs"
    SHIPMENT ||--o{ PAYMENT : "receives"
```

Columns, delete rules and indexes: [docs/erd.md](docs/erd.md).

## Getting started

You need Node.js 24 and a free [Neon](https://neon.tech) PostgreSQL project.

1. Get the code and install the packages:

   ```bash
   git clone https://github.com/Mohamed-samy0/swiftlogix.git
   cd swiftlogix
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

3. Fill in `.env`:

   | Variable | Value |
   | --- | --- |
   | `DATABASE_URL` | Neon **pooled** connection string (the host contains `-pooler`) |
   | `DIRECT_URL` | Neon **direct** connection string, used for migrations |
   | `JWT_SECRET` | A long random value, for example from `openssl rand -base64 32` |

4. Create the tables and add demo data:

   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

   > **Warning:** `db:seed` deletes everything in the database first. Never run it on real data.

5. Start the app:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000 and log in with the demo user from [`prisma/seed-data.ts`](prisma/seed-data.ts).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm test` | Run the unit tests |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Format the code with Prettier |
| `npm run db:studio` | Browse the database |

## Project structure

```text
prisma/          Database schema, migrations and demo data
docs/            ERD, tech decisions, user flows and task guide
src/
  app/           Pages and API routes
  features/      Screens for each module: areas, customers, shipments
  components/    Shared UI parts
  services/      Business rules and database queries
  lib/           Helpers, zod schemas and unit tests
  hooks/         Shared React hooks
  types/         Shared TypeScript types
```

A request goes through three layers: the **route** checks the session and the input, the **service** applies the business rules, and **Prisma** talks to the database.

## Roadmap

| Milestone | Tasks |
| --- | --- |
| M0 Design and plan | D1–D6, P1–P5 |
| M1 Foundation | C0–C3 |
| M2 Authentication | C4–C7 |
| M3 App shell | C8 |
| M4 Master data | C9–C10 |
| M5 Operations | C11–C12 |
| M6 Reports | C13 |
| M7 Polish and release | C14–C16 |

Progress is tracked in the [milestones](https://github.com/Mohamed-samy0/swiftlogix/milestones), and the full task list is in [docs/guide.md](docs/guide.md). How I work: [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## License

[MIT](LICENSE)
