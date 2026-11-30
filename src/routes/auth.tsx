import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { z } from "zod"
import { toast } from "sonner"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/integrations/supabase/client"
import { lovable } from "@/integrations/lovable"
import motherBaby from "@/assets/pexels/35139806.jpg.asset.json"
import couplePregnant from "@/assets/pexels/7707312.jpg.asset.json"

const loginPhoto = { src: motherBaby.url, alt: "African mother holding her newborn baby", by: "sultan photography", credit: "https://www.pexels.com/photo/cultural-portrait-of-african-mother-and-baby-indoors-35139806/" }
const signupPhoto = { src: couplePregnant.url, alt: "Happy expectant couple", by: "Hussein Altameemi", credit: "https://www.pexels.com/photo/happy-pregnant-black-woman-with-husband-sitting-near-building-7707312/" }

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

  const photo = signup ? signupPhoto : loginPhoto
  return <section className="page-shell py-8 lg:py-12"><div className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl lg:grid-cols-2">
    <div className="relative min-h-[260px] lg:min-h-[640px]">
      <img src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground lg:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[.14em] opacity-90">SMART MUM Uganda</p>
        <p className="mt-2 font-display text-2xl font-extrabold leading-tight lg:text-4xl">{signup ? "Every great journey starts with a plan." : "Welcome back to your family space."}</p>
        <a href={photo.credit} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[11px] opacity-75 underline-offset-2 hover:underline">Photo by {photo.by} on Pexels</a>
      </div>
    </div>
    <div className="flex items-center p-6 sm:p-10 lg:p-14"><div className="mx-auto w-full max-w-md">
      <span className="tool-icon"><Heart /></span>
      <p className="eyebrow">Your private family space</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-plum sm:text-4xl">{signup ? "Create your account" : "Log in"}</h1>
      <p className="mt-2 text-muted-foreground">{signup ? "Save names, plans, checklists and the details that matter to your family." : "Pick up where you left off with your saved tools and plans."}</p>
      <div className="mt-6 grid grid-cols-2 rounded-full bg-muted p-1 text-sm font-bold">
        {[false, true].map(v => <button key={String(v)} type="button" onClick={() => { setSignup(v); setError(null); setInfo(null) }} className={`rounded-full py-2 transition ${signup === v ? "bg-card text-primary shadow" : "text-muted-foreground"}`}>{v ? "Sign up" : "Log in"}</button>)}
      </div>
      <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
        <label className="field-label text-foreground">Email address<Input className="h-12 rounded-xl" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={255} aria-invalid={!!error} /></label>
        <label className="field-label text-foreground">Password<Input className="h-12 rounded-xl" type="password" placeholder="At least 8 characters" autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} maxLength={72} aria-invalid={!!error} /></label>
        {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        {info && <p role="status" className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">{info}</p>}
        <Button type="submit" className="h-12 w-full rounded-xl" size="lg" disabled={busy}>{busy ? "Please wait…" : signup ? "Create account" : "Log in"}</Button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
      <Button type="button" variant="outline" className="h-12 w-full rounded-xl border-[#747775] bg-[#FFFFFF] text-[#1F1F1F] hover:bg-[#F2F2F2]" onClick={google}>
        <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
        Continue with Google
      </Button>
    </div></div>
  </div></section>
}
