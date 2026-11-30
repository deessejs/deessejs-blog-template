# DeesseJS Blog Template

A pnpm/Turborepo starter for a public Markdown blog with DeesseJS Blog management mounted inside the native Admin dashboard. It uses the published `deesse` runtime and `@deessejs/drizzle-adapter`.

## Repository layout

```text
apps/web/                 Next.js routes, layouts, API handler, presentation
packages/deessejs/        Deesse runtime, auth configuration, Blog/Admin plugins
packages/database/        Postgres/Drizzle client, generated schemas, config, migrations
packages/ui/              Shared shadcn/ui components, styles, and config
```

Dependency direction is `apps/web -> packages/deessejs -> packages/database`. The database schema generator loads the plugin registry from `packages/deessejs/src/plugins.ts`; it does not introduce a runtime dependency back to the runtime package.

## Setup

Requirements: Node.js 24, pnpm 10, and PostgreSQL.

```sh
pnpm install
cp apps/web/.env.example apps/web/.env
pnpm schema:generate
pnpm db:generate
```

Review the generated SQL in `packages/database/drizzle/`. The generated Blog schema comes from the registered Blog plugin; Better Auth's schema is generated from the internal config emitted from the Deesse runtime. Apply reviewed migrations explicitly and start the web app:

```sh
pnpm db:migrate
pnpm dev
```

Runtime startup performs no DDL. Sign in at `/login`. Public sign-up is disabled. To bootstrap an administrator after applying migrations and generating schemas/config, run:

```sh
cd packages/database
pnpm exec auth create-admin --config ../deessejs/.deesse/tooling/auth.config.ts --email admin@example.com --name "Admin" --role admin
```

The CLI prompts for a password. Keep the operator shell and database credentials restricted; the application does not expose admin creation publicly. Manage articles at `/admin/blog`.

## Routes and safety

`/blog` and `/blog/[slug]` use the typed `client.api.blog.published` procedures through the mounted Deesse API. Drafts and unknown slugs resolve to not found. Markdown uses `react-markdown` with raw HTML disabled. Routes are dynamic until publish/unpublish can trigger verified revalidation.

## Commands

- `pnpm dev`: start Next.js
- `pnpm lint`: Oxlint
- `pnpm format`: Oxfmt check
- `pnpm typecheck`: separate TypeScript `--noEmit` checks
- `pnpm build`: Turbo production build
- `pnpm schema:generate`: generate Deesse and Better Auth schemas
- `pnpm db:generate`: generate a Drizzle migration
- `pnpm db:migrate`: apply reviewed migrations explicitly

Add shared shadcn components to `packages/ui`, for example: `pnpm --filter @deessejs-blog/ui exec shadcn add button`.

## Acceptance workflow

After setup, confirm anonymous Admin access redirects to `/login`, an administrator can open `/admin/blog`, drafts do not appear in public lists or slug routes, publishing makes a post public, and unpublishing removes it. Run lint, format, typecheck, and build before deployment.
