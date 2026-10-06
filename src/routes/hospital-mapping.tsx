import { createFileRoute } from "@tanstack/react-router"
import { ContentPage } from "@/components/smart/ContentPage"
import { pages } from "@/config/pages"

const spec = pages["hospital-mapping"]!
export const Route = createFileRoute("/hospital-mapping")({
  head: () => ({ meta: [
    { title: `${spec.title} — SMART MUM Uganda` },
    { name: "description", content: spec.meta },
    { property: "og:title", content: `${spec.title} — SMART MUM Uganda` },
    { property: "og:description", content: spec.meta },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <ContentPage spec={spec} />,
})
