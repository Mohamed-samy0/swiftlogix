# SwiftLogix – Implementation Guide (Design → Plan → Code)

Dec 14, 2026 · @Mohamed Samy

## How to use this guide

SwiftLogix is a full-stack logistics app: one operator signs in, manages areas, customers, shipments and payments, and reads reports. You build the interface and the backend yourself. The guide has three phases: Design (D1–D6), Plan (P1–P5) and Code (C0–C16). Every task has a description, acceptance criteria you tick off, and keywords to search when you get stuck.

### Assumptions (tell me if any is wrong)

- Stack: Next.js (App Router) in TypeScript, with Route Handlers as the backend, PostgreSQL with Prisma, and your own JWT login stored in an httpOnly cookie.
- One role only: a logged-in operator. The first user is created by a seed script; there is no sign-up page.
- PostgreSQL runs on Neon (free plan) for both development and production, using two Neon branches: dev and main.
- Desktop first, then responsive down to 375 px.

### Scope: keep it small

- In scope: login, logout, route guard for pages and for the API, CRUD for areas, customers, shipments and payments, one reports page with filters, deployment.
- Out of scope (over-engineering traps): Auth.js or any auth library, roles and permissions, sign-up, password reset, email sending, file uploads, maps or live tracking, microservices, caching layers, Redux, CI/CD pipelines.

### Working rules

1. One task at a time. Move on only when every acceptance criterion is ticked.
2. One git commit (or more) per task, with the task ID in the message, e.g. `C9: areas API and page`.
3. For every module, build the endpoint first and test it in Postman, Thunder Client or curl. Only then build the page that uses it.
4. The server enforces every rule. The interface only mirrors the rules to help the user; a request sent without the interface must still be refused.
5. Use built-in tools first (`useState`, Context, `fetch`) before adding a library.
6. Stuck for more than 30 minutes? Ask me with the task ID and what you tried. I will answer with keywords to search, not the solution.
7. Repeat a pattern twice by hand before extracting it into a shared component, hook or helper.

### Order and effort

Design (3–4 days) → Plan (2–3 days) → Code in this order: C0–C3 (foundation) → C4–C7 (authentication) → C8 (layout) → Areas → Customers → Shipments → Payments → Reports → polish and deploy. Areas come before customers, and customers before shipments, because each depends on the previous one. Rough total: 7–9 weeks at about 2 hours a day.

## Phase 1 — Design (D1–D6)

Phase 1 produces user flows, wireframes and a style guide, so coding never starts from a blank page. Use Figma (free) or paper; the output matters, not the tool.

### D1 — Users and flows

**Description.** Define who uses SwiftLogix and write the five main flows as numbered steps: login, add customer, create shipment, record payment, view report. One persona is enough: the Operator.

**Acceptance criteria**

- [ ] One persona card (goal, daily tasks, frustrations)
- [ ] Five flows, each at most 8 steps, each with its failure path (wrong password, validation error)
- [ ] Every flow lists the screens it touches

**Keywords to search:** user flow, persona, happy path vs edge cases, user story

### D2 — Sitemap and page inventory

**Description.** List every page, its URL and who may see it. Include create, edit and details pages, not only the lists.

**Acceptance criteria**

- [ ] Sitemap drawn as a tree (login, then the five modules and their sub-pages)
- [ ] Table with page, URL path, purpose, public or protected
- [ ] Sidebar has at most 5 links plus Logout

**Keywords to search:** information architecture, sitemap, sidebar vs top navigation

### D3 — Low-fidelity wireframes

**Description.** Grayscale wireframes for Login, the app shell (sidebar + topbar), a list page, a form page, Shipment details and Reports. Design the list page and the form page once and reuse them for every module.

**Acceptance criteria**

- [ ] Six wireframes, each showing title, primary action and main content
- [ ] List pattern includes search, filters, table, pagination and an empty state
- [ ] Form pattern includes labels, inline validation messages, Save and Cancel
- [ ] Mobile version of the list page and of the sidebar

**Keywords to search:** low-fidelity wireframe, Figma frames and auto layout, CRUD UI patterns, data table UX, form UX best practices

### D4 — Style guide (design tokens)

**Description.** Pick colors, font, spacing, radius and shadows, plus one color per shipment status and payment status.

**Acceptance criteria**

- [ ] One primary color, a neutral scale of 5+ grays, and success, warning, danger colors
- [ ] Text contrast at least 4.5:1, checked with a contrast tool
- [ ] Type scale (for example 12 / 14 / 16 / 20 / 24 / 32 px) and spacing scale (4 / 8 / 12 / 16 / 24 / 32 px)
- [ ] Status colors defined for Pending, Picked up, In transit, Delivered, Cancelled and for Unpaid, Partial, Paid

**Keywords to search:** design tokens, 8-point grid, WCAG color contrast, type scale, CSS custom properties

### D5 — Component inventory

**Description.** Collect every reusable piece from the wireframes and define its variants and states.

**Acceptance criteria**

- [ ] Table with columns Component, Variants, States
- [ ] Covers at least Button, Input, Select, Table, Badge, Modal (confirm delete), Card (stat), Toast, Spinner, EmptyState, Pagination
- [ ] Each form component has default, focus, error and disabled states

**Keywords to search:** component inventory, design system basics, UI component states, atomic design (just the idea)

### D6 — High-fidelity key screens and UI states

**Description.** Apply the tokens to four screens: Login, Shipments list, Create shipment, Reports. Design the loading, empty and error states of the list page.

**Acceptance criteria**

- [ ] Four hi-fi screens that use only D4 colors and D5 components
- [ ] List page has loading (skeleton), empty and error states
- [ ] Every flow from D1 can be completed with the screens you have; gaps are fixed
- [ ] Optional: a clickable prototype of login → shipments → create shipment

**Keywords to search:** high-fidelity mockup, skeleton loading, empty state design, error state UX, Figma prototype

## Phase 2 — Plan (P1–P5)

Phase 2 turns the designs into decisions you write down once: stack, database model, API contract, folder structure and milestones. Put all of it in a `docs/` folder or in your README.

### P1 — Stack decisions

**Description.** Choose the smallest toolset that does the job and write one line of reasoning for each choice.

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | Next.js, App Router, TypeScript (strict mode) | Frontend and backend in one project, file-based routing |
| Backend | Route Handlers (`app/api/**/route.js`) | REST endpoints without a separate server |
| Database | PostgreSQL | Relational data with real foreign keys |
| ORM | Prisma (schema, migrations, client) | Readable schema and safe, parameterized queries |
| Auth | bcrypt for passwords, JWT signed with `jose`, stored in an httpOnly cookie | You learn how login really works |
| Validation | zod, one schema per input, shared by the server and by the forms (React Hook Form + zodResolver) | Never trust the browser |
| Client data fetching | `fetch` to your own API + a small `useAsync` hook | No React Query yet |
| Styling | Tailwind CSS + shadcn/ui | Utility classes plus accessible components you copy in and own |
| Charts | Recharts | shadcn/ui Charts (built on Recharts), same look as the rest of the UI |
| Testing | Vitest for pure logic; a Postman collection for the API | Light but real |
| Hosting | Vercel + hosted Postgres (Neon or Supabase free tier) | Free and close to how real projects ship |

**Acceptance criteria**

- [ ] The table is in your README under "Tech decisions", each row with your own one-line reason
- [ ] A "Not using (yet)" list: Auth.js, tRPC, GraphQL, React Query, Redis, Docker in production

**Keywords to search:** Next.js App Router vs Pages Router, server components vs client components, Route Handlers, REST vs GraphQL, Prisma vs raw SQL, bcrypt vs argon2, JWT vs session cookie

### P2 — Data model

**Description.** Define the models, relations and business rules. Draw a small ERD, then translate it into `prisma/schema.prisma` in C1.

| Model | Fields | Constraints |
| --- | --- | --- |
| User | id, name, email, passwordHash, createdAt | email unique |
| Area | id, name, city, deliveryFee (decimal), isActive | name unique |
| Customer | id, name, phone, email (optional), address, areaId, createdAt | phone unique; areaId references Area |
| Shipment | id, number (auto-increment), customerId, areaId, description, weightKg, price (decimal), status, createdAt, updatedAt | number unique and shown as SL-000001; customerId and areaId are references |
| ShipmentStatusLog | id, shipmentId, status, changedAt | One row per status change; removed together with its shipment |
| Payment | id, shipmentId, amount (decimal), method, paidAt, note | shipmentId references Shipment |

Enums: ShipmentStatus (PENDING, PICKED\_UP, IN\_TRANSIT, DELIVERED, CANCELLED) and PaymentMethod (CASH, CARD, TRANSFER).

Relationships: one Area has many Customers; one Customer has many Shipments; one Shipment has many Payments and many status logs.

Derived values, never stored: total paid, remaining balance, payment status (Unpaid when paid is 0, Partial when below price, Paid when equal or above), customers per area, shipments per customer.

Business rules, enforced by the server:

- Status flow: PENDING → PICKED\_UP → IN\_TRANSIT → DELIVERED. Cancel is allowed only from PENDING or PICKED\_UP. DELIVERED and CANCELLED are final.
- An area with customers cannot be deleted. A customer with shipments cannot be deleted.
- A payment cannot exceed the remaining balance and cannot be added to a CANCELLED shipment.
- Creating a shipment (with its first status log) and changing a status (with its log) each happen in one database transaction.

**Acceptance criteria**

- [ ] ERD drawn with the one-to-many relations
- [ ] Every field has a type and a required or optional mark
- [ ] Delete behavior decided per relation (block the delete, or delete together)
- [ ] Decision written: money stored as a decimal type, never a float; and how decimals travel in JSON
- [ ] Derived values are listed and none is a column
- [ ] Business rules numbered; you will reuse them as test cases in C15

**Keywords to search:** ERD entity relationship diagram, foreign key, onDelete Restrict vs Cascade, Prisma schema relations, Prisma enums, Decimal vs Float for money, database transactions, finite state machine, derived data vs stored data

### P3 — API contract and page routes

**Description.** Fix the API and the URLs before coding, so the frontend and backend agree.

Conventions: JSON in and out. Status codes: 200 OK, 201 created, 204 deleted, 400 invalid input, 401 not logged in, 404 not found, 409 business-rule conflict, 500 server error. Errors always look like `{ "error": { "message": "...", "fields": { "email": "..." } } }`. Lists look like `{ "items": [], "total": 0, "page": 1, "pageSize": 10 }`.

| Method and path | Purpose | Access |
| --- | --- | --- |
| `POST /api/auth/login` | Check credentials, set the cookie | Public |
| `POST /api/auth/logout` | Clear the cookie | Public |
| `GET /api/auth/me` | Current user | Protected |
| `GET, POST /api/areas` | List (`search`), create | Protected |
| `PATCH, DELETE /api/areas/:id` | Update, delete | Protected |
| `GET, POST /api/customers` | List (`search`, `areaId`, `page`, `pageSize`), create | Protected |
| `GET, PATCH, DELETE /api/customers/:id` | Details with shipments, update, delete | Protected |
| `GET, POST /api/shipments` | List (`search`, `status`, `areaId`, `from`, `to`, `page`, `pageSize`), create | Protected |
| `GET, PATCH, DELETE /api/shipments/:id` | Details, edit, delete | Protected |
| `POST /api/shipments/:id/status` | Change status | Protected |
| `POST /api/shipments/:id/payments` | Add a payment | Protected |
| `GET /api/payments` | List (`method`, `from`, `to`, `page`, `pageSize`) | Protected |
| `DELETE /api/payments/:id` | Delete a payment | Protected |
| `GET /api/reports/summary` | Totals and groupings for `from` and `to` | Protected |

| Page | Access |
| --- | --- |
| `/login` | Public only (logged-in users are redirected away) |
| `/` | Redirects to `/shipments` |
| `/areas`, `/customers`, `/customers/:id` | Protected |
| `/shipments`, `/shipments/new`, `/shipments/:id` | Protected |
| `/payments`, `/reports` | Protected |
| Any other URL | 404 page |

**Acceptance criteria**

- [ ] Both tables are in your docs and match the sitemap from D2
- [ ] A Postman (or Thunder Client) collection exists with one request per endpoint
- [ ] Decision written: short forms (5 fields or fewer: area, customer, payment) open in a dialog; the shipment form is its own page at /shipments/new
- [ ] Decision written: filters and page number live in the URL query string

**Keywords to search:** REST API design, HTTP status codes, path params vs query params, API error format, offset pagination, Postman collections, route params vs query params

### P4 — Folder structure and layers

**Description.** The backend has three layers, and each layer only talks to the one below it. This is the single most important rule of the project.

- Route handler: reads the request, checks login, validates input, calls a service, turns the result or error into a response. No business rules here.
- Service: business rules and Prisma calls. Knows nothing about HTTP.
- Prisma: the database.

```text
prisma/         schema.prisma, seed.js, migrations/
middleware.js   guard for pages (named proxy in newer Next.js versions)
src/
  app/
    (auth)/login/page.jsx
    (app)/layout.jsx            protected layout: sidebar, topbar, server-side check
    (app)/areas/page.jsx  customers/  shipments/  payments/  reports/
    api/auth/login/route.js ...
    api/areas/route.js, api/areas/[id]/route.js ...
  components/   ui/ (shadcn, generated) + your own: StatusBadge, RouteMeter, EmptyState...
  features/     client components per module: areas/, customers/, shipments/...
  services/     server only: areas.service.js, shipments.service.js ...
  lib/          prisma.js, auth.js (JWT and cookie), http.js (errors, handle()), schemas/ (zod)
  hooks/        useAsync, useDebounce
  styles/       tokens.css, global.css
```

**Acceptance criteria**

- [ ] Folders created with placeholder files in C0
- [ ] Naming rules written: components in PascalCase, hooks start with `use`, services end with `.service.js`, constants in UPPER\_SNAKE\_CASE
- [ ] Rule written: client code never imports Prisma or `services/`; it only calls `/api`
- [ ] Rule written: route handlers never contain business rules

**Keywords to search:** layered architecture, separation of concerns, thin controllers and service layer, Next.js project structure, route groups, server-only code in Next.js, barrel files

### P5 — Milestones and workflow

**Description.** Plan the work and the environment before writing code.

1. M1 Foundation: C0–C3
2. M2 Authentication: C4–C7
3. M3 App shell: C8
4. M4 Master data: C9–C10
5. M5 Operations: C11–C12
6. M6 Reports: C13
7. M7 Polish and release: C14–C16

**Acceptance criteria**

- [ ] One GitHub issue per task (D, P and C), grouped into the seven milestones
- [ ] One short-lived git branch per task, merged when its criteria are ticked
- [ ] `.env.example` lists every variable the app needs (database URL, JWT secret) without real values
- [ ] Error messages for each P2 business rule are written next to the service that enforces it

**Keywords to search:** GitHub Projects kanban, git branching for solo projects, .env.example, definition of done, environment variables in Next.js

## Phase 3 — Code: foundation, database and authentication (C0–C7)

These eight tasks give you a running app, a seeded database, and a login that protects both pages and API. Do not start any module (areas, customers...) before C7 is done.

### C0 — Project setup

**Description.** Create the Next.js project, set up lint and format, create the P4 folders, and push the first commit to GitHub.

**Acceptance criteria**

- [ ] Project created with `create-next-app`: App Router, TypeScript, ESLint, `src/` folder, Tailwind; then shadcn init
- [ ] `npm run dev` shows a page with no console errors
- [ ] All P4 folders exist with placeholder files
- [ ] `npm run lint` and `npm run format` work
- [ ] `.gitignore` covers `node_modules` and `.env`; `.env.example` exists with `DATABASE_URL` and `JWT_SECRET` (no real values)
- [ ] README has the project name and how to run it; first commit is pushed

**TypeScript rules for the whole project.** `tsconfig.json` keeps `"strict": true`. Logic files end in `.ts` and components in `.tsx`: every `.js` file name in this guide becomes `.ts` (`middleware.ts`, `route.ts`, `lib/prisma.ts`, `areas.service.ts`). Use the types Prisma generates for database rows, `z.infer` for request bodies, and no `any`.

**Keywords to search:** create-next-app options, tsconfig strict mode, TypeScript types vs interfaces, App Router file conventions (page, layout, route), route groups, ESLint vs Prettier, environment variables in Next.js, .env vs .env.example

### C1 — Database and Prisma

**Description.** Start PostgreSQL, connect Prisma, translate the P2 model into a schema, run the first migration, and write a seed script with demo data.

**Acceptance criteria**

- [ ] Neon project created with a dev branch; in `.env`, the pooled connection string goes in `DATABASE_URL` and the direct one (used for migrations) in `DIRECT_URL`
- [ ] `schema.prisma` matches P2: all models, enums, relations, unique fields and delete behavior
- [ ] `npx prisma migrate dev` creates every table; Prisma Studio shows them
- [ ] Seed creates 1 user (password stored as a bcrypt hash), 5 areas, about 15 customers, about 30 shipments with matching status logs, and some payments
- [ ] Seed respects the relations and can be re-run on a reset database
- [ ] One shared Prisma client in `lib/prisma.js` (no new client per request during hot reload)

**Keywords to search:** Neon branches, Neon pooled vs direct connection, Prisma with Neon, Prisma schema relations, prisma migrate dev, Prisma seed script, PrismaClient singleton Next.js, bcrypt hash, Prisma Studio

### C2 — API foundation

**Description.** Build the shared helpers so every route handler looks the same: error classes, one wrapper that converts errors into the P3 response shape, zod validation, and a pagination helper.

**Acceptance criteria**

- [ ] Error classes for invalid input, not found, conflict and unauthorized, each tied to its status code
- [ ] One `handle()` wrapper used by every route handler; thrown errors become the P3 error format with the right status
- [ ] Invalid body or query returns 400 with a `fields` object naming each bad field
- [ ] Unexpected errors return a generic 500 message and are logged on the server; no stack trace reaches the client
- [ ] Pagination helper reads `page` and `pageSize` with safe defaults and a maximum
- [ ] `GET /api/health` returns 200 after one trivial database query
- [ ] Decimal fields are serialized the same way everywhere (the decision from P2)

**Keywords to search:** Next.js Route Handlers NextResponse, higher-order function wrapper, custom Error classes in TypeScript, zod safeParse, HTTP status codes 400 401 404 409, Prisma Decimal JSON serialization

### C3 — Theme and UI kit (Tailwind + shadcn/ui)

**Description.** Put the SwiftLogix colors, fonts and radius from the design canvas into the shadcn theme, add the shadcn components you need, and build the few app-specific pieces shadcn does not have. Test everything on a temporary `/ui-kit` page.

**Acceptance criteria**

- [ ] Theme variables in `globals.css` use the brand colors: primary = Swift cobalt #2F5BFF, sidebar = Night route #0F1B3D, background = Cloud #F3F5FA, destructive = #D92D20, plus an accent for Label amber #FFB21A
- [ ] Fonts loaded with `next/font`: Bricolage Grotesque for headings, Figtree for the interface
- [ ] shadcn components added: button, input, label, select, textarea, table, dialog, alert-dialog, badge, card, sonner (toasts), skeleton, dropdown-menu, sheet (mobile sidebar), pagination, switch, chart
- [ ] No hex colors in components: only theme classes such as `bg-primary` or `text-muted-foreground`
- [ ] Own components built on top: `StatusBadge` (5 shipment statuses), `RouteMeter` (the 4-step bar), `PaymentBadge` (Unpaid, Partial, Paid), `EmptyState`, `PageHeader`
- [ ] The `/ui-kit` page shows every component in every variant, matching the Interface states board
- [ ] Everything works with Tab and Enter, and dialogs close with Esc

**Keywords to search:** shadcn/ui installation Next.js, shadcn theming CSS variables, Tailwind v4 @theme, next/font/google, cn() helper clsx tailwind-merge, class-variance-authority variants, shadcn sonner, shadcn chart, Radix UI accessibility

### C4 — Authentication backend

**Description.** Build login, logout and current-user endpoints. The server signs a JWT and stores it in an httpOnly cookie, so JavaScript in the browser can never read it.

**Acceptance criteria**

- [ ] `POST /api/auth/login` validates the body with zod, finds the user by email, and compares the password with bcrypt
- [ ] Unknown email and wrong password return the same 401 message ("Invalid email or password")
- [ ] On success the server signs a JWT (user id and expiry, for example 1 day) with `JWT_SECRET` and sets a cookie: httpOnly, SameSite Lax, Secure in production, path `/`, max age
- [ ] `GET /api/auth/me` returns the user when the cookie is valid, and 401 when it is missing, expired or tampered with
- [ ] `POST /api/auth/logout` expires the cookie
- [ ] A `getCurrentUser()` helper in `lib/auth.js` is reused by the guard in C6
- [ ] `passwordHash` never appears in any response or log
- [ ] Tested in Postman: right password, wrong password, no cookie, edited cookie
- [ ] Bonus: after 5 failed logins from one email, answer 429 for a few minutes

**Keywords to search:** bcrypt compare, JWT sign and verify with jose, httpOnly cookie, SameSite cookie attribute, Secure flag, cookies() in Next.js Route Handlers, generating a strong JWT secret, generic login errors, XSS vs CSRF, rate limiting brute force

### C5 — Authentication frontend (login page)

**Description.** Build the login page and an `AuthContext` that knows who is logged in by asking `/api/auth/me`. The browser never handles the token itself.

**Acceptance criteria**

- [ ] Email is required and has a valid format; password is required and at least 6 characters; each message appears under its field
- [ ] While the request runs, the button shows a spinner and cannot be clicked again
- [ ] A 401 shows "Invalid email or password"; a network or server error shows a different, friendly message
- [ ] Success redirects to the page in the `next` query parameter, or to `/shipments`
- [ ] `next` is accepted only if it is an internal path (no `https://...` or `//...`)
- [ ] `AuthContext` exposes user, isLoading, login and logout, and loads the user from `/api/auth/me` on start
- [ ] In DevTools, Application tab: the cookie is marked HttpOnly and `document.cookie` does not show it
- [ ] Enter key submits the form

**Keywords to search:** fetch credentials same-origin, controlled form validation, React Context API, useRouter and redirect in Next.js, useSearchParams, open redirect vulnerability, DevTools Application cookies

### C6 — Route guard (pages and API)

**Description.** Protect the app in three places: a redirect for page requests, a server-side check in the protected layout, and a check inside every protected API handler.

**Acceptance criteria**

- [ ] Logged out, visiting `/customers` redirects to `/login?next=/customers`
- [ ] Logged in, visiting `/login` redirects to `/shipments`
- [ ] The page redirect lives in one `middleware.js` (or the equivalent in your Next.js version) with a matcher, not in each page
- [ ] The protected layout also verifies the session on the server
- [ ] A `requireUser()` helper returns 401 when there is no valid cookie, and every API route except login, logout and health uses it
- [ ] Postman shows 401 for each protected endpoint without the cookie
- [ ] No flash of protected content on refresh
- [ ] Unknown URLs show a 404 page

**Keywords to search:** Next.js middleware matcher (called proxy in newer versions), redirect() in server components, verifying JWT in middleware, defense in depth, authentication vs authorization, open redirect

### C7 — Logout and session handling

**Description.** A Logout button ends the session. One shared `apiFetch()` wrapper makes every request and reacts to an expired session in one place.

**Acceptance criteria**

- [ ] Logout calls the API, the cookie is expired (check in DevTools), user state is cleared, and you land on `/login`
- [ ] After logout, the browser Back button shows no protected data
- [ ] Refreshing the page keeps you logged in while the cookie is valid
- [ ] A deleted, expired or edited cookie is treated as logged out, without a crash
- [ ] `apiFetch()` sends JSON, parses the P3 error format, and on any 401 redirects to `/login` with a message
- [ ] Bonus: logging out in one tab logs out the other tabs

**Keywords to search:** Cache-Control no-store, back-forward cache, fetch wrapper function, handling 401 globally, cookie expiry, BroadcastChannel or storage event

## Phase 3 — Code: layout and master data (C8–C10)

Areas and customers are "master data": shipments cannot exist without them. For each module, do the backend part first and test it in Postman, then build the page. Use the same list + form pattern in both.

### C8 — App layout

**Description.** Build the layout shared by all protected pages: a sidebar (Customers, Shipments, Areas, Payments, Reports), a topbar (page title, user name, Logout) and a content area. The login page uses its own layout without a sidebar.

**Acceptance criteria**

- [ ] One layout in `(app)/layout.jsx` wraps all protected pages; no page repeats the sidebar
- [ ] The active sidebar link is highlighted
- [ ] Below 768 px the sidebar becomes a hamburger drawer
- [ ] The topbar shows the logged-in user's name and the Logout button from C7
- [ ] The topbar title changes with the route
- [ ] The content area scrolls on its own while the sidebar stays fixed

**Keywords to search:** Next.js nested layouts, route groups, usePathname active link, CSS Grid app layout, Flexbox, media queries, position sticky, responsive drawer menu, server vs client component boundaries

### C9 — Areas (API + page)

**Description.** List, create, edit and delete areas. Use the form style you chose in P3 and keep it for every module.

**Backend acceptance criteria**

- [ ] `GET /api/areas` accepts `search` (case-insensitive on name) and returns each area with its number of customers
- [ ] `POST /api/areas` validates with zod: name required, city required, delivery fee a number of 0 or more
- [ ] A duplicate name returns 409 with a clear message, not a raw database error
- [ ] `PATCH /api/areas/:id` uses the same rules, returns 404 for an unknown id, and can toggle `isActive`
- [ ] `DELETE /api/areas/:id` returns 409 "Area has customers" when it has any, otherwise 204
- [ ] Every handler needs login (401 otherwise); business rules live in `areas.service.js`, not in the handler

**Frontend acceptance criteria**

- [ ] Table shows name, city, delivery fee, active status and customers count
- [ ] Search by name
- [ ] Create and edit form with the same validation messages as the server; edit opens pre-filled
- [ ] Delete asks for confirmation and shows the server's message when blocked
- [ ] Active toggle works from the list
- [ ] Loading, empty and error states are implemented
- [ ] The list refreshes after create, edit or delete without a page reload, and a toast confirms each action

**Keywords to search:** Prisma findMany where contains mode insensitive, Prisma \_count, Prisma unique constraint error P2002, Prisma foreign key error P2003, zod schema, HTTP 409 Conflict, useEffect data fetching and cleanup, pessimistic vs optimistic update, confirm dialog pattern

### C10 — Customers (API + page + details)

**Description.** Same pattern as Areas, plus search, an area filter, pagination, and a details page showing the customer's shipments. This is the second time you write fetch + loading + error logic, so extract it into one small hook (`useAsync`) at the end of this task.

**Backend acceptance criteria**

- [ ] `GET /api/customers` supports `search` (name, phone or email), `areaId`, `page` and `pageSize`; returns `{ items, total, page, pageSize }` with the area name and shipments count on each item
- [ ] `GET /api/customers/:id` returns the customer, the list of their shipments, and the total they paid
- [ ] `POST` and `PATCH` validate: name required, phone matches your country's mobile format, email format if given, the area must exist (400 otherwise)
- [ ] A phone number that already exists returns 409 with a clear message
- [ ] `DELETE` returns 409 when the customer has shipments

**Frontend acceptance criteria**

- [ ] Table shows name, phone, email, area and number of shipments
- [ ] Search with a 300 ms debounce; area filter; 10 rows per page; search text, filter and page number live in the URL (for example `?q=ali&page=2`)
- [ ] Details page `/customers/:id` shows the info, their shipments and the total paid
- [ ] Fetch, loading and error logic lives in one reusable hook, and Areas now uses it too

**Keywords to search:** Prisma pagination skip and take, Prisma count, Prisma include vs select, Prisma aggregate \_sum, debounce, useSearchParams, regex for phone validation, custom hooks, rule of three, DRY vs premature abstraction

## Phase 3 — Code: operations and reports (C11–C13)

This is the core of SwiftLogix. The P2 rules (status flow, payment limits, transactions) become real server code now, so keep that list open while you work.

### C11 — Shipments (API + pages)

**Description.** Create shipments, list them with filters, open a details page with a status history, and change status following the allowed transitions.

**Backend acceptance criteria**

- [ ] `POST /api/shipments` validates the input (customer and area exist, weight above 0, price 0 or more), creates the shipment as PENDING and its first status log in one transaction
- [ ] The tracking number is built from the auto-increment `number` (SL-000001) and returned with every shipment
- [ ] `GET /api/shipments` supports `status`, `areaId`, `from`, `to`, `search` (tracking number or customer name), `page`, `pageSize`, and returns each item with customer name, area name, total paid and the derived payment status
- [ ] The list does not run one extra query per row (no N+1 problem)
- [ ] `GET /api/shipments/:id` returns the shipment with customer, area, status logs, payments, total paid and remaining
- [ ] `POST /api/shipments/:id/status` accepts only valid transitions through one pure function `canTransition(from, to)`; an invalid one returns 409; the status change and its log are written in one transaction
- [ ] `PATCH` works only for PENDING shipments; `DELETE` only for PENDING shipments with no payments; otherwise 409

**Frontend acceptance criteria**

- [ ] Create form: customer select, destination area (pre-filled from the customer's area, editable), description, weight, price (suggested from the area's delivery fee, editable); tracking number is not an input
- [ ] List columns: tracking number, customer, area, status badge, price, payment status badge, created date
- [ ] Filters for status, area, date range and search; filters and page number live in the URL
- [ ] Details page shows all data, the status history with timestamps, and a payments block (filled in C12)
- [ ] Status buttons show only the valid next steps; DELIVERED and CANCELLED shipments are read-only
- [ ] Delete asks for confirmation and shows the server's message when refused

**Keywords to search:** Prisma $transaction, Prisma autoincrement field, finite state machine, Prisma relation filters, Prisma OR conditions, N+1 query problem, Prisma groupBy and aggregate for payment totals, date range filtering, Prisma nested include, URL as state

### C12 — Payments (API + pages)

**Description.** Record payments against shipments and list all payments. A shipment's payment status is calculated from its payments every time; it is never saved.

**Backend acceptance criteria**

- [ ] `POST /api/shipments/:id/payments` validates amount above 0, method, and date
- [ ] The amount must not exceed the remaining balance; the error message states the remaining balance
- [ ] A CANCELLED shipment rejects new payments with 409
- [ ] Reading the balance and inserting the payment happen in one transaction, so two quick requests cannot overpay
- [ ] `GET /api/payments` supports `method`, `from`, `to`, `page`, `pageSize` and also returns the total amount of the filtered rows
- [ ] `DELETE /api/payments/:id` removes the payment; the shipment's balance and status change accordingly
- [ ] One shared helper calculates paid, remaining and payment status, and the shipments list from C11 uses it

**Frontend acceptance criteria**

- [ ] "Add payment" on the shipment details page: amount, method, date, optional note
- [ ] Shipment details show price, total paid, remaining and a badge Unpaid / Partial / Paid
- [ ] Payments page: table with date, tracking number, customer, method and amount, with filters and the total of filtered rows
- [ ] Money is formatted with one currency formatter used everywhere
- [ ] Deleting a payment (with confirm) updates the balance and badge immediately

**Keywords to search:** database transactions and race conditions, Prisma Decimal arithmetic, Prisma aggregate \_sum, Intl.NumberFormat currency, derived state vs stored state, dependent form validation, reusable filter bar

### C13 — Reports (API + page)

**Description.** One page with a date range filter, summary cards, two charts and one table. The database does the counting and summing; the server does not load every row into memory.

**Backend acceptance criteria**

- [ ] `GET /api/reports/summary?from=&to=` validates the dates (`from` not after `to`) and returns: total shipments, delivered rate, revenue (sum of payments in range), outstanding balance
- [ ] The same response contains shipments grouped by status
- [ ] The same response contains revenue grouped over time, by day for short ranges and by month for long ranges
- [ ] The same response contains the top 5 areas by number of shipments and by revenue
- [ ] Aggregations use `groupBy`, `aggregate` or a parameterized raw query, never string-built SQL
- [ ] The delivered rate handles division by zero

**Frontend acceptance criteria**

- [ ] Range presets: Today, Last 7 days, Last 30 days (default), Custom
- [ ] Four cards, one bar or donut chart for status, one line chart for revenue, one table for top areas
- [ ] Changing the range reloads everything; an empty range shows an empty state, never NaN or a broken chart
- [ ] Bonus: a button that downloads the filtered shipments as a CSV file

**Keywords to search:** Prisma groupBy, Prisma aggregate, SQL GROUP BY, PostgreSQL date\_trunc, Prisma $queryRaw tagged template, SQL injection, Recharts BarChart and LineChart, percentage and division by zero, Blob and URL.createObjectURL for CSV download

## Phase 3 — Code: polish, testing and release (C14–C16)

### C14 — Responsive and accessibility pass

**Description.** Make every page usable on phone, tablet and desktop, and usable without a mouse.

**Acceptance criteria**

- [ ] Every page works at 375, 768 and 1280 px wide
- [ ] Wide tables scroll horizontally on mobile instead of breaking the layout
- [ ] Every form field has a `<label>`
- [ ] You can complete login → create shipment → add payment using only the keyboard
- [ ] Modals keep focus inside while open and close with Esc
- [ ] Lighthouse accessibility score is 90 or more on Login and Shipments
- [ ] The browser tab title changes per page

**Keywords to search:** mobile-first design, overflow-x scroll, semantic HTML, label and input association, aria-live for toasts, focus management, Lighthouse audit, Next.js metadata API

### C15 — Security review and testing

**Description.** Check the security basics you built in, then test the rules that matter: the P2 business rules on the server, and the pure logic with unit tests.

**Acceptance criteria**

- [ ] Security checklist done: every protected endpoint returns 401 without the cookie; passwords are hashed; `passwordHash` and `JWT_SECRET` never reach the browser or the logs; cookie flags checked in DevTools; all inputs validated with zod; no SQL built from strings
- [ ] Your Postman collection has a test for every P2 business rule (for example: delete an area with customers expects 409; overpay a shipment expects 409)
- [ ] `docs/test-plan.md` lists each D1 flow as steps with expected results, and you ran every one once
- [ ] Vitest installed and `npm test` passes
- [ ] At least 10 unit tests covering: `canTransition`, the payment status calculator, the zod schemas, and the pagination helper (include boundary values such as an amount equal to the remaining balance)
- [ ] Bonus: a separate test database and a few API tests that run against it

**Keywords to search:** OWASP Top 10 basics, Postman test scripts, Vitest, unit testing pure functions, Arrange-Act-Assert, boundary value analysis, test database with Prisma, manual test case writing

### C16 — Deploy and README

**Description.** Ship the app with a hosted PostgreSQL database and document it so a stranger can understand and run it.

**Acceptance criteria**

- [ ] `npm run build` finishes without errors
- [ ] Hosted PostgreSQL created (Neon or Supabase) and migrated with `prisma migrate deploy`, not `migrate dev`
- [ ] Deployed to Vercel from GitHub with `DATABASE_URL` and a new strong `JWT_SECRET` set as environment variables (not the development values)
- [ ] Prisma client is generated during the build, and the demo user exists in the hosted database
- [ ] The login cookie works in production (Secure flag, HTTPS)
- [ ] README contains: description, screenshots, feature list, tech decisions from P1, how to run locally (database, migrate, seed, dev), the demo login, known limitations
- [ ] The browser console and the server logs are clean on every page

**Keywords to search:** Vercel environment variables, prisma migrate deploy vs dev, prisma generate postinstall, connection pooling with Neon in serverless, generating a secret with openssl rand, README structure, seeding a production database

## Definition of done

The project is finished when all of these are true:

- [ ] Every acceptance box in C0–C16 is ticked
- [ ] A new visitor can log in with the demo account and finish all five D1 flows without help
- [ ] Every P2 business rule is enforced by the server, even when you call the API directly from Postman, and the interface shows it as a readable message
- [ ] Logged-out users cannot reach any protected page or API endpoint, by link, refresh, Back button or Postman
- [ ] The app is live at a public URL, backed by a hosted database, and the README is complete

Optional next steps after that: roles (admin and operator), a dashboard home page, pagination on the reports table, or moving the API into a separate Express service.
