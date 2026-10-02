import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
const Query = z.object({ query: z.string().trim().min(2).max(120), orientation: z.enum(["landscape","portrait","square"]).default("landscape"), per_page: z.coerce.number().int().min(1).max(20).default(8) })
const cache = new Map<string, { expires: number; value: unknown }>()
export const Route = createFileRoute("/api/pexels")({ server: { handlers: { GET: async ({ request }) => {
  const url = new URL(request.url)
  const parsed = Query.safeParse(Object.fromEntries(url.searchParams))
  if (!parsed.success) return Response.json({ error: "Invalid image request" }, { status: 400 })
  const key = JSON.stringify(parsed.data), found = cache.get(key)
  if (found && found.expires > Date.now()) return Response.json(found.value)
  const apiKey = process.env['PEXELS_API_KEY']
  if (!apiKey) return Response.json({ error: "Image service not configured" }, { status: 503 })
  const target = new URL("https://api.pexels.com/v1/search")
  target.search = new URLSearchParams({ query: parsed.data.query, orientation: parsed.data.orientation, per_page: String(parsed.data.per_page) }).toString()
  const response = await fetch(target, { headers: { Authorization: apiKey } })
  if (!response.ok) return Response.json({ error: "Image service unavailable" }, { status: 502 })
  const payload = await response.json() as { photos?: Array<{ alt?:string; photographer:string; photographer_url:string; src:{large:string;medium:string} }> }
  const photo = payload.photos?.[0]
  if (!photo) return Response.json({ error: "No photo found" }, { status: 404 })
  const value = { src: photo.src.large || photo.src.medium, alt: photo.alt || parsed.data.query, photographer: photo.photographer, photographerUrl: photo.photographer_url }
  cache.set(key, { expires: Date.now() + 86400000, value })
  return Response.json(value, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } })
} } } })
