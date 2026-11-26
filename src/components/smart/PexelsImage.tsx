import { useEffect, useState } from "react"
import { Image as ImageIcon } from "lucide-react"
import couplePregnant from "@/assets/pexels/7707312.jpg.asset.json"
import pregnantFamily from "@/assets/pexels/11280550.jpg.asset.json"
import familyOrange from "@/assets/pexels/11280543.jpg.asset.json"
import pregnancySupport from "@/assets/pexels/11280558.jpg.asset.json"
import motherDaughter from "@/assets/pexels/11277640.jpg.asset.json"
import motherBaby from "@/assets/pexels/35139806.jpg.asset.json"
import familyTwins from "@/assets/pexels/35747234.jpg.asset.json"
import traditionalCouple from "@/assets/pexels/34736769.jpg.asset.json"
import ambulanceNight from "@/assets/pexels/28123710.jpg.asset.json"
import hospitalCare from "@/assets/pexels/19357673.jpg.asset.json"
import babyProducts from "@/assets/pexels/4964280.jpg.asset.json"
import sellerShop from "@/assets/pexels/20068076.jpg.asset.json"

type Photo = { src: string; alt: string; photographer: string; photographerUrl: string }

const localPhotos = [
  { words: ["couple", "fertility", "pregnancy test"], src: couplePregnant.url, alt: "Happy expectant Black couple", photographer: "Hussein Altameemi", photographerUrl: "https://www.pexels.com/photo/happy-pregnant-black-woman-with-husband-sitting-near-building-7707312/" },
  { words: ["silhouette", "pregnant african woman", "pregnancy"], src: pregnantFamily.url, alt: "Happy family celebrating pregnancy outdoors", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/a-happy-family-with-their-pregnant-mother-11280550/" },
  { words: ["family portrait", "african family"], src: familyOrange.url, alt: "Happy family celebrating pregnancy together", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/happy-family-wearing-orange-clothes-11280543/" },
  { words: ["over 40", "friends", "support", "calendar"], src: pregnancySupport.url, alt: "Friends supporting an expectant mother", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/women-touching-a-pregnant-woman-s-baby-belly-11280558/" },
  { words: ["toddler", "child", "daughter"], src: motherDaughter.url, alt: "Pregnant mother carrying her daughter", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/pregnant-mother-carrying-her-daughter-11277640/" },
  { words: ["newborn", "baby", "pediatrician"], src: motherBaby.url, alt: "African mother holding her newborn baby", photographer: "sultan photography", photographerUrl: "https://www.pexels.com/photo/cultural-portrait-of-african-mother-and-baby-indoors-35139806/" },
  { words: ["father", "twins"], src: familyTwins.url, alt: "African parents holding newborn twins", photographer: "Bobography", photographerUrl: "https://www.pexels.com/photo/happy-african-family-with-newborn-twins-indoors-35747234/" },
  { words: ["baby shoes", "traditional"], src: traditionalCouple.url, alt: "Expectant couple in traditional African attire", photographer: "Ayodeji Fatunla", photographerUrl: "https://www.pexels.com/photo/pregnant-couple-in-traditional-african-attire-34736769/" },
] satisfies Array<{ words: string[] } & Photo>

function findLocalPhoto(query: string) {
  const normalized = query.toLowerCase()
  return localPhotos.find(({ words }) => words.some((word) => normalized.includes(word))) ?? null
}

export function PexelsImage({ query, className = "", alt, showCredit = true }: { query: string; className?: string; alt: string; showCredit?: boolean }) {
  const localPhoto = findLocalPhoto(query)
  const [photo, setPhoto] = useState<Photo | null>(localPhoto)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setPhoto(localPhoto)
    setFailed(false)
    if (localPhoto) return
    const controller = new AbortController()
    fetch(`/api/pexels?query=${encodeURIComponent(query)}&orientation=landscape&per_page=8`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("image unavailable"))))
      .then((data: Photo) => setPhoto(data))
      .catch((error: unknown) => { if ((error as { name?: string }).name !== "AbortError" && !localPhoto) setFailed(true) })
    return () => controller.abort()
  }, [query, localPhoto])
  if (!photo || failed) return <div className={`image-fallback ${className}`} role="img" aria-label={alt}><ImageIcon aria-hidden="true" /></div>
  return <figure className={`relative overflow-hidden ${className}`}><img src={photo.src} alt={photo.alt || alt} loading="lazy" className="h-full w-full object-cover" /><figcaption className="photo-credit"><a href={photo.photographerUrl} target="_blank" rel="noreferrer">Photo by {photo.photographer} on Pexels</a></figcaption></figure>
}
