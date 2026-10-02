import { useEffect, useState } from "react"
import { Image as ImageIcon } from "lucide-react"

type Photo = { src: string; alt: string; photographer: string; photographerUrl: string }

export function PexelsImage({ query, className = "", alt }: { query: string; className?: string; alt: string }) {
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/pexels?query=${encodeURIComponent(query)}&orientation=landscape&per_page=8`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("image unavailable"))))
      .then((data: Photo) => setPhoto(data))
      .catch((error: unknown) => { if ((error as { name?: string }).name !== "AbortError") setFailed(true) })
    return () => controller.abort()
  }, [query])
  if (!photo || failed) return <div className={`image-fallback ${className}`} role="img" aria-label={alt}><ImageIcon aria-hidden="true" /></div>
  return <figure className={`relative overflow-hidden ${className}`}><img src={photo.src} alt={photo.alt || alt} loading="lazy" className="h-full w-full object-cover" /><figcaption className="photo-credit"><a href={photo.photographerUrl} target="_blank" rel="noreferrer">Photo by {photo.photographer} on Pexels</a></figcaption></figure>
}
