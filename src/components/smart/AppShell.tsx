import { Link, useNavigate, useRouterState } from "@tanstack/react-router"
import { Baby, ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { mainNav, moreNav } from "@/config/site"
import { supabase } from "@/integrations/supabase/client"

type UserInfo = { email: string | undefined } | null

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [user, setUser] = useState<UserInfo>(null)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const navigate = useNavigate()
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ? { email: data.user.email } : null))
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) setUser(session?.user ? { email: session.user.email } : null)
    })
    return () => data.subscription.unsubscribe()
  }, [])
  useEffect(() => setOpen(false), [pathname])
  async function signOut() { await supabase.auth.signOut(); await navigate({ to: "/" }) }
  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl">
      <div className="brand-strip">
        <div className="page-shell flex h-12 items-center justify-between">
          <Link to="/" className="brand-mark"><Baby /> <span>SMART MUM</span><small>UG</small></Link>
          <div className="flex items-center gap-1">
            <Button variant="ghostLight" size="sm" title="Search"><Search /></Button>
            <Button variant="ghostLight" size="sm" title="Shopping bag"><ShoppingBag /></Button>
            {user ? <Button variant="ghostLight" size="sm" onClick={signOut}><UserRound /> Log out</Button> : <><Button variant="ghostLight" size="sm" asChild><Link to="/auth">Log in</Link></Button><Button variant="light" size="sm" asChild><Link to="/auth" search={{ mode: "signup" }}>Sign up</Link></Button></>}
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-background">
        <div className="page-shell flex min-h-14 items-center">
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
          <nav className={`${open ? "flex" : "hidden"} nav-list lg:flex`} aria-label="Main navigation">
            {mainNav.map((item) => <Link key={item.to} to={item.to} className="nav-link" activeProps={{ className: "nav-link nav-link-active" }} activeOptions={{ exact: item.to === "/" }}>{item.label}</Link>)}
            <div className="relative">
              <button className="nav-link flex items-center gap-1" onClick={() => setMoreOpen(!moreOpen)}>More <ChevronDown className="size-3" /></button>
              {moreOpen && <div className="more-menu">{moreNav.map((item) => <Link key={item.to} to={item.to} className="block px-4 py-2 text-sm hover:bg-accent">{item.label}</Link>)}</div>}
            </div>
          </nav>
        </div>
      </div>
    </header>
    <main>{children}</main>
    <Footer />
  </div>
}

function Footer() {
  return <footer className="mt-20 bg-lilac-soft">
    <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.3fr_2fr]">
      <div><div className="brand-mark text-primary"><Baby /><span>SMART MUM</span></div><p className="mt-4 max-w-sm text-sm text-muted-foreground">Practical support for every stage of parenthood, shaped for families in Uganda.</p><div className="mt-5 flex gap-3"><span className="social-dot">f</span><span className="social-dot">in</span><span className="social-dot">◎</span></div></div>
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        <FooterLinks title="Explore" links={mainNav.slice(0,4)} /><FooterLinks title="Support" links={moreNav.slice(0,4)} /><FooterLinks title="Company" links={moreNav.slice(4)} />
      </div>
    </div>
    <div className="border-t border-primary/10"><div className="page-shell flex flex-wrap justify-between gap-3 py-5 text-xs text-muted-foreground"><span>© 2026 SMART MUM Uganda</span><span>Health information is educational, not medical advice.</span></div></div>
  </footer>
}
function FooterLinks({ title, links }: { title: string; links: {label:string;to:string}[] }) { return <div><h3 className="font-bold text-plum">{title}</h3><ul className="mt-3 space-y-2 text-sm">{links.map(l=><li key={l.to}><Link to={l.to} className="hover:text-primary">{l.label}</Link></li>)}</ul></div> }
