## Tech decisions

| Area | Choice | Why I chose it |
| --- | --- | --- |
| Framework | Next.js (App Router) | React plus file-based routing, server rendering and API routes in one project. The App Router gives me server components and nested layouts. |
| Language | TypeScript (strict) | Catches mistakes before runtime and works well with Prisma and zod, which generate types for me. |
| Backend | Next.js Route Handlers | One codebase and one deploy, shared validation code, no CORS. Trade-off: the API is tied to the frontend and runs serverless on Vercel. |
| Database | PostgreSQL | My data is relational (area → customer → shipment → payment). I get foreign keys, transactions and GROUP BY for reports. |
| ORM | Prisma | Schema in one file, migrations, a typed client, and parameterized queries that protect against SQL injection. |
| Passwords | bcrypt | Passwords are hashed one-way with a salt and a slow cost factor, so a leaked database doesn't expose them. |
| Auth | JWT in an httpOnly cookie | Stateless login. JavaScript in the browser can't read the cookie, which protects the token from XSS. |
| Validation | zod on the server | I never trust the frontend: anyone can call the API with Postman. Frontend checks are only for user experience. |
| Forms | React Hook Form + zodResolver | The forms reuse the same zod schemas as the server, so each rule is written once. Fewer re-renders and less repeated form code. |
| UI | Tailwind CSS + shadcn/ui | shadcn copies the component code into my project, so I own and customize it. Built on Radix, so it's accessible. |
| Charts | shadcn Charts (Recharts) | Charts use the same theme colors as the rest of the app, with no extra styling work. |
| Data fetching | fetch + TanStack Query | I started with a small `useApi` hook, but every page kept asking the server for data another page already had. Now replies are cached and shared, and every change marks them as old. The same ten page visits went from 21 requests to 11. |
| Filters in the URL | nuqs | Filters and page numbers live in the URL, so a filtered list can be refreshed or shared. nuqs reads and writes them like `useState`. Before it, the same three lines were repeated 13 times. |
| Testing | Vitest + Postman | Vitest for fast unit tests of pure logic (status transitions, payment status). Postman for the API: status codes, auth and business rules. |
| Database hosting | Neon | Hosted PostgreSQL for development and production, so I don't install anything locally. I use a `dev` branch while coding and `main` for production. |
| Hosting | Vercel | Deploys from GitHub on every push, and it can reach Neon over the internet. |

### Not using (yet)

- **Redux:** the only global state is the logged-in user, and Context is enough for that. Everything else comes from the API, and TanStack Query keeps it.
- **WebSocket:** the data changes every few minutes, not every second. Loading it again when a page opens is enough.
- **Auth.js:** one login with email and password is small enough to build directly with jose and bcrypt.
- **Docker:** Neon runs the database and Vercel runs the app, so I have nothing to containerize.
