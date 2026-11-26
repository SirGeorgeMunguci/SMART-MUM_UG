import { useMemo, useState } from "react"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Baby,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Heart,
  HeartPulse,
  MapPin,
  PiggyBank,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Users,
  WalletCards,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getToolGuide } from "@/config/tool-content"
import { getToolExtras, getToolImageQuery } from "@/config/tool-extras"
import { PexelsImage } from "./PexelsImage"
import { SectionHeading, ToolCard } from "./PageBlocks"

export type PageSpec = {
  eyebrow: string
  title: string
  intro: string
  image: string
  tools: string[]
  sections: { title: string; items: string[] }[]
  notice?: string
}

function getToolIcon(title: string): LucideIcon {
  if (/wallet|budget|cost|saving|fees|expense|SACCO|price|sales/i.test(title)) return PiggyBank
  if (/shop|product|wishlist|order|inventory|seller|registry|catalogue/i.test(title)) return ShoppingBag
  if (/hospital|ambulance|clinic|pharmac|direction|driver|emergency|medicine|symptom|first aid|tele-medicine/i.test(title)) return Stethoscope
  if (/mapping|centres|transport|fare|car seat/i.test(title)) return MapPin
  if (/family|chore|sibling|partner|community|wellbeing|team|partners/i.test(title)) return Users
  if (/name|word|mission|guideline|privacy|contact|reviewer/i.test(title)) return BookOpen
  if (/calendar|planner|schedule|visit|date|week/i.test(title)) return CalendarDays
  if (/calculator|chart|timeline|predictor|compare/i.test(title)) return Calculator
  if (/baby|feeding|sleep|nappy|milestone|kick|lullab|growth/i.test(title)) return Baby
  return Sparkles
}

export function ContentPage({ spec }: { spec: PageSpec }) {
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string | null>(null)
  const matches = useMemo(
    () => spec.tools.filter((title) => title.toLowerCase().includes(search.trim().toLowerCase())),
    [search, spec.tools],
  )
  const selectedGuide = selected ? getToolGuide(selected) : null

  function openGuide(title: string) {
    setSelected(title)
    window.requestAnimationFrame(() => {
      document.getElementById("tool-guide")?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    })
  }

  return (
    <>
      <section className="inner-hero">
        <div className="page-shell grid items-center gap-10 py-14 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <p className="eyebrow">{spec.eyebrow}</p>
            <h1>{spec.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{spec.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => document.getElementById("page-tools")?.scrollIntoView({ behavior: "smooth" })}>
                Explore tools
              </Button>
              <Button variant="outline">
                Save for later <Heart />
              </Button>
            </div>
          </div>
          <PexelsImage query={spec.image} alt={spec.title} className="inner-hero-photo" />
        </div>
      </section>

      {spec.notice && (
        <div className="page-shell mt-6">
          <div className="notice"><ShieldCheck />{spec.notice}</div>
        </div>
      )}

      <section id="page-tools" className="page-shell section-space">
        <SectionHeading
          eyebrow="Made to help"
          title={`${spec.title} tools`}
          copy="Choose a tool for a focused, practical next step."
        />
        <div className="mb-6 max-w-md">
          <label className="field-label text-foreground">
            Find a tool
            <Input placeholder="Search tools..." value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>

        <div className="tool-grid">
          {matches.map((title) => {
            const guide = getToolGuide(title)
            return (
              <ToolCard
                key={title}
                icon={getToolIcon(title)}
                title={title}
                text={guide.description}
                onClick={() => openGuide(title)}
              />
            )
          })}
        </div>
        {matches.length === 0 && <p className="mt-5 text-muted-foreground">No tools match “{search}”. Try a shorter search.</p>}

        {selected && selectedGuide && (
          <article id="tool-guide" className="tool-guide" aria-live="polite" aria-labelledby="tool-guide-title">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Tool guide</p>
                <h3 id="tool-guide-title" className="mt-2 font-display text-2xl font-bold text-plum">{selected}</h3>
                <p className="mt-2 max-w-3xl text-muted-foreground">{selectedGuide.description}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelected(null)} aria-label={`Close ${selected} guide`}>
                <X />
              </Button>
            </div>
            <ol className="tool-guide-points">
              {selectedGuide.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="tool-step-number">{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            {selectedGuide.note && <div className="tool-guide-note"><ShieldCheck /><p>{selectedGuide.note}</p></div>}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={() => setSelected(null)}>Finish reading <CheckCircle2 /></Button>
              <span className="text-xs text-muted-foreground">General guidance for your family; personalised tracking can be added as these tools develop.</span>
            </div>
          </article>
        )}
      </section>

      <section className="soft-section">
        <div className="page-shell section-space">
          <SectionHeading eyebrow="Popular guides" title="What families are exploring" />
          <div className="grid gap-6 md:grid-cols-2">
            {spec.sections.map((section, index) => (
              <article className="guide-band" key={section.title}>
                <span className="guide-number">0{index + 1}</span>
                <h3>{section.title}</h3>
                <ul>{section.items.map((item) => <li key={item}>→ {item}</li>)}</ul>
                <Button variant="soft">See all</Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Metric({ label, value, icon: Icon = Activity }: { label: string; value: string; icon?: typeof Activity }) {
  return <div className="metric"><Icon /><span>{label}</span><b>{value}</b></div>
}

export const icons = { Baby, CalendarDays, HeartPulse, MapPin, PiggyBank, Play, ShoppingBag, Stethoscope, Users, WalletCards }
