import { useEffect, useState } from "react"
import { Image as ImageIcon } from "lucide-react"

type Photo = { src: string; alt: string; photographer: string; photographerUrl: string }

const localPhotos = [
  { words: ["pregnant african woman belly", "african couple happy together", "couple holding baby shoes", "couple with pregnancy test", "fertility", "pregnancy test", "expectant couple"], src: "/images/pexels/7707312.jpg", alt: "Happy expectant Black couple", photographer: "Hussein Altameemi", photographerUrl: "https://www.pexels.com/photo/happy-pregnant-black-woman-with-husband-sitting-near-building-7707312/" },
  { words: ["pregnant african woman silhouette", "pregnant african woman", "pregnancy", "family celebrating pregnancy"], src: "/images/pexels/11280550.jpg", alt: "Happy family celebrating pregnancy outdoors", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/a-happy-family-with-their-pregnant-mother-11280550/" },
  { words: ["family wearing orange", "family portrait", "african family happy together", "african family", "happy family"], src: "/images/pexels/11280543.jpg", alt: "Happy family celebrating pregnancy together", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/happy-family-wearing-orange-clothes-11280543/" },
  { words: ["pregnant african woman over 40", "calendar", "friends supporting", "pregnancy support", "friends", "support"], src: "/images/pexels/11280558.jpg", alt: "Friends supporting an expectant mother", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/women-touching-a-pregnant-woman-s-baby-belly-11280558/" },
  { words: ["pregnant mother carrying her daughter", "mother and daughter", "baby smiling crawling", "mother and baby playing", "toddler", "daughter"], src: "/images/pexels/11277640.jpg", alt: "Pregnant mother carrying her daughter", photographer: "Safari Consoler", photographerUrl: "https://www.pexels.com/photo/pregnant-mother-carrying-her-daughter-11277640/" },
  { words: ["african mother holding newborn baby", "newborn african baby sleeping", "african mother holding newborn", "newborn"], src: "/images/pexels/35139806.jpg", alt: "African mother holding her newborn baby", photographer: "Sultan Photography", photographerUrl: "https://www.pexels.com/photo/cultural-portrait-of-african-mother-and-baby-indoors-35139806/" },
  { words: ["african parents holding newborn twins", "happy african family with newborn twins", "african father holding baby", "african father with baby", "african father family budget", "twins"], src: "/images/pexels/35747234.jpg", alt: "African parents holding newborn twins", photographer: "Bobography", photographerUrl: "https://www.pexels.com/photo/happy-african-family-with-newborn-twins-indoors-35747234/" },
  { words: ["expectant couple in traditional african attire", "pregnant couple in traditional african attire", "traditional", "baby shoes"], src: "/images/pexels/34736769.jpg", alt: "Expectant couple in traditional African attire", photographer: "Ayodeji Fatunla", photographerUrl: "https://www.pexels.com/photo/pregnant-couple-in-traditional-african-attire-34736769/" },
  { words: ["ambulance", "emergency transport", "emergency", "transport", "driver", "fare", "car seat", "directions"], src: "/images/pexels/28123710.jpg", alt: "Emergency ambulance at night", photographer: "Pexels contributor", photographerUrl: "https://www.pexels.com/license/" },
  { words: ["doctor examining baby", "doctor caring for a mother and baby", "hospital nurses", "hospital", "nurse", "clinic", "pharmacy", "tele-medicine", "temperature", "symptom", "medicine", "first aid"], src: "/images/pexels/19357673.jpg", alt: "Doctor caring for a mother and baby", photographer: "Pexels contributor", photographerUrl: "https://www.pexels.com/license/" },
  { words: ["baby clothes and toys", "baby products", "baby wearing beanie", "nursery", "clothes", "toys", "product catalogue", "shopping", "wishlist", "registry"], src: "/images/pexels/4964280.jpg", alt: "Baby products arranged in a nursery", photographer: "Pexels contributor", photographerUrl: "https://www.pexels.com/license/" },
  { words: ["african mother working on laptop with baby", "african woman small business shop", "small business", "seller", "shop", "vendor", "market"], src: "/images/pexels/20068076.jpg", alt: "Local seller in her shop", photographer: "Pexels contributor", photographerUrl: "https://www.pexels.com/license/" },
] satisfies Array<{ words: string[] } & Photo>

function findLocalPhoto(query: string) {
  const normalized = query.toLowerCase()
  let match: (typeof localPhotos)[number] | null = null
  let matchLength = 0
  for (const photo of localPhotos) {
    for (const word of photo.words) {
      if (word.length > matchLength && normalized.includes(word)) {
        match = photo
        matchLength = word.length
      }
    }
  }
  return match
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
