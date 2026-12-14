# SwiftLogix

A logistics management system: one operator signs in, manages areas, customers, shipments and payments, and reads reports.

> Status: in progress. Built to learn full-stack development.

## Overview

_TODO: what SwiftLogix does, who it is for, and a link to the live demo._

## Screenshots

_TODO: add screenshots of Login, Shipments, Shipment details and Reports._

## Features

_TODO: list features as they ship._

- [ ] Login and logout (JWT in an httpOnly cookie)
- [ ] Areas
- [ ] Customers
- [ ] Shipments with status flow
- [ ] Payments
- [ ] Reports

## Tech stack

Next.js (App Router) · TypeScript · PostgreSQL on Neon · Prisma · zod · Tailwind CSS + shadcn/ui · Vercel.

Why each tool was chosen: [docs/tech-decisions.md](docs/tech-decisions.md).

## Data model

Full details (enums, delete rules, derived values, indexes): [docs/erd.md](docs/erd.md).

```mermaid
erDiagram
    AREA ||--o{ CUSTOMER : "has"
    AREA ||--o{ SHIPMENT : "is destination of"
    CUSTOMER ||--o{ SHIPMENT : "sends"
    SHIPMENT ||--|{ STATUS_HISTORY : "logs"
    SHIPMENT ||--o{ PAYMENT : "receives"

    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        datetime createdAt
    }

    AREA {
        int id PK
        string name UK
        string city
        decimal deliveryFee "10,2 EGP"
        boolean isActive "default true"
        datetime createdAt
    }

    CUSTOMER {
        int id PK
        string name
        string phone UK "Egyptian mobile"
        string email "optional"
        string address
        int areaId FK
        datetime createdAt
        datetime updatedAt
    }

    SHIPMENT {
        int id PK
        int number UK "autoincrement, shown as SL-000228"
        int customerId FK
        int areaId FK "snapshot of destination"
        string description
        decimal weightKg "6,2"
        decimal price "10,2 EGP, snapshot"
        ShipmentStatus status "default PENDING"
        datetime createdAt
        datetime updatedAt
    }

    STATUS_HISTORY {
        int id PK
        int shipmentId FK
        ShipmentStatus status
        string reason "optional, for cancel"
        datetime changedAt
    }

    PAYMENT {
        int id PK
        int shipmentId FK
        decimal amount "10,2 EGP"
        PaymentMethod method
        datetime paidAt "when the money was paid"
        string note "optional"
        datetime createdAt "when it was recorded"
    }
```

## Getting started

### Prerequisites

- Node.js 24 (see `.nvmrc`; with nvm: `nvm use`)
- A free [Neon](https://neon.tech) PostgreSQL project

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

3. Fill in `.env`:
   - `DATABASE_URL`: the Neon **pooled** connection string (host contains `-pooler`), used by the app
   - `DIRECT_URL`: the Neon **direct** connection string, used by Prisma for migrations
   - `JWT_SECRET`: a long random value, for example from `openssl rand -base64 32`

4. Start the development server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

## Project structure

_TODO: describe the folders once they exist._

## Roadmap

Work is tracked as GitHub issues grouped into [milestones](https://github.com/Mohamed-samy0/swiftlogix/milestones):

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

The full task list is in [docs/guide.md](docs/guide.md). How I work: [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## What I learned

_TODO: notes written as the project goes._

## License

[MIT](LICENSE)
