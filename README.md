# DeesseJS Blog Template

A pnpm and Turborepo starter for a public Markdown blog with DeesseJS Blog management in the built-in Admin dashboard. The template owns `/blog` rendering, auth configuration, migrations, and deployment; the Blog plugin owns article schema, API, and management UI.

## Requirements

Node.js 24, pnpm 10, and PostgreSQL.

## Setup

```sh
pnpm install
cp apps/web/.env.example apps/web/.env
pnpm --filter @deessejs-blog/web schema:generate
pnpm --filter @deessejs-blog/web db:generate
```

Review the generated migration under `apps/web/drizzle/` before applying it. Never run schema DDL from app startup. Apply and start:

```sh
pnpm --filter @deessejs-blog/web db:migrate
pnpm dev
```

Open `http://localhost:3000`. Public sign-up is disabled. Bootstrap the first administrator from the app directory after migrations and generated Better Auth config exist:

```sh
cd apps/web
pnpm exec auth create-admin --config ./.deesse/tooling/auth.config.ts --email admin@example.com --name "Admin" --role admin
```

The CLI prompts for a password. Keep the operator shell and database credentials restricted; do not add a public admin creation route. Sign in at `/login`, then use `/admin/blog` to create, publish, unpublish, and delete articles.

## Routes and safety

`/blog` and `/blog/[slug]` call `client.api.blog.published` and are dynamically rendered. Draft and unknown slugs return not found. Markdown is rendered with `react-markdown` and raw HTML is disabled. No plugin tables are queried by the template. Revalidation is intentionally absent until the Admin workflow can trigger it reliably.

The public procedures are called through Deesse's typed React client and mounted Next.js API handler. This is the supported typed transport path; the pages do not use a private router or database adapter shortcut.

## Commands

- `pnpm dev`: start the web app
- `pnpm lint`: Oxlint
- `pnpm format`: Oxfmt check
- `pnpm typecheck`: TypeScript `--noEmit`
- `pnpm build`: production build
- `pnpm --filter @deessejs-blog/web db:generate`: generate a Drizzle migration after reviewing generated schemas
- `pnpm --filter @deessejs-blog/web db:migrate`: explicitly apply reviewed migrations

The shared shadcn/ui workspace package lives in `packages/ui`; add components there with `pnpm --filter @deessejs-blog/ui exec shadcn add <component>`.

## Acceptance workflow

After setup, verify `/admin` redirects anonymous visitors to `/login`, `/admin/blog` is available to an administrator, drafts do not appear publicly or resolve by slug, publishing makes them visible, and unpublishing removes public access. Check lint, format, typecheck, and build before deployment.
