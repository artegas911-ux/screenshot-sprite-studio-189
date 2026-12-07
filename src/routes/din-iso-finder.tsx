import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/features/shop/Storefront";
export const Route = createFileRoute("/din-iso-finder")({
  head: () => ({
    meta: [
      { title: "DIN/ISO Werkzeugfinder | GEDORE Automotive" },
      {
        name: "description",
        content: "Finden Sie GEDORE Werkzeuge nach DIN, ISO, Kategorie und Werkzeuglinie.",
      },
      { property: "og:title", content: "DIN/ISO Werkzeugfinder | GEDORE Automotive" },
      {
        property: "og:description",
        content: "Finden Sie GEDORE Werkzeuge nach DIN, ISO, Kategorie und Werkzeuglinie.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <Storefront mode="finder" />;
}
