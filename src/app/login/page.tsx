"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await signIn("credentials", {
      redirect: false,
      username,
      password,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      router.push("/portal")
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <h1 className="text-2xl font-bold">Member Login</h1>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-white/90">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-neutral-950"
              placeholder="your.username"
            />
          </div>
          <div>
            <label className="block text-sm text-white/90">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-neutral-950"
              placeholder="••••••••"
            />
          </div>
        </div>
        <button type="submit" className="relative mt-6 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
          <span className="relative text-white">Login</span>
        </button>
      </form>
    </div>
  )
}
