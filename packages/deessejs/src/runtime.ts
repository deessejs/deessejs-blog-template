import { os } from "@orpc/server"
import { drizzleAdapter } from "@deessejs/drizzle-adapter"
import { database } from "@deessejs-blog/database/client"
import { createDeesse } from "deesse"
import { plugins } from "./plugins"

export const deesse = createDeesse({
  database: drizzleAdapter(database),
  auth: {
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    secret: process.env.BETTER_AUTH_SECRET ?? "local-only-deesse-blog-template-secret-32-chars",
    emailAndPassword: { enabled: true, disableSignUp: true },
  },
  api: { router: os.router({ health: os.handler(() => ({ status: "ok" as const })) }) },
  plugins,
})
export type DeesseRuntime = typeof deesse
