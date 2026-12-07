import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/features/shop/Storefront";
export const Route = createFileRoute("/ueber-gedore")({
  head: () => ({
    meta: [
      { title: "Über GEDORE | GEDORE Automotive" },
      {
        name: "description",
        content: "Deutsche Werkzeugqualität und Schmiedekunst aus Remscheid seit 1919.",
      },
      { property: "og:title", content: "Über GEDORE | GEDORE Automotive" },
      {
        property: "og:description",
        content: "Deutsche Werkzeugqualität und Schmiedekunst aus Remscheid seit 1919.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <Storefront mode="about" />;
}
