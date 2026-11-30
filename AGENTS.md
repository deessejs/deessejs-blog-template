# Repository guidance

Use pnpm workspaces and keep public routes in `apps/web`. Shared UI belongs in `packages/ui`. Keep Blog data access behind Deesse's typed plugin API; never query plugin tables directly. Review generated Drizzle migrations before applying them. Do not add startup DDL.
