import { createFileRoute } from "@tanstack/react-router"
import { useMemo, useState } from "react"
import { Baby, CalendarCheck, CalendarDays, Calculator, HeartPulse, PiggyBank } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArticleCard, CTA, SectionHeading, ToolCard, TopicCard } from "@/components/smart/PageBlocks"
import { PexelsImage } from "@/components/smart/PexelsImage"

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Getting Pregnant — SMART MUM Uganda" },
    { name: "description", content: "Trusted preconception guidance, fertility tools and practical support for Ugandan families." },
    { property: "og:title", content: "Getting Pregnant — SMART MUM Uganda" },
    { property: "og:description", content: "Plan with confidence using practical fertility tools and expert-reviewed guidance." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: HomePage,
})

function HomePage() {
  const [tool, setTool] = useState("Ovulation Calculator")
  const [date, setDate] = useState("")
  const result = useMemo(() => {
    if (!date) return "Choose a date to see your personal estimate."
    const base = new Date(`${date}T12:00:00`)
    if (tool === "Due Date") base.setDate(base.getDate() + 280)
    else if (tool === "Conception Date") base.setDate(base.getDate() - 266)
    else base.setDate(base.getDate() + 14)
    return `${tool === "Ovulation Calculator" ? "Estimated fertile peak" : tool === "Due Date" ? "Estimated due date" : "Estimated conception date"}: ${base.toLocaleDateString("en-UG", { day:"numeric", month:"long", year:"numeric" })}`
  }, [date, tool])
  const tools = [
    [CalendarDays,"Ovulation Calculator","Find your fertile window using your cycle."], [HeartPulse,"Conception Date","Estimate likely conception from a due date."], [CalendarCheck,"Due Date","See your pregnancy timeline and milestone date."], [Baby,"Am I Pregnant?","Review early signs and know when to test."], [PiggyBank,"Baby Cost Reflection","Plan one-time and monthly baby costs."],
  ] as const
  return <>
    <section className="hero-band"><div className="page-shell hero-grid">
      <div className="relative"><div className="hero-orbit"/><PexelsImage query="pregnant African woman silhouette portrait" alt="Expecting African mother" className="hero-photo"/><div className="hero-note"><Baby/><span>Made for Uganda’s growing families</span></div></div>
      <div className="hero-copy"><p className="eyebrow">Your journey starts here</p><h1>Getting Pregnant</h1><p>Understand how long it can take, when you may be ovulating, and the small steps that help you prepare your body, relationship and finances.</p><div className="flex flex-wrap gap-3"><Button size="lg" onClick={() => document.getElementById("tools")?.scrollIntoView({ behavior:"smooth" })}>Try a free tool</Button><Button variant="outline" size="lg">Explore expert guidance</Button></div><div className="trust-row"><span>✓ Uganda-focused</span><span>✓ Expert-reviewed</span><span>✓ Private by design</span></div></div>
    </div></section>
    <section id="tools" className="page-shell section-space"><SectionHeading eyebrow="Plan with confidence" title="Getting Pregnant tools" copy="Simple, private tools that turn dates and questions into a clearer next step."/><div className="tool-grid">{tools.map(([Icon,title,text])=><ToolCard key={title} icon={Icon} title={title} text={text} onClick={()=>setTool(title)}/>)}</div>
      <div className="calculator-panel"><div><p className="eyebrow">Quick calculation</p><h3 className="font-display text-2xl font-bold text-plum">{tool}</h3><p className="mt-2 text-sm text-muted-foreground">{tool === "Conception Date" ? "Enter your estimated due date." : "Enter the first day of your last period."}</p></div><label className="field-label">Date<input type="date" value={date} onChange={e=>setDate(e.target.value)} className="field"/></label><div className="result-box"><Calculator/><span>{result}</span></div></div>
    </section>
    <section className="soft-section"><div className="page-shell section-space"><SectionHeading eyebrow="Learn at your pace" title="Getting Pregnant topics"/><div className="grid gap-6 md:grid-cols-3"><TopicCard title="How to Get Pregnant" query="African couple happy together" items={["Nutrition","Alternative therapies","Sex and conception","Signs of pregnancy","Health & fitness","Boy or girl"]}/><TopicCard title="Ovulation" query="calendar date circled red" items={["Predicting ovulation","Ovulation symptoms","Understanding your cycle"]}/><TopicCard title="Preparation for Pregnancy" query="couple holding baby shoes" items={["Preconception health","Family planning","How age affects fertility","Taking a pregnancy test"]}/></div></div></section>
    <section className="page-shell section-space"><div className="split-feature"><div><p className="eyebrow">Fertility</p><h2 className="section-title">Answers for the path you’re on</h2><p className="mt-4 text-muted-foreground">Learn how fertility concerns are identified, what treatments may involve, and where to find compassionate support.</p><ul className="feature-list"><li>Identifying a fertility problem</li><li>Fertility treatments</li><li>Coping with infertility</li></ul><Button>Explore fertility guidance</Button></div><PexelsImage query="African couple with pregnancy test" alt="Couple discussing fertility" className="feature-photo"/></div></section>
    <section className="page-shell section-space"><SectionHeading eyebrow="Fresh guidance" title="Latest in Getting Pregnant"/><div className="grid gap-6 md:grid-cols-2"><ArticleCard query="woman looking at pregnancy test" title="AI can read your pregnancy test results, but should you trust it?" reviewer="Layan Alrahmani, M.D., ob-gyn, MFM"/><ArticleCard query="pregnant African woman over 40" title="Pregnancy in your 40s: the real talk on odds, risks and rewards" reviewer="Cheryl Axelrod, M.D., ob-gyn"/></div></section>
    <section className="page-shell section-space"><SectionHeading eyebrow="Community & talks" title="You don’t have to figure it out alone"/><div className="grid gap-5 md:grid-cols-3">{[["AN","Amina N.","The cycle tool gave me a simple starting point without overwhelming me."],["JM","Joan M.","I found the questions I needed to take to my clinic appointment."],["PK","Peter K.","The money planning helped us talk about preparing as a team."]].map(([i,n,q])=><blockquote className="quote-card" key={n}><span className="avatar">{i}</span><p>“{q}”</p><cite>{n} · Kampala community</cite></blockquote>)}</div></section>
    <CTA title="One caring place for your whole parenting journey" text="Explore practical tools, local care options and trusted guidance from planning through childhood."/>
  </>
}