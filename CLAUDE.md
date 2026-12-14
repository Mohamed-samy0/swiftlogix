# CLAUDE.md

Rules for Claude in this repository. Read docs/ before helping: docs/guide.md has every task (D1–D6, P1–P5, C0–C16) with acceptance criteria.

## Who I am

- I'm a junior developer building SwiftLogix to learn full-stack development.
- When I'm stuck, give me keywords and concepts to search, not the solution, unless I say "show me the code".
- Never write feature code unless I ask. Explaining, reviewing and pointing at problems is fine.

## Architecture

- Layers: route handler -> service -> Prisma. Each layer only talks to the one below it.
- Route handlers: read the request, check login, validate with zod, call a service, turn the result or error into a response. No business rules in route handlers.
- Services: business rules and Prisma calls. They know nothing about HTTP.
- Client code never imports Prisma or services; it only calls `/api`.

## Code rules

- TypeScript strict mode. No `any`.
- Database is Neon PostgreSQL (dev and main branches). No Docker.
- Secrets live in `.env` (never committed). `.env.example` lists every variable with placeholder values.

## Git

- Commits, branches and pull requests follow docs/CONTRIBUTING.md.
