import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/features/shop/Storefront";
export const Route = createFileRoute("/werkzeuge")({
  head: () => ({
    meta: [
      { title: "Werkzeuge | GEDORE Automotive" },
      {
        name: "description",
        content: "Entdecken Sie präzise GEDORE Automotive Werkzeuge für Ihre Werkstatt.",
      },
      { property: "og:title", content: "Werkzeuge | GEDORE Automotive" },
      {
        property: "og:description",
        content: "Entdecken Sie präzise GEDORE Automotive Werkzeuge für Ihre Werkstatt.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <Storefront mode="catalog" />;
}
