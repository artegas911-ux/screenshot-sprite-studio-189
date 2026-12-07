import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/features/shop/Storefront";
export const Route = createFileRoute("/werkstattwagen")({
  head: () => ({
    meta: [
      { title: "Werkstattwagen | GEDORE Automotive" },
      {
        name: "description",
        content: "GEDORE WORKSTER: professionelle Ordnung für Ihre Werkstatt.",
      },
      { property: "og:title", content: "Werkstattwagen | GEDORE Automotive" },
      {
        property: "og:description",
        content: "GEDORE WORKSTER: professionelle Ordnung für Ihre Werkstatt.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <Storefront mode="trolley" />;
}
