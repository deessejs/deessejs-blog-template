import { randomUUID } from "node:crypto"

const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000"
const email = process.env.SMOKE_ADMIN_EMAIL
const password = process.env.SMOKE_ADMIN_PASSWORD
if (!email || !password)
  throw new Error("Set SMOKE_ADMIN_EMAIL and SMOKE_ADMIN_PASSWORD for the smoke check")

const signup = await fetch(`${baseURL}/api/auth/sign-up/email`, {
  method: "POST",
  headers: { "content-type": "application/json", origin: baseURL },
  body: JSON.stringify({
    name: "Public Signup Check",
    email: `signup-check-${randomUUID()}@example.test`,
    password,
  }),
})
if (signup.ok) throw new Error("Public sign-up unexpectedly succeeded")

const anonymousAdmin = await fetch(`${baseURL}/admin`, { redirect: "manual" })
if (
  anonymousAdmin.status !== 307 ||
  new URL(anonymousAdmin.headers.get("location"), baseURL).pathname !== "/login"
) {
  throw new Error(`Anonymous Admin request did not redirect to /login: ${anonymousAdmin.status}`)
}

const signinResponse = await fetch(`${baseURL}/api/auth/sign-in/email`, {
  method: "POST",
  headers: { "content-type": "application/json", origin: baseURL },
  body: JSON.stringify({ email, password }),
})
if (!signinResponse.ok) throw new Error("Admin sign-in failed")
const cookie = signinResponse.headers
  .getSetCookie()
  .map((value) => value.split(";")[0])
  .join("; ")
if (!cookie) throw new Error("Admin sign-in did not return a session cookie")

const sessionResponse = await fetch(`${baseURL}/api/auth/get-session`, {
  headers: { cookie: cookie },
})
if (!sessionResponse.ok) throw new Error(`Session check failed: ${sessionResponse.status}`)
const session = await sessionResponse.json()
if (session?.user?.role !== "admin")
  throw new Error("Configured smoke account is not an administrator")

const adminPage = await fetch(`${baseURL}/admin`, { headers: { cookie: cookie } })
if (!adminPage.ok) throw new Error(`Admin route failed: ${adminPage.status}`)
const publicHome = await fetch(baseURL)
const blog = await fetch(`${baseURL}/blog`)
if (!publicHome.ok || !blog.ok) throw new Error("Public home or blog route failed")
console.log(
  JSON.stringify({
    signupRejected: true,
    anonymousAdminRedirect: true,
    adminSession: true,
    adminPage: true,
    publicHome: true,
    blog: true,
  }),
)
