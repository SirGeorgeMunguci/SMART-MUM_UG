import { useEffect, useState } from "react"
import { Pause, Play } from "lucide-react"
import motherBaby from "@/assets/pexels/35139806.jpg.asset.json"
import couple from "@/assets/pexels/7707312.jpg.asset.json"
import care from "@/assets/pexels/19357673.jpg.asset.json"
import baby from "@/assets/pexels/11280550.jpg.asset.json"
import products from "@/assets/pexels/4964280.jpg.asset.json"

type Slide = { src: string; alt: string; title: string; text: string }

const loginSlides: Slide[] = [
  { src: motherBaby.url, alt: "African mother holding her newborn baby", title: "Welcome back to your family space.", text: "Pick up where you left off with your saved tools and plans." },
  { src: baby.url, alt: "Friends celebrating with an expectant mother", title: "Surrounded by support.", text: "Track milestones, feeds and check-ups, kept safe in one place." },
  { src: care.url, alt: "Doctor caring for a mother and baby", title: "Care close to home.", text: "Find hospitals and clinics around Mukono and Kampala." },
]
const signupSlides: Slide[] = [
  { src: couple.url, alt: "Happy expectant couple", title: "Every great journey starts with a plan.", text: "Due dates, check-ups and budgets made simple for your family." },
  { src: products.url, alt: "Baby products laid out in a nursery", title: "Get ready for baby, calmly.", text: "Checklists and costs in UGX so nothing catches you off guard." },
  { src: care.url, alt: "Doctor caring for a mother and baby", title: "Support at every step.", text: "Trusted guides from pregnancy to the first years." },
]

export function AuthSlides({ signup }: { signup: boolean }) {
  const slides = signup ? signupSlides : loginSlides
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches) }, [])
  useEffect(() => { setIndex(0) }, [signup])
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [playing, slides.length])

  const current = slides[index] ?? slides[0]!
  return (
    <div className="relative min-h-[300px] overflow-hidden lg:min-h-[640px]" aria-roledescription="carousel" aria-label="SMART MUM highlights">
      {slides.map((s, i) => (
        <img key={s.src + i} src={s.src} alt={i === index ? s.alt : ""} aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${i === index ? "scale-105 opacity-100" : "scale-100 opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-plum/90 via-plum/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground lg:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[.14em] opacity-90">SMART MUM Uganda</p>
        <div key={`${signup}-${index}`} className="animate-in fade-in slide-in-from-bottom-3 duration-700" aria-live={playing ? "off" : "polite"}>
          <p className="mt-2 font-display text-2xl font-extrabold leading-tight lg:text-4xl">{current.title}</p>
          <p className="mt-2 max-w-md text-sm opacity-90 lg:text-base">{current.text}</p>
        </div>
        <div className="mt-5 flex items-center gap-3">
          {slides.map((s, i) => (
            <button key={i} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === index}
              onClick={() => { setIndex(i); setPlaying(false) }}
              className={`h-2 rounded-full bg-primary-foreground transition-all ${i === index ? "w-8" : "w-2 opacity-50"}`} />
          ))}
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slides" : "Play slides"}
            className="ml-2 grid size-8 place-items-center rounded-full bg-primary-foreground/20 backdrop-blur-sm hover:bg-primary-foreground/30">
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <span className="ml-auto text-[11px] opacity-75">Photos from Pexels</span>
        </div>
      </div>
    </div>
  )
}
