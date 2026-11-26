import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { z } from "zod"
import { toast } from "sonner"
import { Chrome, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/integrations/supabase/client"
import { lovable } from "@/integrations/lovable"
import { PexelsImage } from "@/components/smart/PexelsImage"

const searchSchema = z.object({ mode: z.enum(["login", "signup"]).optional() })
const credSchema = z.object({
  email: z.string().trim().min(1, "Enter your email address.").email("That email address doesn't look right.").max(255),
  password: z.string().min(8, "Password must be at least 8 characters.").max(72, "Password must be 72 characters or fewer."),
})

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  head: () => ({ meta: [
    { title: "Sign in — SMART MUM Uganda" },
    { name: "description", content: "Sign in or create your SMART MUM family account." },
    { property: "og:title", content: "SMART MUM account" },
    { property: "og:description", content: "Save your family’s tools, plans and favourites." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
})

function friendly(msg: string): string {
  const m = msg.toLowerCase()
  if (m.includes("invalid login")) return "Email or password is incorrect."
  if (m.includes("email not confirmed")) return "Please confirm your email first — check your inbox."
  if (m.includes("already registered") || m.includes("already exists")) return "An account with this email already exists. Try logging in."
  if (m.includes("pwned") || m.includes("weak") || m.includes("compromised")) return "This password is too common or has leaked before. Choose a stronger one."
  if (m.includes("rate limit") || m.includes("too many")) return "Too many attempts. Please wait a minute and try again."
  if (m.includes("fetch") || m.includes("network")) return "Can't reach the server. Check your internet connection."
  if (m.includes("provider is not enabled") || m.includes("unsupported provider")) return "Google sign-in isn't available right now."
  return msg || "Something went wrong. Please try again."
}

function AuthPage() {
  const initial = Route.useSearch().mode
  const [signup, setSignup] = useState(initial === "signup")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const nav = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null); setInfo(null)
    const parsed = credSchema.safeParse({ email, password })
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check your details."); return }
    setBusy(true)
    try {
      const { email: em, password: pw } = parsed.data
      const result = signup
        ? await supabase.auth.signUp({ email: em, password: pw, options: { emailRedirectTo: window.location.origin } })
        : await supabase.auth.signInWithPassword({ email: em, password: pw })
      if (result.error) { setError(friendly(result.error.message)); return }
      if (signup && result.data.user && result.data.user.identities?.length === 0) { setError("An account with this email already exists. Try logging in."); return }
      if (signup && !result.data.session) { setInfo("Account created! Check your email to confirm, then log in."); toast.success("Check your email to confirm your account."); return }
      toast.success(signup ? "Welcome to SMART MUM" : "Welcome back")
      await nav({ to: "/profile" })
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : String(err)))
    } finally { setBusy(false) }
  }

  async function google() {
    setError(null)
    try {
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin })
      if (result.error) { setError(friendly(result.error.message)); return }
      if (result.redirected) return
      await nav({ to: "/profile" })
    } catch (err) { setError(friendly(err instanceof Error ? err.message : String(err))) }
  }

  return <section className="auth-wrap"><div className="auth-panel">
    <span className="tool-icon"><Heart /></span>
    <p className="eyebrow">Your private family space</p>
    <h1>{signup ? "Create your account" : "Welcome back"}</h1>
    <p className="text-muted-foreground">Save names, plans, checklists and the details that matter to your family.</p>
    <form className="mt-7 space-y-4" onSubmit={submit} noValidate>
      <label className="field-label text-foreground">Email address<Input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={255} aria-invalid={!!error} /></label>
      <label className="field-label text-foreground">Password<Input type="password" autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} maxLength={72} aria-invalid={!!error} /></label>
      {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {info && <p role="status" className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">{info}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={busy}>{busy ? "Please wait…" : signup ? "Sign up" : "Log in"}</Button>
    </form>
    <div className="divider"><span>or</span></div>
    <Button type="button" variant="outline" className="w-full" size="lg" onClick={google}><Chrome />Continue with Google</Button>
    <button type="button" className="mt-5 w-full text-sm font-bold text-primary" onClick={() => { setSignup(!signup); setError(null); setInfo(null) }}>{signup ? "Already have an account? Log in" : "New here? Create an account"}</button>
  </div></section>
}
