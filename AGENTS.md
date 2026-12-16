<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Repository guide

This repository is a pnpm/Turborepo monorepo created from a shadcn/ui template via
<https://ui.shadcn.com/create>. It combines Next.js applications with a shared shadcn/ui
component package and a shared Convex backend.

## Workspace map

- `apps/web/` - public-facing Next.js 16 app on port 3000.
- `apps/admin/` - authenticated Next.js 16 admin app on port 3001.
- `packages/ui/` - shared shadcn/ui components, Tailwind theme, utilities, and custom UI.
- `packages/backend/` - shared Convex deployment, schema, queries, mutations, auth, and email code.
- `packages/typescript-config/` - shared TypeScript configuration.
- `pnpm-workspace.yaml` - defines `apps/*` and `packages/*` as workspace packages.
- `turbo.json` - orchestrates build, dev, lint, format, and typecheck tasks.

Use package imports rather than relative cross-package imports:

```tsx
import { Button } from "@workspace/ui/components/button";
import { api } from "@v1/backend/convex/_generated/api";
```

Use `@/*` for imports inside an individual app.

## Technology stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui with the `base-nova` style
- Base UI primitives
- TanStack Table and TanStack Form in the admin app
- Convex queries, mutations, HTTP routes, generated types, and components
- Better Auth with `@convex-dev/better-auth`
- pnpm 11
- Turborepo
- Ultracite/Biome for formatting and linting

The shadcn configuration is stored in `components.json` at each app and in
`packages/ui/components.json`. Shared design tokens and dark-mode variables live in
`packages/ui/src/styles/globals.css`.

## Getting started

Install dependencies and start Convex with at least one app:

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts the configured development tasks. The admin app and web app
can also be started independently:

```bash
pnpm dev:web
pnpm dev:admin
```

The apps run on `http://localhost:3000` and `http://localhost:3001`.
Turborepo starts `@v1/backend#dev` alongside either app.

## Common commands

Run these from the repository root:

```bash
pnpm build
pnpm build:web
pnpm build:admin
pnpm typecheck
pnpm lint
pnpm format
pnpm fix
pnpm check
```

Use the smallest relevant filter while iterating:

```bash
pnpm --filter web typecheck
pnpm --filter admin typecheck
pnpm --filter @v1/backend typecheck
pnpm --filter @workspace/ui typecheck
```

## Environment variables

Copy the matching `.env.example` files for local configuration:

- `apps/web/.env.example`
- `apps/admin/.env.example`
- `packages/backend/.env.example`

The Next.js apps use `NEXT_PUBLIC_CONVEX_URL` and
`NEXT_PUBLIC_CONVEX_SITE_URL`. The admin app and backend auth flow also use
the Convex site URL. Convex deployment configuration is in
`packages/backend/.env.local` locally and should be set separately in hosted
environments.

Never commit deployment keys, auth secrets, or populated `.env.local` values.

## App structure

Both apps use the App Router.

- `app/layout.tsx` defines root metadata, fonts, providers, and Convex setup.
- `app/**/page.tsx` defines routes.
- Route groups such as `(auth)` and `(dashboard)` organize layouts without
  changing the URL.
- `features/` contains feature-oriented UI for the app.
- `components/providers/` contains application providers.
- `components/ui/` contains app-specific UI helpers.
- `config/site.ts` contains site metadata.

The admin dashboard is protected in `(dashboard)/layout.tsx` by
`isAuthenticated()`. Auth and route handlers must use the server helpers in
`apps/admin/lib/auth-server.ts`; client components use
`apps/admin/lib/auth-client.ts`.

Admin auth routes are mounted under `app/api/auth/[...all]/route.ts`.

## Shared UI conventions

Reusable components belong in `packages/ui/src/components/`.
Feature-only or app-specific helpers belong in the app's `components/` folder.
Shared custom components belong in `packages/ui/src/custom/`.
Shared hooks belong in `packages/ui/src/hooks/`.

Import shared components through `@workspace/ui/components/<name>` and shared
utilities through `@workspace/ui/lib/utils`.

For shadcn components, run the CLI from the repository root with the target app:

```bash
pnpm dlx shadcn@latest add <component> -c apps/admin
pnpm dlx shadcn@latest add <component> -c apps/web
```

Review the installed files and imports. Keep reusable primitives in the shared UI
package and keep domain behavior in the app feature folders.

Use existing Tailwind and CSS variables rather than hard-coded colors. Preserve
the existing light/dark theme variables and the shared global styles.

## Convex conventions

Convex code belongs in `packages/backend/convex/`.

- `schema.ts` defines tables and indexes.
- `admin/` contains admin-facing queries and mutations.
- `web/` contains public-facing queries and a deliberately limited public API.
- `auth/` and `betterAuth/` contain authentication integration.
- `emails/` contains React Email templates.
- `_generated/` contains generated Convex API and type definitions. Do not edit
  generated files manually.
- `http.ts` mounts HTTP routes, including auth routes.

Add validators for query and mutation arguments and return values. Put
domain-specific validation in mutation handlers and return typed, stable shapes.
Use schema indexes with `withIndex()` for filtered database access.

Client code should import the generated API and use Convex hooks:

```tsx
import { api } from "@v1/backend/convex/_generated/api";
import { useQuery } from "convex-helpers/react/cache/hooks";

const result = useQuery(api.admin.employees.q.list);
```

The public web API should not expose fields that the app does not need. Compare
`convex/web/employees/q.ts` with `convex/admin/employees/q.ts` for this pattern.

Use `npx convex dev` or the repository dev task while changing the backend.
After changing schema or Convex functions, regenerate and verify types rather than
manually patching `_generated/`.

Before writing Convex code, read `node_modules/convex/docs/what-to-use-when.md`
and the relevant guide under `node_modules/convex/docs/`. The installed version
may differ from general Convex conventions known from training data.

## Implementation conventions

- Follow the existing feature-based organization in `apps/*/features/`.
- Keep route files thin; put substantial UI and behavior in feature modules.
- Mark components with `"use client"` only when they need client behavior.
- Reuse the shared UI and provider patterns before adding app-local primitives.
- Preserve server/client boundaries between Next.js layouts, route handlers,
  server helpers, and client components.
- Keep query arguments and mutation payloads explicit and typed.
- Handle `undefined` loading states and `null` not-found states from Convex
  queries instead of assuming data is ready.
- Do not read secrets or credentials from app client code.
- Keep public data shapes narrow and validate admin mutations.
- Use existing format and lint tooling; do not introduce another formatter.

Before changing Next.js code, read the relevant guide in
`node_modules/next/dist/docs/` because this repository uses Next.js 16.
