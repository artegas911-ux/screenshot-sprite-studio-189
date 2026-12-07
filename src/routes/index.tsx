import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/features/shop/Storefront";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GEDORE Automotive Tools | Präzision für Ihre Werkstatt" },
      {
        name: "description",
        content:
          "Entdecken Sie GEDORE Automotive Tools: Drehmoment, Steckschlüssel und Werkstatteinrichtung. Deutsche Werkzeugqualität seit 1919.",
      },
      { property: "og:title", content: "GEDORE Automotive Tools | Präzision für Ihre Werkstatt" },
      {
        property: "og:description",
        content:
          "Premium-Werkzeuge für Kfz-Profis und leidenschaftliche Schrauber. Entdecken Sie das GEDORE Markenkonzept.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  return <Storefront />;
}
