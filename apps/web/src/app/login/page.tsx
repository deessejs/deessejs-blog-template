import { AuthConsole } from "@/components/auth-console"
export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="mb-6 text-3xl font-bold">Administrator sign in</h1>
      <AuthConsole />
    </main>
  )
}
