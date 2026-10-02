import { useMemo, useState } from "react"
import { Activity, Baby, CalendarDays, Heart, HeartPulse, MapPin, PiggyBank, Play, ShieldCheck, ShoppingBag, Sparkles, Stethoscope, Users, WalletCards } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PexelsImage } from "./PexelsImage"
import { SectionHeading, ToolCard, toolIcons } from "./PageBlocks"

export type PageSpec = { eyebrow:string; title:string; intro:string; image:string; tools:string[]; sections:{title:string;items:string[]}[]; notice?:string }
export function ContentPage({ spec }: { spec:PageSpec }) {
 const [search,setSearch]=useState("")
 const [selected,setSelected]=useState<string|null>(null)
 const matches=useMemo(()=>spec.tools.filter(x=>x.toLowerCase().includes(search.toLowerCase())),[search,spec.tools])
 return <>
  <section className="inner-hero"><div className="page-shell grid items-center gap-10 py-14 lg:grid-cols-[1.08fr_.92fr]"><div><p className="eyebrow">{spec.eyebrow}</p><h1>{spec.title}</h1><p className="mt-5 max-w-2xl text-lg text-muted-foreground">{spec.intro}</p><div className="mt-7 flex flex-wrap gap-3"><Button onClick={()=>document.getElementById("page-tools")?.scrollIntoView({behavior:"smooth"})}>Explore tools</Button><Button variant="outline">Save for later <Heart/></Button></div></div><PexelsImage query={spec.image} alt={spec.title} className="inner-hero-photo"/></div></section>
  {spec.notice&&<div className="page-shell mt-6"><div className="notice"><ShieldCheck/>{spec.notice}</div></div>}
  <section id="page-tools" className="page-shell section-space"><SectionHeading eyebrow="Made to help" title={`${spec.title} tools`} copy="Choose a tool for a focused, practical next step."/><div className="mb-6 max-w-md"><label className="field-label text-foreground">Find a tool<Input placeholder="Search tools..." value={search} onChange={e=>setSearch(e.target.value)}/></label></div><div className="tool-grid">{matches.map((title,i)=><ToolCard key={title} icon={toolIcons[i%toolIcons.length] ?? Sparkles} title={title} text={toolDescriptions[title] ?? "Helpful guidance, saved around your family’s needs."} onClick={()=>setSelected(title)}/>)}</div>{selected&&<div className="action-panel"><Activity/><div><b>{selected} is ready</b><p>We’ve opened a guided starter view. Your progress can be saved when you sign in.</p></div><Button variant="light" onClick={()=>setSelected(null)}>Done</Button></div>}</section>
  <section className="soft-section"><div className="page-shell section-space"><SectionHeading eyebrow="Popular guides" title="What families are exploring"/><div className="grid gap-6 md:grid-cols-2">{spec.sections.map((s,i)=><article className="guide-band" key={s.title}><span className="guide-number">0{i+1}</span><h3>{s.title}</h3><ul>{s.items.map(x=><li key={x}>→ {x}</li>)}</ul><Button variant="soft">See all</Button></article>)}</div></div></section>
 </>
}
const toolDescriptions:Record<string,string>={"Lullabies":"Play gentle calming sounds for rest time.","Temperature Tracker":"Log readings and spot changes over time.","Baby Growth Timeline":"Follow age-based milestones with care.","Care Checklist":"Create a calm, repeatable daily routine.","Tele-medicine":"Choose video, voice or chat support.","Hospital Mapping":"Find nearby care around Mukono and Kampala.","Baby Names Finder":"Discover names by meaning and origin."}

export function Metric({label,value,icon:Icon=Activity}:{label:string;value:string;icon?:typeof Activity}){return <div className="metric"><Icon/><span>{label}</span><b>{value}</b></div>}
export const icons={Baby,CalendarDays,HeartPulse,MapPin,PiggyBank,Play,ShoppingBag,Stethoscope,Users,WalletCards}
